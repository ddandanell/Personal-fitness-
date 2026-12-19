declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>
    gtag?: (...args: unknown[]) => void
  }
}

import { isIndexablePath } from '@/data/seo/governance'
import { partner } from '@/config/partner'
import { partnerRef } from '@/lib/whatsapp'

export const GA4_ID = String(import.meta.env.VITE_GA_MEASUREMENT_ID || '') || partner.GA4_ID || ''

// Preserve the first public landing path across client-side navigation. Never copy free text or query strings.
let landingPath = ''
function context() {
  const path = window.location.pathname
  if (!isIndexablePath(path)) return {}
  landingPath ||= path
  return {
    landing_path: landingPath,
    page_path: path,
    locale: document.documentElement.lang,
    intent: /^\/(solutions|id\/solusi)(\/|$)/.test(path) ? 'business' : path.startsWith('/resources/') ? 'guide' : 'consumer',
    market: path.startsWith('/bali') ? 'Bali' : path.startsWith('/jakarta') ? 'Jakarta' : undefined,
  }
}

export function trackEvent(name: string, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === 'undefined') return
  const payload = Object.fromEntries(Object.entries({ ...context(), ...params, partner_code: params.partner_code || partnerRef() }).filter(([, value]) => value !== undefined && value !== ''))
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: name, ...payload })
  window.gtag?.('event', name, payload)
}

export function trackChoice(product: 'pack' | 'group', variant: string | number) {
  trackEvent('select_item', product === 'pack'
    ? { product, pack_size: String(variant).replace(/^pack-/, '') }
    : { product, group_band: String(variant) })
}

export function trackWhatsApp(location: string, extra: Record<string, string | undefined> = {}) {
  trackEvent('whatsapp_click', { location, method: 'whatsapp', source: location, ...extra })
}

export function trackPageView(path: string) {
  if (!GA4_ID || typeof window === 'undefined') return
  window.gtag?.('event', 'page_view', {
    ...context(),
    page_title: document.title,
    page_location: window.location.origin + window.location.pathname,
    page_path: path.split('?')[0],
    send_to: GA4_ID,
  })
}

export function installAnalytics() {
  if (typeof window === 'undefined' || !GA4_ID || document.getElementById('ga4-src')) return
  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag !== 'function') {
    window.gtag = function () {
      // gtag.js consumes the standard array-like Arguments object.
      window.dataLayer?.push(arguments as unknown as Record<string, unknown>)
    }
  }
  const historyObject = window.history
  const proto = History.prototype
  const instancePush = historyObject.pushState.bind(historyObject)
  const instanceReplace = historyObject.replaceState.bind(historyObject)
  const protoPush = proto.pushState
  const protoReplace = proto.replaceState
  const pinHistory = () => {
    const lock = (target: object, name: 'pushState' | 'replaceState', value: History['pushState']) => {
      try {
        Object.defineProperty(target, name, {
          configurable: true,
          enumerable: true,
          get() {
            return value
          },
          set() {},
        })
      } catch {
        // Some browsers may refuse the lock; route views still go out through trackPageView.
      }
    }
    lock(historyObject, 'pushState', instancePush)
    lock(historyObject, 'replaceState', instanceReplace)
    lock(proto, 'pushState', protoPush)
    lock(proto, 'replaceState', protoReplace)
  }
  const blockEnhancedNavigation = () => {
    const blocked = new Set(['navigate', 'currententrychange', 'navigatesuccess'])
    const wrap = (target: EventTarget | undefined) => {
      if (!target || typeof target.addEventListener !== 'function') return
      const add = target.addEventListener.bind(target)
      try {
        Object.defineProperty(target, 'addEventListener', {
          configurable: true,
          writable: true,
          value: (type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions) => {
            if (blocked.has(type)) return
            return add(type, listener, options)
          },
        })
      } catch {
        // If the wrapper cannot be installed, trackPageView still records the route change.
      }
    }
    wrap((window as Window & { navigation?: EventTarget }).navigation)
    const NavigationCtor = (window as Window & { Navigation?: { prototype: EventTarget } }).Navigation
    if (NavigationCtor?.prototype) wrap(NavigationCtor.prototype)
  }
  // Stop enhanced measurement listening for History and Navigation API changes so route views are sent once.
  pinHistory()
  blockEnhancedNavigation()
  window.gtag('js', new Date())
  window.gtag('config', GA4_ID, { anonymize_ip: true, send_page_view: false })
  const script = document.createElement('script')
  script.id = 'ga4-src'
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA4_ID)
  script.addEventListener('load', pinHistory)
  document.head.appendChild(script)
}
