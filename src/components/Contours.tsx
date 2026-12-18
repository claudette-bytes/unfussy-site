import { useMemo, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

// Fine contour lines, like a topographic map, drifting slowly as you scroll. OnEarth style.
function ring(cx: number, cy: number, r: number, k: number) {
  const pts: string[] = []
  for (let i = 0; i <= 72; i++) {
    const t = (i / 72) * Math.PI * 2
    const rr = r * (1 + 0.16 * Math.sin(3 * t + k * 0.6) + 0.08 * Math.sin(5 * t + k * 1.3))
    pts.push(`${(cx + rr * Math.cos(t)).toFixed(1)},${(cy + rr * Math.sin(t) * 0.8).toFixed(1)}`)
  }
  return `M${pts.join(' L')}Z`
}

export function Contours({ tone = 'light' }: { tone?: 'light' | 'sea' }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])
  const paths = useMemo(() => {
    const out: string[] = []
    const centres = [
      [180, 160, 14],
      [1020, 620, 16],
      [760, 120, 9],
    ]
    centres.forEach(([cx, cy, n], c) => {
      for (let k = 1; k <= n; k++) out.push(ring(cx, cy, k * 34, k + c * 5))
    })
    return out
  }, [])
  return (
    <div ref={ref} className={`contours contours--${tone}`} aria-hidden="true">
      <motion.svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" style={{ y: reduce ? 0 : y }}>
        {paths.map((d, i) => <path key={i} d={d} />)}
      </motion.svg>
    </div>
  )
}
