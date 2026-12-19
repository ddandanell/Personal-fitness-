import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { useLocation } from 'react-router'
import { HoneypotField } from '@/components/EnquiryFields'
import { COMPANY_EMAIL, COMPANY_EMAIL_HREF } from '@/data/company'
import { REPLY_HOURS } from '@/data/offerCopy'
import type { SolutionSlug } from '@/data/solutions'
import { trackEvent, trackWhatsApp } from '@/lib/analytics'
import { submitEnquiry } from '@/lib/submitEnquiry'
import { WHATSAPP_DISPLAY, whatsappDraftUrl } from '@/lib/whatsapp'
import { corporateMessage, generalMessage, propertyManagerMessage, retreatMessage } from '@/data/whatsapp'

export type SolutionsInquiryProps = {
  solutionType: SolutionSlug
  heading?: string
  subheading?: string
  id?: string
}

const LABELS: Record<SolutionSlug, { title: string; orgPlaceholder: string; locationPlaceholder: string; datesPlaceholder: string; headcountPlaceholder: string; notesPlaceholder: string }> = {
  general: {
    title: 'B2B / Solutions Proposal',
    orgPlaceholder: 'Company, retreat brand, agency, or vessel',
    locationPlaceholder: 'Bali, Jakarta, Lombok, Komodo, Raja Ampat…',
    datesPlaceholder: 'Target dates or ongoing cadence',
    headcountPlaceholder: 'e.g. 12 guests or 25 staff',
    notesPlaceholder: 'Disciplines needed, venue type, equipment requirements, or schedule goals.',
  },
  retreats: {
    title: 'Retreat Solutions Proposal',
    orgPlaceholder: 'Retreat brand, host name, or venue',
    locationPlaceholder: 'e.g. Ubud, Canggu, Uluwatu, Sumba',
    datesPlaceholder: 'e.g. 14–21 May (7 days)',
    headcountPlaceholder: 'e.g. 16 retreat guests',
    notesPlaceholder: 'Daily session rhythm, disciplines (strength, yoga, Pilates, mobility), and equipment needs.',
  },
  corporate: {
    title: 'Corporate Wellness Proposal',
    orgPlaceholder: 'Company name',
    locationPlaceholder: 'e.g. South Jakarta (SCBD / Kemang) or Canggu',
    datesPlaceholder: 'e.g. 2x/week starting next month',
    headcountPlaceholder: 'e.g. 20–35 participating staff',
    notesPlaceholder: 'Preferred days/times, office or courtyard space, and wellness policy goals.',
  },
  'travel-agencies': {
    title: 'Travel Agency / DMC Package Proposal',
    orgPlaceholder: 'Travel agency, DMC, concierge, or villa group',
    locationPlaceholder: 'e.g. Ubud -> Seminyak -> Uluwatu -> Lombok',
    datesPlaceholder: 'e.g. 10-day itinerary in July',
    headcountPlaceholder: 'e.g. Family of 6 or incentive group of 30',
    notesPlaceholder: 'Guest profile, disciplines requested, and whether single-stop or multi-location continuity is needed.',
  },
  'property-managers': {
    title: 'Property Manager Rate Card',
    orgPlaceholder: 'Property management or villa company',
    locationPlaceholder: 'e.g. Canggu, Seminyak, Ubud',
    datesPlaceholder: 'e.g. start this month',
    headcountPlaceholder: 'e.g. 12 villas',
    notesPlaceholder: 'Guest profile, typical group sizes, and how you share services with guests.',
  },
  'remote-indonesia': {
    title: 'Remote Indonesia Assignment Proposal',
    orgPlaceholder: 'Vessel, charter broker, resort, estate, or company',
    locationPlaceholder: 'e.g. Komodo, Raja Ampat, Sumba, Mentawai',
    datesPlaceholder: 'e.g. 10-day charter or 3-month residency',
    headcountPlaceholder: 'e.g. 8 charter guests / resort programme',
    notesPlaceholder: 'Setting (yacht, private island, estate), staff accommodation, and required disciplines.',
  },
}


