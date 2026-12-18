import { useRef } from 'react'
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from 'motion/react'

// Soft colour fields that travel across a section as you scroll through it.
export function MoveGradient({ tone }: { tone: 'sea' | 'light' }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const ax = useTransform(scrollYProgress, [0, 1], [10, 70])
  const ay = useTransform(scrollYProgress, [0, 1], [20, 80])
  const bx = useTransform(scrollYProgress, [0, 1], [95, 30])
  const by = useTransform(scrollYProgress, [0, 1], [90, 10])
  const sea = useMotionTemplate`radial-gradient(60% 70% at ${ax}% ${ay}%, rgba(26, 138, 130, 0.9), rgba(26, 138, 130, 0) 70%), radial-gradient(55% 60% at ${bx}% ${by}%, rgba(42, 34, 28, 0.45), rgba(42, 34, 28, 0) 70%)`
  const light = useMotionTemplate`radial-gradient(45% 55% at ${ax}% ${ay}%, rgba(205, 235, 230, 0.75), rgba(205, 235, 230, 0) 70%), radial-gradient(40% 50% at ${bx}% ${by}%, rgba(205, 235, 230, 0.45), rgba(205, 235, 230, 0) 70%)`
  return <motion.div ref={ref} className="movegrad" aria-hidden="true" style={{ background: reduce ? undefined : tone === 'sea' ? sea : light }} />
}
