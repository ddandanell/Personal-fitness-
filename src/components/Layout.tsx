import { waGeneral } from '@/data/whatsapp'
import { PolicySummary } from './PolicyLines'
import { indexableServices } from '@/data/publicOffer'
import { serviceNameId, TRAVEL_DISCLAIMER, TRAVEL_DISCLAIMER_ID } from '@/data/offerCopy'
import { ArrowUpRight01Icon, Menu01Icon, Cancel01Icon, WhatsappIcon } from '@hugeicons/core-free-icons'
import { AppIcon } from './AppIcon'
import { EntranceLoader } from './EntranceLoader'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { hreflangFor, pageMetadata } from '@/lib/metadata'
import { installAnalytics, trackEvent, trackPageView, trackWhatsApp } from '@/lib/analytics'
import { partner } from '@/config/partner'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import { COMPANY_EMAIL, COMPANY_EMAIL_HREF, SITE_ORIGIN } from '@/data/company'
import { capturePartnerRef, partnerRef, WHATSAPP_DISPLAY } from '@/lib/whatsapp'
import StructuredData from './StructuredData'
import { Breadcrumbs, RelatedLinks } from './SeoCluster'
import { siteGraph } from '@/lib/schema'
import { isIndonesianPath, languageSwitchTargets } from '@/data/languagePairs'
import { whereIndexable } from '@/data/seo/governance'
import { solutionsLinks, solutionsLinksId } from '@/data/navSolutions'
import { NavAccordion } from './NavAccordion'
import { LanguageCorner } from './LanguageCorner'
import { SmoothScrollEngine } from './SmoothScrollEngine'

