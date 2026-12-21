import { ArrowUpRight, Check, MessageCircle, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router'
import { Eyebrow, ParallaxImage, SectionTitle } from '@/components/Primitives'
import { CtaBand } from '@/components/SiteBlocks'
import StructuredData from '@/components/StructuredData'
import { faqJsonLd } from '@/lib/schema'
import { trackWhatsApp } from '@/lib/analytics'
import { whatsappDraftUrl } from '@/lib/whatsapp'

const TRAVEL_DRAFT = "Hi PersonalFitness.id, I'd like a travel training proposal.\nSetting (island stay, residence, resort, yacht or multi-stop): \nDestination or port: \nDates: \nParticipants: \nPreferred service and rhythm: \nProperty, vessel or trip contact: "
const YACHT_DRAFT = "Hi PersonalFitness.id, I'd like to discuss a charter training request.\nEmbarkation port: \nCharter dates: \nItinerary: \nGuests training: \nPreferred rhythm: \nFacilities on board (gym, deck, shore): \nCaptain, broker or charter contact: "

export const TRAVEL_CONTACT = '/contact#service=travel-assignment'

const shapes = [
  ['One week', 'A focused private-training arrangement for a villa, resort, residence or charter. Sessions are planned around arrival days, excursions, work commitments and time to enjoy the trip.'],
  ['Two weeks', 'A longer arrangement with more room for continuity, schedule changes and steady progression within the agreed scope. Travel days and recovery time are part of the plan, not an interruption to it.'],
  ['Custom itinerary', 'For multi-stop travel, longer residences, estate bookings and private groups. We review the whole itinerary before naming the professional or confirming the assignment.'],
]

const included = [
  ['Planning before travel', 'We clarify the practical goal, participants, destination, setting, preferred rhythm and scope.'],
  ['A professional matched to the assignment', 'The written proposal names the professional and the exact work they have accepted. A preferred person or language can be requested, but is not promised before confirmation.'],
  ['A schedule built around the trip', 'Sessions are arranged around travel, meals, excursions, work and rest. The trainer is not a 24-hour on-call service.'],
  ['Space and equipment planning', 'We agree what the residence, hotel or vessel provides, what the professional brings and what has to be adapted.'],
  ['Coordinator-managed details', 'Transfers, property or vessel contacts, access, working boundaries and itinerary changes sit in one managed conversation.'],
  ['A complete written proposal', 'You see the assignment, inclusions, exclusions, expenses, total and change and cancellation terms before you accept.'],
]

const notIncluded = [
  'We do not provide the yacht, charter, flights, hotel or client accommodation.',
  'We do not provide medical care, diagnosis, rehabilitation, meal plans or clinical nutrition.',
  'We do not provide lifeguarding, diving, swimming instruction or water-sports supervision.',
  'We do not promise round-the-clock availability or unlimited sessions.',
  'We do not confirm every island, vessel or itinerary. Each request is reviewed first.',
  'We do not ask for medical records, personal IDs or payment card details in WhatsApp.',
]

const steps = [
  ['Send the practical brief', 'Destination or port, dates, setting, participants, preferred services and schedule.'],
  ['We check feasibility', 'Professional supply, travel, accommodation, working limits, access and what the setting requires.'],
  ['You receive one written proposal', 'It names the professional, programme, responsibilities, total and terms.'],
  ['The host confirms the arrangement', 'The property, vessel or trip contact confirms access and operating details.'],
  ['We prepare the assignment', 'Equipment, travel, check-ins, privacy and back-up arrangements are recorded.'],
  ['The programme runs within the agreed scope', 'Changes go back to the coordinator instead of being improvised.'],
]

const travelFaqs: Array<[string, string]> = [
  ['Can a personal trainer travel with me to another island?', 'A travel assignment can be reviewed for your destination. We first check the professional, itinerary, transfers, accommodation, working limits and back-up arrangements. An enquiry does not confirm coverage or availability; the written proposal does.'],
  ['Can I book the same trainer for one or two weeks?', 'One-week, two-week and custom arrangements can be proposed. The proposal names the professional and any back-up arrangement. No individual is guaranteed before written confirmation.'],
  ['Is the trainer available all day?', 'No. The proposal states the agreed sessions, working schedule and rest periods. Unlimited or 24/7 availability is not part of the service.'],
  ['Can the trainer work with my partner, family or group?', 'Participant numbers and mixed-level formats are reviewed in the brief. The proposal states who can join, the space needed and whether a second professional is required.'],
  ['Do you arrange the yacht or accommodation?', 'No. You, or your travel, vessel or property partner, provide the trip setting. We coordinate the training assignment, and any arrangements for the professional are written into the proposal.'],
  ['What happens if the weather or itinerary changes?', 'The proposal sets out how changes, rescheduling and cancellations work for your arrangement. On a yacht, operations stay under the captain\'s authority.'],
  ['Can you provide medical training or nutrition support?', 'No. This is a non-clinical fitness service. Medical care, rehabilitation, meal plans and clinical nutrition need separate qualified providers.'],
  ['What should I send first?', 'Destination or port, dates, setting, number of people, preferred service and training rhythm, and the property, vessel or trip contact. Do not send medical files, ID documents or payment details in WhatsApp.'],
]

const yachtFaqs: Array<[string, string]> = [
  ['Can you provide a trainer for a one-week or two-week charter?', 'A one-week, two-week or custom charter can be reviewed. The proposal names the professional, the session plan, working and rest limits and how changes are handled. Nothing is confirmed until the proposal is accepted.'],
  ['Does the yacht need a gym?', 'No. Many sessions can use bodyweight work, bands and a mat. The captain decides which spaces can be used and when, and no deck is assumed suitable just because it looks spacious.'],
  ['Who approves the training space and schedule?', 'The captain and vessel operator. The trainer plans sessions around the spaces and times they approve, and stops a session if conditions are not suitable.'],
  ['Can the trainer also work with crew?', 'Crew sessions are a separate arrangement agreed with the captain or management company. They are not mixed into guest sessions by default.'],
  ['Where does the trainer sleep and what hours apply?', 'Private accommodation, meals, rest periods and working hours for the professional are agreed with the vessel before the proposal is final.'],
  ['What happens in bad weather or an itinerary change?', 'Sessions move or pause. The proposal explains how weather, delays and itinerary changes affect the schedule and the agreed terms. The captain keeps full authority over the vessel.'],
  ['Can the trainer provide yoga or Pilates?', 'Other disciplines can be added only if they are reviewed for the vessel and written into the proposal, sometimes with a second professional.'],
  ['What should the captain, broker or assistant send first?', 'Embarkation port, charter dates, itinerary, guest count, preferred rhythm, facilities on board and the contact for the vessel. Keep passports, medical details and confidential vessel documents out of WhatsApp.'],
]

function ProposalCta({ yacht = false }: { yacht?: boolean }) {
  return (
    <div className="cluster">
      <a className="button button-primary" href={whatsappDraftUrl(yacht ? YACHT_DRAFT : TRAVEL_DRAFT)} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsApp(yacht ? 'yacht_page' : 'travel_page')}><MessageCircle size={16} />{yacht ? 'Discuss a charter training request' : 'Request a travel training proposal'}</a>
      <Link to={TRAVEL_CONTACT} className="button button-outline-light">Use the enquiry form</Link>
    </div>
  )
}

