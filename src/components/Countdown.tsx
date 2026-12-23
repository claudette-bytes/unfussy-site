import { useEffect, useState } from 'react'
import { Reveal } from './Reveal'
import { Bobble } from './Bobble'
import { Rolling } from './Rolling'

// Counts down to the Skool community opening, 9am Friday 22 January 2027, Sydney time.
const OPENS = '2027-01-22T09:00:00+11:00'

export function Countdown() {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(t)
  }, [])
  const mins = now === null ? 0 : Math.max(0, Math.floor((new Date(OPENS).getTime() - now) / 60000))
  const cells: [number, string][] = [[Math.floor(mins / 1440), 'days'], [Math.floor((mins % 1440) / 60), 'hours'], [mins % 60, 'minutes']]
  return (
    <div className="pg-count" style={now === null ? { visibility: 'hidden' } : undefined} role="timer" aria-label="Time until the community opens on Friday 22 January 2027">
      {cells.map(([n, l], i) => (
        <Reveal key={l} pop tilt={i % 2 ? 4 : -4} delay={0.2 + i * 0.1}>
          <Bobble className="pg-count__cell">
            <span className="pg-count__n"><Rolling value={n} format={(v) => String(Math.round(v))} /></span>
            <span className="pg-count__l">{l}</span>
          </Bobble>
        </Reveal>
      ))}
    </div>
  )
}
