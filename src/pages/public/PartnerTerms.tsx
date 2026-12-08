import { Link } from 'react-router'
import { PageIntro } from '@/components/Primitives'
import { COMPANY_EMAIL, COMPANY_EMAIL_HREF } from '@/data/company'
import { WHATSAPP_DISPLAY } from '@/lib/whatsapp'
import { partner } from '@/config/partner'

export default function PartnerTerms() {
  const liability = partner.LIABILITY_TEXT || 'We share our insurance and liability note during partner onboarding.'
  return (
    <>
      <PageIntro eyebrow="Partners" title="Villa partner terms." description="Plain-English terms for villa managers, agencies and boutique hosts. Guests pay the amount on their written quote." />
      <section className="section">
        <div className="content-shell privacy-prose">
          <h2>1. Quotes</h2>
          <p>Guests pay the amount on their written quote. Partners do not resell above it unless agreed in writing.</p>
          <h2>2. Attribution</h2>
          <p>A booking is linked to your villa if the guest’s first WhatsApp message carries your partner code, or your team sends the request.</p>
          <h2>3. Materials</h2>
          <p>We provide a printed menu card for the villa. You place it. Either side can remove it at any time.</p>
          <h2>4. Pilot and ending</h2>
          <p>30-day pilot at 1–2 villas. Either side can stop with 14 days’ notice by email or WhatsApp.</p>
          <h2>5. Guests and privacy</h2>
          <p>We share only time and villa with your team. Guest health information stays with the coach.</p>
          <h2>6. Safety and liability</h2>
          <p>{liability}</p>
          <h2>7. Contact</h2>
          <p>Email <a href={COMPANY_EMAIL_HREF}>{COMPANY_EMAIL}</a>. WhatsApp {WHATSAPP_DISPLAY}.</p>
          <p><Link to="/villa-hotel-partners">Back to the partner programme</Link></p>
        </div>
      </section>
    </>
  )
}
