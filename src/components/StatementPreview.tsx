import { Reveal } from './Reveal'

// The whole point, on one solid teal screen (28 December 2026: Clay is a pen mark only; was Clay from 1 December).
// Every word is readable from the start: no fading in, so it passes the contrast check.
// White on Clay is only used at this size, where it passes for large text.

export default function StatementPreview() {
  return (
    <section className="statement statement--a" data-tint="var(--sea)">
      <div className="wrap">
        <Reveal now={false}>
          <span className="hand statement__hand">the whole point</span>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="statement__line p-statement">
            Give the <em>fussy jobs</em> to AI. Keep the work only <em>you</em> can do.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
