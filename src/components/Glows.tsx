import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

// Faint Sea and Clay glows behind a section. They drift past at different speeds as you scroll.
export function Glows({ flip }: { flip?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const a = useTransform(scrollYProgress, [0, 1], [160, -160])
  const b = useTransform(scrollYProgress, [0, 1], [-120, 200])
  return (
    <div ref={ref} className={`glows${flip ? ' glows--flip' : ''}`} aria-hidden="true">
      <motion.div className="glow glow--sea" style={{ y: reduce ? 0 : a }} />
      <motion.div className="glow glow--clay" style={{ y: reduce ? 0 : b }} />
    </div>
  )
}
