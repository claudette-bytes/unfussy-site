import { Seo } from '../components/Seo'
import { OddShell, OBtn, I, Ast } from '../components/Odd'
import { Confetti } from '../components/Confetti'

// The page Stripe sends people to after they book (set as each payment link's "after payment" address).
// Wording approved by Claudette 29 December 2026.
export default function Thanks() {
  return (
    <OddShell className="oddp--thanks">
      <Seo title="You're in | Unfussy AI" description="Your place is booked. Your receipt is on its way from Stripe, and we'll email you before the day with anything to set up." path="thanks" noindex />
      <Confetti pieces={180} />
      <section className="ostate otop otop--thanks">
        <Ast style={{ position: 'absolute', right: '10%', top: '22%', width: 70, height: 70 }} />
        <h1 className="h"><span className="tw">You're <I>in!</I></span></h1>
        <p className="otop__line read">Your place is booked. Your receipt is on its way from Stripe, and we'll email you before the day with anything to set up.</p>
        <p className="hand thanks-page__hand">see you there</p>
        <div className="thanks-page__btns">
          <OBtn to="/blog/how-to-use-ai">Get a head start</OBtn>
          <OBtn to="/" red>Back to the home page</OBtn>
        </div>
      </section>
    </OddShell>
  )
}
