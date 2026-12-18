import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

// Draft copy for Claudette to approve.
const LINE = 'Give the fussy jobs to AI. Keep the work only you can do.'
const KEY = new Set(['fussy', 'only', 'you'])

function Word({ word, i, total, progress }: { word: string; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total
  const end = start + 1 / total
  const opacity = useTransform(progress, [start, end], [0.18, 1])
  const y = useTransform(progress, [start, end], [18, 0])
  const clean = word.replace(/[.,]/g, '').toLowerCase()
  return (
    <motion.span className={`statement__word${KEY.has(clean) ? ' statement__word--key' : ''}`} style={{ opacity, y }}>
      {word}
    </motion.span>
  )
}

// Words light up one by one as you scroll through the Sea band.
export default function Statement() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const words = LINE.split(' ')

  return (
    <section className="statement" ref={ref} data-tint="var(--sea)">
      <div className="statement__sticky">
        <div className="wrap">
          <span className="hand statement__hand">the whole point</span>
          <p className="statement__line" aria-label={LINE}>
            {reduce
              ? LINE
              : words.map((w, i) => <Word key={i} word={w} i={i} total={words.length} progress={scrollYProgress} />)}
          </p>
        </div>
      </div>
    </section>
  )
}
