import { useEffect, useRef } from 'react'

type HeroAmbientLayerProps = {
  /** Optional Unicorn Studio WebGL project ID. When supplied, renders the embed container. */
  unicornProjectId?: string
}

/**
 * Layered cinematic hero backdrop:
 * - Ready for a Unicorn Studio WebGL embed (`unicornProjectId`).
 * - Default lightweight fallback renders a warm-pine & bronze atmospheric light sheen
 *   plus subtle architectural film grain and desktop mouse-reactive parallax (--mx / --my).
 * - Zero layout shift, GPU-only transforms, disabled on touch & prefers-reduced-motion.
 */
export function HeroAmbientLayer({ unicornProjectId }: HeroAmbientLayerProps) {
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const host = layerRef.current?.parentElement
    if (!host) return

    let raf = 0
    let targetX = 0
    let targetY = 0

    const commit = () => {
      raf = 0
      host.style.setProperty('--mx', targetX.toFixed(2))
      host.style.setProperty('--my', targetY.toFixed(2))
    }

    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      if (!raf) raf = window.requestAnimationFrame(commit)
    }

    const onLeave = () => {
      targetX = 0
      targetY = 0
      if (!raf) raf = window.requestAnimationFrame(commit)
    }

    host.addEventListener('pointermove', onMove, { passive: true })
    host.addEventListener('pointerleave', onLeave, { passive: true })
    return () => {
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={layerRef} className="pf-hero-ambient" aria-hidden="true">
      {unicornProjectId ? (
        <div className="pf-unicorn-slot" data-us-project={unicornProjectId} />
      ) : (
        <>
          <div className="pf-hero-sheen pf-hero-sheen--pine" />
          <div className="pf-hero-sheen pf-hero-sheen--bronze" />
        </>
      )}
      <div className="pf-hero-grain" />
    </div>
  )
}
