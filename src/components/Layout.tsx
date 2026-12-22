import { waGeneral } from '@/data/whatsapp'
import { PolicySummary } from './PolicyLines'
import { indexableServices } from '@/data/publicOffer'
import { serviceNameId, TRAVEL_DISCLAIMER, TRAVEL_DISCLAIMER_ID } from '@/data/offerCopy'
import { ArrowUpRight01Icon, Briefcase01Icon, Clock01Icon, File01Icon, Location01Icon, Menu01Icon, Cancel01Icon, WhatsappIcon, Yoga01Icon } from '@hugeicons/core-free-icons'
import { AppIcon } from './AppIcon'
import { EntranceLoader } from './EntranceLoader'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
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
import { groupIsActive, navGroupsFor } from '@/data/navGroups'
import { solutionsLinks, solutionsLinksId } from '@/data/navSolutions'
import { NavAccordion, NavAccordionItem } from './NavAccordion'
import { LanguageCorner } from './LanguageCorner'
import { SmoothScrollEngine } from './SmoothScrollEngine'

export default function Layout({ children }: { children?: ReactNode }) {
  const { pathname, search, hash } = useLocation()
  const isId = isIndonesianPath(pathname) || pathname === '/resources/harga-personal-trainer-ke-rumah-jakarta'
  const switchTo = languageSwitchTargets(pathname)
  const quotePath = !isId ? '/contact' : pathname.startsWith('/id/solusi') ? pathname + '#proposal-form' : '/id/kontak'
  const navGroups = navGroupsFor(isId)
  const routeKey = pathname + search
  const [openFor, setOpenFor] = useState<string | null>(null)
  const [desktopGroup, setDesktopGroup] = useState('')
  const [mobileGroup, setMobileGroup] = useState('')
  const [headerScrolled, setHeaderScrolled] = useState(false)
  const desktopNavRef = useRef<HTMLElement>(null)
  const mobileNavRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const hoverCloseTimer = useRef<number | null>(null)

  const clearHoverClose = () => {
    if (hoverCloseTimer.current != null) {
      window.clearTimeout(hoverCloseTimer.current)
      hoverCloseTimer.current = null
    }
  }
  const openDesktopGroup = (heading: string) => {
    clearHoverClose()
    setDesktopGroup(heading)
  }
  const scheduleDesktopClose = () => {
    clearHoverClose()
    hoverCloseTimer.current = window.setTimeout(() => setDesktopGroup(''), 180)
  }

  const menuOpen = openFor === routeKey

  const closeMenu = () => {
    setOpenFor(null)
    setMobileGroup('')
  }
  const toggleMenu = () => setOpenFor((current) => current === routeKey ? null : routeKey)
  const homePath = isId ? '/id' : '/'
  const homeLabel = isId ? 'Beranda PersonalFitness.id' : 'PersonalFitness.id home'
  const navIcon = (heading: string) => {
    if (/session|layanan|sesi/i.test(heading)) return Yoga01Icon
    if (/location|lokasi/i.test(heading)) return Location01Icon
    if (/solution|solusi/i.test(heading)) return Briefcase01Icon
    if (/book|pesan/i.test(heading)) return File01Icon
    return Clock01Icon
  }
  const goHome = (event: { preventDefault: () => void }) => {
    closeMenu()
    setDesktopGroup('')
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
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenFor(null)
        setDesktopGroup('')
        setMobileGroup('')
        clearHoverClose()
      }
    }
    const onPointerDown = (event: MouseEvent) => {
      if (desktopNavRef.current && !desktopNavRef.current.contains(event.target as Node)) {
        setDesktopGroup('')
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
      clearHoverClose()
    }
  }, [])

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

  useEffect(() => {
    setDesktopGroup('')
    setMobileGroup('')
  }, [routeKey])

  useEffect(() => {
    if (!menuOpen) return
    const root = mobileNavRef.current
    const header = document.querySelector<HTMLElement>('.site-header')
    if (!root || !header) return
    const isShown = (el: HTMLElement) => el.getClientRects().length > 0
    const focusable = () => {
      const headerItems = [...header.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter(isShown)
      const drawerItems = [...root.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((el) => isShown(el) && !el.closest('.nav-accordion-content[data-state="closed"]'))
      return [...headerItems, ...drawerItems]
    }
    const items = focusable()
    items.find((el) => root.contains(el))?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const list = focusable()
      if (!list.length) return
      const first = list[0]
      const last = list[list.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    const menuButton = menuButtonRef.current
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      menuButton?.focus()
    }
  }, [menuOpen])

  return (
    <div className={'app-shell' + (menuOpen ? ' is-menu-open' : '')}>
      <a
        href={pathname === '/contact' ? '/contact#main-content' : '#main-content'}
        className="skip-link"
        onClick={(event) => {
          const target = document.getElementById('main-content')
          if (target) {
            event.preventDefault()
            target.scrollIntoView({ behavior: 'smooth' })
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
          <Link to={homePath} className="brand" aria-label={homeLabel} onClick={goHome}>
            <img src="/brand/personalfitness-mark.png" width="38" height="38" decoding="async" alt="" />
            <span>PersonalFitness<b>.id</b><small>{isId ? 'KEBUGARAN ANDA. TEMPAT ANDA.' : 'YOUR WELLNESS. YOUR PLACE.'}</small></span>
          </Link>
          <nav
            ref={desktopNavRef}
            className="desktop-nav"
            aria-label={isId ? 'Navigasi utama' : 'Main navigation'}
            onMouseLeave={scheduleDesktopClose}
          >
            <NavAccordion value={desktopGroup} onValueChange={setDesktopGroup} className="desktop-nav-accordion">
              {navGroups.map((group) => (
                <NavAccordionItem
                  key={group.heading}
                  value={group.heading}
                  label={<><AppIcon icon={navIcon(group.heading)} size={15} />{group.heading}</>}
                  active={groupIsActive(group, pathname)}
                  className="nav-dropdown"
                  triggerClassName="nav-link nav-dropdown-trigger"
                  contentClassName="nav-dropdown-menu"
                  onMouseEnter={() => openDesktopGroup(group.heading)}
                  onFocus={() => openDesktopGroup(group.heading)}
                >
                  {group.links.map(([to, label], idx) => (
                    <Link
                      key={to}
                      to={to}
                      className={'nav-dropdown-item' + (idx === 0 ? ' nav-dropdown-item--all' : '') + (pathname === to.split('#')[0] ? ' is-current' : '')}
                      onClick={() => setDesktopGroup('')}
                    >
                      <strong>{label}{isId && !isIndonesianPath(to) ? ' (EN)' : ''}</strong>
                    </Link>
                  ))}
                </NavAccordionItem>
              ))}
            </NavAccordion>
          </nav>
          <div className="header-actions">
            <p className="header-hours">
              <AppIcon icon={Clock01Icon} size={15} />
              <span>08:00–20:00 WITA</span>
            </p>
            <LanguageCorner isId={isId} switchTo={switchTo} menuOpen={menuOpen} onNavigate={closeMenu} />
            <a className="header-whatsapp" href={waGeneral(isId ? 'id' : 'en')} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsApp('header')} aria-label="WhatsApp">
              <AppIcon icon={WhatsappIcon} size={18} />
            </a>
            <Link to={quotePath} className="button button-primary header-cta">
              <span className="header-cta-full">{isId ? 'Minta penawaran' : 'Get a Quote'}</span>
              <span className="header-cta-short">{isId ? 'Penawaran' : 'Quote'}</span>
              <AppIcon icon={ArrowUpRight01Icon} size={18} />
            </Link>
            <button
              ref={menuButtonRef}
              className="icon-button mobile-menu-button"
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? (isId ? 'Tutup menu' : 'Close menu') : (isId ? 'Buka menu' : 'Open menu')}
            >
              {menuOpen ? <AppIcon icon={Cancel01Icon} size={22} /> : <AppIcon icon={Menu01Icon} size={22} />}
            </button>
          </div>
        </div>
      </header>
      <div className={'mobile-sheet' + (menuOpen ? ' is-open' : '')} role="dialog" aria-modal={menuOpen ? true : undefined} aria-labelledby="mobile-navigation-title" hidden={!menuOpen}>
          <button className="mobile-sheet-backdrop" type="button" aria-label={isId ? 'Tutup menu' : 'Close menu'} onClick={closeMenu} />
          <nav ref={mobileNavRef} id="mobile-navigation" className="mobile-nav" aria-label={isId ? 'Navigasi seluler' : 'Mobile navigation'}>
            <div className="mobile-nav-head">
              <p className="eyebrow" id="mobile-navigation-title">Menu</p>
              <div className="lang-switch" role="group" aria-label={isId ? 'Pilih bahasa' : 'Choose language'}>
                <Link to={switchTo.en} hrefLang="en" lang="en" className={isId ? undefined : 'is-current'} aria-current={isId ? undefined : 'true'} onClick={closeMenu}>EN</Link>
                <span aria-hidden="true">|</span>
                <Link to={switchTo.id} hrefLang="id" lang="id" className={isId ? 'is-current' : undefined} aria-current={isId ? 'true' : undefined} onClick={closeMenu}>ID</Link>
              </div>
            </div>
            <NavAccordion value={mobileGroup} onValueChange={setMobileGroup} className="mobile-nav-accordion">
              {navGroups.map((group) => (
                group.links.length === 1 ? (
                  <NavLink key={group.links[0][0]} to={group.links[0][0]} className={({ isActive }) => 'mobile-nav-plain' + (isActive ? ' nav-active' : '')} onClick={closeMenu}>
                    <AppIcon icon={navIcon(group.heading)} size={16} />
                    {group.links[0][1]}{isId && !isIndonesianPath(group.links[0][0]) ? ' (EN)' : ''}
                  </NavLink>
                ) : (
                  <NavAccordionItem
                    key={group.heading}
                    value={group.heading}
                    label={<><AppIcon icon={navIcon(group.heading)} size={16} />{group.heading}</>}
                    active={group.links.some(([to]) => pathname === to || pathname.startsWith(to + '/'))}
                    className="mobile-nav-group"
                  >
                    {group.links.map(([to, label]) => (
                      <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'nav-active' : undefined} onClick={closeMenu}>{label}{isId && !isIndonesianPath(to) ? ' (EN)' : ''}</NavLink>
                    ))}
                  </NavAccordionItem>
                )
              ))}
            </NavAccordion>
            <div className="mobile-nav-cta">
              <p className="header-hours header-hours--menu"><AppIcon icon={Clock01Icon} size={15} /><span>08:00–20:00 WITA</span></p>
              <Link to={quotePath} className="button button-primary" onClick={closeMenu}>{isId ? 'Minta penawaran' : 'Get a Quote'}<AppIcon icon={ArrowUpRight01Icon} size={18} /></Link>
              <a className="button button-outline" href={waGeneral(isId ? 'id' : 'en')} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsApp('mobile_menu')}><AppIcon icon={WhatsappIcon} size={16} />WhatsApp {WHATSAPP_DISPLAY}</a>
              <a className="button button-outline" href={COMPANY_EMAIL_HREF} onClick={() => trackEvent('email_click', { location: 'mobile_menu' })}>{COMPANY_EMAIL}</a>
            </div>
          </nav>
        </div>
      <main id="main-content" tabIndex={-1}>
        <Breadcrumbs path={pathname} />
        {children ?? <Outlet />}
        <RelatedLinks path={pathname} />
      </main>
      <footer className="site-footer">
        <div className="shell footer-grid footer-grid-v2">
          <div className="footer-brand">
            <Link to={homePath} className="brand brand-light" aria-label={homeLabel} onClick={goHome}>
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
            {(isId ? solutionsLinksId : solutionsLinks).map(({ to, label }) => (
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
