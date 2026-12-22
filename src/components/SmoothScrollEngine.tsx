import { useEffect } from 'react'
import { useLocation } from 'react-router'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Client-only Lenis inertial smooth scroll synchronized with GSAP ScrollTrigger.
 * - Safe during Vite SSR prerender (strict window guard).
 * - Respects prefers-reduced-motion (exits early with zero animation).
 * - Lenis runs only on fine-pointer desktop (>= 900px) for buttery wheel inertia
 *   without interfering with native iOS/Android touch scrolling.
 * - Staggered ScrollTrigger reveals animate ONLY elements starting below the fold,
 *   so prerendered HTML and above-the-fold hero content remain immediately visible.
 */
export function SmoothScrollEngine() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (typeof window === 'undefined') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    gsap.registerPlugin(ScrollTrigger)

    const isFineDesktop =
      window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 900

    let lenis: Lenis | null = null
    let tickerFn: ((time: number) => void) | null = null

    if (isFineDesktop) {
      lenis = new Lenis({
        lerp: 0.09,
        smoothWheel: true,
        wheelMultiplier: 0.95,
      })
      lenis.on('scroll', ScrollTrigger.update)
      tickerFn = (time: number) => {
        lenis?.raf(time * 1000)
      }
      gsap.ticker.add(tickerFn)
      gsap.ticker.lagSmoothing(0)
    }

    const ctx = gsap.context(() => {
      const vh = window.innerHeight || 900

      // Single-element reveals (strictly below initial viewport fold)
      const singles = gsap.utils.toArray<HTMLElement>('[data-reveal]')
      singles.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < vh * 0.96) return
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          },
        )
      })

      // Staggered card / step / list reveals (strictly below initial fold)
      const groups = gsap.utils.toArray<HTMLElement>('[data-stagger]')
      groups.forEach((group) => {
        const rect = group.getBoundingClientRect()
        if (rect.top < vh * 0.96) return
        const children = Array.from(group.children) as HTMLElement[]
        if (!children.length) return
        gsap.fromTo(
          children,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.075,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          },
        )
      })
    })

    return () => {
      ctx.revert()
      if (tickerFn) gsap.ticker.remove(tickerFn)
      if (lenis) lenis.destroy()
    }
  }, [pathname])

  return null
}
