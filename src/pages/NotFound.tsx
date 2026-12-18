import { Seo } from '../components/Seo'
import { Rise, WhereNext, usePageTone } from './SitePage'

// Shown for any address the site does not have. NOT YET APPROVED: the two lines of wording (22 November 2026).
export default function NotFound() {
  usePageTone('404')
  return (
    <div className="pg">
      <Seo title="Page not found | Unfussy AI" description="That page is not here. Try one of these instead." path="/404" noindex />
      <section className="pg-sec pg-hero" data-tint="var(--paper)" data-bg="W">
        <div className="hero__wash hero__wash--sea" aria-hidden="true" />
        <div className="wrap">
          <h1 className="pg-h1"><Rise now parts={[{ hl: false, t: 'That page has' }, { hl: true, t: 'wandered off' }]} delay={0.1} /></h1>
          <p className="pg-statement">Here are some good places to go instead.</p>
        </div>
      </section>
      <WhereNext path="404" />
    </div>
  )
}
