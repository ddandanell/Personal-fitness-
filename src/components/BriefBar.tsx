import { useMemo, useState } from 'react'
import {
  Location01Icon,
  UserGroupIcon,
  Yoga01Icon,
  WhatsappIcon,
  File01Icon,
  UserCheck01Icon,
} from '@hugeicons/core-free-icons'
import { AppIcon } from './AppIcon'
import { ContactCTA } from './ContactCTA'
import { publicServices } from '@/data/publicOffer'
import { whatsappDraftUrl } from '@/lib/whatsapp'
import { trackWhatsApp } from '@/lib/analytics'

type City = 'Bali' | 'Jakarta'
type Format = 'pack' | 'group' | 'retreat'

const formats: { id: Format; label: string; programme: string }[] = [
  { id: 'pack', label: 'Personal pack', programme: 'pack-5' },
  { id: 'group', label: 'Villa group', programme: 'group-session' },
  { id: 'retreat', label: 'Retreat and corporate', programme: 'corporate' },
]

/** Above-the-fold brief: city, format and discipline, then a written quote or WhatsApp draft. */
export function BriefBar() {
  const [city, setCity] = useState<City>('Bali')
  const [format, setFormat] = useState<Format>('pack')
  const [service, setService] = useState(publicServices[0]?.slug || 'personal-training')
  const [headcount, setHeadcount] = useState('1')
  const [area, setArea] = useState('Canggu')
  const [windowLabel, setWindowLabel] = useState('08:00–10:00')
  const [drafting, setDrafting] = useState(false)
  const areas = city === 'Bali'
    ? ['Canggu', 'Seminyak', 'Sanur', 'Ubud', 'Uluwatu']
    : ['SCBD', 'Senopati', 'Kemang', 'Menteng', 'Thamrin', 'Kuningan', 'Pondok Indah', 'Kebayoran', 'Cilandak', 'PIK']

  const programme = formats.find((item) => item.id === format)?.programme
  const discipline = publicServices.find((item) => item.slug === service)?.title || 'Private Strength Training'
  const draft = useMemo(() => {
    const formatLabel = formats.find((item) => item.id === format)?.label || 'Personal pack'
    return `Hi, I'd like a written quote for ${formatLabel.toLowerCase()} — ${discipline} in ${area}, ${city} for ${headcount} ${headcount === '1' ? 'person' : 'people'}, window ${windowLabel}. Please name the coach, time and total before payment.`
  }, [area, city, discipline, format, headcount, windowLabel])

  return (
    <section className="brief-bar" aria-labelledby="brief-bar-heading">
      <div className="shell brief-bar-inner">
        <div>
          <p className="eyebrow">Quick quote</p>
          <h2 id="brief-bar-heading">Choose the city, format and discipline.</h2>
          <p>The written quote names your coach before payment. Replies go out between 08:00 and 20:00 Bali time.</p>
        </div>
        <div className="brief-bar-controls">
          <fieldset>
            <legend><AppIcon icon={Location01Icon} size={16} /> City</legend>
            <div className="brief-pills">
              {(['Bali', 'Jakarta'] as City[]).map((choice) => (
                <button
                  key={choice}
                  type="button"
                  aria-pressed={city === choice}
                  onClick={() => {
                    setCity(choice)
                    setArea(choice === 'Bali' ? 'Canggu' : 'SCBD')
                  }}
                >
                  {choice}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend><AppIcon icon={UserGroupIcon} size={16} /> Format</legend>
            <div className="brief-pills">
              {formats.map((item) => (
                <button key={item.id} type="button" aria-pressed={format === item.id} onClick={() => setFormat(item.id)}>{item.label}</button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend><AppIcon icon={Yoga01Icon} size={16} /> Discipline</legend>
            <label className="brief-select">
              <span className="sr-only">Discipline</span>
              <select value={service} onChange={(event) => setService(event.target.value)}>
                {publicServices.map((item) => (
                  <option key={item.slug} value={item.slug}>{item.title}</option>
                ))}
              </select>
            </label>
          </fieldset>
          <div className="brief-bar-actions">
            <label className="brief-select">
              <span><AppIcon icon={Location01Icon} size={16} /> Area</span>
              <select value={area} onChange={(event) => setArea(event.target.value)}>
                {areas.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="brief-select">
              <span><AppIcon icon={File01Icon} size={16} /> Two-hour window</span>
              <select value={windowLabel} onChange={(event) => setWindowLabel(event.target.value)}>
                {['08:00–10:00', '10:00–12:00', '12:00–14:00', '14:00–16:00', '16:00–18:00', '18:00–20:00'].map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="brief-select">
              <span><AppIcon icon={UserCheck01Icon} size={16} /> Headcount</span>
              <select value={headcount} onChange={(event) => setHeadcount(event.target.value)}>
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].map((count) => (
                  <option key={count} value={count}>{count}</option>
                ))}
              </select>
            </label>
            <ContactCTA className="btn-primary" city={city} area={area} service={service} programme={programme} participants={headcount}>
              <AppIcon icon={File01Icon} size={16} />
              Request a Written Quote
            </ContactCTA>
            <a
              className={'button button-outline' + (drafting ? ' is-busy' : '')}
              href={whatsappDraftUrl(draft)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setDrafting(true)
                trackWhatsApp('home_brief', { city, service })
                window.setTimeout(() => setDrafting(false), 700)
              }}
            >
              <AppIcon icon={WhatsappIcon} size={16} />
              {drafting ? 'Preparing draft…' : 'Draft on WhatsApp'}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
