import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, CalendarDays, Plus, Trash2 } from 'lucide-react'
import { getService, quoteAreas, type City } from '@/data/catalog'
import { EnquiryNote, HoneypotField } from './EnquiryFields'
import { CopyButton, Eyebrow, Field } from './Primitives'
import { defaultVisits, estimateWellnessPlan, planServices, weekDays, wellnessPlanMessage, type PlanVisit } from '@/lib/wellnessPlan'
import { RESCHEDULE_NOTE } from '@/data/offerCopy'
import { trackEvent, trackWhatsApp } from '@/lib/analytics'
import { submitEnquiry } from '@/lib/submitEnquiry'
import { whatsappDraftUrl } from '@/lib/whatsapp'

export default function WellnessSchedule() {
  const [city, setCity] = useState<City>('Bali')
  const [area, setArea] = useState('canggu')
  const [weeks, setWeeks] = useState(4)
  const [startDate, setStartDate] = useState('')
  const [visits, setVisits] = useState<PlanVisit[]>(defaultVisits)
  const [review, setReview] = useState(false)
  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [sending, setSending] = useState(false)
  const [notice, setNotice] = useState('')
  const [noticeTone, setNoticeTone] = useState<'error' | 'success' | ''>('')
  const reviewHeading = useRef<HTMLHeadingElement>(null)
  const honeypot = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (!review) return
    reviewHeading.current?.focus({ preventScroll: true })
    reviewHeading.current?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }, [review])
  const input = { city, area, weeks, startDate, visits }
  const estimate = estimateWellnessPlan(input)
  const message = wellnessPlanMessage(input)
  const update = (id: string, change: Partial<PlanVisit>) => { setVisits((items) => items.map((item) => item.id === id ? { ...item, ...change } : item)); setReview(false) }
  const add = () => { setVisits((items) => [...items, { id: 'visit-' + Date.now(), service: 'mat-pilates', day: 'Wednesday', time: '09:00', participants: 1 }]); setReview(false) }
  async function sendEmail() {
    setSending(true)
    setNotice('')
    setNoticeTone('')
    const result = await submitEnquiry({
      kind: 'schedule',
      name: senderName,
      email: senderEmail,
      message,
      page: window.location.pathname,
      website: honeypot.current?.value || '',
    })
    setSending(false)
    if (result.ok) {
      trackEvent('enquiry_email', { kind: 'schedule', city })
      setNoticeTone('success')
      setNotice(`Sent. We will reply to ${senderEmail.trim()}. Nothing is booked until you accept the written quote.`)
      return
    }
    setNoticeTone('error')
    setNotice(result.message)
  }
  return <div className="schedule-builder" id="schedule-builder">
    <div className="schedule-controls">
      <div className="schedule-heading"><CalendarDays size={23} /><div><Eyebrow>Your weekly rhythm</Eyebrow><h2>Make room for feeling good.</h2></div></div>
      <p>Choose your sessions for a typical week. We repeat that rhythm for your chosen number of weeks, then confirm dates and availability with you.</p>
      <div className="plan-settings">
        <Field label="City"><select value={city} onChange={(event) => { const next = event.target.value as City; setCity(next); setArea(quoteAreas(next)[0].slug); setReview(false) }}><option>Bali</option><option>Jakarta</option></select></Field>
        <Field label="Area"><select value={area} onChange={(event) => { setArea(event.target.value); setReview(false) }}>{quoteAreas(city).map((item) => <option key={item.slug} value={item.slug}>{item.name}{item.travelQuote ? ' (by request)' : ''}</option>)}</select></Field>
        <Field label="Plan length"><select value={weeks} onChange={(event) => { setWeeks(Number(event.target.value)); setReview(false) }}>{[1, 2, 3, 4].map((count) => <option key={count} value={count}>{count} {count === 1 ? 'week' : 'weeks'}</option>)}</select></Field>
        <Field label="Preferred start date" hint="Optional, local date"><input type="date" value={startDate} onChange={(event) => { setStartDate(event.target.value); setReview(false) }} /></Field>
      </div>
      <div className="plan-visit-list">
        {visits.map((visit, index) => <fieldset className="plan-visit" key={visit.id}>
          <legend>Session {index + 1}</legend>
          <Field label={'Service for session ' + (index + 1)}><select value={visit.service} onChange={(event) => update(visit.id, { service: event.target.value, participants: event.target.value === 'boxing-fitness' ? 1 : visit.participants })}>{planServices.map((slug) => <option key={slug} value={slug}>{getService(slug)?.title}</option>)}</select></Field>
          <div className="plan-visit-timing">
            <Field label={'Day for session ' + (index + 1)}><select value={visit.day} onChange={(event) => update(visit.id, { day: event.target.value })}>{weekDays.map((day) => <option key={day}>{day}</option>)}</select></Field>
            <Field label={'Time for session ' + (index + 1)}><input type="time" value={visit.time} onChange={(event) => update(visit.id, { time: event.target.value })} required /></Field>
            <Field label={'People for session ' + (index + 1)}><input type="number" min="1" max={visit.service === 'boxing-fitness' ? 1 : 2} step="1" value={visit.participants} onChange={(event) => update(visit.id, { participants: Number(event.target.value) })} required /></Field>
          </div>
          <button type="button" className="plan-remove" disabled={visits.length === 1} onClick={() => { setVisits((items) => items.filter((item) => item.id !== visit.id)); setReview(false) }} aria-label={'Remove session ' + (index + 1)}><Trash2 size={16} />Remove</button>
        </fieldset>)}
      </div>
      <button type="button" className="button button-outline" onClick={add} disabled={visits.length >= 12}><Plus size={16} />Add another weekly session</button>
      <p className="small muted">Need a different window or a pair session? <Link className="inline-link" to="/contact">Check availability.</Link></p>
    </div>
    <aside className="plan-summary" aria-label="Your plan summary">
      <Eyebrow light>Your plan, together</Eyebrow><h3>{estimate.totalVisits} sessions.<br />One conversation.</h3>
      <div className="plan-week-preview">{[...visits].sort((a, b) => weekDays.indexOf(a.day as typeof weekDays[number]) - weekDays.indexOf(b.day as typeof weekDays[number]) || a.time.localeCompare(b.time)).map((visit) => <div key={visit.id}><span>{visit.day.slice(0, 3)}<small>{visit.time}</small></span><p>{getService(visit.service)?.title}<small>{visit.participants} {visit.participants === 1 ? 'person' : 'people'} · weekly</small></p></div>)}</div>
      <dl className="plan-totals"><div><dt>Travel</dt><dd>{city === 'Bali' ? 'Included in all four named Bali areas' : 'South and Central included; other areas by quote'}</dd></div><div><dt>Quote</dt><dd>Written quote for your schedule</dd></div></dl>
      {estimate.invalid && <p className="plan-warning" role="status">{estimate.collisions ? 'Some sessions overlap. Choose different times to review your plan.' : 'Check your area, session time and whole participant count.'}</p>}
      <p className="plan-small">We confirm the package and the total in your written quote. Dates are subject to instructor availability and location confirmation.</p>
      <button type="button" className="button button-light" disabled={estimate.invalid} onClick={() => setReview(true)}>Review my schedule<ArrowUpRight size={16} /></button>
      <p className="plan-small">Payment details are in the written quote. No automatic renewal.</p>
    </aside>
    {review && <section className="plan-review" aria-label="Review schedule enquiry">
      <Eyebrow>Ready for your coordinator</Eyebrow><h2 ref={reviewHeading} tabIndex={-1}>Your schedule enquiry.</h2><p>Review the details, then email them or open WhatsApp. This planner does not process payment, save a health record or confirm a booking.</p><pre>{message}</pre>
      <div className="form-grid">
        <Field label="Your name"><input value={senderName} onChange={(event) => setSenderName(event.target.value)} maxLength={100} autoComplete="name" /></Field>
        <Field label="Your email" hint="We reply to this address."><input type="email" value={senderEmail} onChange={(event) => setSenderEmail(event.target.value)} maxLength={180} autoComplete="email" /></Field>
      </div>
      <HoneypotField inputRef={honeypot} />
      <div className="cluster"><button type="button" className="button button-primary" disabled={sending} onClick={() => void sendEmail()}>{sending ? 'Sending…' : 'Email this schedule'}</button><a href={whatsappDraftUrl(message)} target="_blank" rel="noopener noreferrer" className="button button-outline" onClick={() => trackWhatsApp('schedule')}>Open WhatsApp draft<ArrowUpRight size={16} /></a><p className="plan-small">{RESCHEDULE_NOTE}</p><CopyButton value={message} label="Copy schedule" /></div>
      <EnquiryNote text={notice} tone={noticeTone} />
    </section>}
  </div>
}
