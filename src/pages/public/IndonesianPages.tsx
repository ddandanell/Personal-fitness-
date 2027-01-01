import { useRef, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, Check, MessageCircle } from 'lucide-react'
import { Link } from 'react-router'
import { responsiveSource } from '@/components/EditorialPhoto'
import { PolicySummary } from '@/components/PolicyLines'
import { GroupPriceTable, PackPriceTable } from '@/components/PriceTables'
import QuoteRequest, { type PackSelector } from '@/components/QuoteRequest'
import { PageIntro } from '@/components/Primitives'
import { COMPANY_EMAIL, COMPANY_EMAIL_HREF } from '@/data/company'
import { WHATSAPP_DISPLAY } from '@/lib/whatsapp'
import SolutionsInquiry from '@/components/SolutionsInquiry'
import StructuredData from '@/components/StructuredData'
import { MIN_PERSONAL_SESSIONS, PACK_SIZES, PRICING, formatPrice } from '@/data/pricing'
import { seoOverride } from '@/data/seoOverrides'
import { SOLUTION_PHOTOS, solutionServiceJsonLd, type SolutionSlug } from '@/data/solutions'
import { waCorporate, waGeneral, waGroup, waPack, waPropertyManager, waRetreat } from '@/data/whatsapp'
import { trackWhatsApp } from '@/lib/analytics'
import { faqJsonLd, priceCatalogJsonLd } from '@/lib/schema'

type Photo = { src: string; alt: string; width: number; height: number }
type Item = readonly [string, string]
type Step = readonly [string, string, string]

const MAX = PRICING.groupSession.maxGuests
const TRAVEL_ID = 'Perjalanan sudah termasuk di Canggu, Seminyak, Sanur dan Ubud, serta di Jakarta Selatan dan Jakarta Pusat. Area lain atas permintaan.'

function Hero({ path, eyebrow, fallbackH1, fallbackIntro, photo, actions }: { path: string; eyebrow: string; fallbackH1: string; fallbackIntro: string; photo: Photo; actions: ReactNode }) {
  const seo = seoOverride(path)
  return (
    <section className="sol-hero" lang="id">
      <div className="shell sol-hero-grid">
        <div>
          <p className="sol-eyebrow">{eyebrow}</p>
          <h1>{seo?.h1 || fallbackH1}</h1>
          <p className="sol-lead">{seo?.intro || fallbackIntro}</p>
          <div className="sol-actions">{actions}</div>
        </div>
        <figure className="sol-hero-media">
          <img src={photo.src} srcSet={responsiveSource(photo.src)} sizes="100vw" alt={photo.alt} width={photo.width} height={photo.height} loading="eager" decoding="async" fetchPriority="high" />
        </figure>
      </div>
    </section>
  )
}

function WaButton({ href, location, label, primary = false }: { href: string; location: string; label: string; primary?: boolean }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={primary ? 'btn-primary' : 'btn-whatsapp'} onClick={() => trackWhatsApp(location)}>
      <MessageCircle size={16} aria-hidden="true" />
      {label}
    </a>
  )
}

