import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

// The soft highlight block sweeps in behind one key phrase as it scrolls into view.
export function Hl({ children, clay, delay = 0.25, now }: { children: ReactNode; clay?: boolean; delay?: number; now?: boolean }) {
  const reduce = useReducedMotion()
  const cls = `hl${clay ? ' hl--clay' : ''}`
  if (reduce) return <span className={cls}>{children}</span>
  return (
    <motion.span
      className={`${cls} hl--anim`}
      initial={{ backgroundSize: '0% 100%' }}
      {...(now ? { animate: { backgroundSize: '100% 100%' } } : { whileInView: { backgroundSize: '100% 100%' } })}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.75, delay, ease: [0.65, 0, 0.35, 1] }}
    >
      {children}
    </motion.span>
  )
}
