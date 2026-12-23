import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'

// One fine Sea line down the side of the page. It fills as you scroll and turns once, into the last button.
// It sits in the margin, so it only shows when the screen is wide enough to have one.
export function PageThread({ host }: { host: React.RefObject<HTMLElement | null> }) {
  const reduce = useReducedMotion()
  const [shape, setShape] = useState<{ h: number; d: string; end: { x: number; y: number } | null } | null>(null)
  const { scrollYProgress } = useScroll({ target: host, offset: ['start start', 'end end'] })
  const spring = useSpring(scrollYProgress, { stiffness: 70, damping: 22 })
  const len = useTransform(spring, (v) => (reduce ? 1 : Math.min(1, v * 1.08)))

  useEffect(() => {
    const el = host.current
    if (!el) return
    const build = () => {
      const gutter = (window.innerWidth - 1200) / 2
      if (gutter < 70) { setShape(null); return }
      const h = el.scrollHeight
      const x = Math.min(gutter * 0.5, 70)
      // It lands on a dot beside the last Book button on the page (Claudette, 30 November 2026).
      const btn = el.querySelector<HTMLElement>('.pg-closer:not(.pg-pricebig) .btn')
      // Measured from layout, not from the screen, so a card still springing in does not throw it off.
      const pos = (n: HTMLElement) => { let x = 0, y = 0, c: HTMLElement | null = n; while (c && c !== el) { x += c.offsetLeft; y += c.offsetTop; c = c.offsetParent as HTMLElement | null } return { x, y } }
      const bp = btn ? pos(btn) : null
      const end = btn && bp ? { x: bp.x - 26, y: bp.y + btn.offsetHeight / 2 } : null
      // Straight down the margin, one crisp corner, then across to the last button. No wobble, no branches
      // (Claudette, 23 December 2026: the squiggle "looks more kindy than fun").
      const r = 18
      const d = end ? `M ${x} 40 L ${x} ${end.y - r} Q ${x} ${end.y} ${x + r} ${end.y} L ${end.x} ${end.y}` : `M ${x} 40 L ${x} ${h - 60}`
      setShape({ h, d, end })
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
      {shape.end && <EndDot x={shape.end.x} y={shape.end.y} len={len} />}
    </svg>
  )
}

type Len = ReturnType<typeof useTransform<number, number>>
// The bigger dot the whole line lands on, beside the Book button.
function EndDot({ x, y, len }: { x: number; y: number; len: Len }) {
  const dot = useTransform(len, [0.97, 1], [0, 1])
  return <motion.circle cx={x} cy={y} r={7} className="thread__dot thread__dot--end" style={{ scale: dot }} />
}
