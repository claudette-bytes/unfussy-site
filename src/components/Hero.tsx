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
  const belY = useTransform(scrollYProgress, [0, 1], [0, -60])

  // The colour washes follow the pointer, lazily.
  const seaX = useSpring(0, { stiffness: 40, damping: 14 })
  const seaY = useSpring(0, { stiffness: 40, damping: 14 })
  const clayX = useSpring(0, { stiffness: 30, damping: 14 })
  const clayY = useSpring(0, { stiffness: 30, damping: 14 })

  return (
    <section
      className="hero"
      data-tint="var(--sea)"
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
            {/* Approved 28 December 2026: the outcome as a small addition, not a headline. */}
            <p className="hero__why">Get your evenings back.</p>
          </Reveal>

          <Reveal delay={0.85} className="hero__actions">
            <Magnetic>
              <WipeLink to="/#pull-up-a-chair" className="btn">Pull up a chair</WipeLink>
            </Magnetic>
            <Magnetic>
              <WipeLink to="/courses" className="btn btn--ghost">See the courses</WipeLink>
            </Magnetic>
          </Reveal>

          <Reveal now delay={0.7} className="hero__proof">
            <p><span className="hero__stars" aria-label="5 out of 5 stars">★★★★★</span> “Every single one was mind-blowing.” <span>Casey, Biznaga, on Google</span></p>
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
          {/* Real photo, November 2026: Bel (left) and Claudette (right) at the glass table. */}
          <motion.figure className="hero__us" style={{ y: reduce ? 0 : belY }}
            initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src="/images/us-beach.webp" srcSet="/images/us-beach-500.webp 560w, /images/us-beach.webp 1000w" sizes="(max-width: 900px) 92vw, 520px" alt="Claudette and Bel laughing on a deck above the water on Sydney's Northern Beaches" width={1000} height={850} fetchPriority="high" />
            <span className="hero__tag hero__tag--bel"><NameTag name="Bel" delay={0.9} tilt={-5} /></span>
            <span className="hero__tag hero__tag--claudette"><NameTag name="Claudette" delay={1.05} tilt={4} /></span>
          </motion.figure>
        </div>
      </div>
    </section>
  )
}
