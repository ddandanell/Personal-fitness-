import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { buildContactHref, type ContactParams } from '@/lib/contactHref'

export type ContactCTAProps = ContactParams & {
  className?: string
  children: ReactNode
  onClick?: () => void
}

/**
 * Safe link primitive for all /contact CTAs.
 * Always emits hash-based /contact#... URLs in deterministic parameter order and never emits '?'.
 */
export function ContactCTA({
  city,
  area,
  service,
  programme,
  participants,
  section,
  className,
  children,
  onClick,
}: ContactCTAProps) {
  const to = buildContactHref({ city, area, service, programme, participants, section })
  return (
    <Link to={to} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}