function Cards({ eyebrow, title, lead, items, cols = 3, dark = false, stone = false, featuredFirst = false }: { eyebrow: string; title: string; lead?: string; items: readonly Item[]; cols?: 2 | 3 | 4; dark?: boolean; stone?: boolean; featuredFirst?: boolean }) {
  return (
    <section className={'sol-section' + (dark ? ' sol-section--dark' : stone ? ' sol-section--stone' : '')} lang="id">
      <div className="shell">
        <div className="sol-section-head">
          <p className="sol-eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          {lead && <p className="sol-lead">{lead}</p>}
        </div>
        <div className={'sol-grid-' + cols}>
          {items.map(([t, b], index) => (
            <article className={'sol-card' + (featuredFirst && index === 0 ? ' sol-card--featured' : '')} key={t}>
              <h3>{t}</h3>
              <p>{b}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Steps({ eyebrow, title, steps, dark = false }: { eyebrow: string; title: string; steps: readonly Step[]; dark?: boolean }) {
  return (
    <section className={'sol-section' + (dark ? ' sol-section--dark' : '')} lang="id">
      <div className="shell">
        <div className="sol-section-head">
          <p className="sol-eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <div className="sol-steps">
          {steps.map(([n, t, b]) => (
            <article className="sol-step" key={n}>
              <span className="sol-step-num">{n}</span>
              <h3>{t}</h3>
              <p>{b}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Faqs({ title, faqs }: { title: string; faqs: readonly Item[] }) {
  return (
    <section className="sol-section sol-section--stone" lang="id">
      <div className="shell">
        <div className="sol-section-head">
          <p className="sol-eyebrow">Pertanyaan umum</p>
          <h2>{title}</h2>
        </div>
        <div className="sol-faq-list">
          {faqs.map(([q, a]) => (
            <details key={q} className="sol-faq-item">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function LinkBand({ eyebrow, title, lead, links, stone = false }: { eyebrow: string; title: string; lead?: string; links: ReadonlyArray<readonly [string, string]>; stone?: boolean }) {
  return (
    <section className={'sol-section' + (stone ? ' sol-section--stone' : '')} lang="id">
      <div className="shell sol-split">
        <div>
          <p className="sol-eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          {lead && <p className="sol-lead">{lead}</p>}
        </div>
        <div className="sol-actions">
          {links.map(([to, label], index) => (
            <Link to={to} className={index === 0 ? 'btn-secondary' : 'btn-ghost'} key={to}>{label}<ArrowRight size={15} aria-hidden="true" /></Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------- /id/sesi-grup ------------------------------- */

const GROUP_PHOTO: Photo = {
  src: '/images/editorial/personal-trainer-for-family-holiday-2.webp',
  alt: 'Instruktur mendampingi ayah dan anak remaja di teras villa Bali saat sesi grup keluarga',
  width: 1440,
  height: 960,
}

export function IndonesianGroupSessions() {
  const data = solutionServiceJsonLd({
    name: 'Sesi kebugaran grup di villa Bali',
    description: 'Sesi grup yoga, Pilates, sirkuit kekuatan dan dance fitness untuk hingga ' + MAX + ' orang di villa dan rumah di Bali dan Jakarta, dengan satu harga tetap untuk seluruh grup.',
    path: '/id/sesi-grup',
    serviceType: 'Sesi kebugaran grup',
    areaServed: ['Bali', 'Jakarta'],
    photo: GROUP_PHOTO,
  })
  const faqs: Item[] = [
    ['Berapa harga satu sesi grup?', 'Harga sesi grup tetap untuk seluruh grup. Lihat tarif 3–5 orang dan 6–10 orang di tabel harga. Lebih dari 10 orang atas permintaan.'],
    ['Aktivitas apa yang bisa dipesan untuk grup?', 'Yoga, mat Pilates, sirkuit kekuatan, Zumba dan dance fitness, serta mobilitas. Meditasi terpandu hanya untuk satu atau dua orang. Tinju hanya untuk satu orang.'],
    ['Apakah instruktur membawa matras?', 'Ya. Kami membawa matras dan peralatan portabel sesuai jumlah peserta dan jenis sesi.'],
    ['Di area mana perjalanan sudah termasuk?', 'Perjalanan sudah termasuk di Canggu, Seminyak, Sanur dan Ubud, serta di Jakarta Selatan dan Jakarta Pusat. Area lain atas permintaan.'],
    ['Bagaimana cara memesan sesi grup?', 'Kirim tanggal, area, jumlah orang dan jenis sesi lewat WhatsApp. Kami cek ketersediaan lalu mengirim penawaran tertulis sebelum Anda membayar.'],
  ]
  return (
    <div lang="id">
      <StructuredData data={data} />
      <StructuredData data={faqJsonLd(faqs.map(([q, a]) => [q, a]))} />
      <Hero
        path="/id/sesi-grup"
        eyebrow="Grup villa · Teman · Keluarga · Perayaan"
        fallbackH1="Sesi kebugaran grup di villa Bali"
        fallbackIntro="Satu sesi untuk seluruh grup Anda, dengan satu harga tetap. Instruktur kami datang ke villa atau rumah Anda."
        photo={GROUP_PHOTO}
        actions={<>
          <a href="#quote-request" className="btn-primary">Minta penawaran sesi grup<ArrowRight size={16} aria-hidden="true" /></a>
          <WaButton href={waGroup({}, 'id')} location="id_group_sessions_hero" label="Tanya via WhatsApp" />
        </>}
      />

      <section className="sol-section" lang="id">
        <div className="shell sol-split">
          <div>
            <p className="sol-eyebrow">Harga grup</p>
            <h2>Satu harga tetap per sesi grup.</h2>
            <p className="sol-lead">Pesan satu sesi grup setiap kali. Harga mencakup seluruh grup, instruktur dan peralatan, serta perjalanan di Canggu, Seminyak, Sanur dan Ubud.</p>
          </div>
          <article className="sol-card sol-card--featured">
            <p className="sol-card-tag">Sesi grup · {PRICING.groupSession.durationMin} menit</p>
            <h3>Hingga {MAX} orang</h3>
            <ul className="booking-pack-list">
              {PRICING.groupSession.tiers.map((tier) => <li key={tier.label}><span>{tier.labelId}</span><strong>{formatPrice(tier.price)}</strong></li>)}
              <li><span>Lebih dari 10 orang</span><strong>Atas permintaan</strong></li>
            </ul>
            <p>Ingin lebih dari satu? Pesan sesi berikutnya setelah sesi pertama, atau minta jadwal selama masa tinggal Anda.</p>
            <a href="#quote-request" className="sol-card-link">Minta penawaran sesi grup<ArrowUpRight size={15} /></a>
          </article>
        </div>
      </section>

      <Cards eyebrow="Untuk siapa" title="Grup yang ingin berlatih bersama di villa" cols={4} stone items={[
        ['Grup villa', 'Semua penghuni villa berlatih bersama di teras, halaman atau tepi kolam.'],
        ['Teman', 'Flow pagi atau sirkuit kekuatan untuk perjalanan grup, disesuaikan untuk level campuran.'],
        ['Keluarga', 'Dewasa dan remaja bergerak bersama, dengan pilihan untuk setiap usia dan level.'],
        ['Pesta lajang & perayaan', 'Sesi dance fitness atau yoga untuk membuka atau menutup akhir pekan perayaan.'],
      ]} />

      <Cards eyebrow="Jenis sesi" title="Pilih aktivitas yang diinginkan grup Anda" lead="Pilih salah satu dari lima aktivitas berikut. Meditasi terpandu hanya tersedia untuk satu atau dua orang. Latihan tinju dengan pad hanya untuk satu orang." items={[
        ['Yoga', 'Kelas mengalir atau lembut untuk seluruh grup.'],
        ['Mat Pilates', 'Latihan core dan postur di atas matras, tanpa reformer.'],
        ['Sirkuit kekuatan', 'Berat badan, resistance band dan beban portabel dalam beberapa pos.'],
        ['Zumba & dance fitness', 'Kardio dengan musik yang cocok untuk perayaan.'],
        ['Mobilitas', 'Gerakan ringan dan peregangan setelah perjalanan atau berselancar.'],
      ]} />

      <Steps eyebrow="Cara kerja" title="Dari pesan Anda ke sesi di villa" dark steps={[
        ['01', 'Kirim tanggal dan jumlah orang', 'Sebutkan villa atau area, jam, dan berapa orang yang ikut, hingga ' + MAX + '.'],
        ['02', 'Terima satu penawaran tertulis', 'Satu harga tetap untuk seluruh grup, dengan nama instruktur sebelum Anda membayar.'],
        ['03', 'Kami menjalankan sesi', 'Instruktur kami datang membawa matras dan peralatan lalu memimpin sesi di tempat Anda.'],
      ]} />

      <LinkBand eyebrow="Untuk perusahaan" title="Sesi tim rutin untuk perusahaan Anda" lead="Mulai dengan sesi percobaan untuk tim Anda, lalu lanjut ke langganan bulanan di Bali atau Jakarta." links={[['/id/solusi/perusahaan', 'Sesi tim perusahaan'], ['/id/paket-personal', 'Paket personal']]} />

      <Faqs title="Pertanyaan tentang sesi grup" faqs={faqs} />
      <section className="sol-section sol-section--stone" id="quote-request" lang="id">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Minta penawaran</p>
            <h2>Minta penawaran sesi grup</h2>
            <p className="sol-lead">Konfirmasikan izin pengelola dan jumlah peserta. Contoh pesan untuk kami, “Kami berenam ingin yoga di Sanur hari Sabtu pukul 08.00 WITA. Pengelola mengizinkan instruktur masuk dan ada teras tertutup. Apakah tersedia enam matras?” Untuk lebih dari {MAX} orang, minta penawaran khusus.</p>
          </div>
          <Link to="/id/harga" className="text-link">Bandingkan harga paket dan sesi grup</Link>
          <QuoteRequest initialProgramme="group-session" groupOnly />
          <div style={{ marginTop: '1.25rem' }}><PolicySummary lang="id" /></div>
        </div>
      </section>
    </div>
  )
}

/* ----------------------------- /id/paket-personal ----------------------------- */

const PACK_COPY = [
  ['Paket 3 sesi (tinggal singkat)', 'Tiga sesi privat untuk masa tinggal singkat. Minimal 3 sesi.'],
  ['Paket 5 sesi (paling populer)', 'Lima sesi privat untuk satu atau dua minggu di Bali atau Jakarta.'],
  ['Paket 10 sesi (tinggal lebih lama)', 'Sepuluh sesi privat untuk masa tinggal lebih lama atau rutinitas rutin.'],
] as const

export function IndonesianPersonalPacks() {
  const packRef = useRef<PackSelector>(null)
  const photo = { src: '/images/sessions/real/programmes-squat-coaching.webp', alt: 'Pelatih mendampingi klien saat barbell back squat di gym villa', width: 1200, height: 900 }
  const data = solutionServiceJsonLd({
    name: 'Paket latihan personal Bali & Jakarta: 3, 5 atau 10 sesi',
    description: 'Latihan personal privat di villa, rumah atau hotel di Bali dan Jakarta dalam paket 3, 5 atau 10 sesi, minimal 3 sesi, dengan penawaran tertulis.',
    path: '/id/paket-personal',
    serviceType: 'Paket latihan personal',
    areaServed: ['Bali', 'Jakarta'],
    photo,
  })
  return (
    <div lang="id">
      <StructuredData data={data} />
      <StructuredData data={faqJsonLd([
        ['Berapa minimal paket latihan personal?', 'Minimal 3 sesi. Paket tersedia untuk 3, 5 atau 10 sesi.'],
        ['Apakah harga paket sama untuk setiap disiplin?', 'Tidak. Yoga, meditasi dan tari ada di satu tingkat harga. Latihan kekuatan dan mobilitas di tingkat lain. Mat Pilates dan tinju di tingkat berikutnya. Lihat tabel harga di halaman ini.'],
        ['Bisakah dua orang ikut satu paket?', 'Untuk paket yang mengizinkan peserta kedua, biaya tambahan berlaku per sesi. Tinju hanya untuk satu orang. Tiga orang atau lebih memesan sesi grup.'],
        ['Kapan saya membayar?', 'Setelah Anda menerima penawaran tertulis. Ikuti petunjuk pembayaran di penawaran. Jangan kirim data kartu atau rekening di WhatsApp.'],
        ['Bagaimana jika jadwal berubah?', 'Perubahan jadwal gratis hingga 24 jam sebelum sesi, jika memungkinkan. Kurang dari 24 jam, sesi tetap dikenakan biaya.'],
      ])} />
      <Hero
        path="/id/paket-personal"
        eyebrow="Paket personal · Minimal 3 sesi"
        fallbackH1="Paket latihan personal Bali & Jakarta: 3, 5 atau 10 sesi"
        fallbackIntro="Latihan personal tersedia dalam paket 3, 5 atau 10 sesi. Minimal 3 sesi. Instruktur kami datang ke villa atau rumah Anda di Bali dan Jakarta."
        photo={{ src: '/images/editorial/programmes.webp', alt: 'Instruktur membahas rencana mingguan dengan klien di samping dumbel dan matras', width: 1440, height: 960 }}
        actions={<>
          <a href="#quote-request" className="btn-primary">Minta penawaran paket<ArrowRight size={16} aria-hidden="true" /></a>
          <WaButton href={waPack({}, 'id')} location="id_personal_packs_hero" label="Tanya via WhatsApp" />
        </>}
      />

      <section className="sol-section" lang="id">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Pilih paket</p>
            <h2>Tiga ukuran paket untuk masa tinggal Anda</h2>
          </div>
          <div className="sol-grid-3">
            {PACK_SIZES.map((size, index) => (
              <article className={'sol-card' + (size === 5 ? ' sol-card--featured' : '')} key={size}>
                <p className="sol-card-tag">{size} sesi{PRICING.badges[size] ? ' · ' + PRICING.badges[size].id : ''}</p>
                <h3>{PACK_COPY[index][0]}</h3>
                <p>{PACK_COPY[index][1]}</p>
                <p className="booking-wa-line">
                  <a href="#quote-request" onClick={() => packRef.current?.selectPack(size)} className="text-link">Minta penawaran paket {size} sesi<ArrowUpRight size={15} /></a>
                  {' · '}
                  <a href={waPack({ size }, 'id')} target="_blank" rel="noopener noreferrer" className="text-link booking-wa" onClick={() => trackWhatsApp('id_personal_packs_' + size)}>WhatsApp</a>
                </p>
              </article>
            ))}
          </div>
          <div style={{ marginTop: 28 }}>
            <h2>Harga paket per disiplin</h2>
            <PackPriceTable lang="id" />
            <p className="small muted mix-note">Ingin menggabungkan beberapa disiplin dalam satu paket? Bisa, atas permintaan.</p>
          </div>
          <p className="small muted" style={{ marginTop: 18 }}>Latihan personal hanya dijual dalam paket, minimal {MIN_PERSONAL_SESSIONS} sesi. Untuk 3 orang atau lebih sekaligus, pesan <Link to="/id/sesi-grup">sesi grup</Link> dengan satu harga tetap.</p>
        </div>
      </section>

      <section className="sol-section sol-section--stone" lang="id">
        <div className="shell sol-split">
          <div>
            <p className="sol-eyebrow">Yang Anda dapatkan</p>
            <h2>Yang sebenarnya Anda beli.</h2>
          </div>
          <ul className="sol-checklist">
            {[
              'Jumlah sesi yang jelas, bukan keanggotaan terbuka',
              'Nama instruktur tercantum di penawaran tertulis',
              'Masa berlaku untuk sesi yang belum terpakai, tertulis di penawaran',
              'Perubahan jadwal gratis hingga 24 jam sebelum sesi, jika memungkinkan. Kurang dari 24 jam, sesi tetap dikenakan biaya. Ikuti petunjuk pembayaran pada penawaran tertulis Anda.',
            ].map((item) => <li key={item}><Check size={18} aria-hidden="true" /><span>{item}</span></li>)}
          </ul>
        </div>
      </section>

      <Faqs title="Pertanyaan tentang paket personal" faqs={[
        ['Berapa minimal paket latihan personal?', 'Minimal 3 sesi. Paket tersedia untuk 3, 5 atau 10 sesi.'],
        ['Apakah harga paket sama untuk setiap disiplin?', 'Tidak. Yoga, meditasi dan tari ada di satu tingkat harga. Latihan kekuatan dan mobilitas di tingkat lain. Mat Pilates dan tinju di tingkat berikutnya. Lihat tabel harga di halaman ini.'],
        ['Bisakah dua orang ikut satu paket?', 'Untuk paket yang mengizinkan peserta kedua, biaya tambahan berlaku per sesi. Tinju hanya untuk satu orang. Tiga orang atau lebih memesan sesi grup.'],
        ['Kapan saya membayar?', 'Setelah Anda menerima penawaran tertulis. Ikuti petunjuk pembayaran di penawaran. Jangan kirim data kartu atau rekening di WhatsApp.'],
        ['Bagaimana jika jadwal berubah?', 'Perubahan jadwal gratis hingga 24 jam sebelum sesi, jika memungkinkan. Kurang dari 24 jam, sesi tetap dikenakan biaya.'],
      ]} />
      <section className="sol-section" id="quote-request" lang="id">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Minta penawaran</p>
            <h2>Minta penawaran paket personal</h2>
            <p className="sol-lead">Untuk paket 3, 5 atau 10 sesi, kirim tanggal dan jam yang Anda inginkan untuk setiap latihan, termasuk satu jadwal cadangan. Sebelum membayar, periksa ketersediaan instruktur, tanggal terakhir penggunaan paket dan ketentuan perubahan jadwal pada penawaran tertulis.</p>
          </div>
          <Link to="/id/harga" className="text-link">Bandingkan harga paket dan sesi grup</Link>
          <QuoteRequest packRef={packRef} initialProgramme="pack-3" />
          <div style={{ marginTop: '1.25rem' }}><PolicySummary lang="id" /></div>
        </div>
      </section>
    </div>
  )
}

/* --------------------------------- /id/harga --------------------------------- */

const PRICING_PHOTO: Photo = {
  src: '/images/editorial/pricing.webp',
  alt: 'Instruktur membahas detail sesi dengan klien dewasa di meja villa',
  width: 1440,
  height: 960,
}

export function IndonesianPricing() {
  const packRef = useRef<PackSelector>(null)
  const data = solutionServiceJsonLd({
    name: 'Harga paket personal trainer Bali & Jakarta',
    description: 'Harga paket personal trainer di Bali dan Jakarta: paket 3, 5 atau 10 sesi dan sesi grup dengan satu harga tetap, dikonfirmasi dalam penawaran tertulis.',
    path: '/id/harga',
    serviceType: 'Harga paket latihan personal dan sesi grup',
    areaServed: ['Bali', 'Jakarta'],
    photo: PRICING_PHOTO,
  })
  return (
    <div lang="id">
      <StructuredData data={data} />
      <StructuredData data={priceCatalogJsonLd('id')} />
      <StructuredData data={faqJsonLd([
        ['Di mana saya melihat harga paket personal trainer?', 'Harga paket 3, 5 atau 10 sesi dan harga sesi grup ada di halaman ini. Penawaran tertulis mengonfirmasi total untuk tanggal dan area Anda.'],
        ['Apakah perjalanan sudah termasuk?', 'Perjalanan sudah termasuk di Canggu, Seminyak, Sanur dan Ubud, serta di Jakarta Selatan dan Jakarta Pusat. Area lain atas permintaan.'],
        ['Apa bedanya paket personal dan sesi grup?', 'Paket personal untuk satu orang, atau dua orang dengan biaya peserta kedua. Sesi grup untuk 3–10 orang dengan satu harga tetap untuk seluruh grup.'],
        ['Bagaimana latihan personal dipesan?', 'Latihan personal dijual dalam paket, minimal 3 sesi. Sesi grup dipesan satu kali kunjungan untuk seluruh grup.'],
        ['Bagaimana cara meminta penawaran?', 'Kirim kota, area, jenis sesi, jumlah orang dan jendela waktu lewat WhatsApp. Kami membalas dengan penawaran tertulis sebelum Anda membayar.'],
      ])} />
      <Hero
        path="/id/harga"
        eyebrow="Paket & penawaran tertulis · Bali, Jakarta & Indonesia"
        fallbackH1="Harga paket personal trainer Bali & Jakarta"
        fallbackIntro="Sesi grup dengan satu harga tetap, dan latihan personal dalam paket 3, 5 atau 10 sesi. Penawaran tertulis mengonfirmasi totalnya."
        photo={PRICING_PHOTO}
        actions={<>
          <a href="#quote-request" className="btn-primary">Minta penawaran tertulis<ArrowRight size={16} aria-hidden="true" /></a>
          <Link to="/id/solusi" className="btn-secondary">Proposal perusahaan &amp; grup</Link>
        </>}
      />

      <section className="sol-section" id="rates" lang="id">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Harga</p>
            <h2>Sesi grup dan paket latihan personal.</h2>
            <p className="sol-lead">Pesan sesi grup satu per satu, atau latihan personal dalam paket 3, 5 atau 10 sesi. Minimal {MIN_PERSONAL_SESSIONS} sesi untuk latihan personal.</p>
          </div>
          <div className="price-tables-stack">
            <h3>Paket latihan personal</h3>
            <PackPriceTable lang="id" />
            <p className="small muted mix-note">Ingin menggabungkan beberapa disiplin dalam satu paket? Bisa, atas permintaan.</p>
            <div className="cluster" style={{ margin: '6px 0 26px' }}>
              {PACK_SIZES.map((size) => <span className="cluster" key={size}><a href="#quote-request" onClick={() => packRef.current?.selectPack(size)} className="text-link">Penawaran paket {size} sesi<ArrowUpRight size={15} /></a><a href={waPack({ size }, 'id')} target="_blank" rel="noopener noreferrer" className="text-link booking-wa" onClick={() => trackWhatsApp('id_pricing_pack_' + size)}>WhatsApp</a></span>)}
            </div>
            <h3>Sesi grup</h3>
            <GroupPriceTable lang="id" />
            <div className="cluster"><Link to="/id/sesi-grup" className="sol-card-link">Sesi grup<ArrowUpRight size={15} /></Link><a href={waGroup({}, 'id')} target="_blank" rel="noopener noreferrer" className="text-link booking-wa" onClick={() => trackWhatsApp('id_pricing_group')}>Tanya sesi grup via WhatsApp</a></div>
          </div>
          <p className="small muted" style={{ marginTop: 18 }}>{TRAVEL_ID} Penawaran tertulis mengonfirmasi total sebelum Anda membayar.</p>
        </div>
      </section>

      <section className="sol-section sol-section--stone" lang="id">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Perusahaan &amp; mitra</p>
            <h2>Program perusahaan dan khusus.</h2>
            <p className="sol-lead">Proposal tertulis untuk retreat, tim perusahaan, agen perjalanan, DMC dan penugasan di lokasi terpencil Indonesia.</p>
          </div>
          <div className="sol-grid-4">
            {([
              ['/id/solusi/perusahaan', 'Perusahaan', 'Sesi tim rutin di Bali dan Jakarta.'],
              ['/id/solusi/retreat', 'Retreat', 'Tim instruktur dan peralatan untuk retreat.'],
              ['/id/solusi/property-manager', 'Pengelola properti', 'Sesi untuk tamu properti Anda.'],
              ['/id/solusi/remote-indonesia', 'Indonesia terpencil', 'Instruktur kami di yacht, pulau dan estate.'],
            ] as const).map(([to, t, b]) => (
              <article className="sol-card" key={to}>
                <h3>{t}</h3>
                <p>{b}</p>
                <Link to={to} className="sol-card-link">Lihat detail<ArrowUpRight size={15} /></Link>
              </article>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: 18 }}>Program perusahaan dan mitra selalu dengan penawaran khusus tertulis.</p>
        </div>
      </section>

      <Faqs title="Pertanyaan tentang harga" faqs={[
        ['Di mana saya melihat harga paket personal trainer?', 'Harga paket 3, 5 atau 10 sesi dan harga sesi grup ada di halaman ini. Penawaran tertulis mengonfirmasi total untuk tanggal dan area Anda.'],
        ['Apakah perjalanan sudah termasuk?', 'Perjalanan sudah termasuk di Canggu, Seminyak, Sanur dan Ubud, serta di Jakarta Selatan dan Jakarta Pusat. Area lain atas permintaan.'],
        ['Apa bedanya paket personal dan sesi grup?', 'Paket personal untuk satu orang, atau dua orang dengan biaya peserta kedua. Sesi grup untuk 3–10 orang dengan satu harga tetap untuk seluruh grup.'],
        ['Bagaimana latihan personal dipesan?', 'Latihan personal dijual dalam paket, minimal 3 sesi. Sesi grup dipesan satu kali kunjungan untuk seluruh grup.'],
        ['Bagaimana cara meminta penawaran?', 'Kirim kota, area, jenis sesi, jumlah orang dan jendela waktu lewat WhatsApp. Kami membalas dengan penawaran tertulis sebelum Anda membayar.'],
      ]} />
      <section className="sol-section" id="quote-request" lang="id">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Minta penawaran</p>
            <h2>Minta penawaran tertulis</h2>
          </div>
          <Link to="/id/paket-personal" className="text-link">Bandingkan paket latihan personal</Link>
          <QuoteRequest packRef={packRef} />
          <div style={{ marginTop: '1.25rem' }}><PolicySummary lang="id" /></div>
        </div>
      </section>
    </div>
  )
}

/* -------------------------------- /id/solusi -------------------------------- */

const PILLARS_ID: ReadonlyArray<{ slug: SolutionSlug; to: string; tag: string; title: string; summary: string; items: string[]; cta: string; featured?: boolean }> = [
  { slug: 'corporate', to: '/id/solusi/perusahaan', tag: 'HR, People Ops & Pendiri', title: 'Wellness Perusahaan & Latihan Tim', summary: 'Sesi kebugaran karyawan mingguan yang terstruktur di Jakarta dan Bali, dengan semua detail operasional kami tangani.', items: ['Jadwal rutin 1x atau 2x seminggu atau ritme khusus perusahaan', 'Instruktur utama yang konsisten dengan cadangan, peralatan portabel dibawa ke lokasi', 'Penyesuaian untuk level campuran dan faktur bulanan gabungan'], cta: 'Lihat wellness perusahaan', featured: true },
  { slug: 'retreats', to: '/id/solusi/retreat', tag: 'Penyelenggara & Venue Retreat', title: 'Tim Instruktur & Peralatan Retreat', summary: 'Tim instruktur lengkap, peralatan portabel, dan pengaturan di lokasi untuk retreat di Bali dan Indonesia.', items: ['Instruktur untuk kekuatan, yoga, Pilates dan mobilitas', 'Peralatan portabel, pemasangan harian dan pembongkaran setelah retreat', 'Satu orang di lokasi yang menjaga jadwal dan cadangan'], cta: 'Lihat solusi retreat' },
  { slug: 'property-managers', to: '/id/solusi/property-manager', tag: 'Pengelola Properti & Perusahaan Villa', title: 'Sesi Tamu untuk Pengelola Properti', summary: 'Anda merekomendasikan kami ke tamu Anda. Kami menjalankan sesi grup dan paket latihan personal di properti Anda, dengan ketentuan kerja sama yang disepakati secara tertulis.', items: ['Layanan tambahan untuk tamu tanpa pekerjaan tambahan bagi tim Anda', 'Sesi grup hingga 10 tamu dan paket personal 3, 5 atau 10 sesi', 'Ketentuan kerja sama yang disepakati secara tertulis'], cta: 'Lihat kerja sama pengelola properti' },
  { slug: 'travel-agencies', to: '/id/solusi/agen-perjalanan', tag: 'Agen Perjalanan, DMC & Concierge', title: 'Paket Agen Perjalanan & Grup', summary: 'Satu mitra wellness untuk agen, DMC dan concierge, dengan instruktur kami sendiri yang menjalankan sesi selama perjalanan tamu.', items: ['Proposal paket khusus untuk keluarga, grup privat dan perjalanan insentif', 'Kelanjutan yang mulus di satu villa atau beberapa lokasi', 'Kelayakan tempat dicek lebih dulu dan penagihan yang ramah agen'], cta: 'Lihat kerja sama agen' },
  { slug: 'remote-indonesia', to: '/id/solusi/remote-indonesia', tag: 'Yacht, Pulau & Estate Terpencil', title: 'Penugasan di Lokasi Terpencil Indonesia', summary: 'Instruktur kami yang berpengalaman dan berbahasa Inggris bepergian ke seluruh Indonesia untuk penugasan singkat atau panjang.', items: ['Charter singkat (3–14 hari), residensi musiman (1–3 bulan), atau penempatan jangka panjang', 'Untuk yacht phinisi, pulau pribadi, resor terpencil dan lokasi proyek', 'Logistik perjalanan dan peralatan portabel diatur dari awal sampai akhir'], cta: 'Lihat penugasan terpencil' },
]

export function IndonesianSolutionsHub() {
  const photo = { src: '/images/sessions/real/solutions-villa-pool.webp', alt: 'Sesi pendampingan privat di dek kolam villa di depan bale terbuka', width: 1600, height: 900 }
  return (
    <div lang="id">
      <StructuredData data={solutionServiceJsonLd({
        name: 'Solusi kebugaran dan wellness untuk perusahaan dan mitra di Indonesia',
        description: 'Sesi tim, program retreat dan sesi tamu di Bali, Jakarta dan Indonesia, dijalankan oleh instruktur PersonalFitness.id.',
        path: '/id/solusi', serviceType: 'Solusi kebugaran dan wellness', areaServed: ['Bali', 'Jakarta', 'Indonesia'], photo,
      })} />
      <StructuredData data={faqJsonLd([
        ['Untuk siapa halaman solusi ini?', 'Untuk perusahaan, penyelenggara retreat, pengelola properti, agen perjalanan dan penugasan di lokasi terpencil Indonesia.'],
        ['Apakah harga sama dengan paket tamu?', 'Tidak. Program perusahaan dan mitra selalu memakai proposal tertulis khusus.'],
        ['Bagaimana cara meminta proposal?', 'Kirim organisasi, lokasi, tanggal dan jumlah orang. Kami cek kelayakan lalu membalas dengan proposal tertulis.'],
        ['Apakah instruktur membawa peralatan?', 'Ya. Kami menilai tempat lebih dulu, lalu membawa peralatan portabel yang sesuai.'],
        ['Di mana sesi bisa diadakan?', 'Di kantor, villa, venue retreat atau lokasi lain yang disepakati di Bali, Jakarta dan Indonesia.'],
      ])} />
      <Hero
        path="/id/solusi"
        eyebrow="Perusahaan · Retreat · Pengelola Properti · Agen Perjalanan · Indonesia Terpencil"
        fallbackH1="Solusi kebugaran dan wellness untuk perusahaan dan mitra di Indonesia"
        fallbackIntro="Instruktur kami sendiri menjalankan sesi tim, program retreat dan sesi tamu untuk pengelola properti, agen perjalanan dan masa tinggal terpencil."
        photo={photo}
        actions={<>
          <a href="#proposal-form" className="btn-primary">Minta proposal<ArrowRight size={16} aria-hidden="true" /></a>
          <WaButton href={waGeneral('id')} location="id_solutions_hub_hero" label="Bicara dengan tim kami" />
        </>}
      />

      <section className="sol-section" lang="id">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Lima jalur khusus</p>
            <h2>Pilih model yang sesuai dengan kebutuhan Anda</h2>
            <p className="sol-lead">Setiap kerja sama disusun secara khusus dan dituangkan dalam satu proposal tertulis yang jelas, mencakup instruktur, peralatan, logistik dan ketentuan.</p>
          </div>
          <div className="sol-grid-2">
            {PILLARS_ID.map((pillar) => (
              <article key={pillar.slug} className={'sol-card' + (pillar.featured ? ' sol-card--featured' : '')}>
                <p className="sol-card-tag">{pillar.tag}</p>
                <h3>{pillar.title}</h3>
                <p>{pillar.summary}</p>
                <ul className="sol-card-list">
                  {pillar.items.map((item) => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}
                </ul>
                <Link to={pillar.to} className="sol-card-link">{pillar.cta}<ArrowRight size={15} aria-hidden="true" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Cards eyebrow="Standar operasional bersama" title="Dibangun untuk keandalan dan tanpa beban administrasi" lead="Baik Anda merencanakan retreat 7 hari di Ubud, program kantor dua kali seminggu di Jakarta, atau charter phinisi di Komodo, setiap penugasan berjalan dengan kerangka yang sama." cols={4} dark items={[
        ['Instruktur tersertifikasi', 'Instruktur berbahasa Inggris untuk kekuatan, yoga, mat Pilates, mobilitas dan tinju, dengan nama yang tercantum tertulis sebelum konfirmasi.'],
        ['Peralatan & logistik', 'Kami menilai teras, paviliun, kantor dan dek yacht lebih dulu, lalu membawa peralatan portabel yang sesuai dengan tempat dan jumlah orang.'],
        ['Satu kontak, faktur gabungan', 'Satu orang yang mengurus jadwal dan perubahan, dengan faktur gabungan per program atau per bulan.'],
        ['Cadangan & keselamatan', 'Instruktur cadangan disiapkan jika tersedia, dan sesi menyesuaikan kondisi cuaca dan tempat.'],
      ]} />

      <Faqs title="Pertanyaan tentang solusi kebugaran" faqs={[
        ['Untuk siapa halaman solusi ini?', 'Untuk perusahaan, penyelenggara retreat, pengelola properti, agen perjalanan dan penugasan di lokasi terpencil Indonesia.'],
        ['Apakah harga sama dengan paket tamu?', 'Tidak. Program perusahaan dan mitra selalu memakai proposal tertulis khusus.'],
        ['Bagaimana cara meminta proposal?', 'Kirim organisasi, lokasi, tanggal dan jumlah orang. Kami cek kelayakan lalu membalas dengan proposal tertulis.'],
        ['Apakah instruktur membawa peralatan?', 'Ya. Kami menilai tempat lebih dulu, lalu membawa peralatan portabel yang sesuai.'],
        ['Di mana sesi bisa diadakan?', 'Di kantor, villa, venue retreat atau lokasi lain yang disepakati di Bali, Jakarta dan Indonesia.'],
      ]} />
      <LinkBand eyebrow="Mitra villa & perjalanan privat" title="Mencari menu tamu di villa atau latihan di charter privat?" lead="Selain lima jalur di atas, kami bekerja sama dengan pengelola villa dan menawarkan latihan perjalanan di yacht atau pulau privat." links={[['/id/solusi/property-manager', 'Pengelola villa & properti'], ['/travel-personal-trainer', 'Latihan perjalanan privat'], ['/id/sesi-grup', 'Sesi grup untuk 3 orang atau lebih']]} />

      <SolutionsInquiry solutionType="general" heading="Minta proposal B2B yang sesuai kebutuhan" subheading="Sebutkan organisasi, lokasi, tanggal dan jumlah orang. Kami cek kelayakan dan membalas dengan proposal tertulis yang jelas sebelum ada komitmen." />
    </div>
  )
}

/* --------------------------- /id/solusi/perusahaan --------------------------- */

const CORPORATE_FAQS_ID: Item[] = [
  ['Apa yang perlu disiapkan tim HR untuk kelas rutin?', 'Kirim alamat kantor, kapasitas ruangan, jumlah peserta setiap kelas, hari dan jam pilihan serta tanggal mulai. Sertakan aturan akses dan kontak penanggung jawab di lokasi. Minta jadwal dan rincian penagihan per periode dalam proposal.'],
  ['Apakah sesi bisa diadakan di kantor kami di Jakarta?', 'Ya. Kami datang ke kantor, ruang rapat, rooftop atau area terbuka di Jakarta Selatan dan Jakarta Pusat, serta di area kantor lain atas permintaan.'],
  ['Berapa kali sesi per minggu?', 'Umumnya 1x atau 2x seminggu. Ritme lain bisa disepakati sesuai jadwal tim Anda.'],
  ['Bagaimana cara memulai?', 'Mulai dengan satu sesi percobaan untuk tim Anda. Jika cocok, lanjut ke langganan bulanan.'],
  ['Bagaimana penagihannya?', 'Semua sesi dalam satu periode digabung dalam satu faktur bulanan. Harga selalu dalam proposal tertulis.'],
]

export function IndonesianCorporate() {
  const photo = { ...SOLUTION_PHOTOS.corporate, alt: 'Ruang latihan kekuatan dan kebugaran yang disiapkan untuk sesi latihan rutin tim perusahaan' }
  return (
    <div lang="id">
      <StructuredData data={[
        solutionServiceJsonLd({
          name: 'Program wellness perusahaan untuk tim di Jakarta dan Bali',
          description: 'Sesi kebugaran karyawan mingguan di kantor di Jakarta dan Bali dengan instruktur yang konsisten, peralatan portabel dan faktur bulanan gabungan.',
          path: '/id/solusi/perusahaan', serviceType: 'Program wellness perusahaan', areaServed: ['Jakarta', 'Bali'], photo,
        }),
        faqJsonLd(CORPORATE_FAQS_ID.map(([q, a]) => [q, a])),
      ]} />
      <Hero
        path="/id/solusi/perusahaan"
        eyebrow="HR · People Operations · Pendiri · Jakarta & Bali"
        fallbackH1="Program wellness perusahaan untuk tim di Jakarta dan Bali"
        fallbackIntro="Sesi tim rutin di kantor Anda di Jakarta atau Bali: mulai dengan sesi percobaan, lalu lanjut ke langganan bulanan. Instruktur, peralatan dan faktur kami tangani."
        photo={photo}
        actions={<>
          <a href="#proposal-form" className="btn-primary">Minta proposal perusahaan<ArrowRight size={16} aria-hidden="true" /></a>
          <WaButton href={waCorporate('Jakarta', 'id')} location="id_corporate_hero" label="Diskusi via WhatsApp" />
        </>}
      />

      <Cards eyebrow="Perusahaan di Jakarta" title="Sesi tim untuk kantor di Jakarta Selatan dan Jakarta Pusat" lead="Banyak perusahaan di SCBD, Kuningan, Sudirman, Thamrin dan Menteng ingin memberi karyawan aktivitas sehat tanpa harus ke gym. Instruktur kami datang ke kantor sebelum jam kerja, saat makan siang atau setelah jam kerja." cols={3} featuredFirst items={[
        ['Di kantor Anda', 'Sesi di ruang rapat, lounge, rooftop atau halaman kantor. Kami membawa matras dan peralatan portabel.'],
        ['Jadwal yang pas dengan kerja', 'Pagi, makan siang atau sore, 1x atau 2x seminggu, disesuaikan dengan kalender tim.'],
        ['Sesi percobaan dulu', 'Coba satu sesi bersama tim. Jika cocok, lanjut ke langganan bulanan dengan satu faktur.'],
      ]} />

      <Cards eyebrow="Ritme program" title="Dirancang agar pas dengan minggu kerja" lead="Baik program karyawan rutin di Jakarta Selatan maupun retreat kepemimpinan di Bali, kami menyusun ritme mengikuti kalender tim Anda." cols={2} stone items={[
        ['1x seminggu', 'Satu sesi mingguan yang konsisten untuk menjaga kebiasaan tim.'],
        ['2x seminggu', 'Dua sesi per minggu untuk hasil yang lebih terasa.'],
        ['Sesi grup untuk acara', 'Sesi grup untuk gathering, hari keluarga atau acara perusahaan, hingga ' + MAX + ' orang per sesi.'],
        ['Ritme khusus', 'Program musiman, retreat tim, atau jadwal bergilir untuk beberapa departemen.'],
      ]} />

      <section className="sol-section sol-section--dark" lang="id">
        <div className="shell sol-split">
          <div>
            <p className="sol-eyebrow">Tanpa beban administrasi</p>
            <h2>Setiap detail operasional ditangani untuk HR dan tim kantor</h2>
            <p className="sol-lead">Program kebugaran perusahaan sering berhenti karena HR harus mengejar instruktur lepas, mengatur pembatalan atau menyimpan peralatan. Kami mengambil alih seluruh sisi operasional.</p>
          </div>
          <ul className="sol-checklist">
            {['Instruktur kami sendiri, dengan nama yang tercantum di proposal tertulis', 'Instruktur cadangan jika tersedia', 'Matras dan peralatan portabel dibawa ke lokasi', 'Satu kontak untuk jadwal dan perubahan', 'Faktur bulanan gabungan'].map((item) => <li key={item}><Check size={18} aria-hidden="true" /><span>{item}</span></li>)}
          </ul>
        </div>
      </section>

      <Steps eyebrow="Alur mulai" title="Dari kebutuhan Anda ke kehadiran mingguan yang konsisten" steps={[
        ['01', 'Kirim kebutuhan', 'Lokasi kantor, jumlah karyawan dan jadwal yang diinginkan.'],
        ['02', 'Terima proposal tertulis', 'Kami mengirim proposal dengan pilihan sesi percobaan dan langganan.'],
        ['03', 'Sesi percobaan', 'Tim Anda mencoba satu sesi di kantor.'],
        ['04', 'Langganan bulanan', 'Lanjut dengan jadwal rutin dan satu faktur per bulan.'],
      ]} />

      <Faqs title="Logistik dan penagihan latihan perusahaan" faqs={CORPORATE_FAQS_ID} />

      <LinkBand eyebrow="Sesi grup" title="Acara perusahaan untuk satu grup?" lead="Untuk satu acara, sesi grup dengan satu harga tetap mungkin lebih sesuai." links={[['/id/sesi-grup', 'Sesi grup'], ['/id/solusi', 'Semua solusi']]} />

      <SolutionsInquiry solutionType="corporate" heading="Minta proposal wellness perusahaan" subheading="Sebutkan lokasi kantor, jumlah tim dan jadwal mingguan yang diinginkan. Kami menyiapkan proposal tertulis dengan pilihan sesi percobaan dan langganan." />
    </div>
  )
}

/* ----------------------------- /id/solusi/retreat ----------------------------- */

export function IndonesianRetreats() {
  const photo = { ...SOLUTION_PHOTOS.retreats, alt: 'Teras estate villa pribadi di Bali yang ditata untuk program fitness dan gerak retreat beberapa hari' }
  const faqs: Item[] = [
    ['Bagaimana menyusun dua kelas berturut-turut?', 'Catat jam mulai dan selesai, jumlah peserta, kapasitas tempat serta kebutuhan matras untuk setiap kelas. Sisipkan waktu untuk membersihkan alat dan pergantian peserta. Siapkan ruang cadangan jika hujan dan sepakati kapan kelas dipindahkan.'],
    ['Apakah Anda membawa peralatan?', 'Ya. Kami membawa matras dan peralatan portabel yang sesuai dengan jumlah peserta dan jenis sesi.'],
    ['Disiplin apa saja yang tersedia?', 'Yoga, kekuatan, mat Pilates, mobilitas, dance fitness dan meditasi terpandu.'],
    ['Bagaimana harga retreat dihitung?', 'Setiap retreat mendapat proposal tertulis khusus sesuai tanggal, jumlah peserta dan jadwal.'],
  ]
  return (
    <div lang="id">
      <StructuredData data={[solutionServiceJsonLd({
        name: 'Tim fitness retreat dan peralatan di Bali',
        description: 'Tim instruktur, peralatan portabel dan pengaturan di lokasi untuk retreat kebugaran dan wellness di Bali dan Indonesia.',
        path: '/id/solusi/retreat', serviceType: 'Tim fitness retreat', areaServed: ['Bali', 'Indonesia'], photo,
      }), faqJsonLd(faqs.map(([q, a]) => [q, a]))]} />
      <Hero
        path="/id/solusi/retreat"
        eyebrow="Penyelenggara retreat · Venue · Retreat kepemimpinan"
        fallbackH1="Tim fitness retreat dan peralatan di Bali"
        fallbackIntro="Tim instruktur dari beberapa disiplin, peralatan portabel dan pengaturan di lokasi untuk retreat di Bali dan Indonesia."
        photo={photo}
        actions={<>
          <a href="#proposal-form" className="btn-primary">Minta proposal retreat<ArrowRight size={16} aria-hidden="true" /></a>
          <WaButton href={waRetreat('id')} location="id_retreats_hero" label="Diskusi via WhatsApp" />
        </>}
      />
      <Cards eyebrow="Yang kami sediakan" title="Semua kebutuhan sesi retreat dalam satu proposal" cols={3} items={[
        ['Tim instruktur', 'Instruktur untuk yoga, kekuatan, mat Pilates dan mobilitas, sesuai jadwal harian retreat.'],
        ['Peralatan portabel', 'Matras, band dan beban portabel dibawa, dipasang setiap hari dan dibongkar setelah retreat.'],
        ['Pengaturan di lokasi', 'Satu orang di lokasi menjaga jadwal dan menyiapkan cadangan jika tersedia.'],
      ]} />
      <Cards eyebrow="Format retreat" title="Untuk retreat wellness, kebugaran dan kepemimpinan" cols={3} stone items={[
        ['Retreat wellness', 'Sesi pagi dan sore yang menenangkan, dengan yoga, mobilitas dan meditasi.'],
        ['Retreat kebugaran', 'Latihan kekuatan dan sirkuit untuk peserta yang ingin lebih aktif.'],
        ['Retreat perusahaan', 'Sesi tim untuk retreat kepemimpinan dan acara perusahaan.'],
      ]} />
      <Steps eyebrow="Cara kerja" title="Dari rencana retreat ke sesi terakhir" dark steps={[
        ['01', 'Kirim rencana', 'Tanggal, lokasi, jumlah peserta dan jenis sesi.'],
        ['02', 'Proposal tertulis', 'Kami mengirim proposal dengan jadwal, instruktur dan peralatan.'],
        ['03', 'Pelaksanaan', 'Tim kami datang, memasang peralatan dan menjalankan sesi sesuai jadwal.'],
      ]} />
      <Faqs title="Pertanyaan tentang retreat" faqs={faqs} />
      <section className="sol-section" lang="id">
        <div className="shell">
          <div className="sol-section-head">
            <h2>Mitra kami</h2>
            <p className="sol-lead">Sedang merencanakan retreat lengkap? Pelatih kami memimpin sesi yoga, Pilates, dan latihan kekuatan untuk <a className="inline-link" href="https://www.retreatpartners.id/" target="_blank" rel="noopener">Retreat Partners</a>, yang merencanakan dan menjalankan retreat villa pribadi maupun perusahaan di Bali dari awal sampai selesai.</p>
          </div>
        </div>
      </section>
      <SolutionsInquiry solutionType="retreats" heading="Minta proposal retreat" subheading="Sebutkan tanggal, lokasi, jumlah peserta dan jenis sesi. Kami membalas dengan proposal tertulis." />
    </div>
  )
}

/* ------------------------- /id/solusi/property-manager ------------------------- */

export function IndonesianPropertyManagers() {
  const photo = { ...SOLUTION_PHOTOS['property-managers'], alt: 'Instruktur yoga Indonesia membimbing tamu melakukan peregangan duduk di paviliun villa terbuka di atas sawah Ubud' }
  return (
    <div lang="id">
      <StructuredData data={solutionServiceJsonLd({
        name: 'Mitra wellness pengelola villa & properti di Bali',
        description: 'Sesi grup dan paket latihan personal di properti untuk tamu pengelola villa dan properti di Bali, dijalankan oleh instruktur PersonalFitness.id, dengan ketentuan kerja sama yang disepakati secara tertulis.',
        path: '/id/solusi/property-manager', serviceType: 'Sesi wellness tamu untuk pengelola properti', areaServed: ['Bali'], photo,
      })} />
      <StructuredData data={faqJsonLd([
        ['Siapa yang membayar sesi tamu?', 'Untuk mitra komisi, tamu membayar kepada kami, lalu kami membayar komisi Anda setelah pembayaran tamu kami terima. Untuk mitra tarif net, Anda membayar tarif net yang disepakati dan menetapkan harga untuk tamu Anda.'],
        ['Apa yang bisa dipesan tamu?', 'Sesi grup hingga 10 tamu dan paket personal 3, 5 atau 10 sesi di properti Anda.'],
        ['Apakah tim villa perlu mengatur jadwal?', 'Tidak harus. Tamu atau tim Anda bisa mengirim permintaan pemesanan. Kami mengatur jadwal, peralatan, sesi dan pembayaran.'],
        ['Di area mana perjalanan tamu sudah termasuk?', 'Canggu, Seminyak, Sanur dan Ubud. Untuk area lain, kirim alamat properti dan kami konfirmasikan biaya perjalanan dalam penawaran tertulis.'],
        ['Bagaimana cara mulai?', 'Kirim nama perusahaan, jumlah villa dan area. Kami mengirim rate card dan ketentuan mitra secara tertulis.'],
      ])} />
      <Hero
        path="/id/solusi/property-manager"
        eyebrow="Pengelola villa · Pengelola properti · Perusahaan villa · Sewa liburan"
        fallbackH1="Mitra wellness pengelola villa & properti di Bali"
        fallbackIntro="Anda merekomendasikan kami ke tamu Anda. Kami menjalankan sesi di properti Anda. Kerja sama bisa berupa komisi atau tarif net."
        photo={photo}
        actions={<>
          <WaButton href={waPropertyManager('id')} location="id_property_managers_hero" label="Minta rate card" primary />
          <a href="#proposal-form" className="btn-secondary">Kirim detail Anda</a>
        </>}
      />
      <Cards eyebrow="Yang Anda dapatkan" title="Lebih banyak untuk tamu Anda, tanpa pekerjaan tambahan bagi tim Anda" cols={3} featuredFirst items={[
        ['Komisi atau tarif net', 'Mitra komisi mendapat komisi atas sesi yang dipesan tamunya, dibayar setelah pembayaran tamu kami terima, dengan laporan yang jelas. Mitra tarif net memesan dengan tarif net yang disepakati.'],
        ['Layanan tambahan untuk tamu villa', 'Sesi grup dan paket latihan personal di villa atau properti, dijalankan oleh instruktur kami sendiri.'],
        ['Tanpa pekerjaan bagi tim Anda', 'Tamu atau tim Anda mengirim permintaan pemesanan. Kami mengatur jadwal, peralatan, sesi dan pembayaran.'],
      ]} />
      <Steps eyebrow="Cara kerja" title="Tamu memesan, kami menjalankan, Anda mendapat bagian dari setiap pemesanan" dark steps={[
        ['01', 'Anda merekomendasikan kami', 'Bagikan tautan atau kode QR khusus properti Anda. Jika tamu beralih ke WhatsApp, minta mereka menyertakan kode mitra pada pesan pertama. Cocokkan rujukan dengan laporan pemesanan Anda dan beri tahu kami jika ada yang terlewat.'],
        ['02', 'Tamu memesan', 'Tamu Anda memesan sesi grup atau paket personal ke kami dan menerima penawaran tertulis.'],
        ['03', 'Kami menjalankan sesi', 'Instruktur kami datang ke villa atau properti membawa peralatan dan menjalankan sesi.'],
        ['04', 'Anda mendapat bagian dari setiap pemesanan', 'Mitra komisi dibayar setelah pembayaran tamu kami terima dan menerima laporan pemesanan tamunya. Mitra tarif net membayar tarif net yang disepakati.'],
      ]} />
      <section className="sol-section sol-section--stone" lang="id">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Yang bisa dipesan tamu Anda</p>
            <h2>Sesi grup dan paket latihan personal</h2>
            <p className="sol-lead">Perjalanan sudah termasuk di properti di Canggu, Seminyak, Sanur dan Ubud. Untuk area lain, kirim alamat properti dan kami konfirmasikan biaya perjalanan dalam penawaran tertulis.</p>
          </div>
          <div className="sol-grid-2">
            <article className="sol-card">
              <p className="sol-card-tag">Sesi grup</p>
              <h3>Hingga {MAX} tamu, satu harga tetap</h3>
              <p>Yoga, Pilates, sirkuit kekuatan atau dance fitness untuk seluruh villa, dipesan satu sesi setiap kali.</p>
              <p className="booking-price"><span>Per sesi grup</span><strong>Penawaran khusus</strong></p>
              <Link to="/id/sesi-grup" className="sol-card-link">Sesi grup<ArrowUpRight size={15} /></Link>
            </article>
            <article className="sol-card">
              <p className="sol-card-tag">Latihan personal</p>
              <h3>Paket 3, 5 atau 10 sesi</h3>
              <p className="booking-min">Minimal {MIN_PERSONAL_SESSIONS} sesi</p>
              <ul className="booking-pack-list">
                {PACK_SIZES.map((size) => <li key={size}><span>{size} sesi</span><strong>Penawaran khusus</strong></li>)}
              </ul>
              <Link to="/id/paket-personal" className="sol-card-link">Paket personal<ArrowUpRight size={15} /></Link>
            </article>
          </div>
        </div>
      </section>
      <Faqs title="Pertanyaan dari pengelola properti" faqs={[
        ['Siapa yang membayar sesi tamu?', 'Untuk mitra komisi, tamu membayar kepada kami, lalu kami membayar komisi Anda setelah pembayaran tamu kami terima. Untuk mitra tarif net, Anda membayar tarif net yang disepakati dan menetapkan harga untuk tamu Anda.'],
        ['Apa yang bisa dipesan tamu?', 'Sesi grup hingga 10 tamu dan paket personal 3, 5 atau 10 sesi di properti Anda.'],
        ['Apakah tim villa perlu mengatur jadwal?', 'Tidak harus. Tamu atau tim Anda bisa mengirim permintaan pemesanan. Kami mengatur jadwal, peralatan, sesi dan pembayaran.'],
        ['Di area mana perjalanan tamu sudah termasuk?', 'Canggu, Seminyak, Sanur dan Ubud. Untuk area lain, kirim alamat properti dan kami konfirmasikan biaya perjalanan dalam penawaran tertulis.'],
        ['Bagaimana cara mulai?', 'Kirim nama perusahaan, jumlah villa dan area. Kami mengirim rate card dan ketentuan mitra secara tertulis.'],
      ]} />
      <LinkBand eyebrow="Rate card" title="Dapatkan rate card untuk properti Anda" lead="Sebutkan perusahaan, jumlah villa atau properti dan area Anda. Kami mengirim rate card dan ketentuan mitra." links={[['/partner-terms', 'Ketentuan mitra']]} />
      <SolutionsInquiry solutionType="property-managers" heading="Minta rate card" subheading="Sebutkan perusahaan, villa atau properti dan area Anda. Kami membalas dengan rate card dan ketentuan mitra secara tertulis." />
    </div>
  )
}

/* -------------------------- /id/solusi/agen-perjalanan -------------------------- */

export function IndonesianTravelAgencies() {
  const photo = { ...SOLUTION_PHOTOS['travel-agencies'], alt: 'Instruktur privat membimbing kelompok kecil keluarga dan tamu di teras teduh selama menginap di villa Bali' }
  const faqs: Item[] = [
    ['Bagaimana mengonfirmasi sesi di beberapa lokasi?', 'Kirim satu baris untuk setiap pemberhentian berisi tanggal, waktu setempat, nama penginapan, jumlah peserta dan izin penggunaan ruang. Tandai hari perpindahan dan jam alternatif. Periksa konfirmasi tertulis untuk setiap lokasi sebelum membagikan jadwal kepada tamu.'],
    ['Bagaimana agen menerima harga paket?', 'Kirim jumlah tamu, lokasi, tanggal dan jenis sesi. Kami mengirim proposal tertulis khusus dengan harga paket, yang termasuk dan jadwal.'],
    ['Bisakah Anda menangani itinerary di beberapa lokasi?', 'Ya. Kami mengatur sesi di Canggu, Seminyak, Ubud, Sanur dan Uluwatu, dan dapat mengirim instruktur untuk Lombok, Sumba, Komodo dan tujuan lain di Indonesia.'],
    ['Berapa lama waktu yang dibutuhkan?', 'Semakin awal semakin baik, terutama untuk grup besar. Kirim detail lewat WhatsApp dan kami konfirmasi ketersediaan.'],
  ]
  return (
    <div lang="id">
      <StructuredData data={[solutionServiceJsonLd({
        name: 'Mitra wellness agen perjalanan dan DMC di Bali',
        description: 'Paket kebugaran grup dan keluarga untuk agen perjalanan, DMC dan concierge di Bali dan Indonesia, dijalankan oleh instruktur PersonalFitness.id.',
        path: '/id/solusi/agen-perjalanan', serviceType: 'Paket wellness agen perjalanan', areaServed: ['Bali', 'Indonesia'], photo,
      }), faqJsonLd(faqs.map(([q, a]) => [q, a]))]} />
      <Hero
        path="/id/solusi/agen-perjalanan"
        eyebrow="Agen perjalanan · DMC · Concierge"
        fallbackH1="Mitra wellness agen perjalanan dan DMC di Bali"
        fallbackIntro="Satu mitra wellness untuk agen perjalanan, DMC dan concierge yang mengatur paket kebugaran grup dan keluarga di satu atau beberapa lokasi di Indonesia."
        photo={photo}
        actions={<>
          <a href="#proposal-form" className="btn-primary">Minta proposal paket<ArrowRight size={16} aria-hidden="true" /></a>
          <WaButton href={waRetreat('id')} location="id_travel_agencies_hero" label="Diskusi via WhatsApp" />
        </>}
      />
      <Cards eyebrow="Paket untuk tamu Anda" title="Paket kebugaran untuk keluarga, grup privat dan perjalanan insentif" cols={3} items={[
        ['Keluarga', 'Sesi untuk orang tua dan anak di villa, dengan pilihan untuk setiap usia.'],
        ['Grup privat', 'Sesi grup untuk teman atau rombongan, hingga ' + MAX + ' orang per sesi.'],
        ['Perjalanan insentif', 'Sesi pagi untuk grup besar di halaman resor atau paviliun tepi pantai.'],
      ]} />
      <section className="sol-section sol-section--stone" lang="id">
        <div className="shell sol-split">
          <div>
            <p className="sol-eyebrow">Mengapa agen bekerja sama dengan kami</p>
            <h2>Andal, diskret dan mudah ditagih</h2>
          </div>
          <ul className="sol-checklist">
            {['Balasan cepat via WhatsApp pukul 08:00-20:00 waktu Bali', 'Kelayakan villa, resor dan tempat dicek lebih dulu', 'Instruktur tercantum di penawaran tertulis sebelum konfirmasi', 'Faktur gabungan per itinerary atau akun bulanan'].map((item) => <li key={item}><Check size={18} aria-hidden="true" /><span>{item}</span></li>)}
          </ul>
        </div>
      </section>
      <Faqs title="Pertanyaan dari agen perjalanan" faqs={faqs} />
      <SolutionsInquiry solutionType="travel-agencies" heading="Minta proposal paket agen" subheading="Sebutkan jumlah tamu, lokasi, tanggal dan jenis sesi. Kami membalas dengan proposal tertulis." />
    </div>
  )
}

/* ------------------------- /id/solusi/remote-indonesia ------------------------- */

export function IndonesianRemoteIndonesia() {
  const photo = { ...SOLUTION_PHOTOS['remote-indonesia'], alt: 'Perlengkapan latihan portabel dan perlengkapan pelatih yang disiapkan untuk penugasan di pulau terpencil dan yacht di Indonesia' }
  const faqs: Item[] = [
    ['Siapa yang mengatur transportasi dan penginapan instruktur?', 'Sepakati pembagian tugas dalam proposal sebelum memesan tiket. Cantumkan titik penjemputan, jadwal kapal atau pesawat, tempat menginap, pihak yang memesan dan menanggung biaya serta rencana jika perjalanan tertunda. Kami memeriksa kelayakan setiap lokasi terlebih dahulu.'],
    ['Ke mana instruktur bisa datang?', 'Ke pulau pribadi, yacht, resor terpencil dan estate di seluruh Indonesia, misalnya Komodo, Raja Ampat, Sumba dan Mentawai. Kelayakan dicek untuk setiap tujuan.'],
    ['Berapa lama penugasannya?', 'Charter singkat 3–14 hari, residensi musiman 1–3 bulan, atau penempatan jangka panjang.'],
    ['Bagaimana harga dihitung?', 'Setiap penugasan mendapat proposal tertulis khusus yang mencakup perjalanan, akomodasi dan jadwal.'],
  ]
  return (
    <div lang="id">
      <StructuredData data={[solutionServiceJsonLd({
        name: 'Personal trainer lokasi terpencil Indonesia',
        description: 'Instruktur PersonalFitness.id bepergian ke pulau pribadi, yacht, resor terpencil dan estate di seluruh Indonesia untuk masa tinggal singkat atau panjang.',
        path: '/id/solusi/remote-indonesia', serviceType: 'Penugasan personal trainer terpencil', areaServed: ['Indonesia'], photo,
      }), faqJsonLd(faqs.map(([q, a]) => [q, a]))]} />
      <Hero
        path="/id/solusi/remote-indonesia"
        eyebrow="Yacht · Pulau pribadi · Resor terpencil · Estate"
        fallbackH1="Personal trainer lokasi terpencil Indonesia untuk yacht, pulau dan estate"
        fallbackIntro="Instruktur kami yang berpengalaman dan berbahasa Inggris bepergian ke pulau pribadi, yacht, resor terpencil dan estate di seluruh Indonesia, untuk masa tinggal singkat atau panjang."
        photo={photo}
        actions={<>
          <a href="#proposal-form" className="btn-primary">Minta proposal<ArrowRight size={16} aria-hidden="true" /></a>
          <WaButton href={waRetreat('id')} location="id_remote_hero" label="Diskusi via WhatsApp" />
        </>}
      />
      <Cards eyebrow="Jenis penugasan" title="Dari charter singkat hingga residensi" cols={3} items={[
        ['Charter singkat', '3–14 hari di yacht phinisi atau pulau pribadi.'],
        ['Residensi musiman', '1–3 bulan di resor atau estate.'],
        ['Penempatan jangka panjang', 'Instruktur yang tinggal bersama untuk program yang lebih panjang.'],
      ]} />
      <Steps eyebrow="Cara kerja" title="Dari tujuan Anda ke proposal tertulis" dark steps={[
        ['01', 'Kirim tujuan dan tanggal', 'Sebutkan lokasi, tanggal dan jumlah orang.'],
        ['02', 'Cek kelayakan', 'Kami mengecek perjalanan, akomodasi dan ketersediaan instruktur.'],
        ['03', 'Proposal tertulis', 'Tujuan, jadwal, instruktur dan harga lengkap disepakati secara tertulis.'],
      ]} />
      <Faqs title="Pertanyaan tentang penugasan terpencil" faqs={faqs} />
      <SolutionsInquiry solutionType="remote-indonesia" heading="Minta proposal penugasan terpencil" subheading="Sebutkan tujuan, tanggal dan jumlah orang. Kami mengecek kelayakan dan membalas dengan proposal tertulis." />
    </div>
  )
}

/* -------------------------------- /id/kontak -------------------------------- */

export function IndonesianContact() {
  return (
    <div lang="id">
      <PageIntro
        eyebrow="Kontak"
        title="Hubungi PersonalFitness.id via WhatsApp"
        description="Kirim nama, lokasi dan sesi yang Anda mau. Kami balas dengan kutipan tertulis. WhatsApp atau email sudah cukup untuk mulai."
      >
        <div className="cluster">
          <a href="#private-enquiry" className="btn-primary">Minta penawaran tertulis</a>
          <a href={waGeneral('id')} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" onClick={() => trackWhatsApp('id_contact')}>WhatsApp {WHATSAPP_DISPLAY}</a>
        </div>
      </PageIntro>
      <section className="sol-section" id="private-enquiry">
        <div className="shell">
          <div className="sol-section-head">
            <div>
              <p className="sol-eyebrow">Permintaan singkat</p>
              <h2>Nama, lokasi, dan catatan singkat sudah cukup.</h2>
              <p className="sol-lead">Isi WhatsApp atau email. Pilih Bali, Jakarta, atau Indonesia lainnya, lalu kirim. Tidak ada yang dipesan sampai Anda menerima kutipan tertulis.</p>
            </div>
          </div>
          <QuoteRequest />
          <p className="small muted">Email <a href={COMPANY_EMAIL_HREF}>{COMPANY_EMAIL}</a>. WhatsApp {WHATSAPP_DISPLAY}. Balasan 08.00–20.00 waktu Bali.</p>
          <div style={{ marginTop: '1.25rem' }}><PolicySummary lang="id" /></div>
        </div>
      </section>
    </div>
  )
}
