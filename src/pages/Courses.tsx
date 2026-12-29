import { Confetti } from '../components/Confetti'
import { useMemo, useState, type FormEvent } from 'react'
import { Seo, SITE } from '../components/Seo'
import { WipeLink } from '../components/PageWipe'
import { upcoming } from '../components/Dates'
import { courses } from '../data/courses'
import { sendForm } from '../lib/forms'
import { useNow } from '../lib/live'
import { OddShell, TopB, Ast, Mark, I, OBtn } from '../components/Odd'
import { Next } from './OddPage'

/* Courses, 28 December 2026 (night). Built from the /options review page Claudette chose from: the shorter photo top
   with the real Avalon class, the one-question quiz on the home page's tick check, what's on as the calendar and that
   month's list together, the four courses as the home page's case cards, the mini time calculator, the team band and
   a fill-in-the-blank for dates that don't suit.
   Course names, one-liners, dates and prices are her approved wording (pages.json). NOT YET APPROVED: the quiz answers'
   short labels, the "Four courses" heading and line, the mini calculator lines, the fill-in wording. */

const TITLE = 'AI courses for beginners and small business | Unfussy AI, Sydney and online'
const DESC = 'Four AI courses from Unfussy AI: Your First AI, Agents & Automations, Put AI to Work and DIY PA. In person in Sydney and online, from $49.'
const IMG: Record<string, string> = {
  'Your First AI': '/images/ex/x-ch1.jpg', 'Agents & Automations': '/images/ex/x-ch3.jpg',
  'Put AI to Work': '/images/ex/x-ch2.jpg', 'DIY PA': '/images/ex/x-ch3b.jpg',
}
const LINE: Record<string, string> = Object.fromEntries(courses.map((c) => [c.title, c.blurb]))
const SLUG: Record<string, string> = Object.fromEntries(courses.map((c) => [c.title, c.slug]))

const DAY = new Intl.DateTimeFormat('en-AU', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Australia/Sydney' })
const NUM = new Intl.DateTimeFormat('en-AU', { day: 'numeric', timeZone: 'Australia/Sydney' })
const MON = new Intl.DateTimeFormat('en-AU', { month: 'short', timeZone: 'Australia/Sydney' })
const WD = new Intl.DateTimeFormat('en-AU', { weekday: 'short', timeZone: 'Australia/Sydney' })
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
// Calendar days are Sydney days, whatever the visitor's own time zone.
const YMD = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: 'numeric', day: 'numeric', timeZone: 'Australia/Sydney' })
const ymd = (iso: string) => { const [y, m, d] = YMD.format(new Date(iso)).split('-').map(Number); return { y, m: m - 1, d } }

type Row = ReturnType<typeof upcoming>[number]
const Book = ({ x }: { x: Row }) => (
  <a className={`obtn obtn--first${x.r.cta === 'Book' ? ' obtn--red' : ''}`} href={x.r.href} target={x.r.href.startsWith('http') ? '_blank' : undefined} rel="noopener" aria-label={`${x.r.cta} ${x.course}, ${x.r.date}`}>{x.r.cta} <b>→</b></a>
)

