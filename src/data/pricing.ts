/**
 * Public B2C prices: the ONLY place prices live. Approved by the owner on 2026-12-16.
 * Personal training packs: max 2 people, priced per session; pack total = per session x sessions.
 * Second person: +Rp 250.000 per session. 3+ people = group session.
 * Group sessions: 60 min, flat per session for the whole group.
 * B2B (corporate, stay-in/remote, property managers, travel agencies): no public prices, custom quote only.
 * scripts/check-no-prices.mjs allows exactly these amounts and blocks any other price.
 */
export type PackSize = 3 | 5 | 10
export type TierId = 1 | 2 | 3

export const PRICING = {
  currency: 'IDR',
  groupSession: {
    maxGuests: 10,
    durationMin: 60,
    tiers: [
      { label: '3–5 people', labelId: '3–5 orang', price: 1800000 },
      { label: '6–10 people', labelId: '6–10 orang', price: 2800000 },
    ],
    largerGroups: 'More than 10 people: on request',
    largerGroupsId: 'Lebih dari 10 orang: atas permintaan',
  },
  secondPersonPerSession: 250000,
  maxPackPeople: 2,
  tiers: {
    1: {
      name: 'Tier 1',
      services: ['private-yoga', 'guided-meditation', 'zumba-dance-fitness'],
      label: 'Yoga, Guided Meditation, Zumba & Dance Fitness',
      labelId: 'Yoga, Meditasi Terpandu, Zumba & Dance Fitness',
      perSession: { 3: 1300000, 5: 1200000, 10: 1100000 } as Record<PackSize, number>,
    },
    2: {
      name: 'Tier 2',
      services: ['personal-training', 'mobility-coaching'],
      label: 'Private Strength Training, Mobility & Assisted Stretching',
      labelId: 'Latihan Kekuatan Privat, Mobilitas & Peregangan Berbantu',
      perSession: { 3: 1400000, 5: 1300000, 10: 1200000 } as Record<PackSize, number>,
    },
    3: {
      name: 'Tier 3',
      services: ['mat-pilates', 'boxing-fitness'],
      label: 'Mat Pilates, Boxing Fitness',
      labelId: 'Mat Pilates, Kebugaran Tinju',
      perSession: { 3: 1500000, 5: 1400000, 10: 1300000 } as Record<PackSize, number>,
    },
  } satisfies Record<TierId, unknown>,
  badges: {
    5: { en: 'Most popular', id: 'Paling populer' },
    10: { en: 'Best value', id: 'Paling hemat' },
  } as Partial<Record<PackSize, { en: string; id: string }>>,
} as const

export const PACK_SIZES: PackSize[] = [3, 5, 10]
export const TIER_IDS: TierId[] = [1, 2, 3]
export const MIN_PERSONAL_SESSIONS = 3

export function tierForService(slug: string): TierId | null {
  for (const id of TIER_IDS) if ((PRICING.tiers[id].services as readonly string[]).includes(slug)) return id
  return null
}

export function packTotal(tier: TierId, size: PackSize) {
  return PRICING.tiers[tier].perSession[size] * size
}

export function formatPrice(value: number | null, lang: 'en' | 'id' = 'en') {
  void lang
  if (value == null) return 'Rate on request'
  return 'Rp ' + value.toLocaleString('id-ID')
}

/** Every configured amount, for the release price check. */
export function configuredPriceLabels() {
  return [
    ...PRICING.groupSession.tiers.map((tier) => tier.price),
    PRICING.secondPersonPerSession,
    ...TIER_IDS.flatMap((id) => PACK_SIZES.flatMap((size) => [PRICING.tiers[id].perSession[size], packTotal(id, size)])),
  ].map((value) => formatPrice(value))
}
