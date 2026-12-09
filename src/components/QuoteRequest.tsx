import { MessageCircle } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router'
import { areaPockets, programmes, quoteAreas, type City } from '@/data/catalog'
import { COMPANY_EMAIL } from '@/data/company'
import { AVAILABILITY_NOTE, AVAILABILITY_NOTE_ID, TRAVEL_DISCLAIMER, TRAVEL_DISCLAIMER_ID, serviceNameId } from '@/data/offerCopy'
import { publicServices } from '@/data/publicOffer'
import { trackEvent, trackWhatsApp } from '@/lib/analytics'
import { submitEnquiry } from '@/lib/submitEnquiry'
import { whatsappDraftUrl } from '@/lib/whatsapp'
import { EnquiryNote, HoneypotField } from './EnquiryFields'
import { CopyButton, Field } from './Primitives'

const NOT_SURE = 'not-sure'
const NOT_SURE_LABEL = 'Not sure, please recommend an option'

type Props = { compact?: boolean; initialService?: string; initialCity?: City }

/** A quote request form. It collects the practical details and sends them by email or WhatsApp. It never shows a price. */
export default function QuoteRequest(props: Props) {
  const [params] = useSearchParams()
  const isId = useLocation().pathname.startsWith('/id')
  return <QuoteRequestForm key={(props.initialService || '') + (props.initialCity || '') + params.toString()} isId={isId} {...props} />
}

