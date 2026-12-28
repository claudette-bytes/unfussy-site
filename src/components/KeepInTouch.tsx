import { Reveal } from './Reveal'
import { Hl } from './Hl'
import { Newsletter } from './Layout'

// Keep in touch, its own home section (Claudette, 28 December 2026: "where is a header asking people to join our newsletter?").
// Heading NOT YET APPROVED. The form and its words are the approved footer ones.
export default function KeepInTouch() {
  return (
    <section className="band keep" id="keep-in-touch" data-tint="var(--sea)">
      <div className="wrap keep__grid">
        <Reveal><h2>Not ready for a chat? <Hl>Stay in the loop.</Hl></h2></Reveal>
        <Reveal delay={0.1}><Newsletter bare /></Reveal>
      </div>
    </section>
  )
}
