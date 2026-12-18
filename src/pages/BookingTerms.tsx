import { Seo } from '../components/Seo'
import { WipeLink } from '../components/PageWipe'
import { usePageTone } from './SitePage'

// Wording approved by Claudette, 23 November 2026. The refund and move terms are the ones already on the
// course pages. The page never says "no refunds", because consumer law rights always apply.
export default function BookingTerms() {
  usePageTone('booking-terms')
  return (
    <div className="pg">
      <Seo title="Booking terms | Unfussy AI courses" description="Move to the next Unfussy AI course any time, or get a full refund up to 72 hours before your course starts. If we change a date, you choose." path="booking-terms" />
      <article className="pg-sec pg-article" data-tint="var(--paper)" data-bg="W">
        <div className="wrap pg-article__in">
          <h1 className="pg-article__title">Booking terms</h1>
          <h2>If your plans change</h2>
          <p>Move to the next course any time. For a full refund, let us know at least 72 hours before your course starts.</p>
          <h2>If we need to change a date</h2>
          <p>If we cancel or move a course, you choose another date or a full refund.</p>
          <h2>Your rights</h2>
          <p>These terms sit alongside your rights under the Australian Consumer Law.</p>
          <h2>Prices</h2>
          <p>Every price on this site is the full price you pay.</p>
          <p>Questions? Email <a href="mailto:hello@unfussy.ai">hello@unfussy.ai</a>, or head back to <WipeLink to="/courses">the courses</WipeLink>.</p>
        </div>
      </article>
    </div>
  )
}
