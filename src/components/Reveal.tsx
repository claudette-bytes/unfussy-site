import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

// Rises into view with a little spring. "pop" adds a scale and a tilt that settles.
// "now" is for the top of a page: it plays as a CSS animation the moment the page paints,
// so those words never wait for the script to load.
export function Reveal({
  children,
  delay = 0,
  className,
  pop,
  tilt = 0,
  now,
}: {
  children: ReactNode
  delay?: number
  className?: string
  pop?: boolean
  tilt?: number
  now?: boolean
}) {
  const reduce = useReducedMotion()
  if (now) return <div className={`rv-now${pop ? ' rv-now--pop' : ''}${className ? ` ${className}` : ''}`} style={{ animationDelay: `${delay}s`, ['--tilt' as string]: `${tilt}deg` }}>{children}</div>
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={pop ? { opacity: 0, y: 28, scale: 0.94, rotate: tilt } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      viewport={{ once: true, margin: '0px 0px 10% 0px' }}
      // 28 December 2026: quick arrival that settles with a small spring (research: under ~0.5s, never make people wait for words).
      transition={{ type: 'spring', visualDuration: 0.45, bounce: 0.18, delay: Math.min(delay, 0.25) }}
    >
      {children}
    </motion.div>
  )
}
