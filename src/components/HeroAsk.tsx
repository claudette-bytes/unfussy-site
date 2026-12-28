import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { TypeOn } from './TypeOn'
import { PROMPTS } from '../data/prompts'

// The top of the home page, 28 December 2026: a box that types real requests on its own, one after another,
// and shows what comes back (the Trusst device from the 3 September research; faces go lower down).
// Every request and reply is from src/data/prompts.ts, approved by Claudette 30 November 2026.
// No invoices as the lead (Claudette, 28 December 2026). Loops, so it has a pause button.
const PICK: [string, number][] = [
  ['courses/agents-and-automations', 0],
  ['courses/your-first-ai', 1],
  ['courses/diy-pa', 0],
  ['builds', 1],
  ['courses/your-first-ai', 0],
  ['builds', 2],
]
const ITEMS = PICK.map(([k, n]) => PROMPTS[k][n])

export function HeroAsk() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const p = ITEMS[i]
  const typed = reduce ? 0 : 0.4 + p.ask.length * 0.024
  useEffect(() => {
    if (paused || reduce) return
    const t = window.setTimeout(() => setI((n) => (n + 1) % ITEMS.length), (typed + 4.2) * 1000)
    return () => clearTimeout(t)
  }, [i, paused, reduce, typed])
  return (
    <div className="ask" aria-live="polite">
      <div className="ask__bar"><span className="hand">just ask</span>
        <button type="button" className="ask__pause" onClick={() => setPaused((v) => !v)} aria-pressed={paused}>{paused ? 'Play' : 'Pause'}</button>
      </div>
      <p className="ask__q" key={`q${i}`}><TypeOn text={p.ask} delay={0.3} speed={22} /></p>
      <AnimatePresence mode="wait">
        <motion.p className="ask__a" key={`a${i}`} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0 }}
          transition={{ type: 'spring', visualDuration: 0.4, bounce: 0.15, delay: typed }}>{p.reply}</motion.p>
      </AnimatePresence>
      {p.note && <p className="ask__note" key={`n${i}`}>{p.note}</p>}
      <div className="ask__dots" aria-hidden="true">{ITEMS.map((_, n) => <span key={n} className={n === i ? 'is-on' : ''} />)}</div>
    </div>
  )
}
