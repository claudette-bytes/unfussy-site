import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'

// Holding page for routes built in later steps. Kept out of search until it has real content.
export default function Stub({ title }: { title: string }) {
  return (
    <section className="page-head">
      <Seo title={`${title} | Unfussy AI`} description="This page is on its way." path="/" noindex />
      <div className="wrap">
        <Reveal>
          <p className="label">Coming in a later step</p>
          <h1>{title}</h1>
        </Reveal>
      </div>
    </section>
  )
}
