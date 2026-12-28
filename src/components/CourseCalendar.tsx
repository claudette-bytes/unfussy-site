import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { upcoming } from './Dates'
import { Cta } from '../pages/SitePage'
import { WipeLink } from './PageWipe'
import { useNow, liveRow } from '../lib/live'

// The course calendar, 28 December 2026 (Claudette: "a real calendar, a more inventive way to show course dates").
// Month pages you flick through, course days marked on the grid, tap a day to open its time, place, price and Book.
// Reads the same dates as every course page (src/data/pages.json), so nothing gets out of step.
// Movement does a job: the month slides the way you flicked, the marker glides to the day you picked.
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const ymd = (iso: string) => iso.slice(0, 10)

export function CourseCalendar() {
  const now = useNow()
  const reduce = useReducedMotion()
  const rows = upcoming(0, now)
  const byDay = useMemo(() => {
    const m = new Map<string, typeof rows>()
    rows.forEach((x) => { const k = ymd(x.r.start); m.set(k, [...(m.get(k) || []), x]) })
    return m
  }, [rows])
  const months = useMemo(() => {
    if (!rows.length) return [] as [number, number][]
    const first = ymd(rows[0].r.start), last = ymd(rows[rows.length - 1].r.start)
    let y = +first.slice(0, 4), mo = +first.slice(5, 7) - 1
    const out: [number, number][] = []
    while (y < +last.slice(0, 4) || (y === +last.slice(0, 4) && mo <= +last.slice(5, 7) - 1)) { out.push([y, mo]); mo++; if (mo > 11) { mo = 0; y++ } }
    return out
  }, [rows])
  const [mi, setMi] = useState(0)
  const [dir, setDir] = useState(1)
  const [y, mo] = months[mi] || [2027, 0]
  const firstInMonth = [...byDay.keys()].find((k) => k.startsWith(`${y}-${String(mo + 1).padStart(2, '0')}`))
  const [picked, setPicked] = useState<string | null>(null)
  const sel = picked && picked.startsWith(`${y}-${String(mo + 1).padStart(2, '0')}`) ? picked : firstInMonth || null
  if (!months.length) return null

  const lead = (new Date(Date.UTC(y, mo, 1)).getUTCDay() + 6) % 7
  const count = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate()
  const cells: (string | null)[] = [...Array(lead).fill(null), ...Array.from({ length: count }, (_, d) => `${y}-${String(mo + 1).padStart(2, '0')}-${String(d + 1).padStart(2, '0')}`)]
  const go = (d: number) => { setDir(d); setMi((v) => Math.min(months.length - 1, Math.max(0, v + d))) }
  const on = sel ? byDay.get(sel) || [] : []
  const slide = reduce ? {} : { initial: { x: dir * 40, opacity: 0 }, animate: { x: 0, opacity: 1 }, exit: { x: dir * -40, opacity: 0 } }
  const spring = { type: 'spring', visualDuration: 0.35, bounce: 0.12 } as const

  return (
    <div className="cal">
      <div className="cal__month">
        <div className="cal__head">
          <button type="button" className="cal__nav" onClick={() => go(-1)} disabled={mi === 0} aria-label="Previous month">←</button>
          <AnimatePresence mode="wait" initial={false}>
            <motion.h3 key={`${y}-${mo}`} className="cal__title" {...slide} transition={spring}>{MONTHS[mo]} <span>{y}</span></motion.h3>
          </AnimatePresence>
          <button type="button" className="cal__nav" onClick={() => go(1)} disabled={mi === months.length - 1} aria-label="Next month">→</button>
        </div>
        <div className="cal__dow" aria-hidden="true">{DAYS.map((d) => <span key={d}>{d.slice(0, 1)}<i>{d.slice(1)}</i></span>)}</div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={`${y}-${mo}`} className="cal__grid" {...slide} transition={spring}>
            {cells.map((k, n) => {
              if (!k) return <span key={`e${n}`} className="cal__cell cal__cell--empty" />
              const has = byDay.get(k)
              const day = +k.slice(8)
              if (!has) return <span key={k} className="cal__cell">{day}</span>
              return (
                <button key={k} type="button" className={`cal__cell cal__cell--on${k === sel ? ' is-sel' : ''}`} aria-pressed={k === sel}
                  aria-label={`${day} ${MONTHS[mo]}: ${has.map((x) => x.course).join(' and ')}`} onClick={() => setPicked(k)}>
                  {k === sel && <motion.span layoutId="cal-sel" className="cal__mark" transition={spring} />}
                  <span className="cal__num">{day}</span>
                  <span className="cal__dots">{has.map((x) => <i key={x.course} />)}</span>
                </button>
              )
            })}
          </motion.div>
        </AnimatePresence>
        <p className="cal__hint">{months.length > 1 ? 'Flick through the months, then tap a marked day.' : 'Tap a marked day.'}</p>
      </div>

      <div className="cal__detail" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={sel || 'none'} {...(reduce ? {} : { initial: { y: 16, opacity: 0 }, animate: { y: 0, opacity: 1 }, exit: { y: -10, opacity: 0 } })} transition={spring}>
            {on.length === 0 && <p className="cal__none">No course this month yet. Flick to the next one.</p>}
            {on.map((x) => {
              const r = liveRow(x.r, now)
              return (
                <div key={x.course} className="cal__course">
                  <p className="cal__date">{r.date}</p>
                  <h3><WipeLink to={x.link}>{x.course}</WipeLink></h3>
                  <p className="cal__facts">{r.time}<br />{r.venue}</p>
                  <p className="cal__price">{r.price}</p>
                  {r.note && <p className="pg-early">{r.note}</p>}
                  <Cta label={r.cta} href={r.href} aria={`${r.cta} ${x.course}, ${r.date}`} />
                </div>
              )
            })}
          </motion.div>
        </AnimatePresence>
        <p className="pg-terms">Move to the next course any time. Full refund up to 72 hours before. <WipeLink to="/booking-terms">Booking terms</WipeLink></p>
      </div>
    </div>
  )
}
