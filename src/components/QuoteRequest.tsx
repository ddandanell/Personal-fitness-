import { MessageCircle } from 'lucide-react'
import { useImperativeHandle, useMemo, useRef, useState, type Ref } from 'react'
import { useLocation, useSearchParams } from 'react-router'
import { areaPockets, programmes, quoteAreas, type City } from '@/data/catalog'
import { COMPANY_EMAIL } from '@/data/company'
import { AVAILABILITY_NOTE, AVAILABILITY_NOTE_ID, TRAVEL_DISCLAIMER, TRAVEL_DISCLAIMER_ID, serviceNameId } from '@/data/offerCopy'
import { publicServices, allowsGroup } from '@/data/publicOffer'
import { PRICING, formatPrice } from '@/data/pricing'
import { trackChoice, trackEvent, trackWhatsApp } from '@/lib/analytics'
import { submitEnquiry } from '@/lib/submitEnquiry'
import { whatsappDraftUrl } from '@/lib/whatsapp'
import { groupMessage } from '@/data/whatsapp'
import { EnquiryNote, HoneypotField } from './EnquiryFields'
import { CopyButton, Field } from './Primitives'

const NOT_SURE = 'not-sure'
const TRAVEL = 'travel-assignment'
const TRAVEL_SETTINGS = ['Island stay or private residence', 'Hotel or resort', 'Yacht charter', 'Other or not sure']
const NOT_SURE_LABEL = 'Not sure, please recommend an option'
const GROUP = 'group-session'
const GROUP_GUESTS = '3+'
const GROUP_SIZES = ['3-5', '6-10', '10+'] as const
type GroupSize = typeof GROUP_SIZES[number]
const PRIVATE_GUESTS = '1-2'
const DEFAULT_PACK = 'pack-3'

export type PackSelector = { selectPack: (size: 3 | 5 | 10) => void }
const privateOnly = (slug: string) => !allowsGroup(slug)

type Props = { packRef?: Ref<PackSelector>; compact?: boolean; initialService?: string; initialCity?: City; initialProgramme?: string; groupOnly?: boolean }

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

/** A quote request form. It collects the practical details and sends them by email or WhatsApp. It never shows a price. */
export default function QuoteRequest(props: Props) {
  const [searchParams] = useSearchParams()
  const { pathname, hash } = useLocation()
  const isId = pathname.startsWith('/id')
  const params = useMemo(() => readQuoteParams(hash, searchParams), [hash, searchParams])
  const paramKey = ['city', 'area', 'service', 'programme', 'participants'].map((key) => key + '=' + (params.get(key) || '')).join('&')
  return <QuoteRequestForm key={(props.initialService || '') + (props.initialCity || '') + (props.initialProgramme || '') + String(props.groupOnly || '') + paramKey} isId={isId} params={params} {...props} />
}