function QuoteRequestForm({ compact = false, isId, initialService, initialCity }: Props & { isId: boolean }) {
  const [params] = useSearchParams()
  const first = publicServices.find((item) => item.slug === (initialService || params.get('service'))) || publicServices[0]
  const [service, setService] = useState(first.slug)
  const [city, setCity] = useState<City>(initialCity || (params.get('city') === 'Jakarta' ? 'Jakarta' : 'Bali'))
  const [area, setArea] = useState(params.get('area') || '')
  const [participants, setParticipants] = useState(first.slug !== 'boxing-fitness' && params.get('participants') === '2' ? '2' : '1')
  const [programme, setProgramme] = useState(programmes.some((item) => item.slug === params.get('programme')) ? params.get('programme') || NOT_SURE : NOT_SURE)
  const [timing, setTiming] = useState('')
  const [goals, setGoals] = useState('')
  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [sending, setSending] = useState(false)
  const [notice, setNotice] = useState('')
  const [noticeTone, setNoticeTone] = useState<'error' | 'success' | ''>('')
  const honeypot = useRef<HTMLInputElement>(null)
  const selected = publicServices.find((item) => item.slug === service) || publicServices[0]
  const cityHubs = useMemo(() => quoteAreas(city), [city])
  const areaName = cityHubs.flatMap((hub) => [hub, ...areaPockets(hub.slug)]).find((item) => item.slug === area)?.name
  const serviceName = isId ? serviceNameId(service, selected.title) : selected.title
  const packTitle = programmes.find((item) => item.slug === programme)?.title || NOT_SURE_LABEL
  const message = isId
    ? [
        `Halo PersonalFitness.id, saya ingin meminta kutipan untuk ${serviceName} di ${areaName || city}${timing ? ' pada ' + timing : ''}.`,
        '',
        'Layanan: ' + serviceName,
        'Kota: ' + city,
        'Area: ' + (areaName || 'Mohon konfirmasi'),
        'Jumlah tamu: ' + participants,
        goals ? 'Catatan: ' + goals : '',
        'Mohon kirim kutipan tertulis.',
      ].filter(Boolean).join('\n')
    : [
        `Hi PersonalFitness.id, I'd like a quote for ${serviceName} in ${areaName || city}${timing ? ' on ' + timing : ''} for ${participants} ${participants === '1' ? 'guest' : 'guests'}.`,
        '',
        'Service: ' + serviceName,
        'City: ' + city,
        'Area: ' + (areaName || 'Please confirm'),
        'Package: ' + packTitle,
        'Guests: ' + participants,
        goals ? 'Note: ' + goals : '',
        'Please send a written quote.',
      ].filter(Boolean).join('\n')

  async function sendEmail() {
    setSending(true)
    setNotice('')
    setNoticeTone('')
    const result = await submitEnquiry({ kind: 'quote', name: senderName, email: senderEmail, message, page: window.location.pathname, website: honeypot.current?.value || '' })
    setSending(false)
    if (result.ok) {
      trackEvent('enquiry_email', { kind: 'quote', service, city })
      setNoticeTone('success')
      setNotice(isId ? `Terkirim. Kami akan membalas ke ${senderEmail.trim()}. Tidak ada yang dipesan sampai Anda menerima kutipan tertulis.` : `Sent. We will reply to ${senderEmail.trim()}. Nothing is booked until you accept the written quote.`)
      return
    }
    setNoticeTone('error')
    setNotice(result.message)
  }

  const t = isId
    ? { service: 'Layanan', city: 'Kota', area: 'Area', later: 'Konfirmasi nanti', guests: 'Jumlah tamu', one: '1 orang', two: '2 orang', pack: 'Paket', window: 'Jadwal yang diinginkan', pref: 'Preferensi umum', prefHint: 'Tujuan praktis saja. Jangan tulis detail kesehatan di formulir ini.', name: 'Nama Anda', email: 'Email Anda', emailHint: 'Kami membalas ke alamat ini.', result: 'Kutipan tertulis', total: 'Kami kirim kutipan untuk Anda', send: 'Kirim lewat email', sendBusy: 'Mengirim…', wa: 'Lanjutkan di WhatsApp', copy: 'Salin permintaan', note: `Kirim permintaan ini lewat email ke ${COMPANY_EMAIL}, atau buka WhatsApp dan kirim sendiri drafnya. Tidak ada yang dipesan sampai Anda menerima kutipan tertulis.`, travel: city === 'Bali' ? TRAVEL_DISCLAIMER_ID : 'Perjalanan termasuk di Jakarta Selatan dan Pusat. Jakarta Utara, Barat, dan Timur dikutip setelah cek waktu.', avail: AVAILABILITY_NOTE_ID, boxing: 'Boxing hanya untuk satu orang.', pair: 'Yoga dan meditasi termasuk dua orang.' }
    : { service: 'Service', city: 'City', area: 'Area cluster', later: 'Confirm later', guests: 'Guests', one: '1 Guest', two: '2 Guests', pack: 'Package', window: 'Preferred window', pref: 'General preference', prefHint: 'Practical goals only. Keep health details out of this form.', name: 'Your name', email: 'Your email', emailHint: 'We reply to this address.', result: 'Written quote', total: 'We send a quote for your request', send: 'Email this request', sendBusy: 'Sending…', wa: 'Continue in WhatsApp', copy: 'Copy request', note: `Email this request to ${COMPANY_EMAIL}, or open WhatsApp when you want to send the draft yourself. Nothing is booked until you accept the written quote.`, travel: city === 'Bali' ? TRAVEL_DISCLAIMER : 'South and Central Jakarta include travel. North, West and East Jakarta are quoted after a timing check.', avail: AVAILABILITY_NOTE, boxing: 'Boxing is for one guest only.', pair: 'Yoga and meditation include up to two people.' }

  return (
    <div className={'estimator ' + (compact ? 'estimator-compact' : '')}>
      <form className="estimator-form" onSubmit={(event) => { event.preventDefault(); void sendEmail() }}>
        <div className="form-grid">
          <Field label={t.service}>
            <select value={service} onChange={(event) => { setService(event.target.value); if (event.target.value === 'boxing-fitness') setParticipants('1') }}>
              {publicServices.map((item) => <option value={item.slug} key={item.slug}>{isId ? serviceNameId(item.slug, item.title) : item.title}</option>)}
            </select>
          </Field>
          <Field label={t.city}>
            <select value={city} onChange={(event) => { setCity(event.target.value as City); setArea('') }}>
              <option>Bali</option>
              <option>Jakarta</option>
            </select>
          </Field>
          <Field label={t.area}>
            <select value={area} onChange={(event) => setArea(event.target.value)}>
              <option value="">{t.later}</option>
              {cityHubs.map((hub) => {
                const pockets = areaPockets(hub.slug)
                const label = (item: typeof hub) => item.name + (item.travelQuote ? ' (by request)' : '')
                if (!pockets.length) return <option value={hub.slug} key={hub.slug}>{label(hub)}</option>
                return (
                  <optgroup label={hub.name} key={hub.slug}>
                    <option value={hub.slug}>{label(hub)}</option>
                    {pockets.map((item) => <option value={item.slug} key={item.slug}>{label(item)}</option>)}
                  </optgroup>
                )
              })}
            </select>
          </Field>
          <fieldset className="guest-toggle-field">
            <legend>{t.guests}</legend>
            <div className="guest-toggle" role="radiogroup" aria-label={t.guests}>
              <button type="button" aria-pressed={participants === '1'} onClick={() => setParticipants('1')}>{t.one}</button>
              {service !== 'boxing-fitness' && <button type="button" aria-pressed={participants === '2'} onClick={() => setParticipants('2')}>{t.two}</button>}
            </div>
            <p className="small muted">{service === 'boxing-fitness' ? t.boxing : t.pair}</p>
          </fieldset>
          {!isId && (
            <Field label={t.pack}>
              <select value={programme} onChange={(event) => setProgramme(event.target.value)}>
                <option value={NOT_SURE}>{NOT_SURE_LABEL}</option>
                {programmes.map((item) => <option value={item.slug} key={item.slug}>{item.title}</option>)}
              </select>
            </Field>
          )}
          {!compact && (
            <>
              <Field label={t.window}>
                <input value={timing} onChange={(event) => setTiming(event.target.value)} placeholder={isId ? 'mis. 18 Des, 07:00-09:00' : 'e.g. 18 Dec, 07:00-09:00'} maxLength={120} />
              </Field>
              <Field label={t.pref} hint={t.prefHint}>
                <input value={goals} onChange={(event) => setGoals(event.target.value)} placeholder={isId ? 'mis. kekuatan pemula, jam pemulihan yang tenang' : 'e.g. beginner strength, a calm recovery hour'} maxLength={200} />
              </Field>
            </>
          )}
          <Field label={t.name}><input value={senderName} onChange={(event) => setSenderName(event.target.value)} maxLength={100} autoComplete="name" /></Field>
          <Field label={t.email} hint={t.emailHint}><input type="email" value={senderEmail} onChange={(event) => setSenderEmail(event.target.value)} maxLength={180} autoComplete="email" /></Field>
        </div>
        <HoneypotField inputRef={honeypot} />
        <p className="small muted">{t.note}</p>
      </form>
      <aside className="estimator-result">
        <p className="eyebrow eyebrow-light">{t.result}</p>
        <p className="estimate-total estimate-total-small">{t.total}</p>
        <p>{serviceName} · {participants} · {areaName || city}</p>
        <p className="small muted">{t.travel}</p>
        <p className="small muted">{t.avail}</p>
        <div className="cluster">
          <button type="button" className="button button-outline-light" disabled={sending} onClick={() => void sendEmail()}>{sending ? t.sendBusy : t.send}</button>
          <a className="button button-primary" href={whatsappDraftUrl(message)} target="_blank" rel="noreferrer" onClick={() => { trackWhatsApp('quote_request', { service, city }); trackEvent('quote_request_used', { service, city }) }}><MessageCircle size={16} />{t.wa}</a>
          <CopyButton value={message} label={t.copy} />
        </div>
        <EnquiryNote text={notice} tone={noticeTone} />
      </aside>
    </div>
  )
}
