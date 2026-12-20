import { PHOTO_CAPTION, PHOTO_CAPTION_ID } from '@/data/offerCopy'
import { ArrowUpRight, Check, Copy, LoaderCircle } from 'lucide-react'
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { pageImage, responsiveSource } from './EditorialPhoto'
import { introParts, seoOverride } from '@/data/seoOverrides'

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{children}</p>
}

export function PageIntro({ eyebrow, title, description, children }: {
  eyebrow: string
  title: string
  description: string
  children?: ReactNode
}) {
  const { pathname } = useLocation()
  const override = seoOverride(pathname)
  const photo = pageImage(pathname)
  const caption = pathname.startsWith('/id') || pathname === '/resources/harga-personal-trainer-ke-rumah-jakarta' ? PHOTO_CAPTION_ID : PHOTO_CAPTION
  return (
    <section className={'page-intro' + (photo ? ' page-intro--media' : '')}>
      <div className={'shell page-intro-grid' + (photo ? ' page-intro-grid--media' : '')}>
        <div className="page-intro-main">
          <div className="page-intro-heading"><Eyebrow>{eyebrow}</Eyebrow><h1>{override?.h1 || title}</h1></div>
          <div className="page-intro-copy"><p>{override?.intro ? <IntroText text={override.intro} /> : description}</p>{children}</div>
        </div>
        {photo && (
          <figure className="page-intro-media">
            <img src={photo.src} srcSet={responsiveSource(photo.src)} sizes="(max-width: 900px) 92vw, 42vw" alt={photo.alt} width={photo.width} height={photo.height} loading="eager" decoding="async" fetchPriority="high" />
            <figcaption className="photo-policy-caption">{caption}</figcaption>
          </figure>
        )}
      </div>
    </section>
  )
}

export function SectionTitle({ eyebrow, title, copy, action }: {
  eyebrow?: string
  title: string
  copy?: string
  action?: ReactNode
}) {
  return (
    <div className="section-title">
      <div>{eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}<h2>{title}</h2>{copy && <p>{copy}</p>}</div>
      {action && <div className="section-action">{action}</div>}
    </div>
  )
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link className="text-link" to={to}>{children}<ArrowUpRight size={16} aria-hidden="true" /></Link>
}

export function Loading({ label = 'Opening page…' }: { label?: string }) {
  return <div className="loading-state" role="status"><LoaderCircle className="spin" size={22} /><p>{label}</p></div>
}

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return <label className="field"><span>{label}</span>{children}{hint && <small>{hint}</small>}</label>
}

export function CopyButton({ value, label = 'Copy' }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const area = document.createElement('textarea')
      area.value = value
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      area.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }
  return <button type="button" className="button button-outline" onClick={copy}>{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Copied' : label}</button>
}

export function ParallaxImage({ src, alt, caption, eager = false, className = '' }: {
  src: string
  alt: string
  caption?: string
  eager?: boolean
  className?: string
}) {
  const isId = useLocation().pathname.startsWith('/id')
  const frame = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (eager) return
    const node = frame.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let queued = false
    let armed = false
    const update = () => {
      if (!armed) return
      const rect = node.getBoundingClientRect()
      const distance = window.innerHeight / 2 - (rect.top + rect.height / 2)
      const progress = Math.max(-1, Math.min(1, distance / (window.innerHeight + rect.height)))
      node.style.setProperty('--parallax-y', `${progress * 30}px`)
      queued = false
    }
    const onScroll = () => {
      armed = true
      if (!queued) {
        queued = true
        window.requestAnimationFrame(update)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [eager])

  return (
    <figure className={`session-figure ${className}`}>
      <div className="session-image" ref={frame}>
        <img src={src} srcSet={responsiveSource(src)} alt={alt} width={responsiveSource(src) ? 1440 : 880} height={responsiveSource(src) ? 960 : 968} sizes={eager ? '(max-width: 700px) 92vw, 42vw' : '(max-width: 700px) 92vw, 50vw'} loading={eager ? 'eager' : 'lazy'} decoding={eager ? 'sync' : 'async'} fetchPriority={eager ? 'high' : 'auto'} />
      </div>
      <figcaption className="photo-policy-caption">{caption && <span>{caption}<br /></span>}{isId ? PHOTO_CAPTION_ID : PHOTO_CAPTION}</figcaption>
    </figure>
  )
}

/** Renders rewrite intro copy, turning [anchor](/path) into internal links. */
export function IntroText({ text }: { text: string }) {
  return <>{introParts(text).map((part, index) => part.to ? <Link key={index} to={part.to}>{part.text}</Link> : <Fragment key={index}>{part.text}</Fragment>)}</>
}
