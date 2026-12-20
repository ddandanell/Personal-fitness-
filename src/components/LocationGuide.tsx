import { formatPrice, packTotal, PRICING, tierForService } from '@/data/pricing'
import { jakartaGuide } from '@/data/jakartaGuides'
import { buildContactHref } from '@/lib/contactHref'
import { Link } from 'react-router'
import { type Area, type City, getArea, getService } from '@/data/catalog'
import editorial from '@/data/location-editorial.json'
import { ArticleBody } from '@/lib/articleMarkup'
import { TRAVEL_DISCLAIMER } from '@/data/offerCopy'
import { indexableServices, INDEXABLE_CITY_SERVICES } from '@/data/publicOffer'

type Block = { title: string; body: string }
const briefs = editorial as Record<string, string[]>

function locationBlocks(area: Area, localPlan = false): Block[] {
  const brief = briefs[area.slug]
  if (!brief) throw new Error('Missing editorial brief for ' + area.slug)
  const city = area.city.toLowerCase()
  const venue = area.city === 'Bali' ? 'villa or holiday home' : 'house or apartment'
  const parent = area.parent ? getArea(area.parent) : undefined
  const serviceUrl = (slug: string) => INDEXABLE_CITY_SERVICES.includes(slug as typeof INDEXABLE_CITY_SERVICES[number]) ? `/${city}/${slug}` : `/${slug}`
  const travel = area.travelQuote
    ? `${area.name} is a by-request location. Instructor availability and travel are confirmed for the exact address. The central-area offer does not automatically apply. A local enquiry may be accepted or declined after the coordinator checks the practical details.`
    : area.city === 'Bali'
      ? `${TRAVEL_DISCLAIMER} A second guest, a longer session or a package changes the quote. Timing still needs confirmation.`
      : `${area.name} is an in-zone Jakarta area for an accepted address, with standard travel included. A second guest, a longer session or a package changes the quote. Timing still needs confirmation.`
  const relatedLocalGuide = area.slug === 'ubud'
    ? ' For a detailed preparation checklist, read [personal trainer in Ubud: included travel and villa access](/resources/personal-trainer-in-ubud-travel-access-and-outer-zone-rates).'
    : area.slug === 'south-jakarta'
      ? ' For tower access and neighbourhood planning, read [personal trainer in South Jakarta: Kemang, Senopati and lobby access](/resources/personal-trainer-in-south-jakarta-kemang-senopati-and-lobby-access).'
      : ''
  const venueNote = area.venues.length
    ? area.venues.join('; ')
    : area.city === 'Jakarta'
      ? 'a living room, a permitted building gym or a clear indoor floor'
      : 'a villa indoor room, a shaded deck or a cleared living space'
  const typical = area.bestFor.length ? area.bestFor.join('; ') : 'private training, yoga or a quiet sit'
  const localLead = `${area.copy || `Published ${area.city} sessions run at an agreed ${venue}.`} Rooms that usually work in ${area.name}: ${venueNote}. Typical requests here: ${typical}. ${area.driveNote}`
  const yogaLead = `Quiet floor space in ${area.name} matters more than a view. ${area.venues[1] || area.venues[0] || venueNote} is the usual yoga or meditation setup when two people can sit or stand without blocking a corridor.`
  const pilatesLead = `Mat work in ${area.name} needs a dry, even floor. ${area.copy || 'Move furniture first; a reformer is not part of these sessions.'}`
  const boxingLead = `Pad-only boxing in ${area.name} follows a space and noise check. ${area.driveNote || 'Allow extra time if access is gated.'} Ceiling height, nearby glass and neighbours decide whether the sessions can run.`
  return [
    { title: brief[0], body: brief[1] },
    { title: `Planning your appointment in ${area.name}`, body: brief[2] },
    { title: 'The room, access and professional preference', body: brief[3] },
    // The Jakarta plan and its questions already cover the example and session choices.
    ...(localPlan ? [] : [
      { title: `An example ${area.name} schedule`, body: brief[4] + ' This example describes a possible request, not a preconfirmed appointment or a promise of results.' },
      { title: `Private Strength Training at your ${venue}`, body: `${localLead} Choose [${area.city} private strength training](${serviceUrl('personal-training')}) if you want an individual coached exercise session around your experience and the equipment agreed for your home. Tell us whether you prefer a beginner approach, a measured return to a routine or general strength work. The professional can discuss the proposed exercises and pace. A personal pack does not automatically include a full gym, equipment rental or a second participant. For ${area.name}, include the room and available equipment in the request so the coordinator can check what can actually be delivered.` },
      { title: `Private yoga and guided meditation in ${area.name}`, body: `${yogaLead} [Private yoga](${serviceUrl('private-yoga')}) and guided meditation are separate services. Their published core format allows a second person for an extra fee, subject to space and confirmation. Yoga needs sufficient room for the mats and chosen movements; meditation needs a quiet setting where participants can remain comfortable. Explain the experience you want, especially if you are new to the activity or prefer instruction in English. Meditation is a guided practice, not a therapy appointment. In a shared ${venue}, arrange the room with the other occupants before proposing the time.` },
      { title: 'Mat Pilates and mobility: choose the right format', body: `${pilatesLead} [Mat Pilates](${serviceUrl('mat-pilates')}) uses a suitable floor and mat rather than a reformer machine. [Mobility coaching](/mobility-coaching) focuses on general movement and stretching within the confirmed professional scope. Neither format should be booked as a diagnosis or treatment for an unexplained condition. Describe the practical activity you want and ask the coordinator to arrange a private scope review where necessary. For a ${area.name} appointment, confirm that furniture can be moved and that the intended room remains available. Participant numbers and any agreed props should be clear on the quote.` },
      { title: 'Individual boxing fitness and space checks', body: `${boxingLead} Boxing fitness is a one-person pad-work format without sparring. Before requesting it, consider floor grip, ceiling clearance, nearby glass and noise rules. A shared residential gym or outdoor deck is not automatically suitable. Explain the proposed room and let the professional assess the actual setup. If your ${venue} cannot support the activity, ask about another published session rather than treating the space check as a formality. A second person needs a separately agreed arrangement; the private yoga two-person allowance does not transfer to boxing.` },
    ]),
    { title: `Quotes and travel for ${area.name}`, body: travel + ' The [pricing page](/pricing) explains how packages and quotes work. Your written quote should name the service, participants, date, duration, travel and any agreed additional charges. Compare those details together with the professional and the setting. The payable total is agreed before payment.' },
    { title: 'Prepaid programmes', body: `If you want an ongoing routine in ${area.name}, compare the actual dates with the [three, five and ten-session packs](/programmes). Separately agreed external costs are quoted on their own. A pack needs a session count, dates and a validity window; it is not an automatically renewing subscription. Payment terms are set out in your written quote. Ask about the [rescheduling terms](/refunds-rescheduling) before paying, especially if your accommodation, work hours or travel plans may change.` },
    { title: `Requesting your ${area.name} session`, body: `Send the location, venue type, service, participant count and preferred date or time window through the [availability enquiry](${buildContactHref({ city: area.city, area: area.slug })}). Add an alternative window if possible and mention any English-language preference, equipment or access requirement. A coordinator checks the actual professional and scope, then provides a written quote. An enquiry alone does not reserve a slot. Read [how confirmation works](/how-it-works) and the [professional standards](/professional-standards) if you want to understand the process before deciding. Practical access details are enough to start; sensitive documents do not belong in a general scheduling message.` },
    { title: 'Use the right location and session page', body: `The [${area.city} hub](/${city}) compares the wider published service area, while this page describes ${area.name}. ${parent ? `The [${parent.name} cluster](/${city}/${parent.slug}) explains the parent area and related neighbourhoods.` : `The [service-area directory](/service-areas) lists the other published clusters and their travel rules.`}${relatedLocalGuide} Open the relevant activity page for its full format and the pricing page to see how packages and quotes work. If you move to another property, ask for the new address to be checked before carrying over the appointment. This keeps the quote connected to the service and place you will actually use.` },
  ]
}

