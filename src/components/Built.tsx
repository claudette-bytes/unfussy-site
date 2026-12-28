import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Reveal } from './Reveal'
import { Hl } from './Hl'
import { WipeLink } from './PageWipe'

// Real screens from things we built (December 2026), shown with their sample data.
// These are also the digital products, not the feature (Claudette, 18 December 2026). Coming soon.
// NOT YET APPROVED: every word in this section.
const SHOTS = [
  { src: '/images/dash-hub.webp', alt: 'The Mini hub on a phone: a florist\'s week with follow-ups due, money owed and to dos', name: 'Mini hub', note: 'for a busy small business', price: '$9' },
  { src: '/images/dash-house.webp', alt: 'The House manager on a phone: a family\'s week with school, dinners and jobs for each person', name: 'House manager', note: 'for the mental load at home', price: '$9' },
  { src: '/images/dash-goals.webp', alt: 'The 2027 goals dashboard on a phone: this month\'s focus and three small steps for the week', name: '2027 goals', note: 'for a year that sticks', price: '$5' },
]

function Phone({ s, i }: { s: (typeof SHOTS)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [60 * (i - 1) + 40, -60 * (i - 1) - 40])
  return (
    <motion.figure ref={ref} className={`built__phone built__phone--${i + 1}`} style={{ y: reduce ? 0 : y }}>
      <div className="built__screen"><img src={s.src} alt={s.alt} width={390} height={650} loading="lazy" /></div>
      <figcaption>
        <span className="hand">{s.note}</span>
        <strong>{s.name}</strong> <span className="built__price">{s.price}</span>
      </figcaption>
    </motion.figure>
  )
}

export default function Built() {
  return (
    <section className="band built" id="built" data-tint="var(--paper)">
      <div className="wrap built__grid">
        <Reveal className="built__text">
          <h2>Things we've <Hl>built</Hl></h2>
          <p>Little apps that run a week for you. Coming soon to download.</p>
          <WipeLink to="/#keep-in-touch" className="btn btn--ghost">Tell me when</WipeLink>
          <p className="built__fine">Shown with sample data.</p>
        </Reveal>
        <div className="built__phones">
          {SHOTS.map((s, i) => <Phone key={s.name} s={s} i={i} />)}
        </div>
      </div>
    </section>
  )
}
