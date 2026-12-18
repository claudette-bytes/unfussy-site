import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

// One set of contour lines behind the whole page, drifting slowly as you scroll.
// It sits on the page, not inside a section, so the lines never get cut off at a section edge.
function ring(cx: number, cy: number, r: number, k: number) {
  const pts: string[] = []
  for (let i = 0; i <= 40; i++) {
    const t = (i / 40) * Math.PI * 2
    const rr = r * (1 + 0.16 * Math.sin(3 * t + k * 0.6) + 0.08 * Math.sin(5 * t + k * 1.3))
    pts.push(`${(cx + rr * Math.cos(t)).toFixed(1)},${(cy + rr * Math.sin(t) * 0.8).toFixed(1)}`)
  }
  return `M${pts.join(' L')}Z`
}

export function PageContours() {
  const reduce = useReducedMotion()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -220])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 6])
  const paths = useMemo(() => {
    const out: string[] = []
    const centres = [[160, 180, 15], [1060, 700, 17], [780, 140, 10], [320, 1050, 12]]
    centres.forEach(([cx, cy, n], c) => { for (let k = 1; k <= n; k++) out.push(ring(cx, cy, k * 36, k + c * 5)) })
    return out
  }, [])
  if (!ready) return null
  return (
    <div className="page-contours" aria-hidden="true">
      <motion.svg viewBox="0 0 1200 1200" preserveAspectRatio="xMidYMid slice" style={reduce ? undefined : { y, rotate }}>
        {paths.map((d, i) => <path key={i} d={d} />)}
      </motion.svg>
    </div>
  )
}
