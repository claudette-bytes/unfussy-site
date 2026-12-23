import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { Reveal } from './Reveal'

// One idea per page, built from that page's own content (approved by Claudette, 23 November 2026).
// Teal and white only, Clay as a pen mark, no boxes as decoration, and text placed where the idea wants it.
// Any wording that is new here (not from pages.json) is marked NOT YET APPROVED beside it.

export type DevItem = { h?: string; b?: string; tag?: string }
const v = (o: Record<string, string | number>) => o as CSSProperties

// Is the screen narrow? Known only in the browser, so the first paint is the wide layout.
function useNarrow(px = 800) {
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    const m = window.matchMedia(`(max-width: ${px}px)`)
    const on = () => setNarrow(m.matches)
    on()
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [px])
  return narrow
}

// Scroll progress through a tall section that holds its picture still (sticky) while you scroll.
function useStickyProgress(narrow: boolean) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: narrow ? ['start 75%', 'end 60%'] : ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 })
  return { ref, p }
}

/* ------------------------------------------------------------------------------------------------
   A line through time. Your First AI: a little clock travels from start to finish.
   Put AI to Work: a train runs 9am to 4pm, ticking each stop, with lunch on the way.
------------------------------------------------------------------------------------------------ */
export function Timeline({ title, hand, start, end, stops, kind, marker }: {
  title: string
  hand?: string | null
  start: string
  end: string
  stops: DevItem[]
  kind: 'clock' | 'train'
  marker?: { at: number; label: string }
}) {
  const narrow = useNarrow()
  const reduce = useReducedMotion()
  const { ref, p } = useStickyProgress(narrow)
  const turn = useTransform(p, [0, 1], [0, 1080])
  return (
    <section ref={ref} className={`pg-sec dev-line dev-line--${kind}`} data-tint="var(--paper)" data-bg="W">
      <div className="dev-line__sticky">
        <div className="wrap dev-line__wrap">
          <header className="dev-line__head">
            <h2>{title}</h2>
            {hand && <span className="hand">{hand}</span>}
          </header>
          <motion.div className="dev-line__track" style={{ ['--p' as string]: reduce ? 1 : p }}>
            <span className="dev-line__end dev-line__end--start">{start}</span>
            <span className="dev-line__end dev-line__end--end">{end}</span>
            <div className="dev-line__rail" aria-hidden="true"><div className="dev-line__fill" /></div>
            <div className="dev-line__dot" aria-hidden="true">
              {kind === 'clock' ? (
                <svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" /><motion.line x1="20" y1="20" x2="20" y2="8" style={{ rotate: turn, originX: '20px', originY: '20px' }} /><line x1="20" y1="20" x2="27" y2="20" /></svg>
              ) : (
                <svg viewBox="0 0 56 28"><rect x="2" y="3" width="52" height="20" rx="10" /><circle cx="15" cy="24" r="3" /><circle cx="41" cy="24" r="3" /></svg>
              )}
            </div>
            {marker && <span className="dev-line__marker hand" style={v({ '--at': marker.at })}>{marker.label}</span>}
            <ol className="dev-line__stops">
              {stops.map((s, i) => (
                <li key={s.h} className={`dev-stop dev-stop--${i % 2 ? 'down' : 'up'}`} style={v({ '--at': (i + 0.5) / stops.length })}>
                  <span className="dev-stop__pin" aria-hidden="true">
                    {kind === 'train' && <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>}
                  </span>
                  <div className="dev-stop__text">
                    <h3>{s.h}</h3>
                    {s.b && <p>{s.b}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------------------------------
   Agents & Automations: one real job is handed along, from you to your helper to done.
------------------------------------------------------------------------------------------------ */
// NOT YET APPROVED: the job's label on the travelling card.
const BATON_JOB = 'Friday: chase the unpaid invoices'
export function Baton({ title, intro, stations, after }: { title: string; intro: DevItem; stations: DevItem[]; after?: string | null }) {
  const narrow = useNarrow()
  const reduce = useReducedMotion()
  const { ref, p } = useStickyProgress(narrow)
  const path = useRef<SVGPathElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [done, setDone] = useState(0)
  const D = 'M 40 520 C 260 520 260 380 420 360 S 640 200 780 210 S 1020 60 1160 70'
  const place = (t: number) => {
    const el = path.current
    const box = svg.current
    if (!el || !box) return
    const len = el.getTotalLength()
    const pt = el.getPointAtLength(Math.max(0, Math.min(1, t)) * len)
    const r = box.getBoundingClientRect()
    setPos({ x: (pt.x / 1200) * r.width, y: (pt.y / 600) * r.height })
    setDone(Math.floor(Math.max(0, Math.min(0.999, t)) * stations.length + 0.15))
  }
  useMotionValueEvent(p, 'change', (t) => place(reduce ? 1 : t * 1.05))
  useEffect(() => { place(reduce ? 1 : p.get()) }, [narrow]) // eslint-disable-line react-hooks/exhaustive-deps
  const at = (i: number) => (i + 0.6) / stations.length
  return (
    <section ref={ref} className="pg-sec dev-baton" data-tint="var(--paper)" data-bg="W">
      <div className="dev-baton__sticky">
        <div className="wrap">
          <div className="dev-baton__head">
            <h2>{title}</h2>
            <div className="dev-baton__intro"><h3>{intro.h}</h3>{intro.b && <p>{intro.b}</p>}</div>
          </div>
          <div className="dev-baton__stage">
            <svg ref={svg} className="dev-baton__svg" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
              <path ref={path} d={D} className="dev-baton__path" />
            </svg>
            {stations.map((s, i) => (
              <div key={s.h} className={`dev-station${done > i ? ' is-done' : ''}`} style={v({ '--i': i, '--at': at(i) })}>
                <span className="dev-station__ring" aria-hidden="true" />
                <h3>{s.h}</h3>
                {s.b && <p>{s.b}</p>}
              </div>
            ))}
            <motion.div className="dev-baton__job" style={{ x: pos.x, y: pos.y }} aria-hidden="true">
              <span className="hand">{BATON_JOB}</span>
            </motion.div>
          </div>
          {after && <p className="dev-baton__after">{after}</p>}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------------------------------
   DIY PA: the shelf of assistants. Lean, lift, pull one out.
------------------------------------------------------------------------------------------------ */
export function Shelf({ title, names, steps, line }: { title: string; names: string[]; steps: DevItem[]; line: string }) {
  const [out, setOut] = useState<string | null>(null)
  const heights = [78, 92, 70, 100, 84]
  const leans = [-4, 0, 6, 0, -3]
  return (
    <section className="pg-sec dev-shelf" data-tint="var(--paper)" data-bg="W">
      <div className="wrap">
        <h2 className="dev-shelf__title">{title}</h2>
        <div className="dev-shelf__unit">
          {names.map((n, i) => (
            <motion.button
              key={n}
              type="button"
              className={`dev-spine${out === n ? ' is-out' : ''}`}
              style={v({ '--h': heights[i % 5], '--lean': `${leans[i % 5]}deg` })}
              aria-pressed={out === n}
              onClick={() => setOut(out === n ? null : n)}
              whileHover={{ y: -10, rotate: 0 }}
              animate={out === n ? { y: -46, rotate: 0 } : { y: 0, rotate: leans[i % 5] }}
              transition={{ type: 'spring', stiffness: 260, damping: 16 }}
            >
              <span>{n}</span>
            </motion.button>
          ))}
          <div className="dev-shelf__board" aria-hidden="true" />
        </div>
        <AnimatePresence mode="wait">
          <motion.p key={out ?? 'none'} className="dev-shelf__line hand" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {out ? `${out}? ${line}` : 'tap one'}
          </motion.p>
        </AnimatePresence>
        <ol className="dev-flow">
          {steps.map((s, i) => (
            <li key={s.h} className={`dev-flow__item dev-flow__item--${i % 3}`}>
              <Reveal delay={i * 0.06}><h3>{s.h}</h3>{s.b && <p>{s.b}</p>}</Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------------------------------
   Team training: the two formats drawn as calendars, and a slider that sorts your team into groups.
------------------------------------------------------------------------------------------------ */
const DAYS = ['M', 'T', 'W', 'T', 'F']
export function Calendars({ title, first, one, two, last }: { title: string; first: DevItem; one: DevItem; two: DevItem; last: DevItem }) {
  const [people, setPeople] = useState(26)
  const groups = Math.ceil(people / 20)
  return (
    <section className="pg-sec dev-cal" data-tint="var(--sea)" data-bg="SEA">
      <div className="wrap">
        <div className="dev-cal__top">
          <h2>{title}</h2>
          <div className="dev-cal__first"><h3>{first.h}</h3><p>{first.b}</p></div>
        </div>
        <div className="dev-cal__pair">
          <Reveal className="dev-cal__fmt">
            <div className="dev-cal__weeks" aria-hidden="true">
              {[0, 1].map((w) => (
                <div key={w} className="dev-cal__week">
                  {DAYS.map((d, i) => <span key={i} className={`dev-cal__day${i === 1 ? ' is-on' : ''}`}>{d}</span>)}
                </div>
              ))}
              <span className="dev-cal__gap hand">try it on real work</span>
            </div>
            <h3>{one.h}</h3>
            <p>{one.b}</p>
          </Reveal>
          <Reveal className="dev-cal__fmt" delay={0.1}>
            <div className="dev-cal__weeks" aria-hidden="true">
              <div className="dev-cal__week">
                {DAYS.map((d, i) => <span key={i} className={`dev-cal__day${i === 2 ? ' is-on is-full' : ''}`}>{d}</span>)}
              </div>
            </div>
            <h3>{two.h}</h3>
            <p>{two.b}</p>
          </Reveal>
        </div>
        {/* Slider wording approved by Claudette 18 Dec 2026: groups of up to 20, bigger on request. */}
        <div className="dev-cal__people">
          <label htmlFor="team-size" className="dev-cal__ask">How many people in your team?</label>
          <input id="team-size" type="range" min={6} max={100} value={people} onChange={(e) => setPeople(Number(e.target.value))} />
          <div className="dev-cal__dots" aria-hidden="true">
            {Array.from({ length: groups }, (_, g) => (
              <motion.span key={g} className="dev-cal__group" layout initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                {Array.from({ length: Math.min(20, people - g * 20) }, (_, k) => <span key={k} />)}
              </motion.span>
            ))}
          </div>
          <p className="dev-cal__answer" aria-live="polite"><strong>{people}</strong> people, so <strong>{groups}</strong> {groups === 1 ? 'group' : 'groups'} of up to 20. Bigger groups work too.</p>
        </div>
        <p className="dev-cal__last"><strong>{last.h}</strong> {last.b}</p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------------------------------
   Builds: a week of hours. Drag to the hours admin takes, then hand them to the build.
------------------------------------------------------------------------------------------------ */
// NOT YET APPROVED: every line of wording in this device.
export function Week() {
  const [hours, setHours] = useState(8)
  const [after, setAfter] = useState(false)
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  // Spread the admin hours across the week, end of each day first.
  const admin = useMemo(() => {
    const set = new Set<string>()
    for (let k = 0; k < hours; k++) set.add(`${k % 5}-${7 - Math.floor(k / 5)}`)
    return set
  }, [hours])
  return (
    <section className="pg-sec dev-week" data-tint="var(--paper)" data-bg="W">
      <div className="wrap dev-week__grid">
        <div className="dev-week__text">
          <h2>Your week, <span className="dev-week__big">{after ? 'with' : 'before'}</span> the build</h2>
          <label htmlFor="admin-hours" className="dev-week__ask">Hours a week that go on admin: <strong>{hours}</strong></label>
          <input id="admin-hours" type="range" min={1} max={20} value={hours} onChange={(e) => { setHours(Number(e.target.value)); setAfter(false) }} />
          <button type="button" className="btn" onClick={() => setAfter(!after)}>{after ? 'Show me before' : 'Hand them to the build'}</button>
          <p className="dev-week__note" aria-live="polite">{after ? `${hours} hours a week back for the work you love.` : 'Then hand them over and watch.'}</p>
        </div>
        <div className="dev-week__days" aria-hidden="true">
          {days.map((d, di) => (
            <div key={d} className="dev-week__day">
              <span className="dev-week__label">{d}</span>
              {Array.from({ length: 8 }, (_, hi) => {
                const isAdmin = admin.has(`${di}-${hi}`)
                return (
                  <motion.span
                    key={hi}
                    className={`dev-week__hour${isAdmin ? (after ? ' is-free' : ' is-admin') : ''}`}
                    animate={isAdmin && after ? { scale: [1, 1.15, 1], rotate: [0, -6, 0] } : { scale: 1, rotate: 0 }}
                    transition={{ duration: 0.45, delay: after ? (di * 8 + hi) * 0.012 : 0 }}
                  />
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------------------------------
   About: the Northern Beaches coastline draws itself, with a pin for us.
------------------------------------------------------------------------------------------------ */
export function Coast({ line }: { line: string }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'center 50%'] })
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1])
  const seen = useInView(ref, { once: true, margin: '0px 0px -30% 0px' })
  // A hand-drawn peninsula, Palm Beach at the top, running south.
  const D = 'M 210 30 C 196 60 232 78 214 104 C 196 130 228 150 220 176 C 212 204 244 224 236 252 C 228 282 262 300 252 332 C 242 364 276 382 266 414 C 256 446 288 470 280 506 C 274 534 300 556 292 590'
  return (
    <section ref={ref} className="pg-sec dev-coast" data-tint="var(--sea)" data-bg="SEA">
      <div className="wrap dev-coast__grid">
        <svg className="dev-coast__map" viewBox="0 0 400 620" aria-hidden="true">
          <motion.path d={D} className="dev-coast__line" style={{ pathLength: reduce ? 1 : draw }} />
          <motion.path d="M 120 120 C 160 140 170 200 150 250" className="dev-coast__water" style={{ pathLength: reduce ? 1 : draw }} />
          <motion.g initial={false} animate={seen ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.6 }} style={{ originX: '214px', originY: '104px' }}>
            <circle cx="214" cy="104" r="9" className="dev-coast__pin" />
            <circle cx="214" cy="104" r="20" className="dev-coast__pulse" />
          </motion.g>
          <text x="244" y="110" className="dev-coast__us">us</text>
        </svg>
        <p className="dev-coast__line-text">{line}</p>
      </div>
    </section>
  )
}

/* About: the two of us, names large in handwriting, each beside their own words. */
export function TwoOfUs({ title, people }: { title: string; people: DevItem[] }) {
  return (
    <section className="pg-sec dev-two" data-tint="var(--paper)" data-bg="W">
      <div className="wrap">
        <h2 className="dev-two__title">{title}</h2>
        <div className="dev-two__grid">
          {people.map((p, i) => (
            <Reveal key={p.h} delay={i * 0.12} className={`dev-two__one dev-two__one--${i}`}>
              <span className="dev-two__name">{p.h}</span>
              {p.tag && <span className="dev-two__role">{p.tag}</span>}
              <p>{p.b}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------------------------------
   Membership: a ten minute ring. It fills while each part of the membership arrives.
------------------------------------------------------------------------------------------------ */
export function Ring({ title, items }: { title: string; items: DevItem[] }) {
  const ref = useRef<HTMLElement>(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -25% 0px' })
  const reduce = useReducedMotion()
  const [left, setLeft] = useState(600)
  useEffect(() => {
    if (!seen) return
    if (reduce) { setLeft(0); return }
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const s = Math.max(0, 600 - ((t - t0) / 10000) * 600)
      setLeft(s)
      if (s > 0) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, reduce])
  const done = 1 - left / 600
  const mm = Math.floor(left / 60)
  const ss = Math.floor(left % 60)
  const C = 2 * Math.PI * 140
  return (
    <section ref={ref} className="pg-sec dev-ring" data-tint="var(--sea)" data-bg="SEA">
      <div className="wrap dev-ring__grid">
        <div className="dev-ring__clock" aria-hidden="true">
          <svg viewBox="0 0 320 320">
            <circle cx="160" cy="160" r="140" className="dev-ring__base" />
            <circle cx="160" cy="160" r="140" className="dev-ring__fill" style={{ strokeDasharray: C, strokeDashoffset: C * (1 - done) }} />
          </svg>
          <span className="dev-ring__time">{mm}:{String(ss).padStart(2, '0')}</span>
        </div>
        <div className="dev-ring__text">
          <h2>{title}</h2>
          <ul>
            {items.map((it, i) => (
              <li key={it.h} className={done >= (i + 0.2) / items.length || reduce ? 'is-in' : ''}>
                <h3>{it.h}</h3>
                {it.b && <p>{it.b}</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------------------------------
   Courses: a staircase. Each course is a step; the one that fits you lights up.
------------------------------------------------------------------------------------------------ */
export function Staircase({ courses, pick, onPick }: {
  courses: { slug: string; title: string; blurb: string; facts: string[] }[]
  pick: string | null
  onPick: (slug: string) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -20% 0px' })
  const reduce = useReducedMotion()
  const order = ['diy-pa', 'your-first-ai', 'agents-and-automations', 'put-ai-to-work']
  const list = order.map((s) => courses.find((c) => c.slug === s)).filter(Boolean) as typeof courses
  return (
    <div ref={ref} className="dev-stairs">
      <svg className="dev-stairs__line" viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true">
        <motion.path
          d="M 0 500 L 300 500 L 300 380 L 600 380 L 600 250 L 900 250 L 900 120 L 1200 120"
          initial={false}
          animate={{ pathLength: seen || reduce ? 1 : 0 }}
          transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
      {list.map((c, i) => (
        <motion.button
          type="button"
          key={c.slug}
          className={`dev-step dev-step--${i}${pick === c.slug ? ' is-picked' : ''}`}
          aria-pressed={pick === c.slug}
          onClick={() => onPick(c.slug)}
          initial={false}
          animate={seen || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.3 + i * 0.25 }}
        >
          <span className="dev-step__name">{c.title}</span>
          <span className="dev-step__facts">{c.facts.join(' · ')}</span>
        </motion.button>
      ))}
    </div>
  )
}
