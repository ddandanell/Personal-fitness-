import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { Eyebrow, PageIntro } from '@/components/Primitives'
import WellnessSchedule from '@/components/WellnessSchedule'
import { WellnessProfileStory } from '@/components/WellnessStory'
import { CtaBand } from '@/components/SiteBlocks'

export default function WellnessPlan() {
  return <><PageIntro eyebrow="Your personal wellness schedule" title="A good week. Planned around you." description="Mix yoga, training, Pilates, boxing and meditation into one private schedule at your home, villa or hotel. Start with one paid visit, then choose a prepaid block when the fit feels right."><a href="#schedule-builder" className="button button-primary">Create my schedule<ArrowUpRight size={16} /></a></PageIntro><section className="section-compact"><div className="shell"><WellnessSchedule /></div></section><section className="section-compact"><div className="shell"><Eyebrow>Clear programme terms</Eyebrow><div className="plan-tier-grid">{[['6', 'A two-week stay with three eligible visits each week.'], ['9', 'Nine eligible visits across your agreed programme.'], ['12', 'A four-week routine with three eligible visits each week.']].map(([count, copy]) => <article key={count}><p className="eyebrow">{count} eligible visits</p><h2>Quoted in writing</h2><p>{copy}</p></article>)}</div><p className="small muted">Programme terms apply to eligible fitness sessions and extra participants. Held services, food, rentals and other external costs are excluded. The monthly plan is a fixed four-week block paid ahead after the exact schedule is agreed. <Link to="/refunds-rescheduling" className="inline-link">Read cancellation and unused-session terms.</Link></p></div></section><WellnessProfileStory /><CtaBand dark title="A more individual plan?" copy="A longer stay, different services or a schedule for several family members can be scoped with your coordinator." label="Talk through my plans" to="/contact" /></>
}