export function LocationGuide({ area }: { area: Area }) {
  const localPlan = area.city === 'Jakarta' && Boolean(jakartaGuide(area.slug))
  const blocks = locationBlocks(area, localPlan)
  const contents = localPlan ? [0, 1, 3, 4, 5] : [0, 4, 8, 9, 10]
  return <section className="section-compact"><article className="content-shell location-guide" data-location-guide={area.slug}>
    <p className="eyebrow">Your local session guide</p>
    <nav className="location-toc" aria-label={`${area.name} guide contents`}><strong>Plan your session</strong><ul>{blocks.filter((_, i) => contents.includes(i)).map(block => <li key={block.title}><a href={'#location-' + blocks.indexOf(block)}>{block.title}</a></li>)}</ul></nav>
    {blocks.map((block, i) => <section id={'location-' + i} key={block.title}><h2>{block.title}</h2><ArticleBody markdown={block.body} /></section>)}
    <div className="location-rate-table" tabIndex={0}>
      <h2>{localPlan ? 'Private packs for three visits' : 'Core sessions'}</h2>
      {localPlan ? (
        <p>
          {area.travelQuote
            ? 'These are base prices. We check your address and confirm any travel or access charges in writing.'
            : 'Standard travel is included for confirmed addresses.'}
          {' '}A second person adds {formatPrice(PRICING.secondPersonPerSession)} for each visit you share.
        </p>
      ) : (
        <p>{area.travelQuote ? 'Available by request; we confirm instructor availability for your address.' : 'In-zone travel is included for an accepted address.'} Every session is confirmed with a written quote.</p>
      )}
      <table>
        <thead><tr><th scope="col">Session</th><th scope="col">{localPlan ? '3 visits for 1 person' : 'Included people'}</th></tr></thead>
        <tbody>{indexableServices.map(service => {
          const tier = tierForService(service.slug)
          const url = INDEXABLE_CITY_SERVICES.includes(service.slug as typeof INDEXABLE_CITY_SERVICES[number])
            ? `/${area.city.toLowerCase()}/${service.slug}` : `/${service.slug}`
          return (
            <tr key={service.slug}>
              <th scope="row"><Link to={url}>{service.title}</Link></th>
              <td>{localPlan
                ? (tier ? formatPrice(packTotal(tier, 3)) : 'Request a quote')
                : getService(service.slug)?.includedParticipants}</td>
            </tr>
          )
        })}</tbody>
      </table>
    </div>
  </article></section>
}

