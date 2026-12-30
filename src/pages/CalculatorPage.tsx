import { Seo, SITE } from '../components/Seo'
import Calculator from '../components/Calculator'
import { OddShell, TopA, Mark, I, OBtn } from '../components/Odd'
import { Next } from './OddPage'

/* /calculator, 28 December 2026 (night). The time calculator gets its own page, with one link from the home page
   footer and the mini calculator on Courses (agreed with Claudette: keep the home page as it is).
   The calculator itself is the approved one (src/components/Calculator.tsx). Approved 30 December 2026: the top lines (hand note "go on, have a play"),
   the band lines. */
export default function CalculatorPage() {
  return (
    <OddShell className="oddp--calculator">
      <Seo title="What is admin costing your business? Free AI time calculator | Unfussy AI" description="Put in your hourly rate and the hours your week goes on emails, invoicing, quotes and admin. See what each job costs you a year. Free, nothing to sign up for." path="calculator" schema={[
        { '@type': 'WebApplication', name: 'Unfussy AI time calculator', url: `${SITE}/calculator`, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'AUD' }, provider: { '@id': `${SITE}/#org` } },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Time calculator', item: `${SITE}/calculator` }] },
      ]} />
      <TopA h1={[{ hl: false, t: 'What is your' }, { hl: true, t: 'week' }, { hl: false, t: 'costing?' }]} line="Pop in your rate and the hours each job takes. See what it costs you a year. Nothing to sign up for." hand="go on, have a play" />
      <div className="ocalc"><Calculator /></div>
      <section className="oband">
        <img src="/images/ex/x-ch2b.jpg" alt="" loading="lazy" />
        <div className="oband__in">
          <h2 className="h rise">Which job would <I>you</I> give away?</h2>
          <p className="rise">Tell us which job it is. We'll come back to you within 24 hours with what we could build for it.</p>
          <span className="rise"><OBtn to="/builds#talk" red wide>Pull up a chair</OBtn></span>
        </div>
        <Mark table="#1A8A82" className="oband__mark" />
      </section>
      <Next path="calculator" />
    </OddShell>
  )
}
