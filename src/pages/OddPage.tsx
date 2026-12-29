import type { ReactNode } from 'react'
import { Seo, PEOPLE } from '../components/Seo'
import { WipeLink } from '../components/PageWipe'
import PullUpAChair from '../components/PullUpAChair'
import { Waitlist } from '../components/Waitlist'
import { Demo, DEMOS } from '../components/Demo'
import { PROMPTS } from '../data/prompts'
import { liveRow, notOver, useNow } from '../lib/live'
import { OddShell, TopA, TopB, Ast, Mark, I, Words, OBtn } from '../components/Odd'

// Small keyword line inside the heading, approved by Claudette 29 December 2026.
const SUB: Record<string, string> = {
  about: "Bel and Claudette, AI consultants and trainers on Sydney's Northern Beaches.",
  membership: 'An AI membership for small business. Join the wait list.',
}
import { PAGES, ChatCard, schemaFor, type PageData } from './SitePage'

/* Inner pages, 28 December 2026 (night), in the home page's style. Claudette chose: the shorter photo top (B) on
   Courses, Training and Membership; the statement top (A) everywhere else. Every word still comes from
   src/data/pages.json, her approved wording. Change words there, never here.
   Each section type is drawn with a piece of the home page: the statement, the teal builds panel with paper cards,
   the collage sheet, the tick check, the photo band and the fill-in form. Styles: src/styles/odd-pages.css. */

type Sec = PageData['sections'][number]
type Of<T extends Sec['type']> = Extract<Sec, { type: T }>
type Row = Of<'dates'>['rows'][number]

const TOPB: Record<string, { img: string; alt: string }> = {
  corporate: { img: '/images/ex/x-ch2.jpg', alt: 'A small team working together around a table' },
  membership: { img: '/images/ex/x-ch4b.jpg', alt: 'A Sydney cafe, coffee and a laptop on the table' },
}
// Photo for each page's closing band.
const BAND: Record<string, string> = {
  'courses/your-first-ai': '/images/class-avalon.webp', 'courses/agents-and-automations': '/images/automation-e.jpg',
  'courses/put-ai-to-work': '/images/ex/x-band.jpg', 'courses/diy-pa': '/images/ex/x-ch3b.jpg',
  corporate: '/images/ex/x-band.jpg', builds: '/images/ex/x-ch2b.jpg', about: '/images/ex/x-ch3.jpg', membership: '/images/ex/x-ch4.jpg',
}
const CHAIR = new Set(['corporate', 'builds', 'about'])

const Tick = () => <span className="tick__box tick__box--on" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M8 21 L17 30 L34 8" /></svg></span>

function Top({ p, s }: { p: PageData; s: Of<'hero'> }) {
  const now = useNow()
  const d = p.sections.find((x) => x.type === 'dates') as Of<'dates'> | undefined
  const next = d ? d.rows.find((r) => notOver(r, now)) : undefined
  const to = s.href === '#chair' ? '#talk' : s.href
  const more = (
    <>
      {s.price && <p className="otop__facts">{s.price}</p>}
      {next && <p className="otop__next"><a href="#dates">Next date {next.date}, {next.venue.split(',')[0]}</a></p>}
      <div className="otop__cta">{s.href === '#waitlist' ? <a className="obtn obtn--first obtn--red" href="#waitlist">{s.cta} <b>→</b></a> : <OBtn to={to} red>{s.cta}</OBtn>}</div>
    </>
  )
  const b = TOPB[p.path]
  const sub = SUB[p.path]
  return b ? <TopB h1={s.h1} line={s.statement} img={b.img} alt={b.alt} sub={sub}>{more}</TopB> : <TopA h1={s.h1} line={s.statement} hand={s.hand} sub={sub}>{more}</TopA>
}