function FaqBlock({ items, title }: { items: Array<[string, string]>; title: string }) {
  return (
    <section className="section section-light">
      <StructuredData data={faqJsonLd(items)} />
      <div className="content-shell faq-list">
        <SectionTitle eyebrow="Questions" title={title} />
        <p>Organising a programme for clients or staff? Explore <Link to="/solutions">wellness services for businesses and travel partners</Link>.</p>
        {items.map(([q, a]) => (
          <details className="faq-item" key={q}>
            <summary><span>{q}</span></summary>
            <div className="faq-body"><p>{a}</p></div>
          </details>
        ))}
      </div>
    </section>
  )
}

export function TravelTrainerPage() {
  return (
    <>
      <section className="sales-hero">
        <div className="shell sales-hero-grid">
          <div className="sales-hero-copy">
            <Eyebrow light>Private travel · Island residences · Yacht charters</Eyebrow>
            <h1>A travel personal trainer for your island stay or yacht charter</h1>
            <p className="hero-lede">One coordinated training plan while your surroundings change. The professional, schedule and full price are agreed in one written proposal.</p>
            <ProposalCta />
            <p className="hero-micro"><ShieldCheck size={16} />One-week, two-week and custom assignments · coordinator-managed · reviewed before anything is confirmed</p>
          </div>
          <ParallaxImage src="/images/editorial/travel-personal-trainer.webp" alt="A trainer coaching a guest through a lunge on a shaded island villa terrace above the sea" eager className="hero-session-image" />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionTitle eyebrow="Choose the shape of your stay" title="One trip. One training plan. A schedule that fits around it." copy="Travel & Onboard Personal Training is a multi-day arrangement, not a string of separate hours. We look at the destination, dates, people and setting first, then propose the right shape." />
          <div className="quote-build">
            {shapes.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
          <div className="cluster" style={{ marginTop: 28 }}>
            <Link to={TRAVEL_CONTACT} className="text-link">Tell us your dates and destination<ArrowUpRight size={15} /></Link>
            <Link to="/resources/two-three-or-four-weeks-choosing-a-fitness-programme-for-your-stay" className="text-link">Choosing a stay programme length<ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="shell">
          <SectionTitle eyebrow="What is included" title="More than a list of disconnected sessions." />
          <div className="quote-build">
            {included.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
          <p style={{ marginTop: 28 }}>Read our <Link to="/resources/travel-training-enquiry-template">travel training enquiry template</Link>, <Link to="/resources/travel-trainer-accommodation-working-hours">accommodation and working hours for the trainer</Link>, and <Link to="/resources/keep-training-routine-while-travelling">how to keep a training routine while travelling</Link>.</p>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionTitle eyebrow="Choose the right format" title="Travel personal trainer vs. local sessions vs. online coaching" copy="A dedicated travel assignment gives you one professional and one plan across moving stops. When a simpler format fits your trip better, we will tell you." />
          <div className="table-scroll" tabIndex={0} style={{ overflowX: 'auto' }}>
            <table className="comparison-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '0.75rem', borderBottom: '2px solid currentColor' }}>Factor</th>
                  <th style={{ textAlign: 'left', padding: '0.75rem', borderBottom: '2px solid currentColor' }}>Dedicated Travel Trainer</th>
                  <th style={{ textAlign: 'left', padding: '0.75rem', borderBottom: '2px solid currentColor' }}>Local In-Villa Sessions (Bali / Jakarta)</th>
                  <th style={{ textAlign: 'left', padding: '0.75rem', borderBottom: '2px solid currentColor' }}>Online Coaching</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '0.7rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Best suited for</strong></td>
                  <td style={{ padding: '0.7rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Yachts, private islands, remote resorts, multi-stop itineraries, and families wanting one continuous plan.</td>
                  <td style={{ padding: '0.7rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Stays inside Bali or Jakarta where local packs of 3, 5 or 10 sessions run without travel accommodation.</td>
                  <td style={{ padding: '0.7rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Self-directed travellers with reliable Wi-Fi and hotel gym access who only need programming.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.7rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Continuity &amp; form feedback</strong></td>
                  <td style={{ padding: '0.7rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Same coach daily, hands-on technique adjustment, adapted live to excursions, heat, and sleep.</td>
                  <td style={{ padding: '0.7rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Same assigned coach across your stay in Bali or Jakarta, subject to confirmed windows.</td>
                  <td style={{ padding: '0.7rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Remote video or written plan; limited ability to adapt for tight rooms or unstable connections.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.7rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Logistics &amp; equipment</strong></td>
                  <td style={{ padding: '0.7rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Coordinator handles transfers, portable kit packing, property liaison, and weather backups.</td>
                  <td style={{ padding: '0.7rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Coach brings portable mats and bands directly to your villa or residence; travel included in core areas.</td>
                  <td style={{ padding: '0.7rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>You source your own space, hotel gym access, and equipment at every stop.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-compact section-dark">
        <div className="shell split-feature">
          <div>
            <Eyebrow light>What is not included</Eyebrow>
            <h2>Clear boundaries before you book.</h2>
            <p>Unless the written proposal says otherwise:</p>
          </div>
          <ul className="check-list large-list">
            {notIncluded.map((item) => <li key={item}><Check size={19} />{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionTitle eyebrow="How it works" title="From trip brief to confirmed assignment." />
          <div className="quote-build">
            {steps.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Yacht charters</Eyebrow>
            <h2>Need a trainer specifically for a yacht?</h2>
          </div>
          <div>
            <p className="large-copy">Onboard training needs a vessel-specific review. The captain's procedures, the space available, motion, weather, the itinerary, accommodation for the professional and emergency responsibilities all come first.</p>
            <Link to="/yacht-personal-trainer" className="button button-dark">Explore yacht personal training<ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Your quote</Eyebrow>
            <h2>What changes the total?</h2>
            <p>We do not hide multi-day travel costs inside an arbitrary session rate. Every cost component appears on its own line in your written proposal before you accept. Review <Link to="/pricing">how packages and quotes work</Link> for Bali and Jakarta stays.</p>
          </div>
          <div className="table-scroll" tabIndex={0} style={{ overflowX: 'auto' }}>
            <table className="comparison-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.94rem' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '0.65rem 0.75rem', borderBottom: '2px solid currentColor' }}>Proposal Line Item</th>
                  <th style={{ textAlign: 'left', padding: '0.65rem 0.75rem', borderBottom: '2px solid currentColor' }}>What Determines It</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Coaching &amp; standby days</strong></td>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Total days on assignment, agreed daily session cap, and scheduled rest blocks.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Transit &amp; positioning</strong></td>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Domestic flights, fast boats, harbour transfers, and travel-day buffers before arrival.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Accommodation &amp; meals</strong></td>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Whether the host provides private staff quarters/meals or we book separate nearby lodging.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Participants &amp; kit</strong></td>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Headcount, separate vs. shared slots, any second coach, and portable equipment baggage.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Changes &amp; backup</strong></td>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Weather rerouting rules, itinerary shifts, and coordinator backup cover where reachable.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-compact section-light">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Who this is for</Eyebrow>
            <h2>For guests, and the people organising for them.</h2>
            <p>Planning a family stay in a Bali hotel or villa? Read our <Link to="/resources/personal-trainer-for-hotel-guests-bali">hotel and family stay guide</Link>. Heading to Komodo, Raja Ampat, Lombok, or a private island? Explore <Link to="/solutions/remote-indonesia">Remote Indonesia deployments</Link>.</p>
          </div>
          <ul className="check-list large-list">
            {['Private individuals and couples', 'Families and private groups', 'Personal assistants and household teams', 'Villa, estate and resort managers', 'Travel designers and concierge teams', 'Captains, brokers and charter managers, through the yacht page'].map((item) => <li key={item}><Check size={19} />{item}</li>)}
          </ul>
        </div>
      </section>

      <FaqBlock items={travelFaqs} title="Travel training, common questions." />
      <CtaBand dark title="Share the destination, dates and setting." copy="We check feasibility before naming the professional or confirming the arrangement." to={TRAVEL_CONTACT} label="Request a travel training proposal" />
    </>
  )
}

export function YachtTrainerPage() {
  return (
    <>
      <section className="sales-hero">
        <div className="shell sales-hero-grid">
          <div className="sales-hero-copy">
            <Eyebrow light>Private charters · Owners · Captains · Brokers</Eyebrow>
            <h1>A yacht personal trainer for your private charter</h1>
            <p className="hero-lede">An onboard programme built around the vessel, itinerary, guests and the captain's rules. Professional, scope and full price are agreed in writing.</p>
            <ProposalCta yacht />
            <p className="hero-micro"><ShieldCheck size={16} />Reviewed for each vessel and itinerary · the captain keeps authority · no instant-availability promises</p>
          </div>
          <ParallaxImage src="/images/editorial/yacht-personal-trainer.webp" alt="A trainer guiding a charter guest through a band exercise on a shaded yacht deck at anchor" eager className="hero-session-image" />
        </div>
      </section>

      <section className="section">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Built around the vessel</Eyebrow>
            <h2>Not a hotel workout moved onto a deck.</h2>
            <p>Before the proposal is final we review the professional, the guest schedule, training space, equipment, accommodation, documentation and change terms. Start with <Link to="/resources/yacht-personal-trainer-what-to-expect">what to expect from a yacht personal trainer</Link>.</p>
          </div>
          <ul className="check-list large-list">
            {['Guest preferences and the agreed training scope', 'Session locations and times approved by the captain', 'Gym, deck or shore options, without assuming any deck is suitable', 'Equipment that suits the vessel and the conditions', 'Itinerary, weather, tender and port changes', 'Accommodation, rest, privacy and check-ins for the professional', 'Clear responsibilities for us, the vessel, the charter team and the client'].map((item) => <li key={item}><Check size={19} />{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="section section-light">
        <div className="shell">
          <div className="quote-build">
            <article><span>01</span><h3>What the professional does</h3><p>Delivers the agreed non-clinical fitness sessions, adapts the programme to the spaces and times the captain approves and keeps practical continuity notes. Extra guests or disciplines need a scope review first.</p></article>
            <article><span>02</span><h3>What the professional does not do</h3><p>Direct the vessel, replace crew, provide medical care, act as a lifeguard, supervise water sports, give clinical nutrition advice or work without agreed hours and rest.</p></article>
            <article><span>03</span><h3>Documentation</h3><p>Any documents the vessel or itinerary requires are identified for that exact charter with the vessel and the right reviewers. We do not give maritime advice.</p></article>
          </div>
          <p style={{ marginTop: 28 }}>Planning without a gym? Read <Link to="/resources/yacht-fitness-without-a-gym">yacht fitness without a gym</Link> and the <Link to="/resources/yacht-training-space-safety-checklist">yacht training space checklist</Link>.</p>
        </div>
      </section>

      <section className="section-compact section-dark">
        <div className="shell split-feature">
          <div>
            <Eyebrow light>For captains, brokers and charter teams</Eyebrow>
            <h2>Send the brief. We reply with the questions that are still open.</h2>
          </div>
          <div>
            <p>Send the embarkation port, charter dates, itinerary, guest count, preferred training rhythm, the vessel contact and the facilities on board. We reply with missing questions or a feasibility path, never an invented available-now badge.</p>
            <Link to="/resources/captains-brokers-onboard-wellness-brief" className="button button-light">See the captain and broker brief<ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionTitle eyebrow="Sample onboard rhythm" title="How a one-week yacht wellness programme typically runs" copy="Every charter schedule adapts to anchorages, dive or shore excursions, sea state, and the captain's daily briefing. Below is a realistic seven-day structure for 2–6 active guests." />
          <div className="table-scroll" tabIndex={0} style={{ overflowX: 'auto', marginBottom: '2.5rem' }}>
            <table className="comparison-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.94rem' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '0.65rem 0.75rem', borderBottom: '2px solid currentColor' }}>Charter Day</th>
                  <th style={{ textAlign: 'left', padding: '0.65rem 0.75rem', borderBottom: '2px solid currentColor' }}>Primary Session Focus</th>
                  <th style={{ textAlign: 'left', padding: '0.65rem 0.75rem', borderBottom: '2px solid currentColor' }}>Deck / Shore Adaptation</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Day 1 · Embarkation</strong></td>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>30–45 min travel-recovery mobility &amp; vessel space walkthrough with captain/chief stew.</td>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Confirm shaded deck zones, non-slip mats, and kit stowage before departure.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Days 2 &amp; 3 · Early Anchorages</strong></td>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Morning full-body strength (bands, suspension/bodyweight) before peak sun; optional late-afternoon decompression stretch.</td>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Low-stance, stable footwork while at anchor; timed around morning dives or tender runs.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Day 4 · Mid-Charter Recovery</strong></td>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Guided mobility, spine/hip release, or calm yoga flow; lighter load during longer sea crossings.</td>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Moved indoors to saloon or sheltered aft deck if swell or wind rises.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Days 5 &amp; 6 · Progressive Training</strong></td>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Split upper/lower conditioning or mixed-ability partner circuits for guests with different fitness levels.</td>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Beach or quiet shore sessions added only where captain approves tender landing and shade.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Day 7 · Disembarkation</strong></td>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>30–45 min pre-flight mobility &amp; practical take-home continuity plan.</td>
                  <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Kit cleaned, packed, and cleared from guest areas ahead of port arrival.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="split-feature">
            <div>
              <Eyebrow>Pricing and changes</Eyebrow>
              <h2>Every charter quote line in writing, before you accept.</h2>
            </div>
            <div>
              <p className="large-copy">The written charter proposal separates the professional's daily rate, embarkation and disembarkation transit days, onboard cabin or ashore lodging, meals, tenders, marine-safe portable kit, vessel documentation, extra guest slots or separate crew blocks, and weather/itinerary change terms.</p>
              <p>Read <Link to="/resources/yacht-personal-trainer-what-to-expect">what to expect from a yacht personal trainer</Link>, <Link to="/resources/yacht-crew-fitness-wellness">crew wellness sessions</Link>, <Link to="/solutions/remote-indonesia">Komodo and Raja Ampat deployment logistics</Link>, or our <Link to="/travel-personal-trainer">travel personal trainer</Link> page for land-based stays.</p>
            </div>
          </div>
        </div>
      </section>

      <FaqBlock items={yachtFaqs} title="Yacht training, common questions." />
      <CtaBand dark title="Discuss a charter training request." copy="Share the port, dates, itinerary and guest count. We check feasibility before confirming anything." to={TRAVEL_CONTACT} label="Discuss a charter request" />
    </>
  )
}


type TeaserProps = { eyebrow?: string; title: string; copy: string; light?: boolean }

export function TravelTeaser({ eyebrow = 'Additional service', title, copy, light = true }: TeaserProps) {
  return (
    <section className={light ? 'section-compact section-light' : 'section-compact'}>
      <div className="shell split-feature">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2>{title}</h2>
          <p className="large-copy">{copy}</p>
          <div className="cluster" style={{ marginTop: 18 }}>
            <Link to="/travel-personal-trainer" className="text-link">Travel personal trainer<ArrowUpRight size={15} /></Link>
            <Link to="/yacht-personal-trainer" className="text-link">Yacht personal trainer<ArrowUpRight size={15} /></Link>
          </div>
        </div>
        <ul className="check-list large-list">
          {['One week, two weeks or a custom itinerary', 'Island stays, private residences, resorts and yacht charters', 'Feasibility checked for each destination before a proposal', 'Destination, schedule, professional and full price agreed in writing'].map((item) => <li key={item}><Check size={19} />{item}</li>)}
        </ul>
      </div>
    </section>
  )
}
