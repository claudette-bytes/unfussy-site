import { type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

// Clay pen marks that draw themselves when they scroll into view (Claudette, 30 November 2026).
// Small marks only: a tick, a ring round a word, a curly arrow. Never a fill.
const draw = (reduce: boolean | null, delay = 0, duration = 0.6) => ({
  initial: reduce ? false : { pathLength: 0 },
  whileInView: { pathLength: 1 },
  viewport: { once: true, margin: '0px 0px -8% 0px' },
  transition: { duration, delay, ease: 'easeInOut' as const },
})

export function PenTick({ delay = 0 }: { delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <svg className="ink ink-tick" viewBox="0 0 24 24" aria-hidden="true">
      <motion.path d="M3 13.5 C 6 15, 8 18, 9.5 20.5 C 12 13, 16 7, 21.5 3" {...draw(reduce, delay, 0.45)} />
    </svg>
  )
}

// A hand-drawn ring round a word or two. The ring overshoots its start, the way a pen does.
export function PenRing({ children, delay = 0.3 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <span className="ink-ring">
      {children}
      <svg className="ink" viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
        <motion.path d="M150 9 C 92 -2, 18 8, 8 38 C 0 64, 70 76, 120 72 C 172 68, 198 52, 192 32 C 187 14, 150 6, 104 10" {...draw(reduce, delay, 0.9)} />
      </svg>
    </span>
  )
}

// A curly arrow. "down" points down and to the side, "side" points across.
export function PenArrow({ kind = 'down', delay = 0.6, className = '' }: { kind?: 'down' | 'side'; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  const d = kind === 'down'
    ? 'M10 6 C 52 2, 74 26, 58 44 C 46 58, 26 46, 40 34 C 56 22, 80 40, 84 74 M84 74 L 72 64 M84 74 L 92 60'
    : 'M4 30 C 30 4, 58 4, 70 22 C 80 38, 60 46, 54 34 C 48 20, 82 14, 112 28 M112 28 L 98 18 M112 28 L 98 38'
  return (
    <svg className={`ink ink-arrow ink-arrow--${kind} ${className}`} viewBox={kind === 'down' ? '0 0 100 80' : '0 0 120 50'} aria-hidden="true">
      <motion.path d={d} {...draw(reduce, delay, 1)} />
    </svg>
  )
}