// At a glance: three paper sheets, the middle one teal, ticks in Clay pen.
function Glance({ s }: { s: Of<'glance'> }) {
  return (
    <section className="oglance">
      {s.cols.map((c, i) => (
        <div key={c.title} className={`oglance__c rise${i === 1 ? ' oglance__c--dark' : ''}`} style={{ transitionDelay: `${i * 0.1}s` }}>
          <h2 className="oglance__t">{c.title}</h2>
          <ul>{c.items.map((t) => <li key={t}><Tick />{t}</li>)}</ul>
          {i === 1 ? <Mark table="#CDEBE6" className="oglance__mark" /> : <Mark className="oglance__mark" />}
        </div>
      ))}
    </section>
  )
}

// The big teal line, like the home page statement.
function Line({ s }: { s: Of<'band'> }) {
  return (
    <section className={`oline${s.flip ? ' oline--flip' : ''}`}>
      <Ast style={{ left: '7%', top: '18%', width: 60, height: 60 }} />
      <p className="h rise">{s.big}</p>
      <div className="divider rise"><Mark table="#CDEBE6" /></div>
      {s.small && <p className="oline__small rise">{s.small}</p>}
    </section>
  )
}

// Steps: the teal builds panel. Heading held on the left, paper cards on the right.
function Steps({ s }: { s: Of<'steps'> }) {
  return (
    <section className="cases osteps">
      <div className="cases__l"><div>
        <h2 className="h rise">{s.title}<Ast /></h2>
        {s.after && <p className="rev">{s.after}</p>}
        {s.hand && <div className="sticky hand sticky--flow">{s.hand}</div>}
      </div></div>
      <ol className="cases__r">
        {s.items.map((it, i) => (
          <li key={it.h} className="ostep rise" style={{ transform: `rotate(${[-0.8, 0.6, -0.4, 0.9][i % 4]}deg)` }}>
            <b className="ostep__n" aria-hidden="true">{i + 1}</b>
            <div><h3>{it.h}</h3>{it.b && <p className="read">{it.b}</p>}</div>
          </li>
        ))}
      </ol>
    </section>
  )
}

// Rows: heading left on cream, hairline list right. Tagged rows (real builds) become the home page's case cards.
function Rows({ s, path }: { s: Of<'rows'>; path: string }) {
  if (s.items.some((x) => x.tag)) {
    return (
      <section className="cases ocases">
        <div className="cases__l"><div><h2 className="h rise">{s.title}<Ast /></h2><p className="rev">Real builds from our own quotes. No client names.</p></div></div>
        <div className="cases__r">
          {s.items.map((it, i) => (
            <article className="case rise" key={it.h}>
              <div className="case__ph"><img src={`/images/ex/x-case${(i % 4) + 1}.jpg`} alt="" loading="lazy" /></div>
              <div className="case__t"><h3>{it.h}</h3><span className="tag">{it.tag}</span><p className="read">{it.b}</p><a className="obtn obtn--first" href="#talk">Something like this <b>→</b></a></div>
            </article>
          ))}
        </div>
      </section>
    )
  }
  if (path === 'about' && s.title === 'The two of us') {
    const photo: Record<string, string> = { Claudette: '/images/claudette-beach.webp', Bel: '/images/bel-beach.webp' }
    return (
      <section className="otwo">
        <h2 className="h rise">The two <I>of</I> us</h2>
        <div className="otwo__g">
          {s.items.map((it, i) => (
            <div className="otwo__p rise" key={it.h}>
              <figure className="pol otwo__pol" data-sway={i ? 3 : -3} style={{ transform: `rotate(${i ? 3 : -3}deg)` }}>
                <img src={photo[it.h] ?? '/images/us-selfie.webp'} alt={PEOPLE[it.h.toLowerCase() as 'bel' | 'claudette']?.name ?? it.h} loading="lazy" /><figcaption>{it.h}</figcaption>
              </figure>
              {(() => { const who = PEOPLE[it.h.toLowerCase() as 'bel' | 'claudette']; return who ? (
                <p className="otwo__name" id={it.h.toLowerCase()}><strong>{who.name}</strong> <a href={who.sameAs[0]} target="_blank" rel="noopener">LinkedIn <b aria-hidden="true">→</b></a></p>
              ) : null })()}
              <p className="read">{it.b}</p>
            </div>
          ))}
        </div>
      </section>
    )
  }
  return (
    <section className={`orows${s.bg === 'W' ? '' : ' orows--paper'}`}>
      <div className="orows__h"><h2 className="h rise">{s.title}</h2>{s.hand && <div className="sticky hand sticky--flow">{s.hand}</div>}<Ast style={{ position: 'relative', marginTop: 30 }} /></div>
      <ul className="orows__l">
        {s.items.map((it) => (
          <li key={it.h + it.b} className="rise">{it.h ? <><h3>{it.h}</h3>{it.b && <p className="read">{it.b}</p>}</> : <h3 className="orows__solo">{it.b}</h3>}</li>
        ))}
      </ul>
    </section>
  )
}

