import { motion, useReducedMotion } from 'motion/react'
import { Reveal } from './Reveal'
import { WipeLink } from './PageWipe'
import { Hl } from './Hl'
import { Magnetic } from './Magnetic'
import { Clip } from './Clip'
import { Says } from './Says'

// Top line approved by Claudette 21 November 2026. The site talks about AI, not one tool.
const WORDS = ['Two', 'chicks.', 'Zero']
// Handwritten name tag on each photo, through to About.
function NameTag({ name, delay, tilt }: { name: string; delay: number; tilt: number }) {
  const reduce = useReducedMotion()
  return (
    <WipeLink to="/about" className="nametag" aria-label={`Meet ${name}`} style={{ rotate: `${tilt}deg` }}>
      <motion.span
        className="nametag__text"
        initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)' }}
        animate={{ clipPath: 'inset(0 0% 0 0)' }}
        transition={{ duration: 0.9, delay, ease: [0.45, 0, 0.2, 1] }}
      >
        {name}
      </motion.span>
    </WipeLink>
  )
}

const rise = { type: 'spring', stiffness: 210, damping: 17 } as const

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section
      className="hero"
      data-tint="var(--paper)"
    >
      <div className="wrap hero__grid">
        <div className="hero__text">
          <h1 aria-label="Two chicks. Zero fuss.">
            {WORDS.map((w, i) => (
              <span key={w} aria-hidden="true"><span className="word">
                <motion.span
                  initial={reduce ? false : { y: '110%', rotate: 8 }}
                  animate={{ y: '0%', rotate: 0 }}
                  transition={{ ...rise, delay: 0.1 + i * 0.09 }}
                >
                  {w}
                </motion.span>
              </span>{' '}</span>
            ))}
            <span className="word" aria-hidden="true">
              <motion.span
                initial={reduce ? false : { y: '110%', rotate: 8 }}
                animate={{ y: '0%', rotate: 0 }}
                transition={{ ...rise, delay: 0.1 + WORDS.length * 0.09 }}
              >
                <Hl now delay={0.75}>fuss.</Hl>
              </motion.span>
            </span>
          </h1>

          <Reveal delay={0.55} className="hero__subwrap">
            <p className="hero__sub">We teach you AI. We train your team. We build the automations that give you your time back.</p>
            <p className="hero__where">AI consultants and trainers, worldwide from the lovely Northern Beaches of Sydney.</p>
          </Reveal>

          <Reveal delay={0.85} className="hero__actions">
            <Magnetic>
              <WipeLink to="/corporate" className="btn">Train my team</WipeLink>
            </Magnetic>
            <Magnetic>
              <WipeLink to="/builds" className="btn btn--ghost">Build it for me</WipeLink>
            </Magnetic>
            <WipeLink to="/courses" className="hero__also">or come to a course</WipeLink>
          </Reveal>

          <Reveal delay={0.5} pop tilt={-3} className="hero__cardwrap">
            <Says small />
          </Reveal>
        </div>

        <div className="hero__photo-wrap">
          {/* The two of us, for real. The laughing clip holds this spot until Claudette's beach photo arrives. */}
          <div className="hero__us">
            <Clip eager src="/video/laugh.mp4" poster="/images/laugh.webp" label="Bel and Claudette laughing at their own false start" />
            <NameTag name="Bel" delay={0.6} tilt={-4} />
            <NameTag name="Claudette" delay={0.75} tilt={3} />
          </div>
        </div>
      </div>
    </section>
  )
}
