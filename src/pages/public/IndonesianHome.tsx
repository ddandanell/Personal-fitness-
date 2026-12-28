import { serviceNameId } from '@/data/offerCopy'
import { ArrowUpRight, Check, MapPin } from 'lucide-react'
import { Link } from 'react-router'
import { Eyebrow, IntroText, SectionTitle, TextLink } from '@/components/Primitives'
import QuoteRequest from '@/components/QuoteRequest'
import StructuredData from '@/components/StructuredData'
import { faqJsonLd } from '@/lib/schema'
import { COMPANY_EMAIL_HREF } from '@/data/company'
import { WHATSAPP_DISPLAY } from '@/lib/whatsapp'
import { indexableServices } from '@/data/publicOffer'
import { seoOverride } from '@/data/seoOverrides'
import { waGeneral } from '@/data/whatsapp'
import { leadCoaches, trainerPhotoSrcSet } from '@/data/trainers'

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

const whyUs = [
  ['Instruktur yang disebut', 'Viona memimpin yoga setelah pelatihan 200 jam Yoga Alliance. Putri memimpin Pilates. Indra memimpin latihan kekuatan dan telah melatih lebih dari 100 klien di Bali sejak 2022. Nama instruktur ada di kutipan.'],
  ['Peralatan dibawa pelatih', 'Matras, band, dan alat portabel datang bersama sesi, jadi Anda bisa berlatih di villa, rumah, atau kantor.'],
  ['Program yang disesuaikan', 'Kebanyakan klien mengambil paket dan menjaga ritme mingguan. Rencana mengikuti jadwal dan tujuan Anda.'],
  ['Kutipan tertulis sebelum bayar', 'Kutipan menyebut pelatih, jam, tempat, dan total. Penjadwalan ulang gratis hingga 24 jam sebelumnya, jika tersedia.'],
  ['Bahasa Inggris dan Indonesia', 'Minta bahasa yang Anda mau. Kami membalas pukul 08:00-20:00 waktu Bali.'],
]

const steps = [
  ['01', 'Kirim pesan WhatsApp', 'Tulis kota, area, jenis sesi, jumlah orang, dan jendela dua jam. Kami balas dengan langkah berikutnya.'],
  ['02', 'Baca kutipan tertulis', 'Kami mencocokkan pelatih, mengecek ruang, lalu mengirim satu kutipan tertulis sebelum Anda bayar.'],
  ['03', 'Berlatih di tempat Anda', 'Pelatih datang ke villa, rumah, atau kantor dengan alat yang disepakati, pada jam di kutipan.'],
]

const coachRolesId: Record<string, string> = {
  Indra: 'Pelatih Kekuatan & Mekanika Tubuh',
  Putri: 'Pelatih Pilates',
  Viona: 'Pelatih Yoga',
  Shein: 'Pelatih Yoga & Mat Pilates',
  Lidiya: 'Pelatih Yoga & Tai Chi',
  Hendy: 'Pelatih Pilates',
}

const coachBiosId: Record<string, string> = {
  Indra: 'Pelatih kekuatan dengan pengalaman lebih dari 5 tahun dan latar belakang powerlifting, berfokus pada mekanika tubuh dan teknik. Latihan energik dengan perhatian yang tenang dan teknis pada form.',
  Putri: 'Instruktur Pilates Mat, Reformer, dan Floating bersertifikat yang memadukan latihan intens untuk otot inti dengan koreksi postur. Hangat, tenang, dan memberi semangat di setiap sesi.',
  Viona: 'Pengajar yoga Hatha, Vinyasa, dan Gentle Flow dengan pelatihan 200 jam Yoga Alliance. Pendampingan yang tenang dan penuh kesadaran dengan alignment yang tepat, latihan napas, dan arahan yang jelas.',
  Shein: 'Pengajar yoga dengan pelatihan 250 jam dan sertifikasi Mat Pilates Level 1 & 2, mengajar yoga Vinyasa dan Yin serta mat Pilates. Sesi yang ramah dan terstruktur dengan modifikasi yang mendukung.',
  Lidiya: 'Pelatih yoga dan Tai Chi dengan pengalaman mengajar 8 tahun dan pelatihan 200 jam Yoga Alliance. Sesi yang hangat, tenang namun energik, cocok untuk pemula dan latihan restoratif.',
  Hendy: 'Pelatih Pilates dengan pengalaman mengajar lebih dari 4 tahun dan latar belakang personal training serta bela diri. Pilates yang penuh kesadaran dan terkontrol untuk membangun kekuatan, mobilitas, dan postur.',
}

