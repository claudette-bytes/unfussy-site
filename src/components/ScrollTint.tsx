import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// The page colour glides as you scroll (Claudette, 23 and 30 November 2026).
// The colour follows the scroll itself: as the next section rises through the lower part of the screen,
// the page blends from the current colour to the next one, a little at a time, and settles on one flat
// colour once that section reaches the middle. Never two colours on screen at once, never a gradient.
const DARK = /--(sea|ink|clay)\)/
export function ScrollTint() {
  const { pathname } = useLocation()
  useEffect(() => {
    const root = document.documentElement
    let frame = 0
    const update = () => {
      frame = 0
      const h = window.innerHeight
      const mid = h * 0.5
      const band = h * 0.4
      const secs = Array.from(document.querySelectorAll<HTMLElement>('main [data-tint]'))
      let cur = 'var(--paper)'
      let next: string | null = null
      let p = 0
      for (const s of secs) {
        const top = s.getBoundingClientRect().top
        const t = s.dataset.tint || 'var(--paper)'
        if (top <= mid) { cur = t; continue }
        if (top <= mid + band && t !== cur) { next = t; p = (mid + band - top) / band }
        break
      }
      const tint = next ? `color-mix(in srgb, ${next} ${(p * 100).toFixed(1)}%, ${cur})` : cur
      root.style.setProperty('--tint', tint)
      // White words need about four fifths colour behind them, Ink words the rest. Halfway was too early for both.
      const curDark = DARK.test(cur)
      const nextDark = next ? DARK.test(next) : curDark
      const dark = nextDark === curDark ? curDark : (nextDark ? p : 1 - p) > 0.8
      root.dataset.tone = dark ? 'dark' : 'light'
      // Mid glide, the softer words and accents use the full word colour, so every line stays readable
      if (next && nextDark !== curDark && p > 0.08 && p < 0.92) root.dataset.glide = ''
      else delete root.dataset.glide
      // A section below the midline whose colour is not the page's yet waits faint, so its words never sit on the wrong colour
      secs.forEach((s) => {
        const ahead = s.getBoundingClientRect().top > mid && DARK.test(s.dataset.tint || '') !== dark
        if (ahead) s.dataset.ahead = ''
        else delete s.dataset.ahead
      })
    }
    const on = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    const late = window.setTimeout(update, 400)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(frame); clearTimeout(late) }
  }, [pathname])
  return <div className="tint" aria-hidden="true" />
}
