import type { RefObject } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'

// One Clay line that draws itself down the whole page as you scroll, weaving behind each section.
const PATH =
  'M93 0 C93 60 93 90 70 120 S8 170 8 240 S30 330 60 360 S93 430 93 500 S60 600 30 640 S8 720 8 780 S50 880 70 910 S93 960 93 1000'

export function PageLine({ target }: { target: RefObject<HTMLElement | null> }) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: target as RefObject<HTMLElement>, offset: ['start start', 'end end'] })
  const length = useSpring(scrollYProgress, { stiffness: 60, damping: 20 })
  return (
    <svg className="pageline" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
      <motion.path d={PATH} style={{ pathLength: reduce ? 1 : length }} />
    </svg>
  )
}
