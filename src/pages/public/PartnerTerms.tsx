import { Link } from 'react-router'
import { PageIntro } from '@/components/Primitives'
import { COMPANY_EMAIL, COMPANY_EMAIL_HREF } from '@/data/company'
import { WHATSAPP_DISPLAY } from '@/lib/whatsapp'

export default function PartnerTerms() {
  return (
    <>
      <PageIntro eyebrow="Partners" title="Villa partner terms." description="Plain-English terms for villa managers, property managers, agencies and boutique hosts in Bali." />
      <section className="section">
        <div className="content-shell privacy-prose">
          <p>PersonalFitness.id provides private and group sessions at your properties, delivered by our own vetted instructors.</p>
          <h2>1. Two ways to partner</h2>
          <p>We work with partners in one of two ways. Your partner sheet or written agreement says which one applies to you.</p>
          <h3>Commission partnership</h3>
          <ul>
            <li>Your guests pay PersonalFitness.id the official website price, with no markup.</li>
            <li>You earn a commission on the bookings linked to your property. It is paid after we receive your guest&rsquo;s payment.</li>
          </ul>
          <h3>Net-rate partnership</h3>
          <ul>
            <li>You set the price your guests pay and pay PersonalFitness.id an agreed net rate.</li>
            <li>There is no separate commission.</li>
          </ul>
          <h2>2. Booking</h2>
          <ul>
            <li>Every booking is confirmed with a written quote.</li>
            <li>Bookings need at least 24 hours&rsquo; notice.</li>
            <li>A booking is linked to your property if the guest&rsquo;s first WhatsApp message carries your partner code, or if your team sends the request.</li>
          </ul>
          <h2>3. Payment</h2>
          <ul>
            <li>All payments are cashless. Our instructors never collect cash.</li>
            <li>Payment details are on the written quote or invoice. We never ask for card or bank details in WhatsApp.</li>
          </ul>
          <h2>4. Everything else</h2>
          <p>The rest is agreed in writing with each partner, in the partner sheet or written agreement. This includes payment dates, deposits, cancellation and late-arrival rules for partner bookings, who sends bookings, exclusivity, insurance and how a partnership ends.</p>
          <p>For guest cancellations and rescheduling, see our <Link to="/refunds-rescheduling">refunds and rescheduling policy</Link>.</p>
          <h2>5. Materials</h2>
          <p>We provide a printed menu card for your property. You place it. Either side can remove it at any time.</p>
          <h2>6. Guests and privacy</h2>
          <p>We share only the session time and the property with your team. Guest health information stays with the instructor.</p>
          <h2>7. Contact</h2>
          <p>Email <a href={COMPANY_EMAIL_HREF}>{COMPANY_EMAIL}</a>. WhatsApp {WHATSAPP_DISPLAY}. We reply between 08:00 and 20:00 Bali time.</p>
          <p><Link to="/solutions/property-managers">Back to the partner programme</Link></p>
        </div>
      </section>
    </>
  )
}
