import { waCorporate, waGroup, waPack } from '@/data/whatsapp'
import { ArrowUpRight, Users, User } from 'lucide-react'
import { Link } from 'react-router'
import { MIN_PERSONAL_SESSIONS, PACK_SIZES, PRICING, formatPrice } from '@/data/pricing'
import { PackPriceTable } from './PriceTables'

type Lang = 'en' | 'id'

const copy = {
  en: {
    eyebrow: 'Two ways to book',
    title: 'Book a group session or a personal training pack.',
    forBiz: 'For companies & partners',
    group: {
      tag: 'Group sessions',
      title: 'One flat price for your whole group',
      body: 'Book one session at a time for up to ' + PRICING.groupSession.maxGuests + ' people at your villa or home.',
      list: ['Villa groups, friends and families', 'Bachelorettes and celebrations', 'Yoga, Pilates, strength circuits or dance fitness'],
      price: 'Per group session',
      cta: 'See group sessions',
      note: 'For companies: regular team sessions',
    },
    packs: {
      tag: 'Personal training',
      title: '3, 5 or 10-session packs',
      body: 'Private training with your own instructor, sold as packs only.',
      min: 'Minimum ' + MIN_PERSONAL_SESSIONS + ' sessions',
      pack: (n: number) => n + ' sessions',
      cta: 'See personal packs',
    },
  },
  id: {
    eyebrow: 'Dua cara memesan',
    title: 'Pesan sesi grup atau paket latihan privat.',
    forBiz: 'Untuk perusahaan & mitra',
    group: {
      tag: 'Sesi grup',
      title: 'Satu harga tetap untuk seluruh grup',
      body: 'Pesan satu sesi setiap kali untuk hingga ' + PRICING.groupSession.maxGuests + ' orang di villa atau rumah Anda.',
      list: ['Grup villa, teman dan keluarga', 'Pesta lajang dan perayaan', 'Yoga, Pilates, sirkuit kekuatan atau dance fitness'],
      price: 'Per sesi grup',
      cta: 'Lihat sesi grup',
      note: 'Untuk perusahaan: sesi tim rutin',
    },
    packs: {
      tag: 'Latihan privat',
      title: 'Paket 3, 5 atau 10 sesi',
      body: 'Latihan privat dengan instruktur Anda sendiri, hanya dalam bentuk paket.',
      min: 'Minimal ' + MIN_PERSONAL_SESSIONS + ' sesi',
      pack: (n: number) => n + ' sesi',
      cta: 'Lihat paket privat',
    },
  },
} as const

