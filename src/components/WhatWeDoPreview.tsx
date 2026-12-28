import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { Reveal } from './Reveal'
import { WipeLink } from './PageWipe'
import Dates from './Dates'
import { Hl } from './Hl'

// What we do, 28 December 2026: one big lead (Training, with a real class photo) and a smaller Builds beside it (60/40).
// Under them, one Sea line pins on screen and draws as you scroll, branching to the three ways in.
// No scrolljacking: the page scrolls normally, the line just keeps pace. Card wording approved 21 November 2026;
// the three one-line descriptions were cut to their titles to halve the words.
const WAYS = [
  { title: 'Corporate and small group training', link: '/corporate', cta: 'Enquire', x: 16.7 },
  { title: 'Individual courses', link: '/courses', cta: 'See the courses', x: 50 },
  { title: 'Automations and agents', link: '/builds', cta: 'See builds', x: 83.3 },
]
const PATHS = ['M33.3 0 V30 C33.3 60 16.7 55 16.7 100', 'M33.3 30 C33.3 60 50 55 50 100', 'M83.3 0 V100']

function Way({ w, i, p }: { w: (typeof WAYS)[number]; i: number; p: MotionValue<number> }) {
  const at = 0.55 + i * 0.12
  const o = useTransform(p, [at, at + 0.12], [0, 1])
  const y = useTransform(p, [at, at + 0.12], [24, 0])
  return (
    <motion.li className="way" style={{ opacity: o, y }}>
      <span className="way__dot" aria-hidden="true" />
      <h3>{w.title}</h3>
      <WipeLink to={w.link} className="p-link">{w.cta}</WipeLink>
    </motion.li>
  )
}

export default function WhatWeDoPreview() {
  const pin = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: pin, offset: ['start 70%', 'end end'] })
  const sp = useSpring(scrollYProgress, { stiffness: 120, damping: 26 })
  const p = useTransform(sp, (v) => (reduce ? 1 : v))
  const draw = useTransform(p, [0, 0.6], [0, 1])
  return (
    <section className="band p-what" id="what-we-do" data-tint="var(--paper)">
      <div className="wrap">
        <Reveal>
          <h2>Learn it with us, or have it <Hl>built for you</Hl></h2>
        </Reveal>

        <div className="what2">
          <Reveal className="what2__lead">
            <figure className="what2__img"><img src="/images/class-avalon.webp" alt="Bel teaching a small class on their laptops at Avalon, the ocean through the windows" width={1200} height={900} loading="lazy" /></figure>
            <div className="what2__body">
              <span className="hand">learn it</span>
              <h3>Training</h3>
              <p>AI courses and team training in plain words. Bring a real job from your week and we'll show you how AI handles it.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="what2__side">
            <span className="hand">or hand it over</span>
            <h3>Builds</h3>
            <p>We're the AI people for small businesses that run without an IT team.</p>
          </Reveal>
        </div>

        <div className="what2__pin" ref={pin}>
          <div className="what2__stage">
            <svg className="what2__line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {PATHS.map((d) => <path key={`b${d}`} d={d} className="flowline__base" />)}
              {PATHS.map((d) => <motion.path key={d} d={d} className="flowline__fill flowline__fill--sea" style={{ pathLength: draw }} />)}
            </svg>
            <ol className="ways">
              {WAYS.map((w, i) => <Way key={w.title} w={w} i={i} p={p} />)}
            </ol>
          </div>
        </div>

        <Dates limit={3} />
      </div>
    </section>
  )
}
