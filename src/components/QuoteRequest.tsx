import { WhatsappIcon } from '@hugeicons/core-free-icons'
import { useImperativeHandle, useMemo, useRef, useState, type Ref } from 'react'
import { AppIcon } from './AppIcon'
import { Link, useLocation, useSearchParams } from 'react-router'
import { publicServices } from '@/data/publicOffer'
import { serviceNameId } from '@/data/offerCopy'
import { trackChoice, trackEvent, trackWhatsApp } from '@/lib/analytics'
import { submitEnquiry } from '@/lib/submitEnquiry'
import { whatsappDraftUrl } from '@/lib/whatsapp'
import { EnquiryNote, HoneypotField } from './EnquiryFields'
import { Field } from './Primitives'

const TRAVEL = 'travel-assignment'
const GROUP = 'group-session'

export type PackSelector = { selectPack: (size: 3 | 5 | 10) => void }

type CityChoice = 'Bali' | 'Jakarta' | 'Other Indonesia'
type Props = { packRef?: Ref<PackSelector>; compact?: boolean; initialService?: string; initialCity?: 'Bali' | 'Jakarta'; initialProgramme?: string; groupOnly?: boolean; briefDetails?: boolean }

function readQuoteParams(hash: string, searchParams: URLSearchParams): URLSearchParams {
  const cleanHash = hash.startsWith('#') ? hash.slice(1) : hash
  if (cleanHash && cleanHash.includes('=')) {
    const merged = new URLSearchParams(cleanHash)
    for (const [key, value] of searchParams.entries()) {
      if (!merged.has(key)) merged.set(key, value)
    }
    return merged
  }
  return searchParams
}

function looksLikeEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

function looksLikePhone(value: string) {
  return value.replace(/\D/g, '').length >= 8
}

/** A short quote request: name, WhatsApp or email, place, discipline and a note. */
export default function QuoteRequest(props: Props) {
  const [searchParams] = useSearchParams()
  const { pathname, hash } = useLocation()
  const isId = pathname.startsWith('/id')
  const params = useMemo(() => readQuoteParams(hash, searchParams), [hash, searchParams])
  const paramKey = ['city', 'area', 'service', 'programme', 'participants'].map((key) => key + '=' + (params.get(key) || '')).join('&')
  return <QuoteRequestForm key={(props.initialService || '') + (props.initialCity || '') + (props.initialProgramme || '') + String(props.groupOnly || '') + String(props.briefDetails || '') + paramKey} isId={isId} params={params} {...props} />
}

