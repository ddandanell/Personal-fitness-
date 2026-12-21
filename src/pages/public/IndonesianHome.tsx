import { serviceNameId } from '@/data/offerCopy'
import { ArrowUpRight, Check, MapPin } from 'lucide-react'
import { Link } from 'react-router'
import { Eyebrow, IntroText, SectionTitle, TextLink } from '@/components/Primitives'
import QuoteRequest from '@/components/QuoteRequest'
import StructuredData from '@/components/StructuredData'
import { faqJsonLd } from '@/lib/schema'
import { COMPANY_EMAIL, COMPANY_EMAIL_HREF } from '@/data/company'
import { WHATSAPP_DISPLAY } from '@/lib/whatsapp'
import { indexableServices } from '@/data/publicOffer'
import { seoOverride } from '@/data/seoOverrides'
import { BookingPaths } from '@/components/BookingPaths'

const ID_SEO = seoOverride('/id')

const faqs = [
  ['Bagaimana cara memastikan siapa yang akan datang?', 'Sebelum membayar, cocokkan nama instruktur, tanggal, jam, lokasi, jumlah peserta, peralatan dan total biaya pada penawaran tertulis. Jika nama berubah, minta konfirmasi tertulis yang baru sebelum memberikan izin masuk kepada pengelola.'],
  ['Apa itu personal trainer datang ke rumah?', 'PersonalFitness.id mengirim pelatih ke villa atau rumah Anda di klaster Bali dan Jakarta yang kami terbitkan. Sesi berlangsung di ruang Anda, bukan di studio walk-in Denpasar.'],
  ['Berapa harganya?', 'Latihan privat tersedia dalam paket 3, 5 atau 10 sesi, jadi minimal 3 sesi. Harga sesi grup ditentukan untuk 3–5 atau 6–10 orang. Kirim detail Anda lewat WhatsApp dan kami kirim kutipan tertulis. Peserta kedua dikenakan biaya tambahan per sesi untuk paket yang dapat diikuti berdua. Boxing satu orang. Perjalanan sudah termasuk di Canggu, Seminyak, Sanur, dan Ubud. Area lain atas permintaan. Total ada di kutipan tertulis sebelum Anda bayar.'],
  ['Mengapa lebih mahal dari pelatih lepas?', 'Kami sendiri yang memberikan sesi dengan instruktur kami, mengecek lokasi dan jam, lalu menamai instruktur di kutipan. Cadangan disebut jika tersedia. Tarif WhatsApp lepas tanpa kutipan adalah produk lain.'],
  ['Berapa minimal pemesanan latihan privat?', 'Minimal 3 sesi. Latihan privat dijual dalam paket 3, 5 atau 10 sesi. Untuk 3 orang atau lebih sekaligus, pesan sesi grup dengan satu harga tetap.'],
  ['Apakah ada sesi perkenalan gratis?', 'Tidak. Kunjungan pertama juga dikutip secara tertulis. Kami tidak menjual intro gratis yang kemudian ditarik di chat.'],
  ['Wilayah Jakarta mana yang masuk zona?', 'Jakarta Selatan (Kemang, Senopati, SCBD, Kebayoran, Cilandak, Pondok Indah, Kuningan) dan Jakarta Pusat (Menteng, Gondangdia, Thamrin) masuk zona. Utara, Barat, Timur, dan PIK tersedia atas permintaan; kami konfirmasi ketersediaan instruktur untuk alamat Anda.'],
] as const

