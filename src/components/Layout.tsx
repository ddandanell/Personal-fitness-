import { waGeneral } from '@/data/whatsapp'
import { PolicySummary } from './PolicyLines'
import { indexableServices } from '@/data/publicOffer'
import { serviceNameId, TRAVEL_DISCLAIMER, TRAVEL_DISCLAIMER_ID } from '@/data/offerCopy'
import { ArrowUpRight, ChevronDown, Menu, MessageCircle, X } from 'lucide-react'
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

const locationsLinks = [
  { to: '/bali', label: 'Bali', desc: 'Canggu, Seminyak, Ubud, Sanur & Uluwatu' },
  { to: '/jakarta', label: 'Jakarta', desc: 'South & Central Jakarta, SCBD, Senopati, Thamrin & PIK' },
  { to: '/service-areas', label: 'All Service Areas', desc: 'Full Bali and Jakarta coverage directory' },
]

const locationsLinksId = [
  { to: '/bali', label: 'Bali', desc: 'Canggu, Seminyak, Ubud, Sanur & Uluwatu' },
  { to: '/jakarta', label: 'Jakarta', desc: 'Jakarta Selatan & Pusat, SCBD, Senopati, Thamrin & PIK' },
  { to: '/service-areas', label: 'Semua Lokasi', desc: 'Daftar lengkap wilayah Bali dan Jakarta' },
]

const solutionsLinks = [
  { to: '/solutions', label: 'All Solutions', desc: 'For companies & partners across Indonesia' },
  { to: '/solutions/corporate', label: 'Corporate Wellness', desc: 'Regular team sessions in Bali & Jakarta: pilot, then subscription' },
  { to: '/solutions/retreats', label: 'Retreats', desc: 'Coaching team, equipment & on-site coordination' },
  { to: '/solutions/property-managers', label: 'Property Managers', desc: 'Guest sessions at your properties, no work for your team' },
  { to: '/solutions/travel-agencies', label: 'Travel Agencies & DMCs', desc: 'Group & family wellness packages across itineraries' },
  { to: '/solutions/remote-indonesia', label: 'Remote Indonesia', desc: 'Our instructors on yachts, islands & estates' },
]

const solutionsLinksId = [
  { to: '/id/solusi', label: 'Semua Solusi', desc: 'Solusi untuk perusahaan dan mitra di Indonesia' },
  { to: '/id/solusi/perusahaan', label: 'Wellness Perusahaan', desc: 'Sesi tim rutin di Jakarta & Bali: sesi percobaan, lalu langganan' },
  { to: '/id/solusi/retreat', label: 'Retreat', desc: 'Tim instruktur, peralatan & pengaturan di lokasi' },
  { to: '/id/solusi/property-manager', label: 'Pengelola Properti', desc: 'Sesi untuk tamu properti Anda, tanpa pekerjaan bagi tim Anda' },
  { to: '/id/solusi/agen-perjalanan', label: 'Agen Perjalanan & DMC', desc: 'Paket wellness grup & keluarga selama perjalanan' },
  { to: '/id/solusi/remote-indonesia', label: 'Indonesia Terpencil', desc: 'Instruktur kami di yacht, pulau & estate' },
]

const mobileGroupsId = [
  {
    heading: 'Pesan',
    links: [
      ['/id/sesi-grup', 'Sesi grup'],
      ['/id/paket-personal', 'Paket personal'],
      ['/id/harga', 'Harga'],
      ['/id/harga#quote-request', 'Minta penawaran'],
    ],
  },
  {
    heading: 'Solusi',
    links: solutionsLinksId.map((item) => [item.to, item.label]),
  },
  {
    heading: 'Layanan',
    links: [
      ['/services', 'Semua layanan'],
      ['/personal-training', 'Latihan kekuatan privat'],
      ['/private-yoga', 'Yoga privat'],
      ['/mat-pilates', 'Mat Pilates'],
      ['/mobility-coaching', 'Mobilitas'],
      ['/zumba-dance-fitness', 'Zumba & dance fitness'],
    ],
  },
  {
    heading: 'Info',
    links: [
      ['/how-it-works', 'Cara kerja'],
      ['/about', 'Tentang kami'],
      ['/faq', 'FAQ'],
      ['/id/solusi/property-manager', 'Pengelola villa & properti'],
    ],
  },
  {
    heading: 'Lokasi',
    links: [
      ['/service-areas', 'Semua lokasi'],
      ['/bali', 'Bali'],
      ['/jakarta', 'Jakarta'],
      ['/jakarta/south-jakarta', 'Jakarta Selatan'],
      ['/jakarta/central-jakarta', 'Jakarta Pusat'],
    ],
  },
]