function QuoteRequestForm({ packRef, isId, params, initialService, initialCity, initialProgramme, groupOnly = false, briefDetails = false }: Props & { isId: boolean; params: URLSearchParams }) {
  const requestedService = initialService || params.get('service') || ''
  const startService = groupOnly
    ? (publicServices.find((item) => item.slug === requestedService)?.slug || publicServices[0].slug)
    : requestedService === TRAVEL
      ? TRAVEL
      : (publicServices.find((item) => item.slug === requestedService)?.slug || '')
  const startCity: CityChoice = initialCity || (params.get('city') === 'Jakarta' ? 'Jakarta' : params.get('city') === 'Other Indonesia' ? 'Other Indonesia' : 'Bali')
  const startPack = initialProgramme || params.get('programme') || ''
  const [service, setService] = useState(startService)
  const [city, setCity] = useState<CityChoice>(startCity)
  const [programme, setProgramme] = useState(groupOnly ? GROUP : startPack)
  const [name, setName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [email, setEmail] = useState('')
  const [note, setNote] = useState('')
  const [area, setArea] = useState(params.get('area') || '')
  const [headcount, setHeadcount] = useState(params.get('participants') || '1')
  const [windowLabel, setWindowLabel] = useState('08:00–10:00')
  const [sending, setSending] = useState(false)
  const [drafting, setDrafting] = useState(false)
  const [notice, setNotice] = useState('')
  const [noticeTone, setNoticeTone] = useState<'error' | 'success' | ''>('')
  const honeypot = useRef<HTMLInputElement>(null)

  useImperativeHandle(packRef, () => ({
    selectPack(size) {
      setProgramme('pack-' + size)
      trackChoice('pack', size)
    },
  }), [])

  const selected = publicServices.find((item) => item.slug === service)
  const serviceLabel = service === TRAVEL
    ? (isId ? 'Pelatih perjalanan atau yacht' : 'Travel or onboard training')
    : selected
      ? (isId ? serviceNameId(selected.slug, selected.title) : selected.title)
      : (isId ? 'Belum dipilih' : 'Not chosen yet')
  const packLabel = programme === GROUP
    ? (isId ? 'Sesi grup' : 'Group session')
    : programme.startsWith('pack-')
      ? (isId ? 'Paket ' + programme.slice(5) + ' sesi' : programme.slice(5) + '-session pack')
      : ''
  const areaHint = params.get('area') || ''

  const message = [
    isId ? 'Halo PersonalFitness.id, saya ingin meminta penawaran tertulis.' : 'Hi PersonalFitness.id, I would like a written quote.',
    '',
    (isId ? 'Nama: ' : 'Name: ') + (name.trim() || (isId ? 'Akan dikonfirmasi' : 'To confirm')),
    whatsapp.trim() ? 'WhatsApp: ' + whatsapp.trim() : '',
    email.trim() ? 'Email: ' + email.trim() : '',
    (isId ? 'Lokasi: ' : 'Where: ') + city + ((briefDetails ? area : areaHint) ? ' · ' + (briefDetails ? area : areaHint) : ''),
    (isId ? 'Sesi: ' : 'Session: ') + serviceLabel,
    packLabel ? (isId ? 'Format: ' : 'Format: ') + packLabel : '',
    briefDetails ? 'Headcount: ' + headcount : '',
    briefDetails ? 'Two-hour window: ' + windowLabel : '',
    note.trim() ? (isId ? 'Catatan: ' : 'Note: ') + note.trim() : '',
    '',
    isId ? 'Mohon kirim kutipan tertulis. Ini belum pemesanan.' : 'Please send a written quote. This is not a booking yet.',
  ].filter(Boolean).join('\n')

  const t = isId
    ? {
        name: 'Nama Anda',
        whatsapp: 'Nomor WhatsApp',
        email: 'Email',
        contactHint: 'Isi WhatsApp atau email, salah satu cukup.',
        where: 'Di mana Anda berada?',
        session: 'Sesi yang diminati',
        note: 'Catatan singkat',
        noteHint: 'Opsional. Tujuan umum saja, tanpa detail kesehatan.',
        send: 'Kirim permintaan',
        sendBusy: 'Mengirim…',
        wa: 'Lanjut di WhatsApp',
        privacy: 'Jangan kirim nomor kartu, identitas, atau detail kesehatan. Lihat ',
        privacyLink: 'pemberitahuan privasi',
        needName: 'Isi nama Anda.',
        needContact: 'Isi nomor WhatsApp atau email agar kami bisa membalas.',
        needEmail: 'Isi email yang valid, atau gunakan nomor WhatsApp.',
      }
    : {
        name: 'Your name',
        whatsapp: 'WhatsApp number',
        email: 'Email',
        contactHint: 'WhatsApp or email is enough.',
        where: 'Where are you?',
        session: 'What are you looking for?',
        note: 'Short note',
        noteHint: 'Optional. Practical goals only; no health details.',
        send: 'Send request',
        sendBusy: 'Sending…',
        wa: 'Continue in WhatsApp',
        privacy: 'Keep card numbers, ID photos and health details out of this form. See our ',
        privacyLink: 'privacy notice',
        needName: 'Add your name.',
        needContact: 'Add a WhatsApp number or email so we can reply.',
        needEmail: 'Add a valid email, or use a WhatsApp number instead.',
      }

  function validate() {
    if (!name.trim()) return t.needName
    if (!whatsapp.trim() && !email.trim()) return t.needContact
    if (email.trim() && !looksLikeEmail(email)) return t.needEmail
    if (!email.trim() && whatsapp.trim() && !looksLikePhone(whatsapp)) return t.needContact
    return ''
  }

  async function sendRequest() {
    const problem = validate()
    if (problem) {
      setNoticeTone('error')
      setNotice(problem)
      return
    }
    setSending(true)
    setNotice('')
    setNoticeTone('')
    const result = await submitEnquiry({
      kind: 'quote',
      name,
      email: email.trim(),
      phone: whatsapp.trim(),
      message,
      page: window.location.pathname,
      website: honeypot.current?.value || '',
    }, isId ? 'id' : 'en')
    setSending(false)
    if (result.ok) {
      trackEvent('enquiry_email', { kind: 'quote', service: service || 'unspecified', city })
      setNoticeTone('success')
      setNotice(isId
        ? `Terkirim. Kami akan membalas${email.trim() ? ' ke ' + email.trim() : ' lewat WhatsApp'}. Tidak ada yang dipesan sampai Anda menerima kutipan tertulis.`
        : `Sent. We will reply${email.trim() ? ' to ' + email.trim() : ' on WhatsApp'}. Nothing is booked until you accept the written quote.`)
      return
    }
    setNoticeTone('error')
    setNotice(result.message)
  }

  const disciplines = [
    ...publicServices.map((item) => ({ slug: item.slug, label: isId ? serviceNameId(item.slug, item.title) : item.title })),
    { slug: TRAVEL, label: isId ? 'Perjalanan / yacht' : 'Travel / yacht' },
  ]

  return (
    <div className="estimator estimator-simple">
      <form className="estimator-form" onSubmit={(event) => { event.preventDefault(); void sendRequest() }} noValidate>
        <div className="quote-simple-grid">
          <Field label={t.name}>
            <input value={name} onChange={(event) => setName(event.target.value)} maxLength={100} autoComplete="name" required />
          </Field>
          <Field label={t.whatsapp} hint={t.contactHint}>
            <input type="tel" value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} maxLength={40} autoComplete="tel" />
          </Field>
          <Field label={t.email}>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} maxLength={180} autoComplete="email" />
          </Field>
        </div>

        <fieldset className="quote-pill-field">
          <legend>{t.where}</legend>
          <div className="quote-pills" role="radiogroup" aria-label={t.where}>
            {(['Bali', 'Jakarta', 'Other Indonesia'] as CityChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                aria-pressed={city === choice}
                onClick={() => setCity(choice)}
              >
                {isId && choice === 'Other Indonesia' ? 'Indonesia lainnya' : choice}
              </button>
            ))}
          </div>
        </fieldset>

        {briefDetails && !isId ? (
          <div className="quote-simple-grid">
            <Field label="Area">
              <input value={area} onChange={(event) => setArea(event.target.value)} maxLength={80} placeholder="e.g. Canggu or SCBD" />
            </Field>
            <Field label="Headcount">
              <select value={headcount} onChange={(event) => setHeadcount(event.target.value)}>
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].map((count) => (
                  <option key={count} value={count}>{count}</option>
                ))}
              </select>
            </Field>
            <Field label="Two-hour window">
              <select value={windowLabel} onChange={(event) => setWindowLabel(event.target.value)}>
                {['08:00–10:00', '10:00–12:00', '12:00–14:00', '14:00–16:00', '16:00–18:00', '18:00–20:00'].map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </Field>
          </div>
        ) : null}

        <fieldset className="quote-pill-field">
          <legend>{t.session}</legend>
          <div className="quote-pills" role="radiogroup" aria-label={t.session}>
            {disciplines.map((item) => (
              <button
                key={item.slug}
                type="button"
                aria-pressed={service === item.slug}
                onClick={() => setService(item.slug)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>

        <Field label={t.note} hint={t.noteHint}>
          <textarea value={note} onChange={(event) => setNote(event.target.value)} maxLength={400} rows={3} placeholder={isId ? 'mis. yoga pagi di Canggu minggu depan' : 'e.g. morning yoga in Canggu next week'} />
        </Field>

        <HoneypotField inputRef={honeypot} />
        <p className="small quote-privacy">
          {t.privacy}
          <Link to="/privacy">{t.privacyLink}</Link>.
        </p>
        <div className="cluster quote-actions">
          <button type="submit" className="button button-primary" disabled={sending}>{sending ? t.sendBusy : t.send}</button>
          <a
            className={'button button-outline' + (drafting ? ' is-busy' : '')}
            href={whatsappDraftUrl(message)}
            target="_blank"
            rel="noreferrer"
            onClick={() => {
              setDrafting(true)
              trackWhatsApp('quote_request', { service: service || 'unspecified', city })
              trackEvent('quote_request_used', { service: service || 'unspecified', city })
              window.setTimeout(() => setDrafting(false), 700)
            }}
          >
            <AppIcon icon={WhatsappIcon} size={16} />
            {drafting ? (isId ? 'Menyiapkan draf…' : 'Preparing draft…') : t.wa}
          </a>
        </div>
        <EnquiryNote text={notice} tone={noticeTone} />
      </form>
    </div>
  )
}