export default function Layout({ children }: { children?: ReactNode }) {
  const { pathname, search, hash } = useLocation()
  const isId = isIndonesianPath(pathname) || pathname === '/resources/harga-personal-trainer-ke-rumah-jakarta'
  const switchTo = languageSwitchTargets(pathname)
  const quotePath = !isId ? '/contact' : pathname.startsWith('/id/solusi') ? pathname + '#proposal-form' : '/id/kontak'
  const [menuOpen, setMenuOpen] = useState(false)
  const drawerRef = useRef<HTMLDialogElement>(null)
  const [headerScrolled, setHeaderScrolled] = useState(false)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const closeMenu = () => drawerRef.current?.close()
  const homePath = isId ? '/id' : '/'
  const homeLabel = isId ? 'Beranda PersonalFitness.id' : 'PersonalFitness.id home'
  const goHome = (event: { preventDefault: () => void }) => {
    const current = pathname.replace(/\/+$/, '') || '/'
    if (current === homePath && !hash && !search) {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    capturePartnerRef(search)
    const { title, description, canonical, noindex, image, imageAlt, imageWidth, imageHeight, region, placename, htmlLang, locale } = pageMetadata(pathname)
    const hideIndex = noindex || (pathname === '/contact' && Boolean(search))
    document.title = title
    document.documentElement.lang = htmlLang
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical)
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove())
    const canonicalLink = document.querySelector('link[rel="canonical"]')
    hreflangFor(pathname).forEach((tag) => {
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = tag.hreflang
      link.href = tag.href
      canonicalLink?.parentNode?.insertBefore(link, canonicalLink)
    })
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', locale)
    document.querySelector('meta[name="geo.region"]')?.setAttribute('content', region)
    document.querySelector('meta[name="geo.placename"]')?.setAttribute('content', placename)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonical)
    document.querySelector('meta[property="og:type"]')?.setAttribute('content', pathname.startsWith('/resources/') ? 'article' : 'website')
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', SITE_ORIGIN + image)
    document.querySelector('meta[property="og:image:alt"]')?.setAttribute('content', imageAlt)
    document.querySelector('meta[property="og:image:width"]')?.setAttribute('content', imageWidth)
    document.querySelector('meta[property="og:image:height"]')?.setAttribute('content', imageHeight)
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description)
    document.querySelector('meta[name="twitter:image"]')?.setAttribute('content', SITE_ORIGIN + image)
    document.querySelector('meta[name="twitter:image:alt"]')?.setAttribute('content', imageAlt)
    document.querySelector('meta[name="robots"]')?.setAttribute('content', hideIndex ? 'noindex, follow' : 'index, follow')
    document.body.classList.toggle('print-a5', pathname === '/partners/menu')
    installAnalytics()
    trackPageView(pathname + search)
    const code = partnerRef()
    if (code) trackEvent('partner_code', { partner_code: code })
  }, [pathname, search])

  useEffect(() => {
    if (!['#quote-request', '#proposal-form', '#private-enquiry', '#schedule-builder'].includes(hash)) return
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' }))
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 64em)')
    wide.addEventListener('change', closeMenu)
    return () => wide.removeEventListener('change', closeMenu)
  }, [])

  useEffect(() => {
    closeMenu()
  }, [pathname, search, hash])

  useEffect(() => {
    let raf = 0
    const updateScrollChrome = () => {
      raf = 0
      const y = window.scrollY || 0
      setHeaderScrolled(y > 12)
      if (progressBarRef.current) {
        const doc = document.documentElement
        const max = Math.max(1, doc.scrollHeight - window.innerHeight)
        const ratio = Math.min(1, Math.max(0, y / max))
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`
      }
    }
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateScrollChrome)
    }
    updateScrollChrome()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [pathname])

  return (
    <div className={'app-shell' + (menuOpen ? ' is-menu-open' : '')}>
      <a
        href={pathname === '/contact' ? '/contact#main-content' : '#main-content'}
        className="skip-link"
        onClick={(event) => {
          const target = document.getElementById('main-content')
          if (target) {
            event.preventDefault()
            target.focus({ preventScroll: true })
            target.scrollIntoView({ block: 'start' })
          }
        }}
      >
        {isId ? 'Lewati ke konten' : 'Skip to content'}
      </a>
      <StructuredData data={siteGraph()} />
      <SmoothScrollEngine />
      <EntranceLoader />
      <header className={'site-header' + (headerScrolled ? ' is-scrolled' : '')}>
        <div ref={progressBarRef} className="pf-scroll-progress" aria-hidden="true" />
        <div className="shell header-main">
          <Link to={homePath} className="brand" title={homeLabel} onClick={goHome}>
            <img src="/brand/personalfitness-mark.png" width="38" height="38" decoding="async" alt="" />
            <span>PersonalFitness<b>.id</b><small>{isId ? 'KEBUGARAN ANDA. TEMPAT ANDA.' : 'YOUR WELLNESS. YOUR PLACE.'}</small></span>
          </Link>
          <nav className="desktop-nav" aria-label={isId ? 'Navigasi utama' : 'Main navigation'}>
            <NavAccordion key={pathname} mode="desktop" isId={isId} />
          </nav>
          <div className="header-actions">
            <LanguageCorner isId={isId} switchTo={switchTo} />
            <a className="header-whatsapp" href={waGeneral(isId ? 'id' : 'en')} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsApp('header')} aria-label="WhatsApp">
              <AppIcon icon={WhatsappIcon} size={18} />
            </a>
            <Link to={quotePath} className="button button-primary header-cta">
              <span className="header-cta-full">{isId ? 'Minta penawaran' : 'Get a Quote'}</span>
              <span className="header-cta-short">{isId ? 'Penawaran' : 'Quote'}</span>
              <AppIcon icon={ArrowUpRight01Icon} size={18} />
            </Link>
            <button
              type="button"
              className="icon-button mobile-menu-button"
              onClick={(event) => {
                // Safari does not focus a tapped button before the dialog records its opener.
                event.currentTarget.focus({ preventScroll: true })
                drawerRef.current?.showModal()
                drawerRef.current?.querySelector('.mobile-nav')?.scrollTo(0, 0)
                setMenuOpen(true)
              }}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-haspopup="dialog"
              aria-label={isId ? 'Buka menu' : 'Open menu'}
            >
              <AppIcon icon={Menu01Icon} size={24} />
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={drawerRef}
        id="mobile-navigation"
        className="mobile-sheet"
        aria-labelledby="mobile-navigation-title"
        data-lenis-prevent=""
        onClose={() => setMenuOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu()
        }}
      >
        <div className="mobile-nav-head">
          <h2 id="mobile-navigation-title">Menu</h2>
          <LanguageCorner isId={isId} switchTo={switchTo} onNavigate={closeMenu} />
          <button type="button" className="icon-button" onClick={closeMenu} aria-label={isId ? 'Tutup menu' : 'Close menu'}>
            <AppIcon icon={Cancel01Icon} size={24} />
          </button>
        </div>
        <nav className="mobile-nav" aria-label={isId ? 'Navigasi seluler' : 'Mobile navigation'}>
          <NavAccordion key={String(menuOpen)} mode="mobile" isId={isId} onNavigate={closeMenu} />
          <div className="mobile-nav-cta">
            <Link to={quotePath} className="button button-primary" onClick={closeMenu}>{isId ? 'Minta penawaran' : 'Get a Quote'}<AppIcon icon={ArrowUpRight01Icon} size={18} /></Link>
            <a className="button button-outline" href={waGeneral(isId ? 'id' : 'en')} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsApp('mobile_menu')}><AppIcon icon={WhatsappIcon} size={18} />WhatsApp {WHATSAPP_DISPLAY}</a>
            <a className="mobile-nav-email" href={COMPANY_EMAIL_HREF} onClick={() => trackEvent('email_click', { location: 'mobile_menu' })}>{COMPANY_EMAIL}</a>
          </div>
        </nav>
      </dialog>
      <main id="main-content" tabIndex={-1}>
        <Breadcrumbs path={pathname} />
        {children ?? <Outlet />}
        <RelatedLinks path={pathname} />
      </main>
      <footer className="site-footer">
        <div className="shell footer-grid footer-grid-v2">
          <div className="footer-brand">
            <Link to={homePath} className="brand brand-light" title={homeLabel} onClick={goHome}>
              <img src="/brand/personalfitness-mark.png" width="38" height="38" decoding="async" alt="" />
              <span>PersonalFitness<b>.id</b><small>{isId ? 'KEBUGARAN ANDA. TEMPAT ANDA.' : 'YOUR WELLNESS. YOUR PLACE.'}</small></span>
            </Link>
            <p>{isId ? 'Sesi privat di villa, rumah, atau hotel Anda di Bali dan Jakarta, serta penugasan tim di seluruh Indonesia. Instruktur disebutkan pada kutipan tertulis.' : 'Private training at your villa, home, or hotel in Bali and Jakarta, plus team and partner programmes across Indonesia. Your instructor is named on the written quote.'}</p>
            <p className="footer-detail"><a href={COMPANY_EMAIL_HREF} onClick={() => trackEvent('email_click', { location: 'footer' })}>{COMPANY_EMAIL}</a></p>
            {partner.INSTAGRAM_URL && <p className="footer-detail"><a href={partner.INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a></p>}
            <p className="footer-detail"><Link to={switchTo.id} hrefLang="id">Bahasa Indonesia</Link> · <Link to={switchTo.en} hrefLang="en">English</Link></p>
            <Link to={quotePath} className="text-link">{isId ? 'Minta kutipan tertulis' : 'Get a quote'}<AppIcon icon={ArrowUpRight01Icon} size={16} /></Link>
          </div>
          <div>
            <p className="footer-heading">{isId ? 'Sesi' : 'Sessions'}</p>
            {indexableServices.map(service => <Link to={'/' + service.slug} key={service.slug}>{isId ? serviceNameId(service.slug, service.title) : service.title}</Link>)}
            <Link to="/travel-personal-trainer">{isId ? 'Trainer perjalanan & yacht' : 'Travel & onboard training'}</Link>
            <Link to="/services">{isId ? 'Semua sesi' : 'All sessions'}</Link>
            <Link to={isId ? '/id/sesi-grup' : '/group-sessions'}>{isId ? 'Sesi grup' : 'Group sessions'}</Link>
            <Link to={isId ? '/id/paket-personal' : '/programmes'}>{isId ? 'Paket personal' : 'Personal packs'}</Link>
            <Link to={isId ? '/id/harga' : '/pricing'}>{isId ? 'Harga' : 'Pricing'}</Link>
          </div>
          <div>
            <p className="footer-heading">{isId ? 'Solusi' : 'Solutions'}</p>
            {whereIndexable(isId ? solutionsLinksId : solutionsLinks).map(({ to, label }) => (
              <Link key={to} to={to}>
                {to === '/solutions/property-managers' ? 'For villa & property managers: partner with us'
                  : to === '/id/solusi/property-manager' ? 'Untuk pengelola villa & properti: bermitra dengan kami'
                    : label}
              </Link>
            ))}
          </div>
          <div>
            <p className="footer-heading">{isId ? 'Lokasi' : 'Locations'}</p>
            <Link to="/bali">Bali</Link>
            <Link to="/jakarta">Jakarta</Link>
            <Link to="/jakarta/south-jakarta">{isId ? 'Jakarta Selatan' : 'South Jakarta'}</Link>
            <Link to="/jakarta/central-jakarta">{isId ? 'Jakarta Pusat' : 'Central Jakarta'}</Link>
            <Link to="/service-areas">{isId ? 'Semua lokasi' : 'All locations'}</Link>
            <Link to="/how-it-works">{isId ? 'Cara kerja' : 'How it works'}</Link>
          </div>
          <div>
            <p className="footer-heading">{isId ? 'Perusahaan' : 'Company'}</p>
            <Link to="/about">{isId ? 'Tentang kami' : 'About'}</Link>
            <Link to="/professional-standards">{isId ? 'Standar profesional' : 'Standards'}</Link>
            <Link to="/partner-terms">{isId ? 'Ketentuan mitra' : 'Partner terms'}</Link>
            <Link to="/team">{isId ? 'Tim' : 'Team'}</Link>
            <Link to="/resources">{isId ? 'Panduan (EN)' : 'Guides'}</Link>
            <Link to="/faq">FAQ</Link>
          </div>
          <div>
            <p className="footer-heading">{isId ? 'Kebijakan' : 'Policies'}</p>
            <Link to="/privacy">{isId ? 'Privasi' : 'Privacy'}</Link>
            <Link to="/terms">{isId ? 'Ketentuan' : 'Terms'}</Link>
            <Link to="/refunds-rescheduling">{isId ? 'Pengembalian dana' : 'Refunds'}</Link>
            <Link to="/safety">{isId ? 'Keselamatan' : 'Safety'}</Link>
            <Link to="/editorial-policy">{isId ? 'Editorial' : 'Editorial policy'}</Link>
          </div>
        </div>
        <div className="shell footer-bottom">
          <p>{isId ? TRAVEL_DISCLAIMER_ID : TRAVEL_DISCLAIMER}</p>
          <PolicySummary lang={isId ? 'id' : 'en'} />
          <p>WhatsApp <a href={waGeneral(isId ? 'id' : 'en')} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsApp('footer')}>{WHATSAPP_DISPLAY}</a>. Email {COMPANY_EMAIL}. {isId ? 'Jangan kirim data kartu, rekening bank, identitas pribadi, atau informasi kesehatan terperinci melalui chat.' : 'Never send payment-card, bank, personal-ID or detailed health information in chat.'}</p>
        </div>
      </footer>
      <WhatsAppFloat />
    </div>
  )
}
