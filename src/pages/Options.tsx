import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { Seo } from '../components/Seo'
import { WipeLink } from '../components/PageWipe'
import { LogoMark } from '../components/Logo'
import { Newsletter } from '../components/Layout'
import { upcoming } from '../components/Dates'
import { useNow } from '../lib/live'

/* /options, 28 December 2026 (night). A review page for Claudette: the Courses page drafted only from the home page's
   own pieces (statement, photo, collage, pinned string, cases, tick check, photo band, fill-in form, footer), with
   choices shown one after another and labelled on a sticky note. Not linked, not in the sitemap, noindex.
   Course names, one-liners, dates and prices are her approved wording from pages.json. NOT YET APPROVED: every other
   line, the quiz wording, both pitch ideas, the fill-in wording. */

const NAV = [
  { to: '/courses', label: 'Courses' }, { to: '/corporate', label: 'Training' }, { to: '/builds', label: 'Builds' },
  { to: '/membership', label: 'Membership' }, { to: '/blog', label: 'Blog' }, { to: '/about', label: 'About' },
]
const SOCIAL = [
  { href: 'https://www.instagram.com/unfussy.ai/', label: 'Instagram' },
  { href: 'https://www.facebook.com/profile.php?id=1258531824000106', label: 'Facebook' },
  { href: 'https://www.linkedin.com/company/unfussy-ai', label: 'LinkedIn' },
  { href: 'https://www.youtube.com/@unfussyai', label: 'YouTube' },
  { href: 'https://www.tiktok.com/@unfussy.ai', label: 'TikTok' },
]
const COURSES: Record<string, { slug: string; line: string; img: string }> = {
  'Your First AI': { slug: 'your-first-ai', line: 'For anyone who wants to get to know AI and set it up properly, the first time.', img: '/images/ex/x-ch1.jpg' },
  'Agents & Automations': { slug: 'agents-and-automations', line: 'For anyone who knows the basics and wants AI to take some real work off their plate.', img: '/images/ex/x-ch3.jpg' },
  'Put AI to Work': { slug: 'put-ai-to-work', line: 'A full day. Learn it, build it, leave with it working.', img: '/images/ex/x-ch2.jpg' },
  'DIY PA': { slug: 'diy-pa', line: "For anyone who'd love a PA and would happily set one up themselves.", img: '/images/ex/x-ch3b.jpg' },
}

function Mark({ table, className }: { table?: string; className?: string }) {
  return <span className={`odd-mark ${className || ''}`} style={table ? ({ '--sea': table } as CSSProperties) : undefined}><LogoMark /></span>
}
function Ast({ style, className = '' }: { style?: CSSProperties; className?: string }) {
  return (
    <svg className={`odd-ast ${className}`} data-spin viewBox="0 0 100 100" style={style} aria-hidden="true">
      <path d="M50 50 L52 8 M50 50 L84 22 M50 50 L93 54 M50 50 L78 86 M50 50 L46 94 M50 50 L14 80 M50 50 L7 46 M50 50 L22 14" />
    </svg>
  )
}
const I = ({ children }: { children: string }) => <span className="i">{children}</span>
const Opt = ({ children, style }: { children: string; style?: CSSProperties }) => <div className="optlab hand" style={style}>{children}</div>

