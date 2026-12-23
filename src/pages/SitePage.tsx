import { useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import pagesJson from '../data/pages.json'
import { PROMPTS, type Prompt } from '../data/prompts'
import { Seo, SITE, AREAS } from '../components/Seo'
import { WipeLink } from '../components/PageWipe'
import { Reveal } from '../components/Reveal'
import { Magnetic } from '../components/Magnetic'
import { Bobble } from '../components/Bobble'
import { Clip } from '../components/Clip'
import { Says } from '../components/Says'
import { Monday } from '../components/Monday'
import { Rolling } from '../components/Rolling'
import { Countdown } from '../components/Countdown'
import { Waitlist } from '../components/Waitlist'
import { PenTick } from '../components/Ink'
import { BUILD_TIME, fullPriced, liveRow, notOver, useNow, type Both } from '../lib/live'
import { Timeline, Path, Shelf, Calendars, Week, TwoOfUs, Ring } from '../components/Devices'

// The inner pages continue the home page: same menu, type, washes, contour lines, bobble cards and pills.
// Mostly white, with one or two full-colour sections a page that the scroll tint glides into.
// Every word comes from src/data/pages.json (approved by Claudette, 22 November 2026). Change words there.
type Part = { hl: boolean; t: string }
type Item = { h: string; b: string; tag?: string }
type Row = { date: string; time: string; venue: string; price: string; note: string; cta: string; href: string; start: string; end: string; earlyUntil?: string; fullPrice?: string; both?: Both; extra?: string }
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

// Every section carries its own solid colour and scrolls past with a clean edge (23 December 2026).
function Sec({ bg, id, className = '', children }: { bg: Bg; id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`pg-sec has-glows ${className}`} data-tint={TINT[bg]} data-bg={tone(bg)}>
      {children}
    </section>
  )
}

// The highlighter now belongs to "fuss." on the home page only, so inner headings are plain words.
export function Stroke({ children }: { children: ReactNode }) {
  return <>{children}</>
}

