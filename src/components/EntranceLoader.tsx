import { useEffect, useState } from 'react'

const STORAGE_KEY = 'pf-entrance-seen'

function shouldSkipLoader() {
  if (typeof window === 'undefined') return true
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
  if (/bot|crawl|spider|slurp|bingpreview|facebookexternalhit/i.test(navigator.userAgent)) return true
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

/** First-visit split curtain. Content stays in the document for crawlers and repeat visits. */
export function EntranceLoader() {
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)
  const [opening, setOpening] = useState(false)

  useEffect(() => {
    if (shouldSkipLoader()) {
      document.documentElement.classList.remove('pf-entrance-pending')
      return
    }
    setVisible(true)
    const started = performance.now()
    const duration = 1000
    let frame = 0
    const tick = (now: number) => {
      const ratio = Math.min(1, (now - started) / duration)
      setProgress(Math.round(ratio * 100))
      if (ratio < 1) {
        frame = window.requestAnimationFrame(tick)
        return
      }
      setOpening(true)
      window.setTimeout(() => {
        try {
          sessionStorage.setItem(STORAGE_KEY, '1')
        } catch {
          /* Repeat visits can show the curtain again if storage is blocked. */
        }
        document.documentElement.classList.remove('pf-entrance-pending')
        setVisible(false)
      }, 420)
    }
    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [])

  if (!visible) return null

  const label = String(progress).padStart(2, '0')
  return (
    <div className={'entrance-loader' + (opening ? ' is-opening' : '')} role="status" aria-live="polite" aria-label="Opening PersonalFitness.id">
      <div className="entrance-loader-panel entrance-loader-panel--left" />
      <div className="entrance-loader-panel entrance-loader-panel--right" />
      <div className="entrance-loader-mark">
        <p className="entrance-loader-brand">PersonalFitness.id</p>
        <p className="entrance-loader-tag">YOUR WELLNESS</p>
        <span className="entrance-loader-bar" aria-hidden="true" />
        <p className="entrance-loader-count">{label} — 100%</p>
      </div>
    </div>
  )
}
