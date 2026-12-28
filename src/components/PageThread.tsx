import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'

// One Sea line down the side of the page (Claudette, 30 November 2026). It draws as you scroll
// and branches in towards each section as you reach it, like a flowchart leading to the Book button.
// It sits in the margin, so it only shows when the screen is wide enough to have one.
export function PageThread({ host }: { host: React.RefObject<HTMLElement | null> }) {
  const reduce = useReducedMotion()
  const [shape, setShape] = useState<{ h: number; x: number; d: string; end: { x: number; y: number } | null; branches: { y: number; d: string; at: number; ex: number; ey: number }[] } | null>(null)
  const { scrollYProgress } = useScroll({ target: host, offset: ['start start', 'end end'] })
  const spring = useSpring(scrollYProgress, { stiffness: 70, damping: 22 })
  const len = useTransform(spring, (v) => (reduce ? 1 : Math.min(1, v * 1.08)))

  useEffect(() => {
    const el = host.current
    if (!el) return
    const build = () => {
      // Every screen width (Claudette, 28 December 2026): in the margin when there is one, else in the page's side padding.
      const pad = Math.min(Math.max(16, window.innerWidth * 0.05), 56)
      const wide = (window.innerWidth - 1200) / 2
      const gutter = wide >= 70 ? wide : pad
      const h = el.scrollHeight
      const x = wide >= 70 ? Math.min(gutter * 0.5, 70) : Math.max(6, pad * 0.4)
      const top = el.getBoundingClientRect().top + window.scrollY
      const secs = Array.from(el.querySelectorAll<HTMLElement>('.pg-sec, :scope > section')).filter((n) => !n.parentElement?.closest('.pg-sec')).slice(1)
      const ys = secs.map((s) => s.getBoundingClientRect().top + window.scrollY - top + 70)
      // The main line wanders gently down the margin, a little S between each section.
      // It lands on a dot beside the last Book button on the page (Claudette, 30 November 2026).
      const btn = el.querySelector<HTMLElement>('.pg-closer .btn, .chair__send .btn')
      // Measured from layout, not from the screen, so a card still springing in does not throw it off.
      const pos = (n: HTMLElement) => { let x = 0, y = 0, c: HTMLElement | null = n; while (c && c !== el) { x += c.offsetLeft; y += c.offsetTop; c = c.offsetParent as HTMLElement | null } return { x, y } }
      const bp = btn ? pos(btn) : null
      const end = btn && bp ? { x: bp.x - 26, y: bp.y + btn.offsetHeight / 2 } : null
      let d = `M ${x} 40`
      let prev = 40
      const stops = end ? [...ys.filter((y) => y < end.y - 120), end.y - 90] : [...ys, h - 60]
      for (const y of stops) {
        const mid = (prev + y) / 2
        d += ` C ${x + 26} ${prev + (mid - prev) * 0.6}, ${x - 26} ${mid + (y - mid) * 0.4}, ${x} ${y}`
        prev = y
      }
      if (end) d += ` C ${x} ${end.y - 20}, ${x + 40} ${end.y}, ${x + 120} ${end.y} L ${end.x} ${end.y}`
      const reach = wide >= 70 ? gutter - 18 : pad - 2
      const branches = ys.filter((y) => !end || y < end.y - 120).map((y) => ({ y, at: y / h, ex: reach, ey: y - 18, d: `M ${x} ${y} C ${x + 30} ${y}, ${reach - 30} ${y - 18}, ${reach} ${y - 18}` }))
      setShape({ h, x, d, end, branches })
    }
    build()
    const ro = new ResizeObserver(build)
    ro.observe(el)
    window.addEventListener('resize', build)
    return () => { ro.disconnect(); window.removeEventListener('resize', build) }
  }, [host])

  if (!shape) return null
  return (
    <svg className="thread" width="100%" height={shape.h} aria-hidden="true">
      <path d={shape.d} className="thread__base" />
      <motion.path d={shape.d} className="thread__line" style={{ pathLength: len }} />
      {shape.branches.map((b) => <Branch key={b.y} d={b.d} at={b.at} ex={b.ex} ey={b.ey} len={len} />)}
      {shape.end && <EndDot x={shape.end.x} y={shape.end.y} len={len} />}
    </svg>
  )
}

type Len = ReturnType<typeof useTransform<number, number>>
// Each branch reaches in towards its section and lands on a small dot.
function Branch({ d, at, ex, ey, len }: { d: string; at: number; ex: number; ey: number; len: Len }) {
  const grow = useTransform(len, [at - 0.015, at + 0.02], [0, 1])
  const dot = useTransform(len, [at + 0.015, at + 0.025], [0, 1])
  return (
    <g>
      <motion.path d={d} className="thread__line" style={{ pathLength: grow }} />
      <motion.circle cx={ex} cy={ey} r={6} className="thread__dot" style={{ scale: dot }} />
    </g>
  )
}

// The bigger dot the whole line lands on, beside the Book button.
function EndDot({ x, y, len }: { x: number; y: number; len: Len }) {
  const dot = useTransform(len, [0.97, 1], [0, 1])
  return <motion.circle cx={x} cy={y} r={11} className="thread__dot thread__dot--end" style={{ scale: dot }} />
}