export default function IndonesianHome() {
  return (
    <>
      <StructuredData data={faqJsonLd([...faqs])} />
      <section className="sales-hero" lang="id">
        <div className="shell sales-hero-grid">
          <div className="sales-hero-copy">
            <Eyebrow light>Bali · Jakarta</Eyebrow>
            <h1>{ID_SEO?.h1 || 'Personal trainer datang ke rumah di Bali dan Jakarta'}</h1>
            <p className="hero-lede">{ID_SEO?.intro ? <IntroText text={ID_SEO.intro} /> : 'Private strength training, yoga, Pilates, dan lainnya diantar ke villa, rumah, atau hotel Anda di Bali dan Jakarta. Pesan lewat WhatsApp dan dapatkan kutipan tertulis.'}</p>
            <div className="cluster">
              <Link to="/id/paket-personal" className="button button-primary">Bandingkan paket personal<ArrowUpRight size={17} /></Link>
              <Link to="/id/sesi-grup" className="button button-outline-light">Rencanakan sesi grup</Link>
            </div>
            <p className="hero-micro">Kutipan tertulis sebelum Anda bayar. WhatsApp {WHATSAPP_DISPLAY}.</p>
          </div>
          <div className="hero-session-image">
            <img src="/images/editorial/home.webp" srcSet="/images/editorial/home-640.webp 640w, /images/editorial/home.webp 1440w" sizes="100vw" width="1440" height="960" alt="Pelatih privat mendampingi klien dewasa di villa" loading="eager" decoding="async" fetchPriority="high" />
          </div>
        </div>
        <div className="shell hero-facts">
          <div><strong>Tempat Anda</strong><span>Villa, rumah, atau hotel.</span></div>
          <div><strong>Pesan lewat WhatsApp</strong><span>Kirim area dan jendela waktu. Kami balas dengan kutipan tertulis.</span></div>
          <div><strong>Tujuh pilihan</strong><span>Latihan kekuatan, yoga, mat Pilates, mobilitas, tinju kebugaran, tari kebugaran, dan meditasi terpandu.</span></div>
        </div>
      </section>

      <BookingPaths lang="id" />

      <section className="section" lang="id">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Untuk paket Anda</Eyebrow>
            <h2>Anda berlatih di villa, rumah, atau hotel, dengan instruktur privat.</h2>
            <p className="large-copy">Anda memilih latihan kekuatan, yoga, Pilates, mobilitas, tinju, tari, atau meditasi. Instruktur datang ke tempat Anda. Ini sesi privat, bukan keanggotaan studio dan bukan layanan klinis.</p>
            <p>Nama instruktur ada di penawaran tertulis. Cadangan disebut jika tersedia. Jadwal mengikuti ketersediaan instruktur dan konfirmasi lokasi.</p>
          </div>
          <ul className="check-list large-list">
            {['Instruktur privat profesional, namanya di kutipan', 'Cadangan disebut jika tersedia', 'Kutipan tertulis sebelum Anda bayar', `WhatsApp ${WHATSAPP_DISPLAY} dan ${COMPANY_EMAIL}`].map((item) => (
              <li key={item}><Check size={19} />{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-light" lang="id">
        <div className="shell">
          <SectionTitle eyebrow="Yang kami tawarkan" title="Tujuh disiplin di villa, rumah, atau hotel Anda." copy="Pilih latihan kekuatan, yoga, mat Pilates, mobilitas, tinju kebugaran, tari kebugaran, atau meditasi terpandu. Peserta kedua dapat ikut yoga dan meditasi dengan biaya tambahan jika ruangnya cukup. Boxing hanya untuk satu orang." action={<TextLink to="/services">Semua sesi (EN)</TextLink>} />
          <div className="service-card-grid">
            {indexableServices.map((service) => (
              <Link to={`/${service.slug}`} className="service-card" key={service.slug}>
                <h3>{serviceNameId(service.slug, service.title)}</h3>
                <p>Bali · Jakarta · {service.durationMin} menit</p>
                <span className="text-link">Buka {serviceNameId(service.slug, service.title).toLowerCase()}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" lang="id">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Lokasi</Eyebrow>
            <h2>Klaster yang kami terbitkan, bukan seluruh pulau.</h2>
            <p className="large-copy">Perjalanan Bali termasuk di Canggu, Seminyak, Sanur, dan Ubud. Canggu mencakup Berawa, Batu Bolong, Pererenan, dan Echo Beach. Petitenget termasuk Seminyak.</p>
            <p>Jakarta dalam zona: Jakarta Selatan dan Jakarta Pusat, termasuk Kemang, Senopati, Menteng, dan Thamrin. Area lain atas permintaan. Utara, Barat, Timur Jakarta, dan PIK dicek setelah alamat dikirim.</p>
            <div className="cluster">
              <Link to="/bali" className="button button-dark">Bali<MapPin size={16} /></Link>
              <Link to="/jakarta" className="button button-outline">Jakarta<MapPin size={16} /></Link>
            </div>
          </div>
          <ul className="check-list large-list">
            {['Kirim kota, area, sesi, dan jendela dua jam', 'Kutipan tertulis sebelum bayar', 'Bayar sesuai detail pembayaran di kutipan tertulis', 'Tidak ada sesi perkenalan gratis'].map((item) => (
              <li key={item}><Check size={19} />{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-light" lang="id" id="quote-request">
        <div className="shell">
          <div className="section-title"><div><Eyebrow>Kutipan</Eyebrow><h2>Minta kutipan, lalu lanjut di WhatsApp.</h2></div></div>
          <QuoteRequest />
        </div>
      </section>

      <section className="section-compact" lang="id">
        <div className="shell split-feature">
          <div>
            <h2>Mitra kami</h2>
          </div>
          <div>
            <p>Latihan dan makanan enak saling melengkapi. Untuk makan di villa, kami bekerja sama dengan <a className="inline-link" href="https://mychef.id/" target="_blank" rel="noopener">koki pribadi myCHEF di Bali</a>, yang juga menangani katering untuk acara dan retreat di villa.</p>
          </div>
        </div>
      </section>

      <section className="section" lang="id">
        <div className="content-shell faq-list">
          <div className="section-title"><div><Eyebrow>Pertanyaan</Eyebrow><h2>Penawaran, area layanan, dan konfirmasi.</h2></div></div>
          {faqs.map(([question, answer]) => (
            <details className="faq-item" key={question}>
              <summary><span>{question}</span></summary>
              <div className="faq-body"><p>{answer}</p></div>
            </details>
          ))}
          <TextLink to="/faq">Pertanyaan dalam bahasa Inggris</TextLink>
        </div>
      </section>

      <section className="section-compact" lang="id">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Pengelola villa</Eyebrow>
            <h2>Untuk villa: lihat demonya</h2>
            <p>Ini pratinjau halaman wellness tamu yang bisa kami siapkan untuk villa Anda. Ini masih demo, dan kami membangun versi aslinya untuk villa mitra setelah kami mulai bekerja sama jangka panjang.</p>
          </div>
          <div className="cluster">
            <a href="https://villademo.personalfitness.id/" target="_blank" rel="noopener noreferrer" className="button button-primary">Lihat demo<ArrowUpRight size={16} /></a>
            <Link to="/id/solusi/property-manager" className="button button-outline">Halaman mitra villa</Link>
          </div>
        </div>
      </section>

      <section className="section final-cta" lang="id">
        <div className="shell final-cta-inner">
          <Eyebrow light>Pesan sesi</Eyebrow>
          <h2>Cek ketersediaan<br />untuk paket Anda.</h2>
          <p>Kirim kota, area, jumlah orang dan jendela dua jam. Kami membalas dengan kutipan untuk sesi grup atau paket minimal 3 sesi.</p>
          <div className="cluster">
            <Link to="/id/harga#quote-request" className="button button-primary">Cek ketersediaan<ArrowUpRight size={17} /></Link>
            <a href={COMPANY_EMAIL_HREF} className="button button-outline-light">Email kami</a>
          </div>
        </div>
      </section>
    </>
  )
}
