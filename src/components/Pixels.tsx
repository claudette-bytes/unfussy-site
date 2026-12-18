import { useMemo } from 'react'
import { motion, useReducedMotion, type MotionValue } from 'motion/react'

// A corner of soft Sea and Clay squares, Trusst style. They build out from the corner on load.
const COLS = 12
const ROWS = 9
const FILLS = ['var(--sea)', 'var(--sea-hl)', 'var(--clay)', 'var(--clay-hl)', 'var(--sea-hl)', 'var(--clay-hl)']

// Small seeded random so the pattern is the same every visit.
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

export function Pixels({ corner, fade }: { corner: 'tl' | 'br'; fade?: MotionValue<number> }) {
  const reduce = useReducedMotion()
  const cells = useMemo(() => {
    const out: { key: number; fill: string; o: number; d: number }[] = []
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const dist = Math.hypot(c / COLS, r / ROWS) // 0 at the corner
        const seed = r * COLS + c + (corner === 'br' ? 500 : 0)
        const keep = rand(seed) > dist * 0.95 - 0.1
        const o = keep ? Math.max(0.25, 1 - dist * 0.75) * (0.55 + rand(seed + 7) * 0.45) : 0
        out.push({ key: seed, fill: FILLS[Math.floor(rand(seed + 3) * FILLS.length)], o, d: dist })
      }
    }
    return out
  }, [corner])

  return (
    <motion.div className={`pixels pixels--${corner}`} style={{ opacity: fade }} aria-hidden="true">
      {cells.map((cell) => (
        <motion.span
          key={cell.key}
          style={{ background: cell.fill }}
          initial={reduce ? false : { opacity: 0, scale: 0.3 }}
          animate={{ opacity: cell.o, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.15 + cell.d * 1.1 + rand(cell.key + 11) * 0.25, ease: 'easeOut' }}
        />
      ))}
    </motion.div>
  )
}
