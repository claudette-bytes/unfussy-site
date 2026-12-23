import { useRef } from 'react'
import { motion, useMotionTemplate, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { Reveal } from './Reveal'
import { Hl } from './Hl'
import { Magnetic } from './Magnetic'
import { WipeLink } from './PageWipe'
import { ImageWipe } from './ImageWipe'
import { Glows } from './Glows'
import { Countdown } from './Countdown'

// Coming soon block. Wording from the Membership page, approved by Claudette 22 November 2026.
const MEMBERSHIP = {
  heading: ['The Unfussy community.', 'Opening Friday 22 January.'],
  text: 'A home for small business owners who are short on time and want to keep getting better with AI.',
  cta: 'Join the wait list',
  list: ['Ten minute lessons', 'Prompts and skills, ready to copy', 'A room full of small business owners'],
}

// A membership card that tilts towards your mouse.
function MemberCard() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const rx = useSpring(0, { stiffness: 180, damping: 16 })
  const ry = useSpring(0, { stiffness: 180, damping: 16 })
  const sx = useTransform(ry, [-14, 14], [10, 90])
  const sy = useTransform(rx, [-14, 14], [90, 10])
  const shine = useMotionTemplate`radial-gradient(circle at ${sx}% ${sy}%, rgba(255,255,255,0.24), rgba(255,255,255,0) 55%)`

  return (
    <motion.div
      ref={ref}
      className="mcard"
      style={{ rotateX: rx, rotateY: ry }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType === 'touch' || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 28)
        rx.set(((e.clientY - r.top) / r.height - 0.5) * -28)
      }}
      onPointerLeave={() => {
        rx.set(0)
        ry.set(0)
      }}
    >
      <motion.div className="mcard__shine" style={{ background: shine, opacity: reduce ? 0 : 1 }} />
      <div className="mcard__top">
        <span className="mcard__word">unfussy<span>.ai</span></span>
        <span className="mcard__label">Member</span>
      </div>
      <span className="mcard__name">your name here</span>
      <div className="mcard__foot">
        <span>Since 2026</span>
      </div>
    </motion.div>
  )
}

export default function Membership() {
  return (
    <section className="band member has-glows" id="membership" data-tint="var(--sea)">
      <Glows flip />
      <div className="wrap member__grid">
        <Reveal className="member__text">
          <h2>
            {MEMBERSHIP.heading[0]} <Hl>{MEMBERSHIP.heading[1]}</Hl>
          </h2>
          <p>{MEMBERSHIP.text}</p>
          <Countdown />
          <ul className="member__list">
            {MEMBERSHIP.list.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Magnetic>
            <WipeLink to="/membership" className="btn">{MEMBERSHIP.cta}</WipeLink>
          </Magnetic>
        </Reveal>
        <div className="member__visual">
          <ImageWipe src="/images/membership-f.webp" alt="Four people laughing around a table with laptops and coffee" tone="sea" className="member__img" ratio="4 / 3" />
          <Reveal pop tilt={-8} delay={0.5} className="member__stage">
            <MemberCard />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