const LABELS_ID: Record<SolutionSlug, { title: string; orgPlaceholder: string; locationPlaceholder: string; datesPlaceholder: string; headcountPlaceholder: string; notesPlaceholder: string }> = {
  general: {
    title: 'Proposal B2B / Solusi',
    orgPlaceholder: 'Perusahaan, penyelenggara retreat, agen, atau kapal',
    locationPlaceholder: 'Bali, Jakarta, Lombok, Komodo, Raja Ampat…',
    datesPlaceholder: 'Tanggal atau jadwal rutin',
    headcountPlaceholder: 'mis. 12 tamu atau 25 karyawan',
    notesPlaceholder: 'Jenis sesi, jenis tempat, kebutuhan peralatan, atau target jadwal.',
  },
  retreats: {
    title: 'Proposal Retreat',
    orgPlaceholder: 'Penyelenggara retreat atau venue',
    locationPlaceholder: 'mis. Ubud, Canggu, Uluwatu, Sumba',
    datesPlaceholder: 'mis. 14–21 Mei (7 hari)',
    headcountPlaceholder: 'mis. 16 tamu retreat',
    notesPlaceholder: 'Jadwal sesi harian, jenis sesi (kekuatan, yoga, Pilates, mobilitas), dan kebutuhan peralatan.',
  },
  corporate: {
    title: 'Proposal Wellness Perusahaan',
    orgPlaceholder: 'Nama perusahaan',
    locationPlaceholder: 'mis. Jakarta Selatan (SCBD / Kemang) atau Canggu',
    datesPlaceholder: 'mis. 2x seminggu mulai bulan depan',
    headcountPlaceholder: 'mis. 20–35 karyawan',
    notesPlaceholder: 'Hari/jam yang diinginkan, ruang kantor atau halaman, dan tujuan program wellness.',
  },
  'travel-agencies': {
    title: 'Proposal Paket Agen Perjalanan / DMC',
    orgPlaceholder: 'Agen perjalanan, DMC, concierge, atau grup villa',
    locationPlaceholder: 'mis. Ubud -> Seminyak -> Uluwatu -> Lombok',
    datesPlaceholder: 'mis. itinerary 10 hari di bulan Juli',
    headcountPlaceholder: 'mis. keluarga 6 orang atau grup insentif 30 orang',
    notesPlaceholder: 'Profil tamu, jenis sesi, dan apakah tamu menginap di satu atau beberapa lokasi.',
  },
  'property-managers': {
    title: 'Rate Card Pengelola Properti',
    orgPlaceholder: 'Perusahaan pengelola properti atau villa',
    locationPlaceholder: 'mis. Canggu, Seminyak, Ubud',
    datesPlaceholder: 'mis. mulai bulan ini',
    headcountPlaceholder: 'mis. 12 villa',
    notesPlaceholder: 'Profil tamu, jumlah orang per grup, dan cara Anda menawarkan layanan ke tamu.',
  },
  'remote-indonesia': {
    title: 'Proposal Penugasan Indonesia Terpencil',
    orgPlaceholder: 'Kapal, broker charter, resor, estate, atau perusahaan',
    locationPlaceholder: 'mis. Komodo, Raja Ampat, Sumba, Mentawai',
    datesPlaceholder: 'mis. charter 10 hari atau 3 bulan',
    headcountPlaceholder: 'mis. 8 tamu charter / program resor',
    notesPlaceholder: 'Tempat (yacht, pulau pribadi, estate), akomodasi instruktur, dan jenis sesi.',
  },
}