const DAY = new Intl.DateTimeFormat('en-AU', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Australia/Sydney' })
const NUM = new Intl.DateTimeFormat('en-AU', { day: 'numeric', timeZone: 'Australia/Sydney' })
const MON = new Intl.DateTimeFormat('en-AU', { month: 'short', timeZone: 'Australia/Sydney' })
const WD = new Intl.DateTimeFormat('en-AU', { weekday: 'short', timeZone: 'Australia/Sydney' })
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

type Row = ReturnType<typeof upcoming>[number]
const Book = ({ x, red }: { x: Row; red?: boolean }) => (
  <a className={`obtn obtn--first${red || x.r.cta === 'Book' ? ' obtn--red' : ''}`} href={x.r.href} target="_blank" rel="noopener">{x.r.cta} <b>→</b></a>
)

function WhatsOn({ rows }: { rows: Row[] }) {
  const F = ['All', ...Object.keys(COURSES), 'Online']
  const [f, setF] = useState('All')
  const fit = (x: Row) => f === 'All' || x.course === f || (f === 'Online' && /online/i.test(x.r.venue))
  const shown = rows.filter(fit)
  const first = shown[0] ? new Date(shown[0].r.start) : new Date()
  const [ym, setYm] = useState({ y: first.getFullYear(), m: first.getMonth() })
  const key = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
  const byDay = useMemo(() => {
    const m = new Map<string, Row[]>()
    shown.forEach((x) => { const k = key(new Date(x.r.start)); m.set(k, [...(m.get(k) || []), x]) })
    return m
  }, [shown])
  const [sel, setSel] = useState<string | null>(null)
  const inMonth = shown.filter((x) => { const d = new Date(x.r.start); return d.getFullYear() === ym.y && d.getMonth() === ym.m })
  const lead = (new Date(ym.y, ym.m, 1).getDay() + 6) % 7
  const days = new Date(ym.y, ym.m + 1, 0).getDate()
  const move = (n: number) => { setSel(null); setYm(({ y, m }) => { const d = new Date(y, m + n, 1); return { y: d.getFullYear(), m: d.getMonth() } }) }
  const pickF = (x: string) => {
    setF(x); setSel(null)
    const n = rows.find((r) => x === 'All' || r.course === x || (x === 'Online' && /online/i.test(r.r.venue)))
    if (n) { const d = new Date(n.r.start); setYm({ y: d.getFullYear(), m: d.getMonth() }) }
  }
  return (
    <section className="calsec" id="whats-on">
      <Opt style={{ left: 'var(--o-edge)', top: 40 }}>What's on, the calendar and the list together</Opt>
      <h2 className="h rise">What's <I>on</I><Ast style={{ position: 'relative', display: 'inline-block', verticalAlign: 'middle', width: 56, height: 56, marginLeft: 12 }} /></h2>
      <ul className="filt filt--light">{F.map((x) => <li key={x}><button type="button" aria-pressed={f === x} onClick={() => pickF(x)}>{x}</button></li>)}</ul>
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
                ? <button key={k} type="button" className={`cday has${k === sel ? ' sel' : ''}`} onClick={() => setSel(k === sel ? null : k)} aria-label={`${i + 1} ${MONTHS[ym.m]}, ${has.map((h) => h.course).join(' and ')}`}>{i + 1}<i /></button>
                : <span key={k} className="cday">{i + 1}</span>
            })}
          </div>
          <Mark className="sheet__mark" />
        </div>
        <div className="mlist" aria-live="polite">
          {inMonth.length === 0 && <p className="read">Nothing on in {MONTHS[ym.m]}. Try the arrows.</p>}
          {inMonth.map((x) => {
            const d = new Date(x.r.start), on = sel === key(d)
            return (
              <div className={`bl${on ? ' bl--on' : ''}${sel && !on ? ' bl--dim' : ''}`} key={x.course + x.r.start}>
                <div className="bl__d"><b>{NUM.format(d)}</b><span>{MON.format(d)} {WD.format(d)}</span></div>
                <div className="bl__t"><h3>{x.course}</h3><p className="read">{x.r.time}, {x.r.venue}</p>{x.r.note && <p className="early">{x.r.note}</p>}</div>
                <div className="bl__end"><div className="bl__p">{x.r.price}</div><Book x={x} /></div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Quiz({ rows }: { rows: Row[] }) {
  const items = [
    { t: 'Brand new', s: 'Brand new, or tried it once.', c: 'Your First AI' },
    { t: 'Most weeks', s: 'I use it most weeks.', c: 'Agents & Automations' },
    { t: 'A whole day', s: 'I want a whole day to set it all up.', c: 'Put AI to Work' },
    { t: 'Just a PA', s: 'I just want a PA.', c: 'DIY PA' },
  ]
  const [pick, setPick] = useState<number | null>(null)
  const it = pick === null ? null : items[pick]
  const next = it ? rows.find((x) => x.course === it.c) : null
  return (
    <section className="check" id="quiz">
      <Opt style={{ left: 'var(--o-edge)', top: 40 }}>The quiz, one tap</Opt>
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
            <dt>Start with</dt><dd>{it ? it.c : 'Tick the one that sounds like you.'}</dd>
            <dt>Why</dt><dd>{it ? COURSES[it.c].line : 'Your course shows up here.'}</dd>
            <dt>Next date</dt><dd>{next ? `${DAY.format(new Date(next.r.start))}, ${next.r.venue}, ${next.r.price}` : 'With a Book button.'}</dd>
          </dl>
          {next ? <a className="pad__send" href={next.r.href} target="_blank" rel="noopener"><em>✳</em><span>{next.r.cta} this one</span><em>✳</em></a>
            : <a className="pad__send" href="#talk"><em>✳</em><span>Still not sure? Ask us</span><em>✳</em></a>}
        </div>
      </div>
    </section>
  )
}

function Pitch() {
  const [rate, setRate] = useState(80)
  const [hrs, setHrs] = useState(8)
  const total = Math.max(0, rate) * Math.max(0, hrs) * 48
  return (
    <section className="how pitch">
      <Opt style={{ left: 'var(--o-edge)', top: 40 }}>The extra pitch, ideas only</Opt>
      <div>
        <div className="how__sub">What <I>is</I> your week costing?<Ast /></div>
        <div className="roll" aria-live="polite">{`$${total.toLocaleString('en-AU')}`}</div>
        <p className="read">A year, at 48 working weeks. An estimate from your own numbers. The full calculator has eight jobs and a chart.</p>
        <div className="mini">
          <label>Your hourly rate<input type="number" inputMode="numeric" value={rate} onChange={(e) => setRate(Number(e.target.value))} /></label>
          <label>Hours a week on admin<input type="number" inputMode="numeric" value={hrs} onChange={(e) => setHrs(Number(e.target.value))} /></label>
        </div>
        <a className="obtn obtn--first obtn--red" href="#talk">Try the full calculator <b>→</b></a>
      </div>
      <div className="collage rise">
        <div className="sheet">
          <dl>
            <dt>The AI check-up</dt><dd>We sit with you for an hour and look at how your week really runs.</dd>
            <dt>You leave with</dt><dd>A one-page plan. Three jobs AI can take off you first.</dd>
            <dt>Price</dt><dd>Yours to set. I haven't made one up.</dd>
          </dl>
          <img src="/images/us-selfie-500.webp" alt="Claudette and Bel" loading="lazy" />
          <Mark className="sheet__mark" />
        </div>
        <div className="card card--red">Option A. The mini calculator<Mark table="#fff" /></div>
        <div className="card card--dark">Option B. The AI check-up, <I>on</I> Builds <I>and</I> Training<Mark table="#CDEBE6" /></div>
      </div>
    </section>
  )
}

const FILLS = {
  Courses: { send: 'Tell me first', parts: [['Hi, I\'m ', 'your name', 'name'], ['. I\'d love a spot on ', 'Your First AI', 'course'], [' but the dates don\'t suit. Let me know when there\'s one near ', 'Manly', 'where'], ['. Email me at ', 'you@email.com', 'email'], ['.', '', '']] },
  Training: { send: 'Send it to us', parts: [['Hi, I\'m ', 'your name', 'name'], ['. We\'re a team of ', '12', 'size'], [' at ', 'your business', 'biz'], [', and we\'d love help with ', 'getting started', 'help'], ['. Email me at ', 'you@email.com', 'email'], ['.', '', '']] },
  Builds: { send: 'Send it to us', parts: [['Hi, I\'m ', 'your name', 'name'], ['. The job eating my week is ', 'quotes, invoices', 'job'], ['. Right now I use ', 'Xero, Gmail', 'tools'], ['. Email me at ', 'you@email.com', 'email'], ['.', '', '']] },
} as const

function FillIn() {
  const [k, setK] = useState<keyof typeof FILLS>('Courses')
  const [sent, setSent] = useState(false)
  const f = FILLS[k]
  const send = (e: FormEvent) => { e.preventDefault(); setSent(true); console.log('options page form, not sent anywhere') }
  return (
    <div id="talk" className="odd-talk fills">
      <Opt style={{ left: 'var(--o-edge)', top: 30 }}>Fill in the blank, worded per page</Opt>
      <div className="fills__tabs">{(Object.keys(FILLS) as (keyof typeof FILLS)[]).map((x) => <button key={x} type="button" className={`obtn${x === k ? ' obtn--red' : ''}`} onClick={() => { setK(x); setSent(false) }}>{x} page</button>)}</div>
      <section className="chair"><div className="chair__card">
        {sent ? <p className="mad">Thanks! On the real page this goes to your CRM.</p> : (
          <form className="chair__form" onSubmit={send}>
            <p className="mad">{f.parts.map(([t, ph, n]) => <span key={t + n}>{t}{ph && <input className={`mad__in${ph.length > 10 ? ' mad__in--long' : ''}`} name={n} placeholder={ph} aria-label={ph} type={n === 'email' ? 'email' : 'text'} />}</span>)}</p>
            <div className="chair__send"><button className="btn" type="submit">{f.send}</button><p className="chair__promise">We'll come back to you within 24 hours. We love our AI, but two real humans still need to check their calendars.</p></div>
          </form>
        )}
      </div></section>
    </div>
  )
}

export default function Options() {
  const now = useNow()
  const root = useRef<HTMLDivElement>(null)
  const rows = upcoming(0, now)
  const [clock, setClock] = useState('')

  useEffect(() => {
    const f = new Intl.DateTimeFormat('en-AU', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Australia/Sydney' })
    const tick = () => setClock(f.format(new Date()))
    tick()
    const t = setInterval(tick, 20000)
    return () => clearInterval(t)
  }, [])

  // The home page's movement: rise in, the pinned string, swaying photos, spinning asterisks, the menu, the band.
  useEffect(() => {
    const el = root.current!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const phone = () => innerWidth <= 900
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target) } }), { threshold: 0.15 })
    el.querySelectorAll('.rise, .big').forEach((x) => io.observe(x))
    const nav = el.querySelector<HTMLElement>('.odd-nav')!
    const ch = el.querySelector<HTMLElement>('.ch')
    const track = el.querySelector<HTMLElement>('.ch__track')
    const str = el.querySelector<SVGSVGElement>('.ch__string')
    const bands = [...el.querySelectorAll<HTMLElement>('.oband')]
    const sway = [...el.querySelectorAll<HTMLElement>('[data-sway]')].map((x) => ({ x, base: Number(x.dataset.sway) }))
    const spins = [...el.querySelectorAll<SVGElement>('[data-spin]')]
    const size = () => {
      if (!ch || !track || !str) return
      if (phone()) { ch.style.height = ''; return }
      ch.style.height = innerHeight + track.scrollWidth - innerWidth + 'px'
      const w = track.scrollWidth, y = innerHeight * 0.2 - 4
      str.setAttribute('width', String(w)); str.setAttribute('height', String(innerHeight))
      let d = `M0 ${y}`
      for (let x = 0; x < w; x += 600) d += ` Q ${x + 300} ${y + 26} ${x + 600} ${y}`
      str.querySelector('path')!.setAttribute('d', d)
    }
    let lastY = scrollY, vel = 0, raf = 0
    const frame = () => {
      const y = scrollY, dy = y - lastY
      if (Math.abs(dy) > 2) nav.classList.toggle('hide', dy > 0 && y > innerHeight)
      if (!reduce) {
        vel += (dy - vel) * 0.12
        if (ch && track && !phone()) {
          const p = Math.min(1, Math.max(0, (y - ch.offsetTop) / (ch.offsetHeight - innerHeight)))
          track.style.transform = `translateX(${-p * (track.scrollWidth - innerWidth)}px)`
        }
        const r = Math.max(-6, Math.min(6, vel * 0.18))
        sway.forEach((s) => (s.x.style.transform = `rotate(${s.base - r}deg)`))
        spins.forEach((s, i) => (s.style.transform = `rotate(${(i % 2 ? -1 : 1) * y * 0.12}deg)`))
        bands.forEach((b) => { const br = b.getBoundingClientRect(); if (br.bottom > 0 && br.top < innerHeight) b.querySelector<HTMLElement>('img')!.style.transform = `translateY(${(br.top / innerHeight) * -8}%)` })
      }
      lastY = y
      raf = requestAnimationFrame(frame)
    }
    size(); frame()
    addEventListener('resize', size)
    const t = setTimeout(size, 600)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); clearTimeout(t); io.disconnect() }
  }, [])

  return (
    <div className="odd opts" ref={root}>
      <Seo title="Courses page options | Unfussy AI" description="Review page." path="options" noindex />

      <header className="odd-nav solid">
        <WipeLink to="/" className="odd-nav__logo" aria-label="Unfussy AI, home"><Mark table="#1A8A82" /><span>unfussy<em>.ai</em></span></WipeLink>
        <nav aria-label="Main"><ul>{NAV.map((n) => <li key={n.to}><WipeLink to={n.to}>{n.label}</WipeLink></li>)}</ul></nav>
        <a className="obtn obtn--red" href="#talk">Talk to us <b>→</b></a>
      </header>

      <div className="optintro">
        <p className="read">The Courses page, drafted only from home page pieces. Where there's a choice, the options sit one after another with a note on each. Pick one per note. On the real page you'd only see your picks.</p>
      </div>

      {/* TOP A: the statement */}
      <section className="ostate otop">
        <Opt style={{ left: 'var(--o-edge)', top: 30 }}>Top, option A, the statement</Opt>
        <Ast style={{ left: '6%', bottom: '14%', width: 80, height: 80 }} />
        <Ast style={{ right: '8%', top: '22%', width: 46, height: 46 }} />
        <h1 className="h rise">Pick <I>your</I> course</h1>
        <div className="divider rise"><Mark /></div>
        <p className="small rise">Four short courses, in person on Sydney's Northern Beaches and online. One question finds yours.</p>
        <div className="sticky hand" style={{ right: '12%', bottom: '18%', transform: 'rotate(4deg)' }}>start here</div>
      </section>

      {/* TOP B: a shorter photo */}
      <section className="ohero otop-b">
        <img src="/images/class-avalon.webp" alt="A class at Avalon" />
        <Opt style={{ left: 'var(--o-edge)', top: 100, zIndex: 4 }}>Top, option B, a shorter photo (a real class)</Opt>
        <div className="ohero__in">
          <h1 className="h"><span style={{ animationDelay: '.1s' }}>Pick</span> <span style={{ animationDelay: '.2s' }}><I>your</I></span> <span style={{ animationDelay: '.3s' }}>course</span></h1>
          <p>Four short courses, in person on Sydney's Northern Beaches and online. One question finds yours.</p>
        </div>
      </section>

      {/* TOP C: the collage */}
      <section className="how otop-c">
        <Opt style={{ left: 'var(--o-edge)', top: 40 }}>Top, option C, the collage</Opt>
        <div>
          <h1 className="h big-h rise">Pick <I>your</I> course</h1>
          <p className="read">Four short courses, in person on Sydney's Northern Beaches and online. One question finds yours.</p>
          <a className="obtn obtn--first obtn--red" href="#quiz">Find mine <b>→</b></a>
        </div>
        <div className="collage rise">
          <div className="sheet">
            <dl>
              <dt>Your First AI</dt><dd>The calm start.</dd>
              <dt>Agents &amp; Automations</dt><dd>Real work off your plate.</dd>
              <dt>Put AI to Work</dt><dd>A full day, lunch included.</dd>
              <dt>DIY PA</dt><dd>Your own assistant.</dd>
            </dl>
            <img src="/images/us-beach-500.webp" alt="Claudette and Bel on a deck above the water" loading="lazy" />
            <Mark className="sheet__mark" />
          </div>
          <div className="card card--red">From $49, <I>in</I> person or online<Mark table="#fff" /></div>
          <div className="card card--dark">Bring a real job <I>and</I> leave <I>with it</I> done<Mark table="#CDEBE6" /></div>
        </div>
      </section>

      <WhatsOn rows={rows} />

      <Quiz rows={rows} />

      <Pitch />

      <section className="oband">
        <img src="/images/ex/x-band.jpg" alt="" loading="lazy" />
        <div className="oband__in">
          <h2 className="h rise">Rather <I>bring</I> the whole team?</h2>
          <p className="rise">We come to you, or run it online, and teach your people to put AI to work on the jobs they already do.</p>
          <WipeLink className="obtn obtn--red rise obtn--wide" to="/corporate">How team training runs <b>→</b></WipeLink>
        </div>
        <Mark table="#1A8A82" className="oband__mark" />
      </section>

      <FillIn />

      <footer className="foot">
        <h2 className="big">
          <Ast style={{ left: '1%', top: '-14%' }} />
          <span>Let's</span> <span style={{ transitionDelay: '.12s' }}>talk</span>
          <Ast style={{ left: '58%', top: '-4%', width: '.5em', height: '.5em' }} />
          <figure className="ph"><img src="/images/us-selfie-500.webp" alt="Claudette and Bel" loading="lazy" /></figure>
        </h2>
        <div className="cols">
          <div><h4>Start a chat</h4><a className="mail" href="mailto:hello@unfussy.ai">hello@unfussy.ai</a><a className="obtn obtn--first" href="#talk">Talk to us <b>→</b></a><div className="odd-news"><Newsletter bare /></div></div>
          <div><h4>Pages</h4><ul className="bigl"><li><WipeLink to="/">Home</WipeLink></li><li><WipeLink to="/about">About</WipeLink></li><li><WipeLink to="/courses">Courses</WipeLink></li><li><WipeLink to="/corporate">Training</WipeLink></li><li><WipeLink to="/builds">Builds</WipeLink></li></ul></div>
          <div><h4>Explore</h4><ul>{Object.entries(COURSES).map(([n, c]) => <li key={n}><WipeLink to={`/courses/${c.slug}`}>{n}</WipeLink></li>)}<li><WipeLink to="/membership">Membership</WipeLink></li><li><WipeLink to="/blog">Blog</WipeLink></li></ul></div>
          <div><h4>Social</h4><ul>{SOCIAL.map((s) => <li key={s.label}><a href={s.href} rel="noopener">{s.label}</a></li>)}</ul></div>
          <div><h4>Based on</h4><div className="place">Sydney's Northern Beaches</div><div className="time">{clock || '--:--'} local time</div><div className="note">Worldwide from Sydney's Northern Beaches.</div></div>
        </div>
        <div className="legal"><Mark /><span>© 2026 Unfussy AI</span><nav><WipeLink to="/privacy">Privacy</WipeLink><WipeLink to="/booking-terms">Booking terms</WipeLink></nav></div>
      </footer>
    </div>
  )
}