const mobileGroups = [
  {
    heading: 'Book',
    links: [
      ['/group-sessions', 'Group sessions'],
      ['/programmes', 'Personal packs'],
      ['/pricing', 'Pricing'],
      ['/contact', 'Contact'],
    ],
  },
  {
    heading: 'Solutions',
    links: [
      ['/solutions', 'All Solutions'],
      ['/solutions/corporate', 'Corporate Wellness'],
      ['/solutions/retreats', 'Retreats'],
      ['/solutions/property-managers', 'Property Managers'],
      ['/solutions/travel-agencies', 'Travel Agencies & DMCs'],
      ['/solutions/remote-indonesia', 'Remote Indonesia'],
    ],
  },
  {
    heading: 'Sessions',
    links: [
      ['/services', 'All Services'],
      ['/personal-training', 'Private Strength Training'],
      ['/private-yoga', 'Private Yoga'],
      ['/mat-pilates', 'Mat Pilates'],
      ['/mobility-coaching', 'Mobility Coaching'],
      ['/zumba-dance-fitness', 'Zumba & Dance Fitness'],
    ],
  },
  {
    heading: 'Plan & Info',
    links: [
      ['/how-it-works', 'How It Works'],
      ['/about', 'About'],
      ['/resources', 'Guides'],
      ['/faq', 'FAQ'],
    ],
  },
  {
    heading: 'Locations',
    links: [
      ['/service-areas', 'All Locations'],
      ['/bali', 'Bali'],
      ['/jakarta', 'Jakarta'],
      ['/jakarta/south-jakarta', 'South Jakarta'],
      ['/jakarta/central-jakarta', 'Central Jakarta'],
      ['/jakarta/kemang', 'Kemang'],
      ['/jakarta/menteng', 'Menteng'],
    ],
  },
]