function Quiz({ rows }: { rows: Row[] }) {
  const items = [
    { t: 'Brand new', s: 'Brand new, or tried it once', c: 'Your First AI' },
    { t: 'Most weeks', s: 'I use it most weeks', c: 'Agents & Automations' },
    { t: 'A whole day', s: 'I want a whole day to set it all up', c: 'Put AI to Work' },
    { t: 'Just a PA', s: 'I just want a PA', c: 'DIY PA' },
  ]
  const [pick, setPick] = useState<number | null>(null)
  const it = pick === null ? null : items[pick]
  const next = it ? rows.find((x) => x.course === it.c) : null
  return (
    <section className="check" id="quiz">
      <h2 className="h rise">Where are you <I>with</I> AI right now?</h2>
      <div className="check__grid">
        <div className="ticks">
          {items.map((x, i) => (
            <button key={x.t} type="button" className="tick rise" aria-pressed={pick === i} onClick={() => setPick(i)}>
              <span className="tick__box"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 21 L17 30 L34 8" /></svg></span>
              <b>{x.t}</b><span>{x.s}</span>
            </button>
          ))}
        </div>
        <div className="pad rise" aria-live="polite">
          <i style={{ top: '20%' }} /><i style={{ top: '50%' }} /><i style={{ top: '80%' }} />
          <div className="pad__top"><span>Your course</span><Ast /></div>
          <dl>
            <dt>Start with</dt><dd>{it ? <WipeLink to={`/courses/${SLUG[it.c]}`}>{it.c}</WipeLink> : 'Tick the one that sounds like you.'}</dd>
            <dt>Why</dt><dd>{it ? LINE[it.c] : 'Your course shows up here.'}</dd>
            <dt>Next date</dt><dd>{next ? `${DAY.format(new Date(next.r.start))}, ${next.r.venue}, ${next.r.price}` : it ? 'New dates are on the way.' : 'With a Book button.'}</dd>
          </dl>
          {next ? <a className="pad__send" href={next.r.href} target="_blank" rel="noopener"><em>✳</em><span>{next.r.cta} this one</span><em>✳</em></a>
            : <a className="pad__send" href="#talk"><em>✳</em><span>Still not sure? Ask us</span><em>✳</em></a>}
        </div>
      </div>
    </section>
  )
}

