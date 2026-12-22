import * as Accordion from '@radix-ui/react-accordion'
import { ArrowDown01Icon } from '@hugeicons/core-free-icons'
import type { ReactNode } from 'react'
import { AppIcon } from './AppIcon'

export function NavAccordion({
  value,
  onValueChange,
  className,
  children,
}: {
  value: string
  onValueChange: (value: string) => void
  className?: string
  children: ReactNode
}) {
  return (
    <Accordion.Root
      type="single"
      collapsible
      value={value}
      onValueChange={onValueChange}
      className={className}
    >
      {children}
    </Accordion.Root>
  )
}

export function NavAccordionItem({
  value,
  label,
  active = false,
  className,
  triggerClassName,
  contentClassName,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  children,
}: {
  value: string
  label: ReactNode
  active?: boolean
  className?: string
  triggerClassName?: string
  contentClassName?: string
  onMouseEnter?: () => void
  onMouseLeave?: () => void
  onFocus?: () => void
  children: ReactNode
}) {
  return (
    <Accordion.Item
      value={value}
      className={className}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <Accordion.Header asChild>
        <div className="nav-accordion-header">
          <Accordion.Trigger
            className={'nav-accordion-trigger' + (active ? ' nav-active' : '') + (triggerClassName ? ' ' + triggerClassName : '')}
            onFocus={onFocus}
          >
            <span>{label}</span>
            <AppIcon icon={ArrowDown01Icon} size={16} className="nav-accordion-chevron" />
          </Accordion.Trigger>
        </div>
      </Accordion.Header>
      <Accordion.Content forceMount className={'nav-accordion-content' + (contentClassName ? ' ' + contentClassName : '')}>
        <div className="nav-accordion-panel">{children}</div>
      </Accordion.Content>
    </Accordion.Item>
  )
}
