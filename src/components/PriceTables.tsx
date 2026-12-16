import { PACK_SIZES, PRICING, TIER_IDS, formatPrice, packTotal, tierForService, type TierId } from '@/data/pricing'

type Lang = 'en' | 'id'

const copy = {
  en: {
    tier: 'Tier', pack: (n: number) => n + '-session pack', perSession: 'per session', total: 'pack total',
    second: 'Prices are per person, for personal training packs of up to 2 people. A second person adds ' + formatPrice(PRICING.secondPersonPerSession) + ' per session. 3 or more people book a group session.',
    groupHead: 'Group size', groupPrice: 'Per group session (60 min, flat for the whole group)',
    groupNote: 'One flat price per group session for all services. ' + PRICING.groupSession.largerGroups + '.',
  },
  id: {
    tier: 'Tingkat', pack: (n: number) => 'Paket ' + n + ' sesi', perSession: 'per sesi', total: 'total paket',
    second: 'Harga per orang, untuk paket latihan personal hingga 2 orang. Orang kedua menambah ' + formatPrice(PRICING.secondPersonPerSession) + ' per sesi. 3 orang atau lebih memesan sesi grup.',
    groupHead: 'Jumlah orang', groupPrice: 'Per sesi grup (60 menit, harga tetap untuk seluruh grup)',
    groupNote: 'Satu harga tetap per sesi grup untuk semua layanan. ' + PRICING.groupSession.largerGroupsId + '.',
  },
}

function badge(size: 3 | 5 | 10, lang: Lang) {
  const b = PRICING.badges[size]
  return b ? <span className="price-badge">{b[lang]}</span> : null
}

/** Personal training pack prices by tier. Pass a service slug to show only that service's tier. */
export function PackPriceTable({ lang = 'en', serviceSlug }: { lang?: Lang; serviceSlug?: string }) {
  const t = copy[lang]
  const only = serviceSlug ? tierForService(serviceSlug) : null
  const tiers: TierId[] = only ? [only] : TIER_IDS
  return (
    <div className="price-block">
      <div className="price-scroll">
        <table className="wellness-price-table pack-price-table">
          <thead>
            <tr>
              <th>{t.tier}</th>
              {PACK_SIZES.map((size) => <th key={size}>{t.pack(size)} {badge(size, lang)}</th>)}
            </tr>
          </thead>
          <tbody>
            {tiers.map((id) => {
              const tier = PRICING.tiers[id]
              return (
                <tr key={id}>
                  <td><strong>{only ? (lang === 'id' ? tier.labelId : tier.label) : tier.name}</strong>{!only && <small>{lang === 'id' ? tier.labelId : tier.label}</small>}</td>
                  {PACK_SIZES.map((size) => (
                    <td key={size}>
                      <strong>{formatPrice(tier.perSession[size])}</strong> <small style={{ display: 'inline' }}>{t.perSession}</small>
                      <small>{t.total} {formatPrice(packTotal(id, size))}</small>
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="small muted">{t.second}</p>
    </div>
  )
}

/** Group session prices by group size. */
export function GroupPriceTable({ lang = 'en' }: { lang?: Lang }) {
  const t = copy[lang]
  return (
    <div className="price-block">
      <div className="price-scroll">
        <table className="wellness-price-table group-price-table">
          <thead><tr><th>{t.groupHead}</th><th>{t.groupPrice}</th></tr></thead>
          <tbody>
            {PRICING.groupSession.tiers.map((tier) => (
              <tr key={tier.label}><td>{lang === 'id' ? tier.labelId : tier.label}</td><td><strong>{formatPrice(tier.price)}</strong></td></tr>
            ))}
            <tr><td>{lang === 'id' ? 'Lebih dari 10 orang' : 'More than 10 people'}</td><td>{lang === 'id' ? 'Atas permintaan' : 'On request'}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small muted">{t.groupNote}</p>
    </div>
  )
}
