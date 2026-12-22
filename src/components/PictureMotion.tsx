import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** Scroll reveals and inner-frame parallax for homepage photography. */
export function PictureMotion() {
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const frames = gsap.utils.toArray<HTMLElement>('[data-picture]')
    frames.forEach((frame) => {
      const image = frame.querySelector('img')
      gsap.fromTo(
        frame,
        { clipPath: 'inset(12% 8% 12% 8%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
        },
      )
      if (!image) return
      gsap.fromTo(
        image,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })
  }, [])

  return null
}
