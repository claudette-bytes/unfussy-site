import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'

// A little working scene, drawn in code (Claudette, 30 November 2026): an email lands, the
// helper picks it up, the paperwork fills itself in and the calendar books itself. It plays
// on a loop while on screen, has a pause button, and shows the finished state when motion is off.
// One scene per page, from DEMOS below. Words in a scene are sample content, not claims.
type Flow = {
  label: string
  note: string
  old: { from: string; subject: string }[]
  mail: { from: string; subject: string; tag: string }
  doc: { title: string; lines: [string, string][]; total: [string, string]; stamp: string }
  cal: { days: string[]; times: string[]; busy: [number, number][]; at: [number, number]; who: string }
}

export const DEMOS: Record<string, Flow> = {
  'courses/agents-and-automations': {
    label: 'A booking comes in. The helper drafts the invoice and puts the time in the calendar.',
    note: 'runs every time someone books',
    old: [
      { from: 'Accounts', subject: 'Your statement is ready' },
      { from: 'Jess', subject: 'Re: Friday works for me' },
    ],
    mail: { from: 'Sarah Lee', subject: 'Booking for Thursday 10am?', tag: 'Booking' },
    doc: { title: 'Invoice INV-0142', lines: [['To', 'Sarah Lee'], ['For', 'Consult, Thursday 10am'], ['Due', 'In 7 days']], total: ['Total', '$180'], stamp: 'Drafted' },
    cal: { days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], times: ['9am', '10am', '11am'], busy: [[0, 0], [2, 1], [4, 2], [1, 2]], at: [3, 1], who: 'Sarah Lee' },
  },
}

const LAST = 9
const STEP_MS = 850

export function Demo({ path }: { path: string }) {
  const flow = DEMOS[path]
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { margin: '0px 0px -15% 0px' })
  const reduce = useReducedMotion()
  const [step, setStep] = useState(reduce ? LAST : 0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reduce) { setStep(LAST); return }
    if (!seen || paused) return
    const t = setTimeout(() => setStep((s) => (s >= LAST + 3 ? 0 : s + 1)), step === 0 ? 500 : STEP_MS)
    return () => clearTimeout(t)
  }, [step, seen, paused, reduce])

  if (!flow) return null
  const s = Math.min(step, LAST)
  const front = s < 3 ? 0 : s < 7 ? 1 : 2
  const f = (i: number) => (front === i ? ' is-front' : '')
  const spring = { type: 'spring' as const, stiffness: 260, damping: 20 }
  return (
    <div className="demo" ref={ref}>
      <div className="demo__stage" data-front={front} role="img" aria-label={flow.label}>
        <div className={`demo__win${s >= 1 && s <= 2 ? ' is-live' : ''}${f(0)}`} aria-hidden="true">
          <p className="demo__head">Inbox</p>
          <ul className="demo__mail">
            <AnimatePresence initial={false}>
              {s >= 1 && (
                <motion.li key="new" className="demo__row demo__row--new" initial={{ opacity: 0, y: -28, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={spring}>
                  <span className="demo__from">{flow.mail.from}</span>
                  <span className="demo__subj">{flow.mail.subject}</span>
                  {s >= 2 && <motion.span className="demo__tag" initial={{ scale: 0, rotate: -12 }} animate={{ scale: 1, rotate: -4 }} transition={{ type: 'spring', stiffness: 420, damping: 13 }}>{flow.mail.tag}</motion.span>}
                </motion.li>
              )}
            </AnimatePresence>
            {flow.old.map((m) => (
              <motion.li layout key={m.subject} className="demo__row" transition={spring}><span className="demo__from">{m.from}</span><span className="demo__subj">{m.subject}</span></motion.li>
            ))}
          </ul>
        </div>

        <Pipe on={s >= 3} />

        <div className={`demo__win${s >= 3 && s <= 6 ? ' is-live' : ''}${f(1)}`} aria-hidden="true">
          <p className="demo__head">Invoice</p>
          <div className="demo__doc">
            <p className="demo__title">{s >= 3 ? flow.doc.title : ' '}</p>
            {flow.doc.lines.map(([k, v], i) => (
              <p key={k} className="demo__line"><span>{k}</span><motion.span className="demo__val" initial={false} animate={{ clipPath: s >= 4 + i * 0.5 ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }} transition={{ duration: 0.5, ease: 'easeOut' }}>{v}</motion.span></p>
            ))}
            <p className="demo__line demo__total"><span>{flow.doc.total[0]}</span><motion.span initial={false} animate={{ opacity: s >= 5 ? 1 : 0 }}>{flow.doc.total[1]}</motion.span></p>
            <AnimatePresence>
              {s >= 6 && <motion.span key="stamp" className="demo__stamp" initial={{ scale: 2.2, opacity: 0, rotate: -24 }} animate={{ scale: 1, opacity: 1, rotate: -10 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 16 }}>{flow.doc.stamp}</motion.span>}
            </AnimatePresence>
          </div>
        </div>

        <Pipe on={s >= 7} />

        <div className={`demo__win${s >= 7 ? ' is-live' : ''}${f(2)}`} aria-hidden="true">
          <p className="demo__head">Calendar</p>
          <div className="demo__cal" style={{ gridTemplateColumns: `auto repeat(${flow.cal.days.length}, 1fr)` }}>
            <span />
            {flow.cal.days.map((d) => <span key={d} className="demo__day">{d}</span>)}
            {flow.cal.times.map((t, r) => (
              <div key={t} style={{ display: 'contents' }}>
                <span className="demo__time">{t}</span>
                {flow.cal.days.map((d, c) => {
                  const busy = flow.cal.busy.some(([bc, br]) => bc === c && br === r)
                  const here = flow.cal.at[0] === c && flow.cal.at[1] === r
                  return (
                    <span key={d} className={`demo__slot${busy ? ' is-busy' : ''}`}>
                      <AnimatePresence>{here && s >= 8 && <motion.span key="b" className="demo__booked" initial={{ y: -36, opacity: 0, scale: 0.8 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 14 }}>{flow.cal.who.split(' ')[0]}</motion.span>}</AnimatePresence>
                    </span>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="demo__foot">
        <span className="hand demo__note">{flow.note}</span>
        {!reduce && <button type="button" className="demo__pause" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>{paused ? 'Play' : 'Pause'}</button>}
      </div>
    </div>
  )
}

// The join between two windows: a dashed line with the job travelling along it.
function Pipe({ on }: { on: boolean }) {
  return (
    <div className={`demo__pipe${on ? ' is-on' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 60 20" preserveAspectRatio="none"><path d="M2 10 C 20 0, 40 20, 58 10" /></svg>
      <span className="demo__dot" />
    </div>
  )
}