function WhatsOn({ rows }: { rows: Row[] }) {
  const F = ['All', ...courses.map((c) => c.title), 'Online']
  const [f, setF] = useState('All')
  const fit = (x: Row, k: string) => k === 'All' || x.course === k || (k === 'Online' && /online/i.test(x.r.venue))
  const shown = useMemo(() => rows.filter((x) => fit(x, f)), [rows, f])
  const first = shown[0] ? ymd(shown[0].r.start) : ymd(new Date().toISOString())
  const [ym, setYm] = useState({ y: first.y, m: first.m })
  const key = (iso: string) => { const d = ymd(iso); return `${d.y}-${d.m}-${d.d}` }
  const byDay = useMemo(() => {
    const m = new Map<string, Row[]>()
    shown.forEach((x) => { const k = key(x.r.start); m.set(k, [...(m.get(k) || []), x]) })
    return m
  }, [shown])
  const [sel, setSel] = useState<string | null>(null)
  const inMonth = shown.filter((x) => { const d = ymd(x.r.start); return d.y === ym.y && d.m === ym.m })
  const lead = (new Date(ym.y, ym.m, 1).getDay() + 6) % 7
  const days = new Date(ym.y, ym.m + 1, 0).getDate()
  const move = (n: number) => { setSel(null); setYm(({ y, m }) => { const d = new Date(y, m + n, 1); return { y: d.getFullYear(), m: d.getMonth() } }) }
  const pickF = (k: string) => {
    setF(k); setSel(null)
    const n = rows.find((r) => fit(r, k))
    if (n) { const d = ymd(n.r.start); setYm({ y: d.y, m: d.m }) }
  }
  return (
    <section className="calsec" id="whats-on">
      <h2 className="h rise">What's <I>on</I></h2>
      <p className="calsec__terms">Move to the next course any time. Full refund up to 72 hours before. <WipeLink to="/booking-terms">Booking terms</WipeLink></p>
      <ul className="filt filt--light" aria-label="Show dates for">{F.map((x) => <li key={x}><button type="button" aria-pressed={f === x} onClick={() => pickF(x)}>{x}</button></li>)}</ul>
      <div className="calw">
        <div className="calsheet rise">
          <div className="calsheet__top">
            <button type="button" onClick={() => move(-1)} aria-label="Previous month">←</button>
            <h3>{MONTHS[ym.m]} <I>{String(ym.y)}</I></h3>
            <button type="button" onClick={() => move(1)} aria-label="Next month">→</button>
          </div>
          <div className="calgrid">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <span key={d} className="dow">{d}</span>)}
            {Array.from({ length: lead }, (_, i) => <span key={'x' + i} />)}
            {Array.from({ length: days }, (_, i) => {
              const k = `${ym.y}-${ym.m}-${i + 1}`, has = byDay.get(k)
              return has
                ? <button key={k} type="button" className={`cday has${k === sel ? ' sel' : ''}`} aria-pressed={k === sel} onClick={() => setSel(k === sel ? null : k)} aria-label={`${i + 1} ${MONTHS[ym.m]}, ${has.map((h) => h.course).join(' and ')}`}>{i + 1}<i /></button>
                : <span key={k} className="cday">{i + 1}</span>
            })}
          </div>
          <Mark className="sheet__mark" />
        </div>
        <div className="mlist" aria-live="polite">
          {inMonth.length === 0 && <p className="read">Nothing on in {MONTHS[ym.m]}. Try the arrows.</p>}
          <ol>
            {inMonth.map((x) => {
              const d = new Date(x.r.start), on = sel === key(x.r.start)
              return (
                <li className={`bl${on ? ' bl--on' : ''}${sel && !on ? ' bl--dim' : ''}`} key={x.course + x.r.start}>
                  <div className="bl__d"><b>{NUM.format(d)}</b><span>{MON.format(d)} {WD.format(d)}</span></div>
                  <div className="bl__t"><h3><WipeLink to={x.link}>{x.course}</WipeLink></h3><p className="read">{x.r.time}, {x.r.venue}</p>{x.r.note && <p className="early">{x.r.note}</p>}</div>
                  <div className="bl__end"><div className="bl__p">{x.r.price}</div><Book x={x} /></div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Four() {
  return (
    <section className="cases ocases">
      <div className="cases__l"><div>
        <h2 className="h rise">Four courses, <I>one</I> calm start<Ast /></h2>
        <p className="rev">In person across Sydney and in Cairns, and online. Two of us teaching, your own laptop.</p>
      </div></div>
      <div className="cases__r">
        {courses.map((c) => (
          <article className="case rise" key={c.slug}>
            <div className="case__ph"><img src={IMG[c.title]} alt="" loading="lazy" /></div>
            <div className="case__t">
              <h3><WipeLink to={`/courses/${c.slug}`}>{c.title}</WipeLink></h3>
              <span className="tag">{c.facts.join(' · ')}</span>
              <p className="read">{c.blurb}</p>
              <OBtn to={`/courses/${c.slug}`}>All about it</OBtn>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function MiniCalc() {
  const [rate, setRate] = useState(80)
  const [hrs, setHrs] = useState(8)
  const total = Math.max(0, rate || 0) * Math.max(0, hrs || 0) * 48
  return (
    <section className="how pitch">
      <div>
        <h2 className="how__sub">What <I>is</I> your week costing?<Ast /></h2>
        <p className="roll" aria-live="polite">${total.toLocaleString('en-AU')}</p>
        <p className="read">A year, at 48 working weeks. An estimate from your own numbers.</p>
        <div className="mini">
          <label>Your hourly rate<input type="number" inputMode="numeric" min={0} value={rate} onChange={(e) => setRate(Number(e.target.value))} /></label>
          <label>Hours a week on admin<input type="number" inputMode="numeric" min={0} value={hrs} onChange={(e) => setHrs(Number(e.target.value))} /></label>
        </div>
        <OBtn to="/calculator" red>Try the full calculator</OBtn>
      </div>
      <div className="collage rise">
        <div className="sheet">
          <img src="/images/us-selfie.webp" alt="Claudette and Bel" loading="lazy" />
          <dl>
            <dt>Eight jobs</dt><dd>Inbox, invoices, quotes, reports, meetings, bookings, socials and admin.</dd>
            <dt>Your numbers</dt><dd>Nothing to sign up for. Nothing is sent anywhere.</dd>
            <dt>Then</dt><dd>Pick the job you'd hand over first.</dd>
          </dl>
          <Mark className="sheet__mark" />
        </div>
        <div className="card card--red">Half of that <I>back</I> is a good start<Mark table="#fff" /></div>
      </div>
    </section>
  )
}

function FillIn() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('sending')
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const ok = await sendForm('enquiry', { ...data, timeTakers: `Course dates: ${data.course || 'any'} near ${data.where || 'anywhere'}`, interest: 'Course dates that suit' })
    setState(ok ? 'sent' : 'failed')
  }
  return (
    <div id="talk" className="odd-talk ofill">
      <h2 className="h">Dates <I>don't</I> suit?</h2>
      <section className="chair"><div className="chair__card">
        {state === 'sent' ? <p className="mad" role="status"><Confetti pieces={90} />Thanks. We'll tell you first when a date lands near you.</p> : (
          <form className="chair__form" onSubmit={send}>
            <p className="mad">
              Hi, I'm <input className="mad__in" name="name" required autoComplete="name" placeholder="your name" aria-label="Your name" />.
              I'd love a spot on <input className="mad__in mad__in--long" name="course" placeholder="Your First AI" aria-label="Which course" /> but the dates don't suit.
              Let me know when there's one near <input className="mad__in" name="where" placeholder="Manly" aria-label="Where" />.
              Email me at <input className="mad__in mad__in--long" name="email" type="email" required autoComplete="email" placeholder="you@email.com" aria-label="Your email" />.
            </p>
            <input className="sr-only" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="chair__send">
              <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Tell me first'}</button>
              <p className="chair__promise">We'll come back to you within 24 hours. We love our AI, but two real humans still need to check their calendars.</p>
            </div>
            {state === 'failed' && <p role="alert" className="read">That one got stuck on the way. Please email <a href="mailto:hello@unfussy.ai">hello@unfussy.ai</a>.</p>}
          </form>
        )}
      </div></section>
    </div>
  )
}

export default function Courses() {
  const now = useNow()
  const rows = upcoming(0, now)
  return (
    <OddShell photoTop talk="#talk" className="oddp--courses">
      <Seo title={TITLE} description={DESC} path="courses" schema={[
        { '@type': 'ItemList', name: 'Unfussy AI courses', itemListElement: courses.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.title, url: `${SITE}/courses/${c.slug}` })) },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Courses', item: `${SITE}/courses` }] },
      ]} />
      <TopB sub="AI courses in Sydney, Cairns and online." h1={[{ hl: false, t: 'Pick' }, { hl: true, t: 'your' }, { hl: false, t: 'course' }]} line="Four short courses, in person across Sydney and in Cairns, and online. One question finds yours." img="/images/class-avalon.webp" alt="A class at Avalon Beach, laptops open around the table">
        <div className="otop__cta"><a className="obtn obtn--first obtn--red" href="#quiz">Find mine <b>→</b></a> <a className="obtn obtn--first" href="#whats-on">What's on <b>→</b></a></div>
      </TopB>
      <Quiz rows={rows} />
      <WhatsOn rows={rows} />
      <Four />
      <MiniCalc />
      <section className="oband">
        <img src="/images/ex/x-band.jpg" alt="" loading="lazy" />
        <div className="oband__in">
          <h2 className="h rise">Rather <I>bring</I> the whole team?</h2>
          <p className="rise">We come to you, or run it online, and teach your people to put AI to work on the jobs they already do.</p>
          <span className="rise"><OBtn to="/corporate" red wide>How team training runs</OBtn></span>
        </div>
        <Mark table="#1A8A82" className="oband__mark" />
      </section>
      <FillIn />
      <Next path="courses" />
    </OddShell>
  )
}
