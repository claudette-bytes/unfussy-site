import { useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import pagesJson from '../data/pages.json'
import { PROMPTS, type Prompt } from '../data/prompts'
import { Seo, SITE, PEOPLE } from '../components/Seo'
import { WipeLink } from '../components/PageWipe'
import { Reveal } from '../components/Reveal'
import { Magnetic } from '../components/Magnetic'
import { Bobble } from '../components/Bobble'
import { Glows } from '../components/Glows'
import { MoveGradient } from '../components/MoveGradient'
import { TypeOn } from '../components/TypeOn'
import { Rolling } from '../components/Rolling'
import { MiniReview } from '../components/MiniReview'
import { Waitlist } from '../components/Waitlist'
import { Demo, DEMOS } from '../components/Demo'
import { PenTick, PenArrow } from '../components/Ink'
import { BUILD_TIME, liveRow, notOver, useNow } from '../lib/live'
import { Timeline, Baton, Shelf, Calendars, Week, Coast, TwoOfUs, Ring } from '../components/Devices'

// The inner pages continue the home page: same menu, type, washes, contour lines, bobble cards and pills.
// Mostly white, with one or two full-colour sections a page that the scroll tint glides into.
// Every word comes from src/data/pages.json (approved by Claudette, 22 November 2026). Change words there.
type Part = { hl: boolean; t: string }
type Item = { h: string; b: string; tag?: string }
type Row = { date: string; time: string; venue: string; price: string; note: string; cta: string; href: string; start: string; end: string; earlyUntil?: string; fullPrice?: string }
type Bg = 'W' | 'SEA' | 'CLAY' | 'INK'
type Sec =
  | { type: 'hero'; h1: Part[]; statement: string; cta: string; price: string | null; hand: string; align: string; href: string; countdown: boolean; long: boolean }
  | { type: 'band'; bg: Bg; big: string; small: string | null; flip: boolean }
  | { type: 'steps'; bg: Bg; title: string; items: Item[]; hand: string | null; after: string | null; center: boolean }
  | { type: 'dates'; bg: Bg; title: Part[]; rows: Row[]; show: number; note: string | null; course: string }
  | { type: 'faq'; bg: Bg; title: string; items: { q: string; a: string }[]; flip: boolean }
  | { type: 'closer'; bg: Bg; text: string; cta: string; small: string | null; href: string }
  | { type: 'rows'; bg: Bg; title: string; items: Item[]; cols: number; side: string; hand: string | null }
  | { type: 'prose'; bg: Bg; title: string; paras: string[]; side: string }
  | { type: 'price'; bg: Bg }
  | { type: 'glance'; bg: Bg; cols: { title: string; items: string[] }[] }
  | { type: 'play'; bg: Bg; title: string; lede: string }
export type PageData = { path: string; title: string; description: string; kind: string; name: string; sections: Sec[] }

export const PAGES = pagesJson as unknown as PageData[]
// Teal and white are the focus (Claudette and Bel, 23 November 2026). Any coloured section is teal.
export const TINT: Record<Bg, string> = { W: 'var(--paper)', SEA: 'var(--sea)', CLAY: 'var(--sea)', INK: 'var(--sea)' }
const tone = (bg: Bg): 'W' | 'SEA' => (bg === 'W' ? 'W' : 'SEA')

// A section sets the page colour while it sits mid-screen (ScrollTint), so colours glide into each other.
function Sec({ bg, id, className = '', children }: { bg: Bg; id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`pg-sec has-glows ${className}`} data-tint={TINT[bg]} data-bg={tone(bg)}>
      {bg === 'W' ? <Glows flip={className.includes('flip')} /> : <MoveGradient tone="sea" />}
      {children}
    </section>
  )
}

