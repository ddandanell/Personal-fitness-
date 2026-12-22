import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'

type AppIconProps = {
  icon: IconSvgElement
  size?: number
  className?: string
  label?: string
}

/** Stroke Rounded Hugeicons wrapper. Decorative icons stay hidden from assistive tech. */
export function AppIcon({ icon, size = 18, className, label }: AppIconProps) {
  return (
    <HugeiconsIcon
      icon={icon}
      size={size}
      className={className}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
    />
  )
}
