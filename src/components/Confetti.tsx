import { useEffect, useRef } from 'react'

// A short burst of confetti in the brand colours, drawn on a canvas over the page (no library).
// Plays once, about three seconds, then removes itself. People who turn motion off on their
// device see nothing move: the page's own words carry the celebration for them.
const COLOURS = ['#0F6F69', '#1A8A82', '#C4623A', '#CDEBE6', '#F9DCCB', '#2A221C']

export function Confetti({ fire = true, pieces = 140 }: { fire?: boolean; pieces?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (!fire) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = ref.current
    if (!c) return
    const ctx = c.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const size = () => { c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0) }
    size()
    addEventListener('resize', size)
    // Two bursts from the lower corners, angled up and inwards.
    const bits = Array.from({ length: pieces }, (_, i) => {
      const left = i % 2 === 0
      const a = (left ? -60 : -120) * (Math.PI / 180) + (Math.random() - 0.5) * 0.9
      const v = 9 + Math.random() * 9
      return {
        x: left ? innerWidth * 0.08 : innerWidth * 0.92, y: innerHeight * 0.95,
        vx: Math.cos(a) * v, vy: Math.sin(a) * v,
        w: 6 + Math.random() * 7, h: 9 + Math.random() * 9,
        r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
        wob: Math.random() * 10, col: COLOURS[i % COLOURS.length], round: Math.random() < 0.25,
      }
    })
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const age = (t - start) / 1000
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      ctx.globalAlpha = age > 2.4 ? Math.max(0, 1 - (age - 2.4) / 0.8) : 1
      for (const b of bits) {
        b.vy += 0.32; b.vx *= 0.985; b.vy *= 0.985
        b.x += b.vx + Math.sin(age * 6 + b.wob) * 0.6; b.y += b.vy; b.r += b.vr
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r); ctx.fillStyle = b.col
        if (b.round) { ctx.beginPath(); ctx.arc(0, 0, b.w / 2, 0, Math.PI * 2); ctx.fill() }
        else ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h * Math.abs(Math.cos(b.r * 2)) + 2)
        ctx.restore()
      }
      if (age < 3.2) raf = requestAnimationFrame(tick)
      else ctx.clearRect(0, 0, innerWidth, innerHeight)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size) }
  }, [fire, pieces])
  if (!fire) return null
  return <canvas ref={ref} aria-hidden="true" style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 9999 }} />
}
