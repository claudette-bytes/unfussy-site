import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useReducedMotion } from 'motion/react'
import { Reveal } from './Reveal'
import { Hl } from './Hl'
import { Rolling } from './Rolling'
import { Glows } from './Glows'
import { Contours } from './Contours'
import { MoveGradient } from './MoveGradient'
import { ImageWipe } from './ImageWipe'
import { WipeLink } from './PageWipe'
import { Bobble } from './Bobble'

// Draft copy for Claudette to approve.
const JOBS = [
  'Emails and the inbox',
  'Invoicing and chasing payments',
  'Quotes and proposals',
  'Reports and board papers',
  'Meetings, notes and follow-ups',
  'Bookings, scheduling and rosters',
  'Social posts and marketing',
  'Admin, forms and data entry',
]

const WEEKS = 48
const SALARY_HOURS = 38 * 52
const START_RATE = 45 // Example hourly rate so the chart is alive on arrival.
const START_HOURS = [6, 2, 2, 2, 2, 2, 2, 2] // What a job starts at when it is picked. Invoicing is picked already.
const START_PICKED = [true, false, false, false, false, false, false, false] // Emails and the inbox is the example (22 November 2026).

const money = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 })
const fmtMoney = (n: number) => money.format(Math.round(n))
const fmtWeeks = (n: number) => (Math.round(n * 10) / 10).toLocaleString('en-AU', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const clamp = (n: number, max: number) => (Number.isFinite(n) ? Math.min(Math.max(n, 0), max) : 0)
const tone = (i: number) => (i % 2 ? 'clay' : 'sea')

const spring = { type: 'spring', stiffness: 380, damping: 16 } as const

function JobPill({ label, i, on, onToggle }: { label: string; i: number; on: boolean; onToggle: () => void }) {
  const reduce = useReducedMotion()
  return (
    <motion.button
      type="button"
      className={`jobpill jobpill--${tone(i)}`}
      aria-pressed={on}
      onClick={onToggle}
      whileHover={reduce ? undefined : { y: -3, rotate: i % 2 ? 1.5 : -1.5 }}
      whileTap={reduce ? undefined : { scale: 0.92 }}
      animate={reduce ? undefined : { scale: on ? [1, 1.12, 1] : 1 }}
      transition={spring}
    >
      <span className="jobpill__tick" aria-hidden="true">
        <svg viewBox="0 0 16 16">
          <motion.path d="M3.5 8.5 L6.5 11.5 L12.5 4.5" initial={false} animate={{ pathLength: on ? 1 : 0 }} transition={{ duration: 0.25 }} />
        </svg>
      </span>
      {label}
    </motion.button>
  )
}

function Stepper({ label, i, value, onChange }: { label: string; i: number; value: number; onChange: (n: number) => void }) {
  const id = useId()
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={`jobrow jobrow--${tone(i)}`}
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, height: 0, x: -24 }}
      animate={{ opacity: 1, height: 'auto', x: 0 }}
      exit={reduce ? undefined : { opacity: 0, height: 0, x: 24 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
    >
      <div className="jobrow__inner">
        <label className="jobrow__name" htmlFor={id}>{label}</label>
        <div className="stepper">
          <motion.button whileTap={{ scale: 0.85 }} type="button" aria-label={`One less hour a week for ${label}`} onClick={() => onChange(clamp(value - 1, 99))}>
            −
          </motion.button>
          <input
            id={id}
            type="number"
            inputMode="numeric"
            min={0}
            max={99}
            value={value}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => onChange(clamp(Math.round(Number(e.target.value)), 99))}
          />
          <motion.button whileTap={{ scale: 0.85 }} type="button" aria-label={`One more hour a week for ${label}`} onClick={() => onChange(clamp(value + 1, 99))}>
            +
          </motion.button>
          <span className="stepper__unit">hrs a week</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Calculator({ bg }: { bg?: boolean }) {
  const reduce = useReducedMotion()
  const [mode, setMode] = useState<'hourly' | 'salary'>('hourly')
  const [rate, setRate] = useState(START_RATE)
  const [salary, setSalary] = useState(Math.round(START_RATE * SALARY_HOURS))
  const [hours, setHours] = useState(START_HOURS)
  const [picked, setPicked] = useState(START_PICKED)
  const rateId = useId()
  const totalRef = useRef<HTMLDivElement>(null)

  const hourly = mode === 'hourly' ? rate : salary / SALARY_HOURS
  const costs = hours.map((h, i) => (picked[i] ? h * hourly * WEEKS : 0))
  const total = costs.reduce((a, b) => a + b, 0)
  const weeks = hours.reduce((a, h, i) => a + (picked[i] ? h : 0), 0) * WEEKS / 38
  const biggest = Math.max(...costs, 0)
  const any = picked.some(Boolean)
  const top = any && biggest > 0 ? JOBS[costs.indexOf(biggest)] : null

  // The total gives a little bounce every time it changes.
  useEffect(() => {
    if (reduce || !totalRef.current) return
    animate(totalRef.current, { scale: [1, 1.035, 1] }, { duration: 0.4, ease: 'easeOut' })
  }, [total, reduce])

  const switchMode = (next: 'hourly' | 'salary') => {
    if (next === mode) return
    if (next === 'salary') setSalary(Math.round(rate * SALARY_HOURS))
    else setRate(Math.round((salary / SALARY_HOURS) * 100) / 100)
    setMode(next)
  }

  return (
    <section className="band calc-band has-glows" id="calculator" data-tint="var(--paper)">
      {bg ? <><MoveGradient tone="light" /><Contours tone="sea" /></> : <Glows />}
      <div className="wrap">
        <Reveal>
          <h2>
            What does a job cost you in <Hl clay>time</Hl>?
          </h2>
          <p className="calc__intro">Pick the jobs that eat your week, pop in the hours, and watch the numbers move.</p>
        </Reveal>

        <div className="calc">
          <Reveal className="calc__inputs">
            <div className="rate">
              <div className="toggle" role="group" aria-label="How to enter what your time is worth">
                {(['hourly', 'salary'] as const).map((m) => (
                  <button key={m} type="button" aria-pressed={mode === m} onClick={() => switchMode(m)}>
                    {mode === m && !reduce && <motion.span layoutId="toggle-blob" className="toggle__blob" transition={spring} />}
                    <span className="toggle__text">{m === 'hourly' ? 'Hourly rate' : 'Yearly salary'}</span>
                  </button>
                ))}
              </div>
              <div className="rate__field">
                <label htmlFor={rateId} className="label">{mode === 'hourly' ? 'Your hourly rate' : 'Your yearly salary'}</label>
                <div className="money">
                  <span aria-hidden="true">$</span>
                  <input
                    id={rateId}
                    type="number"
                    inputMode="decimal"
                    min={0}
                    value={mode === 'hourly' ? rate : salary}
                    onFocus={(e) => e.currentTarget.select()}
                    onChange={(e) =>
                      mode === 'hourly' ? setRate(clamp(Number(e.target.value), 9999)) : setSalary(clamp(Number(e.target.value), 9999999))
                    }
                  />
                </div>
              </div>
              {mode === 'salary' && <p className="calc__note">That works out at {money.format(hourly)} an hour, over 38 hours a week and 52 weeks.</p>}
            </div>

            <p className="label">Which jobs eat your week?</p>
            <div className="jobpills">
              {JOBS.map((job, i) => (
                <JobPill key={job} label={job} i={i} on={picked[i]} onToggle={() => setPicked((p) => p.map((v, j) => (j === i ? !v : v)))} />
              ))}
            </div>

            <div className="minitotal" aria-hidden="true">
              <span>Across your jobs</span>
              <strong>{fmtMoney(total)} a year</strong>
            </div>

            <div className="jobrows">
              <AnimatePresence initial={false}>
                {JOBS.map((job, i) =>
                  picked[i] ? (
                    <Stepper key={job} label={job} i={i} value={hours[i]} onChange={(n) => setHours((h) => h.map((v, j) => (j === i ? n : v)))} />
                  ) : null,
                )}
              </AnimatePresence>
              {!any && <p className="hand calc__empty">pick a job above to get started</p>}
            </div>
          </Reveal>

          <Reveal delay={0.1} pop tilt={2} className="calc__chart">
            <div className="total" ref={totalRef} aria-live="polite" aria-atomic="true">
              <span className="label">What these jobs cost you</span>
              <span className="total__figure">
                <Rolling value={total} format={fmtMoney} />
              </span>
              <span className="total__unit">a year</span>
              <span className="total__weeks">
                That's about <Rolling value={weeks} format={fmtWeeks} /> working weeks
              </span>
            </div>
            <ul className="bars">
              <AnimatePresence initial={false}>
                {JOBS.map((job, i) =>
                  picked[i] ? (
                    <motion.li
                      key={job}
                      className="bar"
                      layout={!reduce}
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, x: 30 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    >
                      <div className="bar__head">
                        <span>{job}</span>
                        <strong>
                          <Rolling value={costs[i]} format={fmtMoney} />
                        </strong>
                      </div>
                      <div className="bar__track" aria-hidden="true">
                        <motion.div
                          className={`bar__fill bar__fill--${tone(i)}`}
                          initial={reduce ? false : { width: '0%' }}
                          animate={{ width: biggest ? `${(costs[i] / biggest) * 100}%` : '0%' }}
                          transition={{ type: 'spring', stiffness: 140, damping: 11 }}
                        />
                      </div>
                    </motion.li>
                  ) : null,
                )}
              </AnimatePresence>
            </ul>
            {!any && <p className="calc__note">Your chart fills in as you pick jobs.</p>}
          </Reveal>
        </div>

        <Reveal>
          <p className="calc__soft">
            Imagine getting even <Hl>half of that</Hl> back.
          </p>
          <p className="calc__lead">
            {top ? (
              <>
                Start with <strong>{top.toLowerCase()}</strong>. There are two ways we help.
              </>
            ) : (
              'There are two ways we help.'
            )}
          </p>
        </Reveal>

        <div className="help">
          <Reveal pop tilt={-3}>
            <Bobble className="help__card help__card--sea">
              <ImageWipe src="/images/course-d.webp" alt="Arms in the air, the pile of admin finally done" tone="clay" className="help__img" ratio="16 / 9" />
              <h3>Learn to do it yourself</h3>
              <p>Come to a course and learn how to hand that job to AI yourself.</p>
              <WipeLink to="/courses" className="btn btn--small">See the courses</WipeLink>
            </Bobble>
          </Reveal>
          <Reveal pop tilt={3} delay={0.12}>
            <Bobble className="help__card help__card--ink">
              <ImageWipe src="/images/automation-e.webp" alt="Relaxing with a cup of tea while the laptop does the work" tone="sea" className="help__img" ratio="16 / 9" />
              <h3>Have us build it</h3>
              <p>Tell us what's eating your week. We build it around how you already work, so it runs on its own.</p>
              <WipeLink to="/#pull-up-a-chair" className="btn btn--small">Pull up a chair</WipeLink>
            </Bobble>
          </Reveal>
        </div>

        <p className="calc__note calc__note--end">An estimate from your own numbers, using {WEEKS} working weeks a year and 38 hours a week. Free to play with.</p>
      </div>
    </section>
  )
}
