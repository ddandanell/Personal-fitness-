import { ArrowUpRight, Check, MapPin, ShieldCheck, Users } from 'lucide-react'
import { useState } from 'react'
import { ContactCTA } from '@/components/ContactCTA'
import { allowsGroup, publicServices } from '@/data/publicOffer'
import { PACK_SIZES, PRICING, formatPrice, packTotal, tierForService, type PackSize } from '@/data/pricing'
import type { City } from '@/data/catalog'

type FormatMode = 'pack' | 'group'

export type InteractiveSessionPlannerProps = {
  defaultCity?: City
  defaultArea?: string
  defaultService?: string
  heading?: string
  subheading?: string
  id?: string
  /** Pricing page uses neutral wording without "on request". */
  neutralTravelWording?: boolean
}

/**
 * Interactive Session & Pack Selector implementing the lightweight state machine
 * defined in design/exode/session-planner-card.exode (native text/surfaces, boolean
 * active/hover states, GPU transform & opacity transitions only, zero effects).
 *
 * Price safety: displays ONLY exact configured retail values imported from src/data/pricing.ts.
 * Never computes unconfigured combined sums (e.g., packTotal + pair fee).
 */
export function InteractiveSessionPlanner({
  defaultCity = 'Bali',
  defaultArea = '',
  defaultService = 'personal-training',
  heading = 'Build your written quote preview.',
  subheading = 'Choose your city, discipline and format to see exact published rates and open a pre-filled enquiry.',
  id = 'session-planner',
  neutralTravelWording = false,
}: InteractiveSessionPlannerProps) {
  const selectableServices = publicServices.filter((s) => tierForService(s.slug) !== null)
  const initialService = selectableServices.some((s) => s.slug === defaultService)
    ? defaultService
    : (selectableServices[0]?.slug ?? 'personal-training')

  const [city, setCity] = useState<City>(defaultCity)
  const [serviceSlug, setServiceSlug] = useState<string>(initialService)
  const [mode, setMode] = useState<FormatMode>('pack')
  const [packSize, setPackSize] = useState<PackSize>(5)
  const [isPair, setIsPair] = useState<boolean>(false)
  const [groupTierIdx, setGroupTierIdx] = useState<0 | 1>(0)

  const selectedService = selectableServices.find((s) => s.slug === serviceSlug) ?? selectableServices[0]
  const canGroup = selectedService ? allowsGroup(selectedService.slug) : false
  const effectiveMode: FormatMode = canGroup ? mode : 'pack'
  const tierId = selectedService ? tierForService(selectedService.slug) : null
  const tier = tierId ? PRICING.tiers[tierId] : null
  const groupTier = PRICING.groupSession.tiers[groupTierIdx]

  const programmeParam = effectiveMode === 'group' ? 'group' : `pack-${packSize}`
  const participantsParam =
    effectiveMode === 'group'
      ? (groupTierIdx === 0 ? '3-5' : '6-10')
      : (isPair ? '2' : '1')

  const travelNote =
    city === 'Bali'
      ? (neutralTravelWording ? 'Travel is included across Canggu, Seminyak, Sanur and Ubud. For other areas, send your address and we confirm travel in your written quote.' : 'Travel is included across Canggu, Seminyak, Sanur and Ubud. Other areas on request.')
      : (neutralTravelWording ? 'Travel is included in South and Central Jakarta. For North, West and East Jakarta, send your address and we confirm instructor availability.' : 'Travel is included in South and Central Jakarta. North, West and East Jakarta are on request.')

  const activeArea = city === defaultCity ? defaultArea : ''
  const activeAreaLabel = activeArea
    ? activeArea.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
    : ''

  return (
    <section className="pf-planner" id={id} aria-labelledby={`${id}-title`}>
      <div className="pf-planner-header">
        <div>
          <p className="eyebrow">Interactive Quote Builder</p>
          <h2 id={`${id}-title`}>{heading}</h2>
          <p className="pf-planner-sub">{subheading}</p>
        </div>
        <span className="pf-planner-badge">
          <ShieldCheck size={15} aria-hidden="true" />
          60-min sessions · Written quote first
        </span>
      </div>

      <div className="pf-planner-grid">
        <div className="pf-planner-controls">
          {/* City */}
          <div className="pf-planner-group" role="radiogroup" aria-label="Choose city">
            <p className="pf-planner-label">
              <MapPin size={14} aria-hidden="true" />
              1. City
            </p>
            <div className="pf-chip-row">
              {(['Bali', 'Jakarta'] as City[]).map((c) => {
                const active = city === c
                return (
                  <button
                    key={c}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className={'pf-chip' + (active ? ' is-active' : '')}
                    onClick={() => setCity(c)}
                  >
                    {c}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Discipline */}
          <div className="pf-planner-group" role="radiogroup" aria-label="Choose session type">
            <p className="pf-planner-label">2. Discipline</p>
            <div className="pf-chip-row">
              {selectableServices.map((item) => {
                const active = item.slug === serviceSlug
                return (
                  <button
                    key={item.slug}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className={'pf-chip' + (active ? ' is-active' : '')}
                    onClick={() => {
                      setServiceSlug(item.slug)
                      if (!allowsGroup(item.slug)) setMode('pack')
                      if (item.slug === 'boxing-fitness') setIsPair(false)
                    }}
                  >
                    {item.title}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Format */}
          <div className="pf-planner-group" role="radiogroup" aria-label="Choose booking format">
            <p className="pf-planner-label">
              <Users size={14} aria-hidden="true" />
              3. Format &amp; group size
            </p>
            <div className="pf-chip-row">
              <button
                type="button"
                role="radio"
                aria-checked={effectiveMode === 'pack'}
                className={'pf-chip' + (effectiveMode === 'pack' ? ' is-active' : '')}
                onClick={() => setMode('pack')}
              >
                Personal pack (1–2 people)
              </button>
              {canGroup && (
                <button
                  type="button"
                  role="radio"
                  aria-checked={effectiveMode === 'group'}
                  className={'pf-chip' + (effectiveMode === 'group' ? ' is-active' : '')}
                  onClick={() => setMode('group')}
                >
                  Group session (3–10 people)
                </button>
              )}
            </div>

            {effectiveMode === 'pack' ? (
              <div className="pf-pack-grid" role="radiogroup" aria-label="Select pack size">
                {PACK_SIZES.map((size) => {
                  const active = packSize === size
                  const badge = PRICING.badges[size]?.en
                  return (
                    <button
                      key={size}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={'pf-pack-card' + (active ? ' is-active' : '')}
                      onClick={() => setPackSize(size)}
                    >
                      <span className="pf-pack-indicator" aria-hidden="true" />
                      <div className="pf-pack-top">
                        <strong>{size} sessions</strong>
                        {badge && <span className="pf-pack-tag">{badge}</span>}
                      </div>
                      {tier && (
                        <>
                          <span className="pf-pack-rate">{formatPrice(tier.perSession[size])} / session</span>
                          <span className="pf-pack-total">Total {formatPrice(packTotal(tierId!, size))}</span>
                        </>
                      )}
                    </button>
                  )
                })}
              </div>
            ) : (
              <div className="pf-pack-grid pf-pack-grid--two" role="radiogroup" aria-label="Select group size">
                {PRICING.groupSession.tiers.map((gt, idx) => {
                  const active = groupTierIdx === idx
                  return (
                    <button
                      key={gt.label}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={'pf-pack-card' + (active ? ' is-active' : '')}
                      onClick={() => setGroupTierIdx(idx as 0 | 1)}
                    >
                      <span className="pf-pack-indicator" aria-hidden="true" />
                      <div className="pf-pack-top">
                        <strong>{gt.label}</strong>
                        <span className="pf-pack-tag">Flat rate</span>
                      </div>
                      <span className="pf-pack-rate">{formatPrice(gt.price)}</span>
                      <span className="pf-pack-total">60 min · whole group</span>
                    </button>
                  )
                })}
              </div>
            )}

            {effectiveMode === 'pack' && selectedService?.slug !== 'boxing-fitness' && (
              <div className="pf-pair-toggle">
                <button
                  type="button"
                  role="switch"
                  aria-checked={isPair}
                  className={'pf-chip pf-chip--pair' + (isPair ? ' is-active' : '')}
                  onClick={() => setIsPair((prev) => !prev)}
                >
                  <Check size={14} aria-hidden="true" />
                  {isPair ? 'Training as a pair (2 adults)' : 'Add a second person (+ ' + formatPrice(PRICING.secondPersonPerSession) + ' / session)'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Summary card */}
        <aside className="pf-planner-summary" aria-live="polite">
          <p className="eyebrow">Your Selection</p>
          <h3>{selectedService?.title} in {activeAreaLabel ? `${activeAreaLabel}, ${city}` : city}</h3>
          <p className="pf-summary-format">
            {effectiveMode === 'group'
              ? `Group session · ${groupTier.label} · 60 min`
              : `${packSize}-session personal pack · ${isPair ? '2 adults' : '1 adult'} · 60 min`}
          </p>

          <div className="pf-summary-price">
            {effectiveMode === 'group' ? (
              <>
                <span className="pf-summary-amount">{formatPrice(groupTier.price)}</span>
                <span className="pf-summary-caption">Flat price for the whole group (60 min)</span>
              </>
            ) : tier && tierId ? (
              <>
                <span className="pf-summary-amount">{formatPrice(packTotal(tierId, packSize))}</span>
                <span className="pf-summary-caption">
                  Base pack total ({formatPrice(tier.perSession[packSize])} per session for 1 person)
                </span>
                {isPair && (
                  <span className="pf-summary-pair-note">
                    Second person adds {formatPrice(PRICING.secondPersonPerSession)} per session — exact combined total confirmed on your written quote.
                  </span>
                )}
              </>
            ) : null}
          </div>

          <ul className="pf-summary-facts">
            <li><Check size={15} aria-hidden="true" />{travelNote}</li>
            <li><Check size={15} aria-hidden="true" />Named instructor confirmed on the written quote before payment.</li>
            <li><Check size={15} aria-hidden="true" />Free rescheduling up to 24 hours before your session, if supply allows.</li>
          </ul>

          <ContactCTA
            city={city}
            area={activeArea || undefined}
            service={selectedService?.slug}
            programme={programmeParam}
            participants={participantsParam}
            className="button button-primary pf-summary-cta"
          >
            Request this written quote
            <ArrowUpRight size={17} aria-hidden="true" />
          </ContactCTA>
          <p className="pf-summary-micro">No payment required to request availability. Replies 08:00–20:00 Bali time.</p>
        </aside>
      </div>
    </section>
  )
}