// The highlighter stroke swipes in when its words scroll into view.
export function Stroke({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  return <span ref={ref} className={`pg-hl${seen ? ' is-in' : ''}`}>{children}</span>
}

// Heading words rise out of a mask, one after another. "now" (top of a page) plays in CSS straight away.
export function Rise({ parts, delay = 0, now }: { parts: Part[]; delay?: number; now?: boolean }) {
  const reduce = useReducedMotion()
  let n = 0
  return (
    <>
      {parts.map((p, i) => {
        const words = p.t.split(' ').map((w, j, arr) => {
          const d = delay + n++ * 0.08
          return (
            <span key={j}><span className="pg-word">
              {now ? <span className="rise-now" style={{ animationDelay: `${d}s` }}>{w}</span> : reduce ? <span>{w}</span> : <motion.span initial={{ y: '108%', rotate: 6 }} whileInView={{ y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 210, damping: 17, delay: d }}>{w}</motion.span>}
            </span>{j < arr.length - 1 ? ' ' : ''}</span>
          )
        })
        return <span key={i}>{p.hl ? <Stroke>{words}</Stroke> : words}{' '}</span>
      })}
    </>
  )
}

export function Cta({ label, href, big, aria }: { label: string; href: string; big?: boolean; aria?: string }) {
  const cls = `btn${big ? ' pg-btn-big' : ''}`
  return (
    <Magnetic>
      {href === '#chair' ? <WipeLink to="/#pull-up-a-chair" className={cls}>{label}</WipeLink> : href.startsWith('/') ? <WipeLink to={href} className={cls}>{label}</WipeLink> : <a className={cls} href={href} aria-label={aria}>{label}</a>}
    </Magnetic>
  )
}

function Arrow() {
  const reduce = useReducedMotion()
  return (
    <svg className="pg-arrow" aria-hidden="true" viewBox="0 0 120 60">
      <motion.path d="M4 14 C 40 -6, 78 6, 104 40 M104 40 L 86 36 M104 40 L 102 21" initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.7, ease: 'easeInOut' }} />
    </svg>
  )
}

// The moving card at the top of a page: a request types itself, the answer arrives, and you can
// flick to another one or copy the request to try it yourself.
export function ChatCard({ prompts }: { prompts: Prompt[] }) {
  const [i, setI] = useState(0)
  const [copied, setCopied] = useState(false)
  const reduce = useReducedMotion()
  const p = prompts[i]
  const wait = reduce ? 0 : 0.5 + p.ask.length * 0.024
  return (
    <Reveal now pop tilt={3} delay={0.25} className="pg-chat-wrap">
      <Bobble className="pg-chat">
        <span className="hand">try this one</span>
        <p className="pg-chat__ask" key={`a${i}`}><TypeOn text={p.ask} delay={0.5} speed={22} /></p>
        <AnimatePresence mode="wait">
          <motion.p className="pg-chat__reply" key={`r${i}`} initial={reduce ? false : { opacity: 0, y: 14, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 18, delay: wait }}>{p.reply}</motion.p>
        </AnimatePresence>
        {p.note && <p className="pg-chat__note" key={`n${i}`}>{p.note}</p>}
        <div className="pg-chat__row">
          <button type="button" className="pg-chip" onClick={() => { setI((i + 1) % prompts.length); setCopied(false) }}>Show me another</button>
          <button type="button" className="pg-chip pg-chip--ghost" onClick={() => { navigator.clipboard?.writeText(p.ask); setCopied(true) }}>{copied ? 'Copied' : 'Copy this one'}</button>
        </div>
      </Bobble>
    </Reveal>
  )
}

function Photos() {
  return (
    <div className="pg-photos">
      <Reveal now pop tilt={-8} delay={0.2}><figure className="pg-photo pg-photo--a"><img src="/images/bel.webp" alt="Bel smiling in a white shirt" /><figcaption className="hand">Bel</figcaption></figure></Reveal>
      <Reveal now pop tilt={8} delay={0.35}><figure className="pg-photo pg-photo--b"><img src="/images/claudette.webp" alt="Claudette smiling in a white shirt" /><figcaption className="hand">Claudette</figcaption></figure></Reveal>
    </div>
  )
}