// Prose: the home page About layout, words left and the collage sheet right.
function Prose({ s }: { s: Of<"prose"> }) {
  if (s.paras.length === 1) {
    return (
      <section className="oquote">
        <div className="card card--dark oquote__card rise"><span className="oquote__t">{s.title}</span><p>{s.paras[0]}</p><Mark table="#CDEBE6" /></div>
      </section>
    )
  }
  return (
    <section className="how oprose">
      <div>
        <h2 className="h rise">{s.title}</h2>
        {s.paras.map((t) => <p className="read" key={t}>{t}</p>)}
      </div>
      <div className="collage oprose__c rise">
        <figure className="pol oprose__pol" data-sway={-2} style={{ transform: 'rotate(-2deg)' }}><img src={'/images/us-selfie.webp'} alt="Claudette and Bel" loading="lazy" /><figcaption>Claudette and Bel</figcaption></figure>
        <div className="sticky hand oprose__note">two chicks, zero fuss</div>
      </div>
    </section>
  )
}

function Play({ s, path }: { s: Of<'play'>; path: string }) {
  if (!PROMPTS[path]) return null
  return (
    <section className="oplay">
      <div className="oplay__h"><h2 className="h rise">{s.title}<Ast /></h2><p className="rev">{s.lede}</p></div>
      {DEMOS[path] && <div className="oplay__demo rise"><Demo path={path} /></div>}
      <div className="oplay__card"><ChatCard prompts={PROMPTS[path]} /></div>
    </section>
  )
}

function DateLine({ r: row, course }: { r: Row; course: string }) {
  const r = liveRow(row, useNow())
  const [wd, day, mon] = r.date.split(' ')
  return (
    <li className="bl">
      <div className="bl__d"><b>{day}</b><span>{mon} {wd}</span></div>
      <div className="bl__t"><h3>{r.venue}</h3><p className="read">{r.time}</p>{r.note && <p className="early">{r.note}</p>}</div>
      <div className="bl__end"><div className="bl__p">{r.price}</div><a className={`obtn obtn--first${r.cta === 'Book' ? ' obtn--red' : ''}`} href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noopener" aria-label={`${r.cta} ${course}, ${r.date}`}>{r.cta} <b>→</b></a></div>
    </li>
  )
}

function Dates({ s: sec }: { s: Of<'dates'> }) {
  const now = useNow()
  const rows = sec.rows.filter((r) => notOver(r, now))
  return (
    <section className="odates" id="dates">
      <div className="odates__h">
        <h2 className="h rise"><Words parts={sec.title} /></h2>
        <p className="odates__terms">Move to the next course any time. Full refund up to 72 hours before. <WipeLink to="/booking-terms">Booking terms</WipeLink></p>
        {sec.note && <div className="sticky hand sticky--flow">{sec.note}</div>}
      </div>
      <div className="mlist">
        {rows.length === 0 && <p className="read">New dates are on the way. <a href="#talk">Ask us to tell you first.</a></p>}
        <ol>{rows.slice(0, sec.show).map((r) => <DateLine key={r.start + r.venue} r={r} course={sec.course} />)}</ol>
        {rows.length > sec.show && (
          <details className="odates__more"><summary className="obtn">See all {rows.length} dates</summary><ol>{rows.slice(sec.show).map((r) => <DateLine key={r.start + r.venue} r={r} course={sec.course} />)}</ol></details>
        )}
      </div>
    </section>
  )
}