export function CityPlanningGuide({ city }: { city: City }) {
  const bali = city === 'Bali'
  const blocks: Block[] = bali ? [
    {title:'Choose the Bali location before choosing a timetable',body:'A private Bali appointment is delivered at an agreed villa or home. Start with the accommodation address, then choose the service and time. Canggu, Seminyak, Sanur and Ubud are the four published Bali areas with travel included. Other Bali areas are by request. These are service-planning areas, not a promise that every preferred appointment is available. The coordinator checks professional supply, practical access and the proposed room before confirming a session. If you change accommodation, ask for the new address to be reviewed before moving the remaining sessions.'},
    {title:'A Canggu or Seminyak villa request',body:'Use the [Canggu page](/bali/canggu) for Berawa, Batu Bolong, Pererenan and Echo Beach planning, and the [Seminyak page](/bali/seminyak) for Seminyak and Petitenget villa arrangements. Describe the usable indoor room rather than the listing’s overall size. A large pool does not create extra exercise clearance, and a private garden may still be shared by other guests. Confirm the correct entrance with your host. English-language instruction, beginner preferences and any existing equipment can be included in the request. The exact professional remains subject to confirmation.'},
    {title:'Sessions in Ubud and Sanur with travel included',body:'The [Ubud guide](/bali/ubud) focuses on property access, sheltered space and included travel. The [Sanur guide](/bali/sanur) covers family schedules and permission for hotel or managed accommodation. The [Uluwatu guide](/bali/uluwatu) explains Bukit timing and setup at the actual address. Use those differences when comparing appointments. Two separate accepted sessions both include travel in the four named Bali areas. A villa’s scenic setting is optional, while a suitable private room and practical access remain essential.'},
    {title:'Build a routine that fits the length of your stay',body:'Decide which days you can actually attend before asking for a prepaid block. A short holiday might suit a small set of sessions, while a longer stay can support a three, five or ten-session pack if the dates can be confirmed. List who joins every appointment instead of treating the villa’s total guest count as the session headcount. A couple might request yoga together and individual training on separate days. These are separate formats with different participant rules. Allow room for your other plans rather than filling the calendar with appointments you are unlikely to use.'},
  ] : [
    {title:'A Jakarta home appointment begins with the address',body:'PersonalFitness.id organises private sessions at an agreed Jakarta house or apartment. The coordinator needs the exact neighbourhood, residential venue and proposed time before confirming supply. South and Central Jakarta contain the published in-zone pockets. North, West and East Jakarta requests require an individual availability check. A municipality page is a planning guide, not proof of blanket coverage. Choose a service and give an alternative window where possible, then wait for a written quote covering the accepted appointment. A city page alone is not a booking confirmation.'},
    {title:'South Jakarta houses and residential towers',body:'The [South Jakarta hub](/jakarta/south-jakarta) connects the named pockets of [Kemang](/jakarta/kemang), [Senopati](/jakarta/senopati), [SCBD](/jakarta/scbd), [Kebayoran](/jakarta/kebayoran), [Cilandak](/jakarta/cilandak), [Pondok Indah](/jakarta/pondok-indah) and [Kuningan](/jakarta/kuningan). Choose the page that matches the actual venue. Gate arrangements at a family home and visitor registration at a tower require different instructions. A building gym is only an option when management permits the professional and the agreed private format. A clear living room can be proposed instead, with equipment and clearance checked for the session.'},
    {title:'Central Jakarta and by-request areas',body:'Use [Central Jakarta](/jakarta/central-jakarta) to compare [Menteng](/jakarta/menteng), [Gondangdia](/jakarta/gondangdia) and [Thamrin](/jakarta/thamrin). Confirm the correct building or entrance before choosing the appointment. [North Jakarta](/jakarta/north-jakarta), [West Jakarta](/jakarta/west-jakarta) and [East Jakarta](/jakarta/east-jakarta) follow a by-request process. Those pages identify the named neighbourhoods and what information helps a coordinator assess supply. They do not extend the in-zone coverage automatically. For any accepted outer-area request, ask for the full service total before deciding whether a recurring plan is practical.'},
    {title:'A resident schedule with clear access and participants',body:'A regular home routine needs dates that fit both the household and the professional. List who attends each session, the room to be used and any reception or estate restrictions. A partner joining yoga does not automatically join an individual training appointment. English-language instruction, a beginner approach and professional consistency can be requested, subject to confirmation. Compare an eligible programme with the actual number of appointments you can attend. A four-week block is a defined schedule rather than an automatically renewing subscription.'},
  ]
  const sample = {slug: bali ? 'canggu' : 'south-jakarta', name:city, city, cluster:'',travelFee:0,driveNote:'',copy:'',venues:[],bestFor:[],services:[]} satisfies Area
  const common = !bali ? [
    { title: 'Compare your Jakarta options', body: 'For individual coaching, compare [personal training in Jakarta](/jakarta/personal-training) with [private Pilates in Jakarta](/jakarta/mat-pilates). If you want a practice you can share with a partner, [private yoga in Jakarta](/jakarta/private-yoga) allows a second adult for an extra fee. For three or more people meeting on one date, see [group sessions](/group-sessions). Check the [package and quote guide](/pricing) for the details to compare before choosing your dates.' },
  ] : locationBlocks(sample).slice(4, 11).filter((_,i)=>i!==4).map(block=>({...block,body:block.body.replace('&area=' + sample.slug,'')}))
  return <section className="section-compact section-light"><article className="content-shell location-guide" data-city-guide={city}><p className="eyebrow">Plan your home sessions</p>{[...blocks,...common].map(block=><section key={block.title}><h2>{block.title}</h2><ArticleBody markdown={block.body}/></section>)}</article></section>
}