// Each page's top is laid out its own way, so no two pages open the same.
type HeroKind = 'chat' | 'chat-left' | 'wide' | 'numerals' | 'photos' | 'countdown' | 'center'
const HERO: Record<string, HeroKind> = {
  'courses/your-first-ai': 'center',
  'courses/agents-and-automations': 'center',
  'courses/put-ai-to-work': 'numerals',
  'courses/diy-pa': 'center',
  corporate: 'center',
  builds: 'center',
  about: 'photos',
  membership: 'center',
}
function Hero({ s, path }: { s: Extract<Sec, { type: 'hero' }>; path: string }) {
  const facts = (s.price ?? '').split('. ').map((f) => f.replace(/\.$/, '')).filter(Boolean)
  const kind = HERO[path] ?? 'chat'
  const prompts = PROMPTS[path]
  const page = PAGES.find((x) => x.path === path)
  const dates = page?.sections.find((x) => x.type === 'dates')
  const now = useNow()
  const next = dates && dates.type === 'dates' ? dates.rows.find((r) => notOver(r, now)) ?? null : null
  const side =
    kind === 'photos' ? <Photos /> :
    kind === 'numerals' ? <Reveal now pop tilt={-4} delay={0.25}><p className="pg-numerals" aria-hidden="true"><span>9</span><span className="hand">to</span><span>4</span></p></Reveal> :
    (kind === 'chat' || kind === 'chat-left') && prompts ? <ChatCard prompts={prompts} /> : null
  return (
    <section className={`pg-sec pg-hero pg-hero--${kind}${s.long ? ' pg-hero--long' : ''}`} data-tint="var(--paper)" data-bg="W">
      <div className="hero__wash hero__wash--sea" aria-hidden="true" />
      <div className="wrap pg-hero__grid">
        <div className="pg-hero__text">
          <h1 className="pg-h1"><Rise now parts={s.h1} delay={0.05} /></h1>
          <Reveal now delay={0.2}><p className="pg-statement">{s.statement}</p></Reveal>
          {next && <Reveal now delay={0.25}><p className="pg-next-date"><a href="#dates">Next date {next.date}, {next.venue.split(',')[0]}</a></p></Reveal>}
          {facts.length > 0 && (
            <Reveal now delay={0.3}><ul className="pg-facts">{facts.map((f) => <li key={f}>{f}</li>)}</ul></Reveal>
          )}
          <Reveal now delay={0.4} className="pg-hero__cta">
            <Cta label={s.cta} href={s.href} big />
            {kind === 'chat' && <Arrow />}
            <span className="hand pg-hand pg-hand--pen">{s.hand}{kind === 'center' && <PenArrow kind="side" className="pg-hero__pen" delay={1.1} />}</span>
          </Reveal>
        </div>

        {side && <div className="pg-hero__side">{side}</div>}
      </div>
    </section>
  )
}

function FillWord({ word, i, total, progress }: { word: string; i: number; total: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [i / total, (i + 1) / total], [0.2, 1])
  const y = useTransform(progress, [i / total, (i + 1) / total], [14, 0])
  return <motion.span className="pg-fill__word" style={{ opacity, y }}>{word}</motion.span>
}

// A big line that fills in word by word as you scroll, the way the home page statement does.
function Band({ s }: { s: Extract<Sec, { type: 'band' }> }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 55%', 'end end'] })
  const words = s.big.split(' ')
  const small = useTransform(scrollYProgress, [0.8, 1], [0, 1])
  return (
    <section ref={ref} className={`pg-sec pg-fill${s.flip ? ' pg-fill--flip' : ''}`} data-tint={TINT[s.bg]} data-bg="SEA">
      <div className="pg-fill__sticky">
        <MoveGradient tone="sea" />
        <div className="wrap">
          <p className="pg-fill__line" aria-label={s.big}>{reduce ? s.big : words.map((w, i) => <span key={i}><FillWord word={w} i={i} total={words.length} progress={scrollYProgress} />{' '}</span>)}</p>
          {s.small && <motion.p className="pg-fill__small" style={{ opacity: reduce ? 1 : small }}>{s.small}</motion.p>}
        </div>
      </div>
    </section>
  )
}

function StepDot({ progress, at }: { progress: MotionValue<number>; at: number }) {
  const scale = useTransform(progress, [Math.max(0, at - 0.06), at], [0, 1])
  return <motion.span className="pg-step__dot" aria-hidden="true" style={{ scale }} />
}

// The line fills as you scroll down the steps, and a dot pops as it reaches each one.
// At a glance, straight under the top of a course page (Claudette, 30 November 2026):
// what to expect, what you'll learn, what you'll walk away with. The middle one is teal.
function Glance({ s, bg }: { s: Extract<Sec, { type: 'glance' }>; bg: Bg }) {
  return (
    <Sec bg={bg} className="pg-glance">
      <div className="wrap">
        <div className="pg-glance__grid">
          {s.cols.map((c, i) => (
            <Reveal key={c.title} pop tilt={[-3, 0, 3][i % 3]} delay={0.08 * i} className="pg-glance__cell">
              <Bobble className={`pg-glance__col pg-glance__col--${i}${i === 1 ? ' surface-sea pg-glance__col--sea' : ''}`}>
                <h2 className="pg-glance__title">{c.title}</h2>
                <ul className="pg-glance__list">{c.items.map((t, j) => <li key={t}><PenTick delay={0.25 + 0.08 * i + 0.12 * j} />{t}</li>)}</ul>
              </Bobble>
            </Reveal>
          ))}
        </div>
      </div>
    </Sec>
  )
}