export default function Layout({ children }: { children?: ReactNode }) {
  const { pathname, search, hash } = useLocation()
  const isId = isIndonesianPath(pathname) || pathname === '/resources/harga-personal-trainer-ke-rumah-jakarta'
  const switchTo = languageSwitchTargets(pathname)
  const quotePath = !isId ? '/contact' : pathname.startsWith('/id/solusi') ? pathname + '#proposal-form'
    : (['/id', '/id/harga', '/id/paket-personal', '/id/sesi-grup'].includes(pathname) ? pathname : '/id/harga') + '#quote-request'
  const isSolutionsActive = isId ? pathname === '/id/solusi' || pathname.startsWith('/id/solusi/') : pathname === '/solutions' || pathname.startsWith('/solutions/')
  const isLocationsActive = pathname === '/bali' || pathname.startsWith('/bali/') || pathname === '/jakarta' || pathname.startsWith('/jakarta/') || pathname === '/service-areas'
  const routeKey = pathname + search
  const [openFor, setOpenFor] = useState<string | null>(null)
  const [solutionsOpenFor, setSolutionsOpenFor] = useState<string | null>(null)
  const [locationsOpenFor, setLocationsOpenFor] = useState<string | null>(null)
  const solutionsRef = useRef<HTMLDivElement>(null)
  const locationsRef = useRef<HTMLDivElement>(null)
  const mobileNavRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const menuOpen = openFor === routeKey
  const solutionsOpen = solutionsOpenFor === routeKey
  const locationsOpen = locationsOpenFor === routeKey

  const closeMenu = () => setOpenFor(null)
  const toggleMenu = () => setOpenFor((current) => current === routeKey ? null : routeKey)
  const closeSolutions = () => setSolutionsOpenFor(null)
  const toggleSolutions = () => setSolutionsOpenFor((current) => current === routeKey ? null : routeKey)
  const closeLocations = () => setLocationsOpenFor(null)
  const toggleLocations = () => setLocationsOpenFor((current) => current === routeKey ? null : routeKey)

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
        setSolutionsOpenFor(null)
        setLocationsOpenFor(null)
      }
    }
    const onPointerDown = (event: MouseEvent) => {
      if (solutionsRef.current && !solutionsRef.current.contains(event.target as Node)) {
        setSolutionsOpenFor(null)
      }
      if (locationsRef.current && !locationsRef.current.contains(event.target as Node)) {
        setLocationsOpenFor(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menuOpen)
    document.body.classList.toggle('menu-open', menuOpen)
    return () => {
      document.documentElement.classList.remove('menu-open')
      document.body.classList.remove('menu-open')
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const root = mobileNavRef.current
    if (!root) return
    const focusable = () => [...root.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')]
    const items = focusable()
    items[0]?.focus()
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
    root.addEventListener('keydown', onKeyDown)
    return () => {
      root.removeEventListener('keydown', onKeyDown)
      menuButtonRef.current?.focus()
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
      <header className="site-header">
        <div className="shell header-main">
          <Link to={isId ? '/id' : '/'} className="brand" aria-label={isId ? 'Beranda PersonalFitness.id' : 'PersonalFitness.id home'}>
            <img src="/brand/personalfitness-mark.png" width="38" height="38" decoding="async" alt="" />
            <span>PersonalFitness<b>.id</b><small>{isId ? 'KEBUGARAN ANDA. TEMPAT ANDA.' : 'YOUR WELLNESS. YOUR PLACE.'}</small></span>
          </Link>
          <nav className="desktop-nav" aria-label={isId ? 'Navigasi utama' : 'Main navigation'}>
            <NavLink to={isId ? '/id/sesi-grup' : '/group-sessions'} className={({ isActive }) => isActive ? 'nav-link nav-active' : 'nav-link'}>
              {isId ? 'Sesi grup' : 'Group sessions'}
            </NavLink>
            <NavLink to={isId ? '/id/paket-personal' : '/programmes'} className={({ isActive }) => isActive ? 'nav-link nav-active' : 'nav-link'}>
              {isId ? 'Paket personal' : 'Personal packs'}
            </NavLink>
            <NavLink to="/services" className={({ isActive }) => isActive ? 'nav-link nav-active' : 'nav-link'}>
              {isId ? 'Layanan (EN)' : 'Services'}
            </NavLink>
            <div
              className={'nav-dropdown' + (locationsOpen ? ' is-open' : '')}
              ref={locationsRef}
              onMouseEnter={() => setLocationsOpenFor(routeKey)}
              onMouseLeave={closeLocations}
            >
              <button
                type="button"
                className={'nav-link nav-dropdown-trigger' + (isLocationsActive ? ' nav-active' : '')}
                aria-expanded={locationsOpen}
                aria-haspopup="true"
                aria-controls="locations-dropdown-menu"
                onClick={toggleLocations}
              >
                <span>{isId ? 'Lokasi' : 'Locations'}</span>
                <ChevronDown size={16} className="nav-dropdown-chevron" aria-hidden="true" />
              </button>
              <div
                id="locations-dropdown-menu"
                className="nav-dropdown-menu"
                role="menu"
                aria-label={isId ? 'Menu lokasi' : 'Locations menu'}
              >
                {(isId ? locationsLinksId : locationsLinks).map((item, idx) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    className={'nav-dropdown-item' + (idx === 0 ? ' nav-dropdown-item--all' : '') + (pathname === item.to ? ' is-current' : '')}
                    onClick={closeLocations}
                  >
                    <strong>{item.label}{isId && !isIndonesianPath(item.to) ? ' (EN)' : ''}</strong>
                    <span>{item.desc}</span>
                  </Link>
                ))}
              </div>
            </div>
            <div
              className={'nav-dropdown' + (solutionsOpen ? ' is-open' : '')}
              ref={solutionsRef}
              onMouseEnter={() => setSolutionsOpenFor(routeKey)}
              onMouseLeave={closeSolutions}
            >
              <button
                type="button"
                className={'nav-link nav-dropdown-trigger' + (isSolutionsActive ? ' nav-active' : '')}
                aria-expanded={solutionsOpen}
                aria-haspopup="true"
                aria-controls="solutions-dropdown-menu"
                onClick={toggleSolutions}
              >
                <span>{isId ? 'Solusi' : 'Solutions'}</span>
                <ChevronDown size={16} className="nav-dropdown-chevron" aria-hidden="true" />
              </button>
              <div
                id="solutions-dropdown-menu"
                className="nav-dropdown-menu"
                role="menu"
                aria-label={isId ? 'Menu solusi' : 'Solutions menu'}
              >
                {(isId ? solutionsLinksId : solutionsLinks).map((item, idx) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    className={'nav-dropdown-item' + (idx === 0 ? ' nav-dropdown-item--all' : '') + (pathname === item.to ? ' is-current' : '')}
                    onClick={closeSolutions}
                  >
                    <strong>{item.label}{isId && !isIndonesianPath(item.to) ? ' (EN)' : ''}</strong>
                    <span>{item.desc}</span>
                  </Link>
                ))}
              </div>
            </div>
            <NavLink to={isId ? '/id/harga' : '/pricing'} className={({ isActive }) => isActive ? 'nav-link nav-active' : 'nav-link'}>
              {isId ? 'Harga' : 'Pricing'}
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link nav-active' : 'nav-link'}>
              {isId ? 'Kontak (EN)' : 'Contact'}
            </NavLink>
          </nav>
          <div className="header-actions">
            <div className="lang-switch" role="group" aria-label={isId ? 'Pilih bahasa' : 'Choose language'}>
              <Link to={switchTo.en} hrefLang="en" lang="en" className={isId ? undefined : 'is-current'} aria-current={isId ? undefined : 'true'} onClick={closeMenu}>EN</Link>
              <span aria-hidden="true">|</span>
              <Link to={switchTo.id} hrefLang="id" lang="id" className={isId ? 'is-current' : undefined} aria-current={isId ? 'true' : undefined} onClick={closeMenu}>ID</Link>
            </div>
            <Link to={quotePath} className="button button-primary header-cta">
              <span className="header-cta-full">{isId ? 'Minta penawaran' : 'Get a Quote'}</span>
              <span className="header-cta-short">{isId ? 'Penawaran' : 'Quote'}</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
            <button
              ref={menuButtonRef}
              className="icon-button mobile-menu-button"
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? (isId ? 'Tutup menu' : 'Close menu') : (isId ? 'Buka menu' : 'Open menu')}
            >
              {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      {menuOpen && (
        <div className="mobile-sheet" role="dialog" aria-modal="true" aria-labelledby="mobile-navigation-title">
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
            {(isId ? mobileGroupsId : mobileGroups).map((group) => (
              <div className="mobile-nav-group" key={group.heading}>
                <p className="footer-heading">{group.heading}</p>
                {group.links.map(([to, label]) => (
                  <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'nav-active' : undefined} onClick={closeMenu}>{label}{isId && !isIndonesianPath(to) ? ' (EN)' : ''}</NavLink>
                ))}
              </div>
            ))}
            <div className="mobile-nav-cta">
              <Link to={quotePath} className="button button-primary" onClick={closeMenu}>{isId ? 'Minta penawaran' : 'Get a Quote'}<ArrowUpRight size={20} aria-hidden="true" /></Link>
              <a className="button button-outline" href={waGeneral(isId ? 'id' : 'en')} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsApp('mobile_menu')}>WhatsApp {WHATSAPP_DISPLAY}</a>
              <a className="button button-outline" href={COMPANY_EMAIL_HREF} onClick={() => trackEvent('email_click', { location: 'mobile_menu' })}>{COMPANY_EMAIL}</a>
            </div>
          </nav>
        </div>
      )}
      <main id="main-content" tabIndex={-1}>
        <Breadcrumbs path={pathname} />
        {children ?? <Outlet />}
        <RelatedLinks path={pathname} />
      </main>
      <footer className="site-footer">
        <div className="shell footer-grid footer-grid-v2">
          <div className="footer-brand">
            <Link to={isId ? '/id' : '/'} className="brand brand-light">
              <img src="/brand/personalfitness-mark.png" width="38" height="38" decoding="async" alt="" />
              <span>PersonalFitness<b>.id</b><small>{isId ? 'KEBUGARAN ANDA. TEMPAT ANDA.' : 'YOUR WELLNESS. YOUR PLACE.'}</small></span>
            </Link>
            <p>{isId ? 'Sesi privat di villa, rumah, atau hotel Anda di Bali dan Jakarta, serta penugasan tim di seluruh Indonesia. Instruktur disebutkan pada kutipan tertulis.' : 'Private training at your villa, home, or hotel in Bali and Jakarta, plus team and partner programmes across Indonesia. Your instructor is named on the written quote.'}</p>
            <p className="footer-detail"><a href={COMPANY_EMAIL_HREF} onClick={() => trackEvent('email_click', { location: 'footer' })}>{COMPANY_EMAIL}</a></p>
            {partner.INSTAGRAM_URL && <p className="footer-detail"><a href={partner.INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a></p>}
            <p className="footer-detail"><Link to={switchTo.id} hrefLang="id">Bahasa Indonesia</Link> · <Link to={switchTo.en} hrefLang="en">English</Link></p>
            <Link to={quotePath} className="text-link">{isId ? 'Minta kutipan tertulis' : 'Get a quote'}<ArrowUpRight size={16} aria-hidden="true" /></Link>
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
      {pathname !== '/partners/menu' && <div className="mobile-cta-bar">
        <Link to={quotePath} className="button button-primary">
          {isId ? 'Minta penawaran' : 'Get a Quote'}
          <ArrowUpRight size={20} aria-hidden="true" />
        </Link>
        <a
          className="button button-outline"
          href={waGeneral(isId ? 'id' : 'en')}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsApp('mobile_sticky')}
          aria-label={isId ? `Chat WhatsApp di ${WHATSAPP_DISPLAY}` : `Chat on WhatsApp at ${WHATSAPP_DISPLAY}`}
        >
          <MessageCircle size={20} aria-hidden="true" />
          WhatsApp
        </a>
      </div>}
    </div>
  )
}
