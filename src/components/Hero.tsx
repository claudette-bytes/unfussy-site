import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { Reveal } from './Reveal'
import { WipeLink } from './PageWipe'
import { Hl } from './Hl'
import { Magnetic } from './Magnetic'
import { TypeOn } from './TypeOn'

// Top line approved by Claudette 21 November 2026. The site talks about AI, not one tool.
const WORDS = ['Two', 'chicks.', 'Zero']
const PROMPT =
  'Read this morning\'s inbox and tell me which three emails need me today.'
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
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()

  // Photos drift apart as the hero scrolls away.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const belY = useTransform(scrollYProgress, [0, 1], [0, -90])
  const claudetteY = useTransform(scrollYProgress, [0, 1], [0, 70])

  // The colour washes follow the pointer, lazily.
  const seaX = useSpring(0, { stiffness: 40, damping: 14 })
  const seaY = useSpring(0, { stiffness: 40, damping: 14 })
  const clayX = useSpring(0, { stiffness: 30, damping: 14 })
  const clayY = useSpring(0, { stiffness: 30, damping: 14 })

  return (
    <section
      className="hero"
      data-tint="var(--paper)"
      ref={ref}
      onPointerMove={(e) => {
        if (reduce || e.pointerType === 'touch') return
        const nx = e.clientX / window.innerWidth - 0.5
        const ny = e.clientY / window.innerHeight - 0.5
        seaX.set(nx * -140)
        seaY.set(ny * -100)
        clayX.set(nx * 160)
        clayY.set(ny * 120)
      }}
    >
      <motion.div className="hero__wash hero__wash--sea" style={{ x: seaX, y: seaY }} aria-hidden="true" />
      <motion.div className="hero__wash hero__wash--clay" style={{ x: clayX, y: clayY }} aria-hidden="true" />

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
            <aside className="prompt-card" aria-label="A prompt to try">
              <span className="hand">try this one</span>
              <p>
                <TypeOn text={PROMPT} delay={0.8} />
              </p>
            </aside>
          </Reveal>
        </div>

        <div className="hero__photo-wrap">
          {/* Grok-generated images for now. Real photos replace them later. */}
          <div className="hero__photos">
            <motion.div className="hero__photo hero__photo--bel" style={{ y: reduce ? 0 : belY }}>
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 80, rotate: -12 }}
                animate={{ opacity: 1, y: 0, rotate: -3 }}
                transition={{ type: 'spring', stiffness: 120, damping: 13, delay: 0.35 }}
              >
                <img src="/images/bel-900.webp" srcSet="/images/bel-500.webp 500w, /images/bel-900.webp 900w" sizes="(max-width: 900px) 46vw, 300px" alt="Bel smiling in a white shirt" width={1152} height={1728} fetchPriority="high" />
                <NameTag name="Bel" delay={0.6} tilt={-4} />
              </motion.div>
            </motion.div>
            <motion.div className="hero__photo hero__photo--claudette" style={{ y: reduce ? 0 : claudetteY }}>
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 120, rotate: 12 }}
                animate={{ opacity: 1, y: 0, rotate: 3 }}
                transition={{ type: 'spring', stiffness: 120, damping: 13, delay: 0.5 }}
              >
                <img src="/images/claudette-900.webp" srcSet="/images/claudette-500.webp 500w, /images/claudette-900.webp 900w" sizes="(max-width: 900px) 46vw, 300px" alt="Claudette smiling in a white shirt" width={1600} height={1300} fetchPriority="high" />
                <NameTag name="Claudette" delay={0.75} tilt={3} />
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