/** Homepage paths: group sessions and personal training packs, with a small link for companies and partners. */
export function BookingPaths({ lang = 'en' }: { lang?: Lang }) {
  const t = copy[lang]
  return (
    <section className="sol-section booking-paths" id="ways-to-book" lang={lang}>
      <div className="shell">
        <div className="sol-section-head booking-paths-head">
          <div>
            <p className="sol-eyebrow">{t.eyebrow}</p>
            <h2>{t.title}</h2>
          </div>
          <Link to={lang === 'id' ? '/id/solusi' : '/solutions'} className="text-link booking-paths-biz">{t.forBiz}<ArrowUpRight size={15} /></Link>
        </div>
        <div className="sol-grid-2">
          <article className="sol-card sol-card--featured booking-path">
            <p className="sol-card-tag"><Users size={15} aria-hidden="true" /> {t.group.tag}</p>
            <h3>{t.group.title}</h3>
            <p>{t.group.body}</p>
            <ul className="sol-card-list">
              {t.group.list.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <ul className="booking-pack-list">
              {PRICING.groupSession.tiers.map((tier) => <li key={tier.label}><span>{lang === 'id' ? tier.labelId : tier.label}</span><strong>{formatPrice(tier.price)}</strong></li>)}
              <li><span>{lang === 'id' ? 'Lebih dari 10 orang' : 'More than 10 people'}</span><strong>{lang === 'id' ? 'Atas permintaan' : 'On request'}</strong></li>
            </ul>
            <Link to={lang === 'id' ? '/id/sesi-grup' : '/group-sessions'} className="sol-card-link">{t.group.cta}<ArrowUpRight size={15} /></Link>
            <p className="booking-wa-line"><a href={waGroup({}, lang)} target="_blank" rel="noopener noreferrer" className="text-link booking-wa">{lang === 'id' ? 'Tanya sesi grup di WhatsApp' : 'Ask about a group session on WhatsApp'}</a></p>
            <p className="booking-path-note"><Link to={lang === 'id' ? '/id/solusi/perusahaan' : '/solutions/corporate'}>{t.group.note}</Link> · <a href={waCorporate(undefined, lang)} target="_blank" rel="noopener noreferrer" className="text-link booking-wa">{t.group.note}</a></p>
          </article>
          <article className="sol-card booking-path">
            <p className="sol-card-tag"><User size={15} aria-hidden="true" /> {t.packs.tag}</p>
            <h3>{t.packs.title}</h3>
            <p>{t.packs.body}</p>
            <p className="booking-min">{t.packs.min}</p>
            <ul className="booking-pack-list">
              {PACK_SIZES.map((size) => (
                <li key={size}><span>{t.packs.pack(size)}</span><strong>{(lang === 'id' ? 'mulai ' : 'from ') + formatPrice(PRICING.tiers[1].perSession[size])}{lang === 'id' ? ' / sesi' : ' / session'}</strong></li>
              ))}
            </ul>
            <p className="small muted">{lang === 'id' ? 'Harga per orang, tergantung disiplin. Lihat ' : 'Per person, depending on the discipline. See '}<Link to={lang === 'id' ? '/id/harga' : '/pricing'} className="inline-link">{lang === 'id' ? 'semua harga' : 'all prices'}</Link>.</p>
            <Link to={lang === 'id' ? '/id/paket-personal' : '/programmes'} className="sol-card-link">{t.packs.cta}<ArrowUpRight size={15} /></Link>
            <p className="booking-wa-line"><a href={waPack({}, lang)} target="_blank" rel="noopener noreferrer" className="text-link booking-wa">{lang === 'id' ? 'Tanya paket sesi di WhatsApp' : 'Ask about a session pack on WhatsApp'}</a></p>
          </article>
        </div>
      </div>
    </section>
  )
}

/** Closing block for every service page: the three ways to book this discipline. */
export function WaysToBook({ serviceTitle, serviceSlug }: { serviceTitle: string; serviceSlug: string }) {
  const name = serviceTitle.toLowerCase()
  const groupOk = serviceSlug !== 'boxing-fitness'
  return (
    <section className="sol-section sol-section--stone ways-to-book">
      <div className="shell">
        <div className="sol-section-head">
          <p className="sol-eyebrow">Ways to book</p>
          <h2>Book {name} as a group session, a personal pack or for your company.</h2>
        </div>
        <div className="sol-grid-3">
          <article className="sol-card">
            <p className="sol-card-tag">Group session</p>
            <h3>{groupOk ? 'Your group, one flat price' : 'Boxing stays one guest only'}</h3>
            <p>{groupOk ? 'One session at a time for up to ' + PRICING.groupSession.maxGuests + ' people at your villa or home.' : 'Pad-only boxing is coached one to one. For a group, pick yoga, Pilates, strength or dance fitness.'}</p>
            <Link to="/group-sessions" className="sol-card-link">Group sessions<ArrowUpRight size={15} /></Link>
            {groupOk && <p className="booking-wa-line"><a href={waGroup()} target="_blank" rel="noopener noreferrer" className="text-link booking-wa">Ask about a group session on WhatsApp</a></p>}
          </article>
          <article className="sol-card">
            <p className="sol-card-tag">Personal pack</p>
            <h3>3, 5 or 10 sessions</h3>
            <p>Private {name.replace(/^private /, '')} with your own instructor. Minimum {MIN_PERSONAL_SESSIONS} sessions.</p>
            <PackPriceTable serviceSlug={serviceSlug} />
            <Link to={'/contact?service=' + serviceSlug + '&programme=pack-3'} className="sol-card-link">Quote a personal pack<ArrowUpRight size={15} /></Link>
            <p className="booking-wa-line"><a href={waPack({ service: serviceTitle })} target="_blank" rel="noopener noreferrer" className="text-link booking-wa">Ask about a {name} pack on WhatsApp</a></p>
          </article>
          <article className="sol-card">
            <p className="sol-card-tag">Companies & partners</p>
            <h3>Teams, retreats and properties</h3>
            <p>Regular team sessions, retreat programmes and guest sessions for property managers.</p>
            <Link to="/solutions" className="sol-card-link">Solutions<ArrowUpRight size={15} /></Link>
            <p className="booking-wa-line"><a href={waCorporate()} target="_blank" rel="noopener noreferrer" className="text-link booking-wa">For companies: WhatsApp</a></p>
          </article>
        </div>
      </div>
    </section>
  )
}
