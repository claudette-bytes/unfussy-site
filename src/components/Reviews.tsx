import { Reveal } from './Reveal'
import { Hl } from './Hl'

// The latest two Google reviews (both 5 stars), 18 December 2026. Their words are kept as written;
// only capitals, "Unfussy AI" and one dash (house rule, no dashes) were tidied.
// Credit is first name and what they do (content rules, section 9).
// NOT YET APPROVED: the heading, the credit lines and the "On Google" line.
export const REVIEWS = [
  {
    quote: 'Such an incredible coaching experience to take me from zero clues to zero stress. The automations in my business are life changing, especially the connectors help and social media dashboard.',
    name: 'Anna',
    what: 'Artist',
  },
  {
    quote: 'I have now attended 3 workshops with Unfussy AI, and every single one was mind-blowing. I learnt so much, they were so practical and everything was explained so clearly. I am now midway through a project to completely overhaul the entire backend of my business and again, every step of the way has been incredibly smooth.',
    name: 'Casey',
    what: 'Biznaga',
  },
]

const Stars = () => (
  <span className="reviews__stars" role="img" aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }, (_, i) => (
      <svg key={i} viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z" fill="currentColor" /></svg>
    ))}
  </span>
)

export default function Reviews() {
  return (
    <section className="band reviews" data-tint="var(--paper)" aria-labelledby="reviews-title">
      <div className="wrap">
        <Reveal>
          <span className="hand reviews__hand">in their words</span>
          <h2 id="reviews-title" className="reviews__title">What people <Hl>say after</Hl></h2>
        </Reveal>
        <ul className="reviews__list">
          {REVIEWS.map((r, i) => (
            <li key={r.name}>
              <Reveal delay={0.1 + i * 0.1}>
                <figure className="reviews__card">
                  <Stars />
                  <blockquote><p>{r.quote}</p></blockquote>
                  <figcaption><strong>{r.name}</strong>, {r.what}</figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal delay={0.3}><p className="reviews__src">Both from our <a href="https://share.google/oexcCBhwuDWcPRi2t" target="_blank" rel="noopener">Google reviews</a>.</p></Reveal>
      </div>
    </section>
  )
}
