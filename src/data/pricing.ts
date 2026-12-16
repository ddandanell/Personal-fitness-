/**
 * Public B2C prices: the ONLY place prices live.
 *
 * TODO(owner): fill in each null with a whole-rupiah amount (e.g. 4500000) once the numbers are settled.
 * Set them high enough to leave room for partner commission. Filling a value is a one-line change;
 * every page reads from here. While a value is null the site shows a neutral "Rate on request" label.
 * scripts/check-no-prices.mjs allows exactly the amounts set here and still blocks any other price.
 */
export type PackSize = 3 | 5 | 10

export const PRICING = {
  currency: 'IDR',
  /** Group session: one session at a time, flat price for the whole group. */
  groupSession: {
    maxGuests: 10,
    durationMin: 60,
    price: null as number | null, // TODO(owner): flat price per group session (up to 10 guests)
  },
  /** Personal training packs, per person. Minimum 3 sessions. */
  packs: {
    3: null as number | null, // TODO(owner): 3-session personal pack total
    5: null as number | null, // TODO(owner): 5-session personal pack total
    10: null as number | null, // TODO(owner): 10-session personal pack total
  } satisfies Record<PackSize, number | null>,
} as const

export const PACK_SIZES: PackSize[] = [3, 5, 10]
export const MIN_PERSONAL_SESSIONS = 3

export function formatPrice(value: number | null, lang: 'en' | 'id' = 'en') {
  if (value == null) return lang === 'id' ? 'Tarif atas permintaan' : 'Rate on request'
  return PRICING.currency + ' ' + value.toLocaleString('en-US')
}

/** Every configured amount as it renders, for the release price check. */
export function configuredPriceLabels() {
  return [PRICING.groupSession.price, ...PACK_SIZES.map((size) => PRICING.packs[size])]
    .filter((value): value is number => value != null)
    .map((value) => formatPrice(value))
}