function QuoteRequestForm({ packRef, compact = false, isId, params, initialService, initialCity, initialProgramme, groupOnly = false }: Props & { isId: boolean; params: URLSearchParams }) {
  const first = publicServices.find((item) => (!groupOnly || !privateOnly(item.slug)) && item.slug === (initialService || params.get('service'))) || publicServices[0]
  const [service, setService] = useState(!groupOnly && (initialService || params.get('service')) === TRAVEL ? TRAVEL : first.slug)
  const [setting, setSetting] = useState(TRAVEL_SETTINGS[0])
  const [destination, setDestination] = useState('')
  const [people, setPeople] = useState('')
  const travel = service === TRAVEL
  const [city, setCity] = useState<City>(initialCity || (params.get('city') === 'Jakarta' ? 'Jakarta' : 'Bali'))
  const [area, setArea] = useState(params.get('area') || '')
  const requestedProgramme = initialProgramme || params.get('programme') || ''
  const startProgramme = groupOnly || requestedProgramme === GROUP || programmes.some((item) => item.slug === requestedProgramme) ? (groupOnly ? GROUP : requestedProgramme) : DEFAULT_PACK
  const startGroup = startProgramme === GROUP && !privateOnly(first.slug)
  const [participants, setParticipants] = useState(startGroup || (!privateOnly(first.slug) && params.get('participants') === '3+') ? GROUP_GUESTS : PRIVATE_GUESTS)
  const [groupSize, setGroupSize] = useState<GroupSize>('3-5')
  const [programme, setProgramme] = useState(startProgramme === GROUP && !startGroup ? DEFAULT_PACK : startProgramme)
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
  const serviceName = travel ? (isId ? 'Pelatih perjalanan atau yacht' : 'Travel or onboard personal training') : isId ? serviceNameId(service, selected.title) : selected.title
  const groupLabel = isId ? 'Sesi grup (3+ tamu, satu harga grup)' : 'Group session (3+ guests, one group price)'
  useImperativeHandle(packRef, () => ({
    selectPack(size) {
      setProgramme('pack-' + size)
      trackChoice('pack', size)
      setParticipants(PRIVATE_GUESTS)
      if (travel) setService(publicServices[0].slug)
    },
  }), [travel])
  const pack = programmes.find((item) => item.slug === programme)
  const packTitle = programme === GROUP ? groupLabel : isId
    ? (pack ? pack.sessions + ' sesi' : 'Mohon rekomendasi paket')
    : pack?.title || NOT_SURE_LABEL
  // Shared form: the people choice decides the mode. 1-2 people = private pack (pack dropdown), 3+ people = group session (group size choice, no package dropdown).
  const groupMode = !travel && !privateOnly(service) && (groupOnly || participants === GROUP_GUESTS)
  const groupSizeLabel = groupSize === '3-5' ? (isId ? '3–5 orang' : '3–5 people') : groupSize === '6-10' ? (isId ? '6–10 orang' : '6–10 people') : (isId ? 'Lebih dari 10 orang (atas permintaan)' : 'More than 10 (on request)')
  const groupPrice = groupSize === '3-5' ? PRICING.groupSession.tiers[0].price : groupSize === '6-10' ? PRICING.groupSession.tiers[1].price : null
  const groupPriceLabel = groupPrice == null ? (isId ? 'Atas permintaan' : 'On request') : formatPrice(groupPrice)
  const guestsLabel = service === 'boxing-fitness' ? (isId ? '1 orang' : '1 person') : groupMode ? groupSizeLabel : participants === GROUP_GUESTS ? (isId ? '3+ orang (sesi grup)' : '3+ people (group session)') : (isId ? '1–2 orang (paket privat)' : '1–2 people (private pack)')
  const choosePack = (value: string) => {
    setProgramme(value)
    if (value !== NOT_SURE) trackChoice('pack', value)
  }
  const chooseBand = (value: GroupSize) => {
    setGroupSize(value)
    trackChoice('group', value)
  }
  const chooseGuests = (value: string) => { setParticipants(value); if (value === PRIVATE_GUESTS && programme === GROUP) setProgramme(DEFAULT_PACK) }
  const groupPeople = groupSize === '3-5' ? '3-5' : groupSize === '6-10' ? '6-10' : isId ? 'lebih dari 10' : 'more than 10'
  const groupDraft = [
    groupMessage({ people: groupPeople, area: areaName || city, date: timing.trim() || undefined }, isId ? 'id' : 'en'),
    '',
    (isId ? 'Layanan: ' : 'Service: ') + serviceName,
    (isId ? 'Kota: ' : 'City: ') + city,
    (isId ? 'Area: ' : 'Area: ') + (areaName || (isId ? 'Mohon konfirmasi' : 'Please confirm')),
    (isId ? 'Jumlah orang: ' : 'Group size: ') + groupSizeLabel,
    goals ? (isId ? 'Catatan: ' : 'Note: ') + goals : '',
    isId ? 'Mohon kirim kutipan tertulis.' : 'Please send a written quote.',
  ].filter(Boolean).join('\n')
  const message = travel
    ? [
        isId ? 'Halo PersonalFitness.id, saya ingin meminta proposal pelatihan perjalanan atau di atas yacht.' : "Hi PersonalFitness.id, I'd like a travel or onboard training proposal.",
        '',
        (isId ? 'Layanan: ' : 'Service: ') + serviceName,
        (isId ? 'Jenis tempat: ' : 'Setting: ') + setting,
        (isId ? 'Tujuan atau pelabuhan: ' : 'Destination or departure port: ') + (destination.trim() || (isId ? 'Akan dikonfirmasi' : 'To confirm')),
        (isId ? 'Tanggal: ' : 'Dates: ') + (timing.trim() || (isId ? 'Akan dikonfirmasi' : 'To confirm')),
        (isId ? 'Peserta: ' : 'People training: ') + (people.trim() || (isId ? 'Akan dikonfirmasi' : 'To confirm')),
        goals ? (isId ? 'Catatan: ' : 'Note: ') + goals : '',
        isId ? 'Mohon cek kelayakan dan kirim proposal tertulis.' : 'Please check feasibility and send one written proposal.',
      ].filter(Boolean).join('\n')
    : groupMode
    ? groupDraft
    : isId
    ? [
        `Halo PersonalFitness.id, saya ingin meminta kutipan untuk ${serviceName} di ${areaName || city}${timing ? ' pada ' + timing : ''}.`,
        '',
        'Layanan: ' + serviceName,
        'Kota: ' + city,
        'Area: ' + (areaName || 'Mohon konfirmasi'),
        'Paket: ' + packTitle,
        (groupMode ? 'Jumlah orang: ' : 'Jumlah tamu: ') + guestsLabel,
        groupMode ? 'Harga sesi grup: ' + groupPriceLabel : '',
        goals ? 'Catatan: ' + goals : '',
        'Mohon kirim kutipan tertulis.',
      ].filter(Boolean).join('\n')
    : [
        `Hi PersonalFitness.id, I'd like a quote for ${serviceName} in ${areaName || city}${timing ? ' on ' + timing : ''} for ${guestsLabel}.`,
        '',
        'Service: ' + serviceName,
        'City: ' + city,
        'Area: ' + (areaName || 'Please confirm'),
        'Package: ' + packTitle,
        (groupMode ? 'Group size: ' : 'Guests: ') + guestsLabel,
        groupMode ? 'Group session price: ' + groupPriceLabel : '',
        goals ? 'Note: ' + goals : '',
        'Please send a written quote.',
      ].filter(Boolean).join('\n')

  async function sendEmail() {
    setSending(true)
    setNotice('')
    setNoticeTone('')
    const result = await submitEnquiry({ kind: 'quote', name: senderName, email: senderEmail, message, page: window.location.pathname, website: honeypot.current?.value || '' }, isId ? 'id' : 'en')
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
    ? { service: 'Layanan', city: 'Kota', area: 'Area', later: 'Konfirmasi nanti', guests: 'Jumlah peserta', one: '1–2 orang · paket privat', two: '2 orang', group: '3+ orang · sesi grup', pack: 'Paket (minimal 3 sesi)', window: 'Jadwal yang diinginkan', pref: 'Preferensi umum', prefHint: 'Tujuan praktis saja. Jangan tulis detail kesehatan di formulir ini.', name: 'Nama Anda', email: 'Email Anda', emailHint: 'Kami membalas ke alamat ini.', result: 'Kutipan tertulis', total: 'Kami kirim kutipan untuk Anda', send: 'Kirim lewat email', sendBusy: 'Mengirim…', wa: 'Lanjutkan di WhatsApp', copy: 'Salin permintaan', note: `Kirim permintaan ini lewat email ke ${COMPANY_EMAIL}, atau buka WhatsApp dan kirim sendiri drafnya. Tidak ada yang dipesan sampai Anda menerima kutipan tertulis.`, travel: city === 'Bali' ? TRAVEL_DISCLAIMER_ID : 'Perjalanan termasuk di Jakarta Selatan dan Pusat. Jakarta Utara, Barat, dan Timur dikutip setelah cek waktu.', avail: AVAILABILITY_NOTE_ID, boxing: 'Boxing hanya satu lawan satu, sebagai paket personal 3, 5 atau 10 sesi.', pair: '1–2 orang: paket personal 3, 5 atau 10 sesi. 3+ orang: sesi grup dengan satu harga grup.' }
    : { service: 'Service', city: 'City', area: 'Area cluster', later: 'Confirm later', guests: 'People', one: '1–2 people · private pack', two: '2 Guests', group: '3+ people · group session', pack: 'Package (minimum 3 sessions)', window: 'Preferred window', pref: 'General preference', prefHint: 'Practical goals only. Keep health details out of this form.', name: 'Your name', email: 'Your email', emailHint: 'We reply to this address.', result: 'Written quote', total: 'We send a quote for your request', send: 'Email this request', sendBusy: 'Sending…', wa: 'Continue in WhatsApp', copy: 'Copy request', note: `Email this request to ${COMPANY_EMAIL}, or open WhatsApp when you want to send the draft yourself. Nothing is booked until you accept the written quote.`, travel: city === 'Bali' ? TRAVEL_DISCLAIMER : 'South and Central Jakarta include travel. North, West and East Jakarta are quoted after a timing check.', avail: AVAILABILITY_NOTE, boxing: 'Boxing is coached one to one, as a personal pack of 3, 5 or 10 sessions.', pair: '1–2 people: a personal pack of 3, 5 or 10 sessions. 3+ people: a group session at one group price.' }

  return (
    <div className={'estimator ' + (compact ? 'estimator-compact' : '')}>
      <form className="estimator-form" onSubmit={(event) => { event.preventDefault(); void sendEmail() }}>
        <div className="form-grid">
          <Field label={t.service}>
            <select value={service} onChange={(event) => { setService(event.target.value); if (privateOnly(event.target.value)) { setParticipants(PRIVATE_GUESTS); if (programme === GROUP) setProgramme(DEFAULT_PACK) } }}>
              {publicServices.filter((item) => !groupOnly || !privateOnly(item.slug)).map((item) => <option value={item.slug} key={item.slug}>{isId ? serviceNameId(item.slug, item.title) : item.title}</option>)}
              {!groupOnly && <option value={TRAVEL}>{isId ? 'Pelatih perjalanan atau yacht' : 'Travel or onboard personal training'}</option>}
            </select>
          </Field>
          {travel ? (
            <>
              <Field label={isId ? 'Jenis tempat' : 'Setting'}>
                <select value={setting} onChange={(event) => setSetting(event.target.value)}>
                  {TRAVEL_SETTINGS.map((item) => <option key={item}>{item}</option>)}
                </select>
              </Field>
              <Field label={isId ? 'Tujuan atau pelabuhan keberangkatan' : 'Destination or departure port'}>
                <input value={destination} onChange={(event) => setDestination(event.target.value)} placeholder={isId ? 'mis. villa di Lombok, atau charter dari Labuan Bajo' : 'e.g. island villa in Lombok, or charter from Labuan Bajo'} maxLength={120} />
              </Field>
              <Field label={isId ? 'Jumlah peserta' : 'People training'}>
                <input value={people} onChange={(event) => setPeople(event.target.value)} placeholder={isId ? 'mis. 2 dewasa' : 'e.g. 2 adults, shared sessions'} maxLength={80} />
              </Field>
            </>
          ) : (<>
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
                const label = (item: typeof hub) => item.name + (item.travelQuote ? (isId ? ' (atas permintaan)' : ' (by request)') : '')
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
          {!groupOnly && (
          <fieldset className="guest-toggle-field">
              <legend>{t.guests}</legend>
              <div className="guest-toggle" role="radiogroup" aria-label={t.guests}>
                <button type="button" aria-pressed={participants === PRIVATE_GUESTS} onClick={() => chooseGuests(PRIVATE_GUESTS)}>{service === 'boxing-fitness' ? (isId ? '1 orang' : '1 person') : t.one}</button>
                {!privateOnly(service) && <button type="button" aria-pressed={participants === GROUP_GUESTS} onClick={() => chooseGuests(GROUP_GUESTS)}>{t.group}</button>}
              </div>
              <p className="small muted">{service === 'boxing-fitness' ? t.boxing : service === 'guided-meditation' ? (isId ? 'Meditasi terpandu untuk satu atau dua orang.' : 'Guided meditation is for one or two guests.') : t.pair}</p>
            </fieldset>

          )}
          {groupMode && (
          <fieldset className="guest-toggle-field">
              <legend>{isId ? 'Jumlah orang' : 'Group size'}</legend>
              <div className="guest-toggle" role="radiogroup" aria-label={isId ? 'Jumlah orang' : 'Group size'}>
                <button type="button" aria-pressed={groupSize === '3-5'} onClick={() => chooseBand('3-5')}>{isId ? '3–5 orang' : '3–5 people'}</button>
                <button type="button" aria-pressed={groupSize === '6-10'} onClick={() => chooseBand('6-10')}>{isId ? '6–10 orang' : '6–10 people'}</button>
                <button type="button" aria-pressed={groupSize === '10+'} onClick={() => chooseBand('10+')}>{isId ? 'Lebih dari 10 (atas permintaan)' : 'More than 10 (on request)'}</button>
              </div>
              <p className="small muted">{(isId ? 'Harga sesi grup: ' : 'Group session price: ') + groupPriceLabel + (isId ? '. ' : '. ')}</p>
            </fieldset>

          )}
          </>)}
          {!travel && !groupMode && (
            <Field label={t.pack}>
              <select value={programme} onChange={(event) => choosePack(event.target.value)}>
                {programmes.map((item) => <option value={item.slug} key={item.slug}>{isId ? 'Paket ' + item.sessions + ' sesi' : item.title}</option>)}
                <option value={NOT_SURE}>{isId ? 'Belum yakin, mohon rekomendasi' : NOT_SURE_LABEL}</option>
              </select>
            </Field>
          )}
          {!compact && (
            <>
              <Field label={travel ? (isId ? 'Tanggal' : 'Dates') : t.window}>
                <input value={timing} onChange={(event) => setTiming(event.target.value)} placeholder={travel ? (isId ? 'mis. 3 sampai 10 Maret' : 'e.g. 3 to 10 March, flexible by a day') : isId ? 'mis. 18 Des, 07:00-09:00' : 'e.g. 18 Dec, 07:00-09:00'} maxLength={120} />
              </Field>
              <Field label={t.pref} hint={t.prefHint}>
                <input value={goals} onChange={(event) => setGoals(event.target.value)} placeholder={isId ? 'mis. kekuatan pemula, mobilitas yang tenang' : 'e.g. beginner strength, a calm mobility session'} maxLength={200} />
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
        <p>{travel ? serviceName + ' · ' + setting : serviceName + ' · ' + guestsLabel + ' · ' + (areaName || city)}</p>
        <p className="small muted">{travel ? (isId ? 'Kelayakan dicek untuk setiap tujuan. Tujuan, jadwal, profesional, pengaturan dan harga lengkap disepakati secara tertulis dalam proposal.' : 'Feasibility is checked for each destination. The destination, schedule, professional, arrangements and full price are agreed in writing in the proposal.') : t.travel}</p>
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
