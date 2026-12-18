import { useRef, type ReactNode } from 'react'
import { animate, useReducedMotion } from 'motion/react'

// Pointer speed, tracked once for the whole page and smoothed.
let speed = 0
if (typeof window !== 'undefined') {
  let last: { x: number; y: number; t: number } | null = null
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return
      if (last) {
        const dt = Math.max(e.timeStamp - last.t, 1)
        const v = Math.hypot(e.clientX - last.x, e.clientY - last.y) / dt
        speed = speed * 0.6 + v * 0.4
      }
      last = { x: e.clientX, y: e.clientY, t: e.timeStamp }
    },
    { passive: true },
  )
}

// Springs slightly on hover. A quick pointer gives a bigger bobble, a slow one a gentle nudge.
export function Bobble({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  return (
    <div
      ref={ref}
      className={className}
      onPointerEnter={(e) => {
        if (reduce || e.pointerType === 'touch' || !ref.current) return
        const scale = 1 + Math.min(0.015 + speed * 0.03, 0.06)
        animate(ref.current, { scale }, { type: 'spring', stiffness: 520, damping: 11 })
      }}
      onPointerLeave={() => {
        if (reduce || !ref.current) return
        animate(ref.current, { scale: 1 }, { type: 'spring', stiffness: 420, damping: 14 })
      }}
    >
      {children}
    </div>
  )
}
