import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'

// Fine lines run from the cards above to the offerings below, filling with colour as you scroll.
// A dot pops in at each offering as the line reaches it.
type Branch = { d: string; end: number; tone: 'sea' | 'clay' }

function Dot({ x, progress, at, tone }: { x: number; progress: MotionValue<number>; at: number; tone: string }) {
  const scale = useTransform(progress, [at - 0.08, at], [0, 1])
  return <motion.span className={`flowdot flowdot--${tone}`} style={{ left: `${x}%`, scale }} />
}

export function FlowLine({ branches, starts }: { branches: Branch[]; starts: number[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90%', 'end 55%'] })
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22 })
  const done = useTransform(p, (v) => (reduce ? 1 : v))
  return (
    <div ref={ref} className="flowline" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        {branches.map((b) => <path key={`base-${b.d}`} d={b.d} className="flowline__base" />)}
        {branches.map((b) => (
          <motion.path key={b.d} d={b.d} className={`flowline__fill flowline__fill--${b.tone}`} style={{ pathLength: done }} />
        ))}
      </svg>
      {starts.map((x) => <span key={`s${x}`} className="flowdot flowdot--start" style={{ left: `${x}%` }} />)}
      {branches.map((b) => <Dot key={`d${b.d}`} x={b.end} progress={done} at={1} tone={b.tone} />)}
    </div>
  )
}
