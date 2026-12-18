import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

// A giant outlined word behind a section that slides sideways as you scroll.
export function BigWord({ text, tone = 'light', from = 8, to = -28 }: { text: string; tone?: 'light' | 'sea'; from?: number; to?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], [`${from}%`, `${to}%`])
  return (
    <div ref={ref} className={`bigword bigword--${tone}`} aria-hidden="true">
      <motion.span style={{ x: reduce ? 0 : x }}>{text}</motion.span>
    </div>
  )
}
