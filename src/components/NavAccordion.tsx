import * as Accordion from '@radix-ui/react-accordion'
import { ArrowDown01Icon, Briefcase01Icon, File01Icon, InformationCircleIcon, Location01Icon, Yoga01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { isIndonesianPath } from '@/data/languagePairs'
import { groupIsActive, navGroupsFor } from '@/data/navGroups'
import { AppIcon } from './AppIcon'

function navIcon(heading: string) {
  if (/session|layanan|sesi/i.test(heading)) return Yoga01Icon
  if (/location|lokasi/i.test(heading)) return Location01Icon
  if (/solution|solusi/i.test(heading)) return Briefcase01Icon
  if (/book|pesan/i.test(heading)) return File01Icon
  return InformationCircleIcon
}

type NavigationProps = {
  mode: 'desktop' | 'mobile'
  isId: boolean
  onNavigate?: () => void
}

export function NavAccordion({ mode, isId, onNavigate }: NavigationProps) {
  const { pathname, hash } = useLocation()
  const desktop = mode === 'desktop'
  const items = navGroupsFor(isId)
  const currentLink = hash && items.some((item) => item.links.some(([url]) => url === pathname + hash))
    ? pathname + hash
    : pathname
  const root = useRef<HTMLDivElement>(null)
  const [group, setGroup] = useState('')
  const preview = useRef(false)
  const timer = useRef<number | undefined>(undefined)

  function close() {
    window.clearTimeout(timer.current)
    preview.current = false
    setGroup('')
  }

  function toggle(value: string) {
    window.clearTimeout(timer.current)
    // A click on an already previewed group keeps it open. A second click closes it.
    if (value || !preview.current) setGroup(value)
    preview.current = false
  }

  function hover(value: string) {
    window.clearTimeout(timer.current)
    if (value === group || root.current?.querySelector('.nav-accordion-panel :focus-visible')) return
    timer.current = window.setTimeout(() => {
      preview.current = true
      setGroup(value)
    }, 120)
  }

  useEffect(() => {
    if (!desktop) return
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (root.current?.contains(document.activeElement)) {
        root.current.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus()
      }
      close()
    }
    const onOutside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) close()
    }
    const wide = window.matchMedia('(min-width: 64em)')
    wide.addEventListener('change', close)
    document.addEventListener('keydown', onEscape)
    document.addEventListener('pointerdown', onOutside)
    return () => {
      window.clearTimeout(timer.current)
      wide.removeEventListener('change', close)
      document.removeEventListener('keydown', onEscape)
      document.removeEventListener('pointerdown', onOutside)
    }
  }, [desktop])

  return (
    <Accordion.Root
      ref={root}
      type="single"
      collapsible
      orientation={desktop ? 'horizontal' : 'vertical'}
      value={group}
      onValueChange={toggle}
      className={desktop ? 'desktop-nav-accordion' : 'mobile-nav-accordion'}
      onPointerLeave={(event) => {
        if (!desktop || event.pointerType !== 'mouse') return
        window.clearTimeout(timer.current)
        if (!root.current?.querySelector('.nav-accordion-panel :focus')) {
          timer.current = window.setTimeout(close, 180)
        }
      }}
      onBlur={(event) => {
        if (desktop && !event.currentTarget.contains(event.relatedTarget)) close()
      }}
    >
      {items.map((item) => (
        <Accordion.Item
          key={item.heading}
          value={item.heading}
          className={desktop ? 'nav-dropdown' : 'mobile-nav-group'}
          onPointerEnter={(event) => {
            if (desktop && event.pointerType === 'mouse') hover(item.heading)
          }}
        >
          <Accordion.Header asChild>
            <div className="nav-accordion-header">
              <Accordion.Trigger
                className={'nav-accordion-trigger' + (groupIsActive(item, pathname) ? ' nav-active' : '')}
                onFocus={() => {
                  if (desktop && group !== item.heading) close()
                }}
              >
                <span className="nav-label"><AppIcon icon={navIcon(item.heading)} size={18} />{item.heading}</span>
                <AppIcon icon={ArrowDown01Icon} size={16} className="nav-accordion-chevron" />
              </Accordion.Trigger>
            </div>
          </Accordion.Header>
          <Accordion.Content forceMount className="nav-accordion-content" data-lenis-prevent="">
            <div className="nav-accordion-panel">
              {item.links.map(([to, label]) => (
                <Link
                  key={to}
                  to={to}
                  aria-current={to === currentLink ? 'page' : undefined}
                  onClick={() => {
                    close()
                    onNavigate?.()
                  }}
                >
                  {label}{isId && !isIndonesianPath(to) ? ' (EN)' : ''}
                </Link>
              ))}
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}