function Faq({ s }: { s: Of<'faq'> }) {
  return (
    <section className="ofaq">
      <h2 className="h rise">{s.title}</h2>
      <div className="ofaq__l">
        {s.items.map((it) => (
          <details key={it.q} className="ofaq__q rise"><summary><h3>{it.q}</h3><span aria-hidden="true">+</span></summary><p className="read">{it.a}</p></details>
        ))}
      </div>
    </section>
  )
}

function Closer({ s, path }: { s: Of<'closer'>; path: string }) {
  const to = s.href === '#chair' ? '#talk' : s.href
  return (
    <section className="oband">
      <img src={BAND[path] ?? '/images/ex/x-band.jpg'} alt="" loading="lazy" />
      <div className="oband__in">
        <h2 className="h rise">{s.text}</h2>
        {s.small && <p className="rise">{s.small}</p>}
        <a className="obtn obtn--red obtn--wide rise" href={to}>{s.cta} <b>→</b></a>
      </div>
      <Mark table="#1A8A82" className="oband__mark" />
    </section>
  )
}

function Price() {
  return (
    <section className="ostate oprice" id="waitlist">
      <Ast style={{ right: '10%', top: '18%', width: 70, height: 70 }} />
      <h2 className="h rise">Opening price. <I>$19</I> a month.</h2>
      <div className="divider rise"><Mark /></div>
      <p className="otop__line rise">Join at the opening price and it stays yours for as long as you're a member. The price for new members is likely to rise as the library grows.</p>
      <div className="oprice__f rise"><Waitlist /></div>
    </section>
  )
}

const DOORS = [
  { to: '/courses', name: 'Courses' }, { to: '/corporate', name: 'Team training' }, { to: '/builds', name: 'Builds' },
  { to: '/membership', name: 'Membership' }, { to: '/calculator', name: 'Time calculator' }, { to: '/about', name: 'About us' },
]
export function Next({ path }: { path: string }) {
  const doors = DOORS.filter((d) => d.to !== `/${path}` && !(path.startsWith('courses') && d.to === '/courses' && path === 'courses')).slice(0, 5)
  return (
    <nav className="onext" aria-label="Where to next">
      <h2 className="h">Where <I>to</I> next</h2>
      <ul>{doors.map((d) => <li key={d.to}><WipeLink to={d.to}>{d.name} <b aria-hidden="true">→</b></WipeLink></li>)}</ul>
    </nav>
  )
}

export function Section({ s, p }: { s: Sec; p: PageData }) {
  switch (s.type) {
    case 'hero': return <Top p={p} s={s} />
    case 'glance': return <Glance s={s} />
    case 'band': return <Line s={s} />
    case 'steps': return <Steps s={s} />
    case 'rows': return <Rows s={s} path={p.path} />
    case 'prose': return <Prose s={s} />
    case 'play': return <Play s={s} path={p.path} />
    case 'dates': return <Dates s={s} />
    case 'faq': return <Faq s={s} />
    case 'closer': return <Closer s={s} path={p.path} />
    case 'price': return <Price />
  }
}

export default function OddPage({ path }: { path: string }) {
  const p = PAGES.find((x) => x.path === path)
  if (!p) return null
  const chair = CHAIR.has(p.path)
  const closerAt = p.sections.findIndex((s) => s.type === 'closer')
  const out: ReactNode[] = []
  p.sections.forEach((s, i) => {
    if (i === closerAt) out.push(<Next key="next" path={p.path} />)
    out.push(<Section key={i} s={s} p={p} />)
  })
  if (closerAt < 0) out.push(<Next key="next" path={p.path} />)
  return (
    <OddShell photoTop={!!TOPB[p.path]} talk={chair ? '#talk' : '/#talk'} className={`oddp--${p.path.replace(/\//g, '-')}`}>
      <Seo title={p.title} description={p.description} path={p.path} schema={schemaFor(p)} />
      {out}
      {chair && <div id="talk" className="odd-talk"><PullUpAChair light /></div>}
    </OddShell>
  )
}