export function SolutionsInquiry({
  solutionType,
  heading = 'Request a written proposal',
  subheading = 'Share the practical brief below. Our coordination team reviews feasibility, roster, and logistics, then replies with a clear written proposal.',
  id = 'proposal-form',
}: SolutionsInquiryProps) {
  const isId = useLocation().pathname.startsWith('/id')
  const meta = isId ? LABELS_ID[solutionType] : LABELS[solutionType]
  const [name, setName] = useState('')
  const [organization, setOrganization] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [location, setLocation] = useState('')
  const [dates, setDates] = useState('')
  const [headcount, setHeadcount] = useState('')
  const [notes, setNotes] = useState('')
  const [sending, setSending] = useState(false)
  const [statusTone, setStatusTone] = useState<'success' | 'error' | ''>('')
  const [statusMessage, setStatusMessage] = useState('')
  const honeypot = useRef<HTMLInputElement>(null)

  // WhatsApp drafts open with the approved section template (src/data/whatsapp.ts); the form details follow.
  const waOpening =
    solutionType === 'corporate'
      ? corporateMessage(/jakarta/i.test(location) ? 'Jakarta' : /bali|canggu|seminyak|ubud|sanur|uluwatu/i.test(location) ? 'Bali' : undefined, isId ? 'id' : 'en')
      : solutionType === 'property-managers'
        ? propertyManagerMessage(isId ? 'id' : 'en')
        : solutionType === 'general'
          ? generalMessage(isId ? 'id' : 'en')
          : retreatMessage(isId ? 'id' : 'en')
  const briefDetails = [
    isId ? `Halo PersonalFitness.id, saya ingin meminta ${meta.title}.` : `Hi PersonalFitness.id, I'd like to request a ${meta.title}.`,
    '',
    (isId ? 'Jenis solusi: ' : 'Solution track: ') + meta.title,
    name.trim() ? (isId ? 'Nama: ' : 'Contact name: ') + name.trim() : '',
    organization.trim() ? (isId ? 'Organisasi: ' : 'Organization: ') + organization.trim() : '',
    email.trim() ? `Email: ${email.trim()}` : '',
    phone.trim() ? (isId ? 'WhatsApp / Telepon: ' : 'WhatsApp / Phone: ') + phone.trim() : '',
    (isId ? 'Lokasi / Pulau: ' : 'Location / Island(s): ') + (location.trim() || (isId ? 'Akan dikonfirmasi' : 'To confirm')),
    (isId ? 'Tanggal / Durasi: ' : 'Target dates / Duration: ') + (dates.trim() || (isId ? 'Akan dikonfirmasi' : 'To confirm')),
    (isId ? 'Jumlah orang: ' : 'Group size / Headcount: ') + (headcount.trim() || (isId ? 'Akan dikonfirmasi' : 'To confirm')),
    notes.trim() ? (isId ? 'Catatan: ' : 'Program scope / Notes: ') + notes.trim() : '',
    '',
    isId ? 'Mohon cek kelayakan dan kirim proposal tertulis.' : 'Please review feasibility and send a written proposal.',
  ].filter(Boolean)
  const structuredBrief = briefDetails.join('\n')
  const whatsappBrief = [waOpening, '', ...briefDetails.slice(2)].join('\n')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim()) {
      setStatusTone('error')
      setStatusMessage(isId ? 'Mohon isi nama Anda.' : 'Please add your name so we know who to address.')
      return
    }
    if (!email.trim()) {
      setStatusTone('error')
      setStatusMessage(isId ? 'Mohon isi alamat email yang valid agar kami dapat mengirim proposal tertulis.' : 'Please add a valid email address so we can send the written proposal.')
      return
    }
    setSending(true)
    setStatusTone('')
    setStatusMessage('')
    const result = await submitEnquiry({
      kind: 'partner',
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
      company: organization.trim() || undefined,
      message: structuredBrief,
      page: typeof window !== 'undefined' ? window.location.pathname : `/solutions/${solutionType}`,
      website: honeypot.current?.value || '',
    }, isId ? 'id' : 'en')
    setSending(false)
    if (result.ok) {
      trackEvent('solutions_proposal_submit', { solution_type: solutionType })
      setStatusTone('success')
      setStatusMessage(
        isId
          ? `Permintaan diterima. Tim kami akan membalas ke ${email.trim()}. Tidak ada komitmen sampai Anda menyetujui proposal tertulis.`
          : `Proposal brief received. Our coordination team will reply to ${email.trim()} during ${REPLY_HOURS.replace('We reply between ', '').replace('.', '')}. Nothing is committed until you approve a written proposal.`,
      )
      return
    }
    setStatusTone('error')
    setStatusMessage(result.message)
  }

  return (
    <section className="sol-section sol-section--stone" id={id}>
      <div className="shell">
        <div className="sol-inquiry-shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">{meta.title}</p>
            <h2>{heading}</h2>
            <p className="sol-lead">{subheading}</p>
          </div>

          <form onSubmit={(event) => void handleSubmit(event)} noValidate>
            <div className="sol-form-grid">
              <label className="sol-field">
                <span>{isId ? 'Nama Anda *' : 'Your name *'}</span>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  placeholder={isId ? "Nama lengkap" : "Full name"}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </label>

              <label className="sol-field">
                <span>{isId ? 'Organisasi / Perusahaan / Agen' : 'Organization / Company / Agency'}</span>
                <input
                  type="text"
                  autoComplete="organization"
                  placeholder={meta.orgPlaceholder}
                  value={organization}
                  onChange={(event) => setOrganization(event.target.value)}
                />
              </label>

              <label className="sol-field">
                <span>{isId ? 'Email kerja *' : 'Work email *'}</span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={isId ? "Email kerja" : "Work email"}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>

              <label className="sol-field">
                <span>WhatsApp / {isId ? 'Telepon' : 'Phone'}</span>
                <input
                  type="tel"
                  autoComplete="tel"
                  placeholder="+62 …"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                />
              </label>

              <label className="sol-field">
                <span>{isId ? 'Lokasi / Pulau' : 'Location / Island(s)'}</span>
                <input
                  type="text"
                  placeholder={meta.locationPlaceholder}
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                />
              </label>

              <label className="sol-field">
                <span>{isId ? 'Tanggal / Durasi' : 'Target dates / Duration'}</span>
                <input
                  type="text"
                  placeholder={meta.datesPlaceholder}
                  value={dates}
                  onChange={(event) => setDates(event.target.value)}
                />
              </label>

              <label className="sol-field">
                <span>{isId ? 'Jumlah orang' : 'Group size / Headcount'}</span>
                <input
                  type="text"
                  placeholder={meta.headcountPlaceholder}
                  value={headcount}
                  onChange={(event) => setHeadcount(event.target.value)}
                />
              </label>

              <label className="sol-field" style={{ gridColumn: '1 / -1' }}>
                <span>{isId ? 'Kebutuhan program / Catatan' : 'Program scope / Practical notes'}</span>
                <textarea
                  rows={4}
                  placeholder={meta.notesPlaceholder}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />
              </label>
            </div>

            <HoneypotField inputRef={honeypot} />

            <div className="sol-actions" style={{ marginTop: 24 }}>
              <button type="submit" className="btn-primary" disabled={sending}>
                <Send size={16} aria-hidden="true" />
                {sending ? (isId ? 'Mengirim…' : 'Sending brief…') : isId ? 'Kirim permintaan proposal' : 'Send proposal brief'}
              </button>
              <a
                className="btn-whatsapp"
                href={whatsappDraftUrl(whatsappBrief)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsApp('solutions_' + solutionType)}
              >
                <MessageCircle size={16} aria-hidden="true" />
                {isId ? 'Kirim via WhatsApp' : 'Send via WhatsApp'} ({WHATSAPP_DISPLAY})
              </a>
            </div>

            {statusMessage && (
              <div
                className={`sol-status ${statusTone === 'error' ? 'sol-status--error' : 'sol-status--success'}`}
                role={statusTone === 'error' ? 'alert' : 'status'}
              >
                {statusTone === 'success' && <CheckCircle2 size={18} aria-hidden="true" />}
                <span>{statusMessage}</span>
              </div>
            )}

            <p className="sol-lead" style={{ marginTop: 18, fontSize: '0.9rem' }}>
              <Mail size={14} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
              {isId ? <>Lebih suka email? Tulis ke <a href={COMPANY_EMAIL_HREF}>{COMPANY_EMAIL}</a>. Kami membalas pukul 08:00-20:00 waktu Bali. Mohon jangan kirim data medis pribadi atau data pembayaran dalam pesan.</> : <>Prefer email directly? Write to <a href={COMPANY_EMAIL_HREF}>{COMPANY_EMAIL}</a>. {REPLY_HOURS} Please keep personal medical records and payment details out of enquiry messages.</>}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default SolutionsInquiry