// The top heading of a page still rises in (now). Every other heading is simply there.
export function Rise({ parts, delay = 0, now }: { parts: Part[]; delay?: number; now?: boolean }) {
  const text = parts.map((p) => p.t).join(' ')
  if (!now) return <>{text}</>
  return (
    <>
      {text.split(' ').map((w, j) => (
        <span key={j}><span className="pg-word"><span className="rise-now" style={{ animationDelay: `${delay + j * 0.08}s` }}>{w}</span></span>{' '}</span>
      ))}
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

// A real request and its answer. You can
// flick to another one or copy the request to try it yourself.
function ChatCard({ prompts }: { prompts: Prompt[] }) {
  const [i, setI] = useState(0)
  const [copied, setCopied] = useState(false)
  const reduce = useReducedMotion()
  const p = prompts[i]
  return (
    <Reveal now pop tilt={3} delay={0.25} className="pg-chat-wrap">
      <Bobble className="pg-chat">
        <p className="pg-chat__ask">{p.ask}</p>
        <AnimatePresence mode="wait">
          <motion.p className="pg-chat__reply" key={`r${i}`} initial={reduce || i === 0 ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>{p.reply}</motion.p>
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

// Our own photos, with where and when in plain words.
export function Shot({ src, alt, note, className = '', w, h }: { src: string; alt: string; note?: string; className?: string; w: number; h: number }) {
  return (
    <figure className={`shot ${className}`}>
      <img src={`/images/${src}.webp`} alt={alt} width={w} height={h} loading={className.includes('now') ? undefined : 'lazy'} />
      {note && <figcaption>{note}</figcaption>}
    </figure>
  )
}
const ROOM = 'Bangalley Bar, Avalon Beach, 30 July 2026'

// Each page's top is laid out its own way, so no two pages open the same.
type HeroKind = 'photo' | 'under' | 'plain' | 'numerals' | 'photos' | 'countdown' | 'center'
const HERO: Record<string, HeroKind> = {
  'courses/your-first-ai': 'photo',
  'courses/agents-and-automations': 'center',
  'courses/put-ai-to-work': 'numerals',
  'courses/diy-pa': 'plain',
  corporate: 'under',
  builds: 'plain',
  cairns: 'plain',
  'northern-beaches': 'under',
  about: 'photos',
  membership: 'countdown',
}
function Hero({ s, path }: { s: Extract<Sec, { type: 'hero' }>; path: string }) {
  const facts = (s.price ?? '').split('. ').map((f) => f.replace(/\.$/, '')).filter(Boolean)
  const kind = HERO[path] ?? 'plain'
  const page = PAGES.find((x) => x.path === path)
  const dates = page?.sections.find((x) => x.type === 'dates')
  const now = useNow()
  const next = dates && dates.type === 'dates' ? dates.rows.find((r) => notOver(r, now)) ?? null : null
  const side =
    kind === 'photo' ? <Shot className="now" src="room-back" w={1400} h={876} alt="Bel teaching from behind the bar while three guests follow along on their laptops" note={ROOM} /> :
    kind === 'photos' ? <Shot className="now" src="us-table" w={1400} h={1051} alt="Bel and Claudette side by side at the table, working through a page of notes" note="Bel and Claudette, planning day" /> :
    kind === 'numerals' ? <Reveal now pop tilt={-4} delay={0.25}><p className="pg-numerals" aria-hidden="true"><span>9</span><span className="hand">to</span><span>4</span></p></Reveal> :
    kind === 'countdown' ? <Countdown /> : null
  return (
    <section className={`pg-sec pg-hero pg-hero--${kind}${s.long ? ' pg-hero--long' : ''}`} data-tint="var(--paper)" data-bg="W">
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
          </Reveal>
        </div>

        {side && <div className="pg-hero__side">{side}</div>}
      </div>
      {path === 'corporate' && <div className="wrap"><Shot className="now shot--wide" src="room-wide" w={1400} h={788} alt="Eight guests at high tables with laptops, Bel teaching at the front of the room" note={ROOM} /></div>}
      {path === 'northern-beaches' && <div className="wrap"><Clip className="clip--wide" src="/video/avalon.mp4" poster="/images/avalon.webp" label="Morning waves rolling in at Avalon Beach" /></div>}
    </section>
  )
}

// A short solid band with one big line. It is all there from the start.
function Band({ s, white }: { s: Extract<Sec, { type: 'band' }>; white?: boolean }) {
  return (
    <section className="pg-sec pg-fill" data-tint={white ? TINT.W : TINT[s.bg]} data-bg={white ? 'W' : 'SEA'}>
      <div className="wrap">
        <p className="pg-fill__line">{s.big}</p>
        {s.small && <p className="pg-fill__small">{s.small}</p>}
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
            <Reveal key={c.title} delay={0.06 * i} className="pg-glance__cell">
              <div className={`pg-glance__col pg-glance__col--${i}${i === 2 ? ' surface-sea pg-glance__col--sea' : ''}`}>
                <h2 className="pg-glance__title">{c.title}</h2>
                <ul className="pg-glance__list">{c.items.map((t, j) => <li key={t}>{i === 2 && <PenTick delay={0.2 + 0.12 * j} />}{t}</li>)}</ul>
              </div>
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
  const d = 'M20 0 L 20 1000'
  return (
    <Sec bg={bg} className="pg-steps">
      <div className="wrap pg-steps__grid">
        <Reveal className="pg-steps__head">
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
      <Reveal delay={Math.min(i, 4) * 0.05}>
        <div className="date-row pg-date">
          <div className="date-row__date"><span className="date-row__day">{day}</span><span className="date-row__month">{mon} {year}</span></div>
          <div className="date-row__main">
            <h3 className="pg-date__name">{link ? <WipeLink to={link}>{course}</WipeLink> : r.venue}</h3>
            <p className="pg-date__facts">{r.date.split(' ')[0]}, {r.time}{link ? `, ${r.venue}` : ''}</p>
            {r.extra && <p className="pg-date__facts">{r.extra}</p>}
            {r.note && <p className="pg-early">{r.note}</p>}
            {r.both && <p className="pg-both"><a href={r.both.href} aria-label={`Book both sessions, ${r.date}, ${r.both.price}`}>{course === 'Your First AI' ? 'Add Agents & Automations after lunch' : 'Add Your First AI that morning'}, {r.both.price} for both</a></p>}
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
    <Sec bg="W" id="dates" className="pg-dates">
      <div className="wrap">
        <h2><Rise parts={s.title} /></h2>
        <p className="pg-terms">Move to the next course any time. Full refund up to 72 hours before. <WipeLink to="/booking-terms">Booking terms</WipeLink></p>
        <ol className="dates__list">{s.rows.slice(0, s.show).map((r, i) => <DateRow key={r.date} r={r} course={s.course} i={i} />)}</ol>
        {rest.length > 0 && (
          <details className="pg-more">
            <summary className="btn btn--ghost">See all {s.rows.length} dates</summary>
            <ol className="dates__list">{rest.map((r, i) => <DateRow key={r.date} r={r} course={s.course} i={i} />)}</ol>
          </details>
        )}
        {s.note && <Reveal><p className="pg-after">{s.note}</p></Reveal>}
      </div>
    </Sec>
  )
}

// On Builds and Training the answers are signed. The words are the approved ones; who signs which is a first guess
// for Claudette and Bel to swap (23 December 2026).
const SIGNED: Record<string, ('Bel' | 'Claudette')[]> = {
  builds: ['Claudette', 'Claudette', 'Bel', 'Claudette', 'Bel', 'Claudette', 'Bel'],
  corporate: ['Bel', 'Claudette', 'Bel', 'Bel', 'Claudette', 'Claudette'],
}
function Faq({ s, bg, path }: { s: Extract<Sec, { type: 'faq' }>; bg: Bg; path: string }) {
  const signed = SIGNED[path]
  return (
    <Sec bg={bg} className="pg-faq">
      <div className="wrap pg-split">
        <Reveal className="pg-split__head"><h2>{signed ? 'Ask Bel, ask Claudette' : s.title}</h2></Reveal>
        <div className="pg-faq__list">
          {s.items.map((it, i) => (
            <Reveal key={it.q} delay={i * 0.05}>
              <details className="pg-q">
                <summary><h3>{it.q}</h3><span className="pg-plus" aria-hidden="true">+</span></summary>
                <p>{it.a}</p>
                {signed && <p className="pg-q__by hand hand--name">{signed[i % signed.length]}</p>}
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </Sec>
  )
}

// The one idea per page (approved 23 November 2026). Returns a device in place of a section, or null.
function Beach({ line }: { line: string }) {
  return (
    <section className="beach" aria-label="Where we are">
      <Clip src="/video/avalon.mp4" poster="/images/avalon.webp" label="Morning waves rolling in at Avalon Beach" />
      <div className="wrap"><p className="beach__line">{line}</p></div>
    </section>
  )
}

// Reviews at the size they deserve: her line first, the whole review under it. The big line is cut from the review, never reworded.
const PULL: Record<string, string> = {
  Casey: 'every single one was mind-blowing.',
  Anna: 'from zero clues to zero stress.',
}
function Quotes({ items }: { items: Item[] }) {
  return (
    <section className="pg-sec quotes" data-tint="var(--paper)" data-bg="W" aria-label="In their words">
      <div className="wrap">
        {items.map((it) => (
          <figure key={it.h} className="quote">
            <blockquote><p className="quote__big">“…{PULL[it.h.split(',')[0]]}”</p><p className="quote__all">{it.b}</p></blockquote>
            <figcaption>{it.h}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function deviceFor(path: string, s: Sec): ReactNode | null {
  if (s.type === 'steps' && path === 'courses/your-first-ai') return <Timeline kind="clock" title={s.title} start="Start" end="Finish" stops={s.items} />
  if (s.type === 'steps' && path === 'courses/put-ai-to-work') return <Timeline kind="train" title={s.title} start="9am" end="4pm" stops={s.items} marker={{ at: 0.6, label: 'lunch' }} />
  if (s.type === 'steps' && path === 'courses/agents-and-automations') return <><Path title={s.title} intro={s.items[0]} stations={s.items.slice(1)} after={s.after} /><Monday /></>
  if (s.type === 'steps' && path === 'courses/diy-pa') {
    const names = s.items[0].b.split(/,\s*and what|\./)[0].split(/,\s*|\s+and\s+/).map((n) => n.trim()).filter(Boolean)
    return <Shelf title={s.title} names={names} steps={s.items} line="We'll point you to the one that fits." />
  }
  if (s.type === 'rows' && path === 'corporate' && s.items.length >= 4) return <Calendars title={s.title} first={s.items[0]} one={s.items[1]} two={s.items[2]} last={s.items[3]} />
  if (s.type === 'band' && path === 'about') return <Beach line={s.big} />
  if (s.type === 'rows' && path === 'about' && s.title === 'The two of us') return <TwoOfUs title={s.title} people={s.items} />
  if (s.type === 'rows' && s.title === 'In their words') return <Quotes items={s.items} />
  if (s.type === 'play' && path === 'courses/your-first-ai') return (
    <Sec bg="SEA" className="pg-play pg-says">
      <div className="wrap"><h2 className="pg-play__title">You'll speak AI by lunch</h2><Says /></div>
    </Sec>
  )
  if (s.type === 'rows' && path === 'membership' && s.title === "What's inside") return <Ring title={s.title} items={s.items} />
  return null
}

// Lists on one page take different shapes, so Builds is not the same heading-and-hairlines six times.
const SHAPE: Record<string, 'three' | 'care' | 'two' | 'cases'> = {
  'builds/Is this you?': 'three',
  'builds/We look after it for you': 'care',
  'builds/What you can count on': 'two',
  'builds/What a build can look like': 'cases',
  'about/What we stand for': 'three',
  'northern-beaches/Why local helps': 'two',
}
function Section({ s, bg, path }: { s: Sec; bg: Bg; path: string }) {
  switch (s.type) {
    case 'hero': return <Hero s={s} path={path} />
    case 'band': return <Band s={s} white={path === 'corporate'} />
    case 'steps': return <Steps s={s} bg={bg} />
    case 'glance': return <Glance s={s} bg={bg} />
    case 'play': return PROMPTS[path] ? (
      <Sec bg={bg} className="pg-play">
        <div className="wrap pg-play__inner">
          <Reveal><h2 className="pg-play__title">{s.title}</h2><p className="pg-play__lede">{s.lede}</p></Reveal>
          <ChatCard prompts={PROMPTS[path]} />
        </div>
      </Sec>
    ) : null
    case 'dates': return <Dates s={s} />
    case 'faq': return <Faq s={s} bg={bg} path={path} />
    case 'closer':
      return (
        <Sec bg={bg} className="pg-closer">
          <div className="wrap">
            <h2><Rise parts={[{ hl: false, t: s.text }]} /></h2>
            {s.small && <Reveal delay={0.2}><p className="pg-lede">{s.small}</p></Reveal>}
            <Reveal pop delay={0.25} className="pg-closer__cta"><Cta label={s.cta} href={s.href} big /></Reveal>
          </div>
        </Sec>
      )
    case 'rows':
      // A plain list with hairlines. Each item is a heading and a line, never a box.
      return (
        <Sec bg={SHAPE[`${path}/${s.title}`] === 'care' ? 'SEA' : bg} className={`pg-rows pg-rows--${SHAPE[`${path}/${s.title}`] ?? 'list'}`}>
          <div className="wrap pg-split">
            <Reveal className="pg-split__head"><h2>{s.title}</h2></Reveal>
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
        <Sec bg={bg} className={`pg-prose`}>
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
  { to: '/membership', name: 'Membership', line: 'Ten minute lessons, opening 22 January.' },
  { to: '/about', name: 'About us', line: 'Bel and Claudette, on Sydney\'s Northern Beaches.' },
]
export function WhereNext({ path }: { path: string }) {
  const here = path.startsWith('courses') ? '/courses/x' : `/${path}`
  const doors = DOORS.filter((d) => d.to !== here && `/${path}` !== d.to).slice(0, 4)
  return (
    <nav className="pg-sec pg-next" aria-label="Where to next" data-tint="var(--paper)" data-bg="W">
      <div className="wrap">
        <Reveal>
          <p className="pg-next__label">Where to next</p>
          <p className="pg-next__line">{doors.map((d) => <WipeLink key={d.to} to={d.to}>{d.name}</WipeLink>)}</p>
        </Reveal>
      </div>
    </nav>
  )
}

// Kept so pages that call it keep working. Each section now carries its own colour (see pages.css).
export function usePageTone(_key: string) {}

function schemaFor(p: PageData): object[] {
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
      '@type': 'Course', name: p.name, description: p.description, url, provider: { '@id': `${SITE}/#org` },
      hasCourseInstance: dates.rows.filter((r) => notOver(r, BUILD_TIME) && r.href.startsWith('https://') && !/wait/i.test(r.cta)).map((row) => {
        const r = fullPriced(row)
        const online = r.venue.startsWith('Online')
        return {
          '@type': 'CourseInstance', name: `${p.name}, ${r.date}`, startDate: r.start, endDate: r.end,
          courseMode: online ? 'Online' : 'Onsite',
          location: online ? { '@type': 'VirtualLocation', url } : { '@type': 'Place', name: r.venue, address: { '@type': 'PostalAddress', addressRegion: r.venue.startsWith('Cairns') ? 'QLD' : 'NSW', addressCountry: 'AU' } },
          offers: { '@type': 'Offer', price: r.price.replace('$', ''), priceCurrency: 'AUD', url: r.href, availability: 'https://schema.org/InStock' },
        }
      }),
    })
  }
  if (p.kind === 'service') out.push({ '@type': 'Service', name: p.name, description: p.description, url, provider: { '@id': `${SITE}/#org` }, areaServed: AREAS })
  if (p.kind === 'about') out.push({ '@type': 'AboutPage', url, name: p.title })
  return out
}

export default function SitePage({ path }: { path: string }) {
  const p = PAGES.find((x) => x.path === path)
  usePageTone(path)
  if (!p) return null
  // Colour mix: the fill-in line and the closing section keep their colour. Everything else sits on white
  // with coloured cards. A page with no fill-in line lets its first steps or cards section carry the colour.
  const hasBand = p.sections.some((s) => s.type === 'band')
  const lead = hasBand ? null : p.sections.find((s) => s.type === 'steps' || s.type === 'rows')
  const closerAt = p.sections.findIndex((s) => s.type === 'closer')
  return (
    <div className="pg">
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