function Steps({ s, bg }: { s: Extract<Sec, { type: 'steps' }>; bg: Bg }) {
  const ref = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] })
  const spring = useSpring(scrollYProgress, { stiffness: 80, damping: 22 })
  const p = useTransform(spring, (v) => (reduce ? 1 : v))
  const d = 'M20 0 C 38 90, 2 150, 20 240 S 38 400, 20 490 S 2 650, 20 740 S 38 900, 20 1000'
  return (
    <Sec bg={bg} className="pg-steps">
      <div className="wrap pg-steps__grid">
        <Reveal className="pg-steps__head">
          {s.hand && <span className="hand pg-hand">{s.hand}</span>}
          <h2>{s.title}</h2>
          {s.after && <p className="pg-after">{s.after}</p>}
        </Reveal>
        <ol className="pg-steps__list" ref={ref}>
          <svg className="pg-steps__line" aria-hidden="true" viewBox="0 0 40 1000" preserveAspectRatio="none">
            <path d={d} className="pg-steps__base" />
            <motion.path d={d} className="pg-steps__fill" style={{ pathLength: p }} />
          </svg>
          {s.items.map((it, i) => (
            <li key={it.h} className="pg-step">
              <StepDot progress={p} at={(i + 0.5) / s.items.length} />
              <Reveal delay={0.04} className="pg-step__card">
                <Bobble className="pg-step__in">
                  {it.b ? (
                    <details className="pg-fold">
                      <summary><h3>{it.h}</h3><span className="pg-plus" aria-hidden="true">+</span></summary>
                      <p>{it.b}</p>
                    </details>
                  ) : (
                    <div className="pg-fold"><h3>{it.h}</h3></div>
                  )}
                </Bobble>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Sec>
  )
}

export function DateRow({ r: row, course, i, link }: { r: Row; course: string; i: number; link?: string }) {
  const r = liveRow(row, useNow())
  const [, day, mon, year] = r.date.split(' ')
  return (
    <li className="pg-date-li">
      <Reveal delay={i * 0.06}>
        <div className="date-row pg-date">
          <div className="date-row__date"><span className="date-row__day">{day}</span><span className="date-row__month">{mon} {year}</span></div>
          <div className="date-row__main">
            <h3 className="pg-date__name">{link ? <WipeLink to={link}>{course}</WipeLink> : r.venue}</h3>
            <p className="pg-date__facts">{r.date.split(' ')[0]}, {r.time}{link ? `, ${r.venue}` : ''}</p>
            {r.note && <p className="pg-early">{r.note}</p>}
          </div>
          <div className="date-row__meta"><strong className="pg-date__price">{r.price}</strong></div>
          <div className="date-row__cta"><Cta label={r.cta} href={r.href} aria={`${r.cta} ${course}, ${r.date}`} /></div>
        </div>
      </Reveal>
    </li>
  )
}

function Dates({ s: sec }: { s: Extract<Sec, { type: 'dates' }> }) {
  const now = useNow()
  const s = { ...sec, rows: sec.rows.filter((r) => notOver(r, now)) }
  const rest = s.rows.slice(s.show)
  return (
    <Sec bg="W" id="dates" className="pg-dates flip">
      <div className="wrap">
        <h2 className="pg-right"><Rise parts={s.title} /></h2>
        <p className="pg-terms pg-right">Move to the next course any time. Full refund up to 72 hours before. <WipeLink to="/booking-terms">Booking terms</WipeLink></p>
        <ol className="dates__list">{s.rows.slice(0, s.show).map((r, i) => <DateRow key={r.date} r={r} course={s.course} i={i} />)}</ol>
        {rest.length > 0 && (
          <details className="pg-more">
            <summary className="btn btn--ghost">See all {s.rows.length} dates</summary>
            <ol className="dates__list">{rest.map((r, i) => <DateRow key={r.date} r={r} course={s.course} i={i} />)}</ol>
          </details>
        )}
        <MiniReview />
        {s.note && <Reveal><p className="pg-after">{s.note}</p></Reveal>}
      </div>
    </Sec>
  )
}

function Faq({ s, bg }: { s: Extract<Sec, { type: 'faq' }>; bg: Bg }) {
  return (
    <Sec bg={bg} className={`pg-faq${s.flip ? ' pg-faq--flip' : ''}`}>
      <div className="wrap pg-split">
        <Reveal className="pg-split__head"><h2>{s.title}</h2></Reveal>
        <div className="pg-faq__list">
          {s.items.map((it, i) => (
            <Reveal key={it.q} delay={i * 0.05}>
              <details className="pg-q">
                <summary><h3>{it.q}</h3><span className="pg-plus" aria-hidden="true">+</span></summary>
                <p>{it.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </Sec>
  )
}

// The one idea per page (approved 23 November 2026). Returns a device in place of a section, or null.
function deviceFor(path: string, s: Sec): ReactNode | null {
  if (s.type === 'steps' && path === 'courses/your-first-ai') return <Timeline kind="clock" title={s.title} hand={s.hand} start="Start" end="Finish" stops={s.items} />
  if (s.type === 'steps' && path === 'courses/put-ai-to-work') return <Timeline kind="train" title={s.title} start="9am" end="4pm" stops={s.items} marker={{ at: 0.6, label: 'lunch' }} />
  if (s.type === 'steps' && path === 'courses/agents-and-automations') return <Baton title={s.title} intro={s.items[0]} stations={s.items.slice(1)} after={s.after} />
  if (s.type === 'steps' && path === 'courses/diy-pa') {
    const names = s.items[0].b.split(/,\s*and what|\./)[0].split(/,\s*|\s+and\s+/).map((n) => n.trim()).filter(Boolean)
    return <Shelf title={s.title} names={names} steps={s.items} line="We'll point you to the one that fits." />
  }
  if (s.type === 'rows' && path === 'corporate' && s.items.length >= 4) return <Calendars title={s.title} first={s.items[0]} one={s.items[1]} two={s.items[2]} last={s.items[3]} />
  if (s.type === 'band' && path === 'about') return <Coast line={s.big} />
  if (s.type === 'rows' && path === 'about' && s.title === 'The two of us') return <TwoOfUs title={s.title} people={s.items} />
  if (s.type === 'rows' && path === 'membership' && s.title === "What's inside") return <Ring title={s.title} items={s.items} />
  return null
}

function Section({ s, bg, path }: { s: Sec; bg: Bg; path: string }) {
  switch (s.type) {
    case 'hero': return <Hero s={s} path={path} />
    case 'band': return <Band s={s} />
    case 'steps': return <Steps s={s} bg={bg} />
    case 'glance': return <Glance s={s} bg={bg} />
    case 'play': return PROMPTS[path] ? (
      <Sec bg={bg} className="pg-play">
        <div className="wrap pg-play__inner">
          <Reveal><h2 className="pg-play__title">{s.title}</h2><p className="pg-play__lede">{s.lede}</p></Reveal>
          {DEMOS[path] && <Reveal className="pg-play__demo"><Demo path={path} /></Reveal>}
          <ChatCard prompts={PROMPTS[path]} />
        </div>
      </Sec>
    ) : null
    case 'dates': return <Dates s={s} />
    case 'faq': return <Faq s={s} bg={bg} />
    case 'closer':
      return (
        <Sec bg={bg} className="pg-closer">
          <div className="wrap">
            <h2><Rise parts={[{ hl: false, t: s.text }]} /></h2>
            {s.small && <Reveal delay={0.2}><p className="pg-lede">{s.small}</p></Reveal>}
            <Reveal pop delay={0.25} className="pg-closer__cta"><PenArrow kind="side" className="pg-closer__pen" delay={0.5} /><Cta label={s.cta} href={s.href} big /></Reveal>
          </div>
        </Sec>
      )
    case 'rows':
      // A plain list with hairlines. Each item is a heading and a line, never a box.
      return (
        <Sec bg={bg} className={`pg-rows pg-rows--${s.side}`}>
          <div className="wrap pg-split">
            <Reveal className="pg-split__head">{s.hand && <span className="hand pg-hand">{s.hand}</span>}<h2>{s.title}</h2></Reveal>
            <ul className="pg-list">
              {s.items.map((it, i) => (
                <li key={it.h + it.b}>
                  <Reveal delay={i * 0.05}>
                    {it.tag && <p className="pg-list__tag">{it.tag}</p>}
                    {it.h ? <><h3>{it.h}</h3>{it.b && <p>{it.b}</p>}</> : <h3>{it.b}</h3>}
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Sec>
      )
    case 'prose':
      return (
        <Sec bg={bg} className={`pg-prose pg-prose--${s.side}`}>
          <div className="wrap pg-split"><Reveal className="pg-split__head"><h2>{s.title}</h2></Reveal><div>{s.paras.map((p, i) => <Reveal key={p} delay={i * 0.08}><p className="pg-para">{p}</p></Reveal>)}</div></div>
        </Sec>
      )
    case 'price':
      return (
        <Sec bg="W" id="waitlist" className="pg-closer pg-pricebig">
          <div className="wrap">
            <h2>Opening price. <Stroke>$<Rolling value={19} format={(v) => String(Math.round(v))} /> a month.</Stroke></h2>
            <Reveal delay={0.2}><p className="pg-lede">Join at the opening price and it stays yours for as long as you're a member. The price for new members is likely to rise as the library grows.</p></Reveal>
            <Reveal pop delay={0.25}><Waitlist /></Reveal>
          </div>
        </Sec>
      )
  }
}

// Three ways onward from every page, so there are no dead ends.
const DOORS = [
  { to: '/courses', name: 'Courses', line: 'Short classes, in person and online.' },
  { to: '/corporate', name: 'Team training', line: 'We come to you, or run it online.' },
  { to: '/builds', name: 'Builds', line: 'Automations and agents, built around how you work.' },
  { to: '/membership', name: 'Membership', line: 'Ten minute lessons, opening 15 December.' },
  { to: '/about', name: 'About us', line: 'Bel and Claudette, on Sydney\'s Northern Beaches.' },
]
export function WhereNext({ path }: { path: string }) {
  const here = path.startsWith('courses') ? '/courses/x' : `/${path}`
  const doors = DOORS.filter((d) => d.to !== here && `/${path}` !== d.to).slice(0, 4)
  return (
    <nav className="pg-sec pg-next" aria-label="Where to next" data-tint="var(--paper)" data-bg="W">
      <div className="wrap">
        <Reveal>
          <span className="hand pg-hand">where to next</span>
          <p className="pg-next__line">{doors.map((d) => <WipeLink key={d.to} to={d.to}>{d.name}</WipeLink>)}</p>
        </Reveal>
      </div>
    </nav>
  )
}

// Kept so pages that call it keep working. Each section now carries its own colour (see pages.css).
export function usePageTone(_key: string) {}

// Suburb for course places, so AI search can answer "AI course in Manly".
const PLACES = ['Avalon Beach', 'Dee Why', 'Manly', 'Mona Vale', 'Sydney CBD', 'Cairns']
function locality(venue: string) { const f = PLACES.find((x) => venue.includes(x)); return f === 'Sydney CBD' ? 'Sydney' : f }
// Early bird and full price as two offers with dates, so the schema never disagrees with the page.
function offersFor(row: Row, r: Row) {
  const base = { '@type': 'Offer', priceCurrency: 'AUD', url: r.href, availability: 'https://schema.org/InStock' }
  const n = (v: string) => v.replace(/[^0-9.]/g, '')
  if (row.earlyUntil && row.fullPrice && r.price !== row.fullPrice) {
    const next = new Date(row.earlyUntil + 'T00:00:00Z'); next.setUTCDate(next.getUTCDate() + 1)
    return [
      { ...base, name: 'Early bird', price: n(r.price), validThrough: row.earlyUntil },
      { ...base, name: 'Full price', price: n(row.fullPrice), validFrom: next.toISOString().slice(0, 10), url: r.href.split('?')[0] },
    ]
  }
  return { ...base, price: n(r.price) }
}

export function schemaFor(p: PageData): object[] {
  const url = `${SITE}/${p.path}`
  const out: object[] = [
    { '@type': 'WebPage', '@id': url, url, name: p.title, description: p.description, inLanguage: 'en-AU', isPartOf: { '@type': 'WebSite', name: 'Unfussy AI', url: SITE } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: p.name, item: url }] },
  ]
  const faq = p.sections.find((s) => s.type === 'faq')
  if (faq && faq.type === 'faq') out.push({ '@type': 'FAQPage', mainEntity: faq.items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })) })
  const dates = p.sections.find((s) => s.type === 'dates')
  if (p.kind === 'course' && dates && dates.type === 'dates') {
    out.push({
      '@type': 'Course', name: p.name, description: p.description, url, provider: { '@id': `${SITE}/#org` }, inLanguage: 'en-AU',
      offers: { '@type': 'Offer', category: 'Paid', priceCurrency: 'AUD', price: String(Math.min(...dates.rows.map((x) => Number(x.price.replace(/[^0-9.]/g, '')) || Infinity))), url },
      hasCourseInstance: dates.rows.filter((r) => notOver(r, BUILD_TIME) && r.href.startsWith('https://') && !/wait/i.test(r.cta)).map((row) => {
        const r = liveRow(row, BUILD_TIME)
        const online = r.venue.startsWith('Online')
        return {
          '@type': 'CourseInstance', name: `${p.name}, ${r.date}`, startDate: r.start, endDate: r.end,
          courseMode: online ? 'Online' : 'Onsite',
          inLanguage: 'en-AU',
          instructor: [{ '@type': 'Person', '@id': PEOPLE.bel['@id'], name: PEOPLE.bel.name }, { '@type': 'Person', '@id': PEOPLE.claudette['@id'], name: PEOPLE.claudette.name }],
          location: online ? { '@type': 'VirtualLocation', url } : { '@type': 'Place', name: r.venue, address: { '@type': 'PostalAddress', ...(locality(r.venue) ? { addressLocality: locality(r.venue) } : {}), addressRegion: r.venue.startsWith('Cairns') ? 'QLD' : 'NSW', addressCountry: 'AU' } },
          offers: offersFor(row, r),
        }
      }),
    })
  }
  if (p.kind === 'service') out.push({ '@type': 'Service', name: p.name, description: p.description, url, provider: { '@id': `${SITE}/#org` }, areaServed: 'Australia' })
  if (p.kind === 'about') {
    out.push({ '@type': 'AboutPage', url, name: p.title, mainEntity: { '@id': `${SITE}/#org` } })
    const two = p.sections.find((s) => s.type === 'rows' && s.title === 'The two of us')
    const img: Record<string, string> = { Claudette: `${SITE}/images/claudette-beach.webp`, Bel: `${SITE}/images/bel-beach.webp` }
    if (two && two.type === 'rows') two.items.forEach((it) => out.push({ '@type': 'Person', ...PEOPLE[it.h.toLowerCase() as 'bel' | 'claudette'], jobTitle: 'Co-founder', description: it.b, image: img[it.h], worksFor: { '@id': `${SITE}/#org` } }))
  }
  return out
}

export default function SitePage({ path }: { path: string }) {
  const p = PAGES.find((x) => x.path === path)
  const root = useRef<HTMLDivElement>(null)
  usePageTone(path)
  if (!p) return null
  // Colour mix: the fill-in line and the closing section keep their colour. Everything else sits on white
  // with coloured cards. A page with no fill-in line lets its first steps or cards section carry the colour.
  const hasBand = p.sections.some((s) => s.type === 'band')
  const lead = hasBand ? null : p.sections.find((s) => s.type === 'steps' || s.type === 'rows')
  const closerAt = p.sections.findIndex((s) => s.type === 'closer')
  return (
    <div className="pg" ref={root}>
      <Seo title={p.title} description={p.description} path={p.path} schema={schemaFor(p)} />
      {p.sections.map((s, i) => {
        const bg: Bg = s.type === 'hero' ? 'W' : s.type === 'play' || s.type === 'band' || s.type === 'closer' || s === lead ? s.bg : 'W'
        const device = deviceFor(p.path, s)
        return (
          <div key={i} style={{ display: 'contents' }}>
            {i === closerAt && <WhereNext path={p.path} />}
            {device ?? <Section s={s} bg={bg} path={p.path} />}
            {p.path === 'builds' && s.type === 'band' && <Week />}
          </div>
        )
      })}
      {closerAt < 0 && <WhereNext path={p.path} />}
    </div>
  )
}