export default function IndonesianHome() {
  return (
    <>
      <StructuredData data={faqJsonLd([...faqs])} />
      <section className="sales-hero" lang="id">
        <div className="shell sales-hero-grid">
          <div className="sales-hero-copy">
            <Eyebrow light>Bali · Jakarta · Indonesia</Eyebrow>
            <h1>{ID_SEO?.h1 || 'Personal trainer datang ke rumah di Bali dan Jakarta'}</h1>
            <p className="hero-lede">{ID_SEO?.intro ? <IntroText text={ID_SEO.intro} /> : 'Personal trainer datang ke rumah di Bali dan Jakarta. Latihan kekuatan, yoga, Pilates, dan mobilitas hadir bersama instruktur yang disebut. Anda mendapat kutipan tertulis sebelum bayar.'}</p>
            <div className="cluster">
              <Link to="/id/harga#quote-request" className="button button-primary">Minta kutipan tertulis<ArrowUpRight size={17} /></Link>
              <a href={waGeneral('id')} target="_blank" rel="noopener noreferrer" className="button button-outline-light">WhatsApp kami</a>
            </div>
            <p className="hero-micro">Kutipan tertulis sebelum Anda bayar. WhatsApp {WHATSAPP_DISPLAY}.</p>
          </div>
          <div className="hero-session-image">
            <img src="/images/sessions/real/bali-villa-bale.webp" sizes="100vw" width="1600" height="900" alt="Pelatih privat mendampingi klien dewasa di villa" loading="eager" decoding="async" fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="section journey-who" lang="id">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Siapa kami</Eyebrow>
            <h2>Pelatih kebugaran yang datang ke tempat Anda.</h2>
            <p className="large-copy">PersonalFitness.id adalah tim pelatih yang dikelola perusahaan untuk latihan personal, kekuatan, yoga, Pilates, mobilitas, dan wellness. Kami melayani individu dan keluarga, grup villa dan retreat, serta perusahaan yang ingin sesi tim rutin.</p>
            <p>Ini latihan di ruang Anda, bukan keanggotaan studio. Lihat <Link to="/id/solusi">solusi untuk perusahaan dan mitra</Link>.</p>
          </div>
          <ul className="check-list large-list">
            {['Individu dan keluarga', 'Grup villa dan retreat', 'Perusahaan dan tim kantor', 'Sesi dalam bahasa Inggris atau Indonesia'].map((item) => (
              <li key={item}><Check size={19} />{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-light journey-why" lang="id">
        <div className="shell">
          <SectionTitle eyebrow="Mengapa memilih kami" title="Pelatih yang jelas, nama yang disebut, rencana tertulis." copy="Ini fakta yang kami tulis di setiap kutipan. Rincian paket ada di halaman harga jika Anda ingin memeriksanya." />
          <ul className="journey-why-list">
            {whyUs.map(([title, copy]) => (
              <li key={title}><strong>{title}</strong><span>{copy}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section journey-work" lang="id">
        <div className="shell">
          <SectionTitle eyebrow="Yang kami lakukan" title="Tujuh disiplin, disusun mengikuti minggu Anda." copy="Pilih latihan kekuatan, yoga, mat Pilates, mobilitas, tinju, tari, atau meditasi. Kami menyusun program yang mengikuti jam, ruang, dan tujuan Anda." action={<TextLink to="/services">Semua sesi (EN)</TextLink>} />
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

      <section className="section section-light" lang="id">
        <div className="shell">
          <div className="sol-section-head">
            <div>
              <Eyebrow>Cara kami bekerja</Eyebrow>
              <h2>Paket privat, grup villa, atau program perusahaan.</h2>
              <p>Klien perorangan biasanya menjaga paket 3, 5, atau 10 sesi. Grup memesan satu jam bersama. Perusahaan dapat menjalankan sesi tim rutin. Lihat <Link to="/id/paket-personal">paket personal</Link>, <Link to="/id/sesi-grup">sesi grup</Link>, atau <Link to="/id/solusi">solusi</Link>.</p>
              <p>Jika Anda ingin melihat angka paket, buka <Link to="/id/harga">harga</Link>. WhatsApp {WHATSAPP_DISPLAY}.</p>
            </div>
          </div>
          <div className="journey-steps">
            {steps.map(([number, title, copy]) => (
              <div className="journey-step" key={number}>
                <span className="journey-step-num">{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section journey-cover" lang="id">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Cakupan di Indonesia</Eyebrow>
            <h2>Bali dan Jakarta adalah dua zona utama.</h2>
            <p className="large-copy">PersonalFitness.id bekerja di seluruh Indonesia. Sebagian besar sesi berjalan di Bali — Canggu, Seminyak, Ubud, Sanur, dan Uluwatu — serta di Jakarta Selatan dan Jakarta Pusat. Perjalanan sudah termasuk di Canggu, Seminyak, Sanur, dan Ubud. Area Bali lain, termasuk Uluwatu, serta Jakarta Utara, Barat, dan Timur dikonfirmasi secara tertulis.</p>
            <p>Canggu mencakup Berawa, Batu Bolong, Pererenan, dan Echo Beach. Petitenget termasuk Seminyak.</p>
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

      <section className="section section-light" lang="id">
        <div className="shell">
          <SectionTitle eyebrow="Instruktur terseleksi" title="Sebagian dari instruktur terseleksi kami" copy="Sebagian dari instruktur terseleksi kami di bidang kekuatan, Pilates, yoga, mobilitas, dan Tai Chi. Setiap instruktur ditentukan berdasarkan disiplin dan area, dan namanya tercantum di kutipan tertulis sebelum Anda konfirmasi." />
          <div className="grid-3">
            {leadCoaches.map((coach) => (
              <article className="sol-card trainer-card" key={coach.name}>
                <div className="trainer-photo">
                  <img
                    src={coach.photo}
                    srcSet={trainerPhotoSrcSet(coach.photo)}
                    sizes="(max-width: 680px) 92vw, (max-width: 960px) 46vw, 30vw"
                    alt={coach.photoAlt}
                    width={800}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="trainer-card-copy">
                  <p className="eyebrow">{coachRolesId[coach.name]}</p>
                  <h3 className="trainer-card-name">{coach.name}</h3>
                  <p className="trainer-card-bio">{coachBiosId[coach.name]}</p>
                </div>
              </article>
            ))}
          </div>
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
