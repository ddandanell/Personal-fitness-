import { useRef, type ReactNode } from 'react'

type MagneticButtonProps = {
  children: ReactNode
  className?: string
  strength?: number
}

/**
 * Subtle magnetic cursor attraction (GPU transform only, max +/-6px default).
 * Automatically inert on coarse/touch pointers and prefers-reduced-motion.
 */
export function MagneticButton({ children, className = '', strength = 6 }: MagneticButtonProps) {
  const ref = useRef<HTMLSpanElement>(null)

  const handleMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2 * strength
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2 * strength
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
  }

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate3d(0, 0, 0)'
  }

  return (
    <span
      ref={ref}
      className={'pf-magnetic' + (className ? ` ${className}` : '')}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </span>
  )
}
