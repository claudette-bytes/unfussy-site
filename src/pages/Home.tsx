import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Seo } from '../components/Seo'
import { WipeLink } from '../components/PageWipe'
import { LogoMark } from '../components/Logo'
import { Newsletter } from '../components/Layout'
import PullUpAChair, { EXAMPLES } from '../components/PullUpAChair'
import { upcoming } from '../components/Dates'
import { useNow } from '../lib/live'

/* Home, 28 December 2026 (night). Claudette: "copy exactly with my wording". A copy, section by section, of the
   Dribbble design she sent ("odd", editorial consultancy site), from her screen recording. Brand colours in their
   places (their green and blue are Sea, their red is Clay, their cream is Ghost). Her fonts where they keep the
   feel: Crimson Pro slanted for the small words in headings, DM Sans for reading text, Oooh Baby on sticky notes;
   the narrow capitals are Barlow Condensed, as in the example. Styles: src/styles/home-odd.css (.odd).
   PHOTOS in public/images/ex are cut from the example for the preview only and must be swapped before launch.
   NOT YET APPROVED: "Four ways we help" and its intro line, chapter kickers and sticky notes, the short About line,
   the builds heading, the whole two-minute check, the footer layout. Everything else is her approved wording. */

const NAV = [
  { to: '/courses', label: 'Courses' },
  { to: '/corporate', label: 'Training' },
  { to: '/builds', label: 'Builds' },
  { to: '/membership', label: 'Membership' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
]

const SOCIAL = [
  { href: 'https://www.instagram.com/unfussy.ai/', label: 'Instagram' },
  { href: 'https://www.facebook.com/unfussyai/', label: 'Facebook' },
  { href: 'https://www.linkedin.com/company/unfussy-ai', label: 'LinkedIn' },
  { href: 'https://www.youtube.com/@unfussyai', label: 'YouTube' },
  { href: 'https://www.tiktok.com/@unfussy.ai', label: 'TikTok' },
]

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

function Pol({ src, cap, cls, rot, style }: { src: string; cap?: string; cls: string; rot: number; style?: CSSProperties }) {
  return (
    <figure className={`pol ${cls}`} data-sway={rot} style={{ transform: `rotate(${rot}deg)`, ...style }}>
      <img src={src.startsWith("/") ? src : `/images/ex/${src}`} alt="" loading="lazy" />
      <figcaption>{cap || '\u00a0'}</figcaption>
    </figure>
  )
}

// Next dates, read from the course pages so they change in one place.
const DAY = new Intl.DateTimeFormat('en-AU', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Australia/Sydney' })
function place(v: string) { return /online/i.test(v) ? 'online' : /avalon/i.test(v) ? 'at Avalon Beach' : `in ${v.split(',')[0]}` }
function nextFor(course: string, now: number, n = 2) {
  const rows = upcoming(0, now).filter((x) => x.course === course).slice(0, n)
  return rows.map((x) => `${DAY.format(new Date(x.r.start))} ${place(x.r.venue)}, ${x.r.price}`).join(', or ')
}

function Check({ now }: { now: number }) {
  const items = [
    { t: 'New to AI', s: "I've barely touched AI, and I'd love to start it properly.", where: 'Your First AI', step: nextFor('Your First AI', now, 3) },
    { t: 'Using it a bit', s: "I use AI most weeks, but it isn't taking real work off me yet.", where: 'Agents & Automations', step: nextFor('Agents & Automations', now) },
    { t: 'Want a PA', s: "I'd love a PA and would happily set one up myself.", where: 'DIY PA', step: nextFor('DIY PA', now, 1) },
    { t: 'The whole team', s: 'My people could put AI to work on the jobs they already do.', where: 'Training for your team', step: "Tell us about your team and we'll shape the day around their work." },
    { t: 'Admin pile', s: 'Emails, forms and data entry eat my week.', where: 'An automation build', step: "A chat about what's taking your time, then a quote. Every build is different." },
    { t: 'All in one day', s: 'I want to learn it, build it and leave with it working.', where: 'Put AI to Work', step: nextFor('Put AI to Work', now, 1) + ', lunch included' },
  ]
  const [picked, setPicked] = useState<number[]>([])
  const last = picked.length ? items[picked[picked.length - 1]] : null
  const toggle = (i: number) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]))
  return (
    <div className="check__grid">
      <div className="ticks">
        {items.map((it, i) => (
          <button key={it.t} type="button" className="tick rise" aria-pressed={picked.includes(i)} onClick={() => toggle(i)}>
            <span className="tick__box"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 21 L17 30 L34 8" /></svg></span>
            <b>{it.t}</b>
            <span>{it.s}</span>
          </button>
        ))}
      </div>
      <div className="pad rise" aria-live="polite">
        <i style={{ top: '20%' }} /><i style={{ top: '50%' }} /><i style={{ top: '80%' }} />
        <div className="pad__top"><span>Your needs</span><Ast /></div>
        <dl>
          <dt>Your diagnosis</dt>
          <dd>{!last ? 'Tick anything that sounds familiar.' : picked.length === 1 ? 'Sounds like one clear place to start.' : `Sounds like ${picked.length} things. Start with one and the rest gets easier.`}</dd>
          <dt>Where we'd start</dt>
          <dd>{last ? last.where : 'Your starting point shows up here.'}</dd>
          <dt>First step</dt>
          <dd>{last ? last.step : 'Nothing leaves this page until you press send.'}</dd>
        </dl>
        <a className="pad__send" href="#talk"><em>✳</em><span>{last ? 'Send it to us!' : 'Skip it, just talk!'}</span><em>✳</em></a>
      </div>
    </div>
  )
}

const WORDS = ['Courses', 'Training', 'Automations', 'Agents']

// Home questions, approved by Claudette 29 December 2026, matched to Australian search data.
const HOME_FAQ = [
  { q: 'What is Unfussy AI?', a: "Unfussy AI is Bel and Claudette, AI consultants and trainers on Sydney's Northern Beaches. We run AI courses, train teams at work and build AI automations for small businesses." },
  { q: 'Where can I do an AI course in Sydney?', a: 'In person in Avalon Beach, Dee Why, Manly, Mona Vale and the Sydney CBD, plus Cairns, and online. Team training comes to your workplace anywhere in Australia, or runs online.' },
  { q: 'How much does an AI course cost?', a: 'Courses start at $49 online. In person, Your First AI is $199, with an early bird price of $149.' },
  { q: "What's a good AI course for beginners?", a: "Your First AI. It's a short AI course for complete beginners, in plain English. Three hours in person on Sydney's Northern Beaches from $149, or two hours online for $49." },
  { q: 'Do you run a Claude AI course?', a: 'Yes. All four Unfussy courses are taught mainly in Claude, from Your First AI for beginners to Agents & Automations. We also show you how ChatGPT and others compare.' },
  { q: 'Can an AI consultant help my small business?', a: 'Yes. As AI consultants, we look at where your week goes, then build automations and agents that take jobs like invoicing, bookings and follow-ups off your plate. Every build is quoted to fit, and we reply within 24 hours.' },
]

export default function Home() {
  const now = useNow()
  const root = useRef<HTMLDivElement>(null)
  const [wi, setWi] = useState(0)
  const [paused, setPaused] = useState(false)
  const [clock, setClock] = useState('')

  // Rolling word (a loop, so it has a pause control).
  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setWi((w) => (w + 1) % WORDS.length), 2600)
    return () => clearInterval(t)
  }, [paused])

  // Sydney time in the footer.
  useEffect(() => {
    const f = new Intl.DateTimeFormat('en-AU', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Australia/Sydney' })
    const tick = () => setClock(f.format(new Date()))
    tick()
    const t = setInterval(tick, 20000)
    return () => clearInterval(t)
  }, [])

  // Scroll movement: rise in, pinned sideways chapters, swaying photos, spinning asterisks, the menu, the photo band.
  useEffect(() => {
    const el = root.current!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const phone = () => innerWidth <= 900
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target) } }), { threshold: 0.15 })
    el.querySelectorAll('.rise, .big').forEach((x) => io.observe(x))
    const nav = el.querySelector<HTMLElement>('.odd-nav')!
    const ch = el.querySelector<HTMLElement>('.ch')!
    const track = el.querySelector<HTMLElement>('.ch__track')!
    const str = el.querySelector<SVGSVGElement>('.ch__string')!
    const band = el.querySelector<HTMLElement>(".oband")!
    const bandImg = band.querySelector<HTMLElement>('img')!
    const sway = [...el.querySelectorAll<HTMLElement>('[data-sway]')].map((x) => ({ x, base: Number(x.dataset.sway) }))
    const spins = [...el.querySelectorAll<SVGElement>('[data-spin]')]
    const size = () => {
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
      const br = band.getBoundingClientRect()
      nav.classList.toggle('solid', y > innerHeight * 0.85 && !(br.top < 60 && br.bottom > 60))
      if (Math.abs(dy) > 2) nav.classList.toggle('hide', dy > 0 && y > innerHeight)
      if (!reduce) {
        vel += (dy - vel) * 0.12
        if (!phone()) {
          const p = Math.min(1, Math.max(0, (y - ch.offsetTop) / (ch.offsetHeight - innerHeight)))
          track.style.transform = `translateX(${-p * (track.scrollWidth - innerWidth)}px)`
        }
        const r = Math.max(-6, Math.min(6, vel * 0.18))
        sway.forEach((s) => (s.x.style.transform = `rotate(${s.base - r}deg)`))
        spins.forEach((s, i) => (s.style.transform = `rotate(${(i % 2 ? -1 : 1) * y * 0.12}deg)`))
        if (br.bottom > 0 && br.top < innerHeight) bandImg.style.transform = `translateY(${(br.top / innerHeight) * -8}%)`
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
    <div className="odd" ref={root}>
      <Seo
        title="AI courses, team training and automations, Sydney and online | Unfussy AI"
        description="AI training, team workshops and automation builds for small businesses without an IT team. Unfussy AI, based on Sydney's Northern Beaches."
        path="/"
        schema={[{ '@type': 'WebSite', name: 'Unfussy AI', url: 'https://unfussy.ai', inLanguage: 'en-AU' }, { '@type': 'FAQPage', mainEntity: HOME_FAQ.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })) }]}
      />

      <header className="odd-nav">
        <WipeLink to="/" className="odd-nav__logo" aria-label="Unfussy AI, home"><Mark table="#1A8A82" /><span>unfussy<em>.ai</em></span></WipeLink>
        <nav aria-label="Main"><ul>{NAV.map((n) => <li key={n.to}><WipeLink to={n.to}>{n.label}</WipeLink></li>)}</ul></nav>
        <a className="obtn obtn--red" href="#talk">Talk to us <b>→</b></a>
      </header>

      <section className="ohero">
        <img src="/images/ex/x-hero.webp" alt="" width="1800" height="1013" fetchPriority="high" />
        <div className="ohero__in">
          <h1 className="h"><span style={{ animationDelay: '.15s' }}>Two</span> <span style={{ animationDelay: '.27s' }}>chicks.</span>{' '}<br /><span style={{ animationDelay: '.45s' }}>Zero</span> <span style={{ animationDelay: '.57s' }}>fuss.</span>{' '}<span className="h1sub">AI courses, team training and automations. Sydney and online.</span></h1>
          <p>We teach you AI. We train your team. We build the automations that give you your time back.</p>
        </div>
        <Mark table="#1A8A82" className="ohero__mark" />
      </section>

      <div className="stage">
        <section className="ostate">
          <Ast style={{ left: '5%', bottom: '12%', width: 80, height: 80 }} />
          <h2 className="h rise">Give <I>the</I> fussy jobs <I>to</I> AI. Keep <I>the</I> work only <I>you</I> can do.</h2>
          <div className="divider rise"><Mark /></div>
          <p className="small rise">AI courses, team training and automation builds. Worldwide from Sydney's Northern Beaches.</p>
        </section>

        <section className="ch" id="what">
          <div className="ch__pin">
            <div className="ch__track">
              <svg className="ch__string" aria-hidden="true"><path /></svg>

              <div className="panel panel--intro">
                <h2 className="h">Four ways <I>we</I> help</h2>
                <p className="small">Most people start with a course. Some bring the whole team. Some just want it built.</p>
              </div>

              <article className="panel panel--ch">
                <div className="photos">
                  <Pol src="/images/class-avalon.webp" cap="01 · Hands-on courses" cls="pol--big" rot={-2} />
                  <Pol src="x-ch1.jpg" cap="Job done" cls="pol--small" rot={4} />
                  <div className="sticky hand" style={{ left: '-4%', top: '58%', transform: 'rotate(-5deg)' }}>bring a real job</div>
                  <Ast style={{ left: '62%', top: '66%' }} />
                </div>
                <div className="chtext">
                  <div className="kick">In person or online · From $49</div>
                  <h3><b>01</b>Hands-on<br />AI courses</h3>
                  <p className="read">Leave with a job off your plate, not a pile of notes. Bring a real task and walk out with it handled.</p>
                  <p className="small leave">Next up: {nextFor('Your First AI', now, 1)}</p>
                  <WipeLink className="more" to="/courses">See courses and dates <b>→</b></WipeLink>
                </div>
              </article>

              <article className="panel panel--ch">
                <div className="photos">
                  <Pol src="x-ch2.jpg" cap="02 · Your team" cls="pol--big" rot={2} style={{ left: '18%' }} />
                  <div className="sticky hand" style={{ left: '2%', top: '30%', transform: 'rotate(-6deg)' }}>we come to you</div>
                  <Pol src="x-ch1b.jpg" cap="Or online" cls="pol--small2" rot={-4} style={{ top: '44%' }} />
                </div>
                <div className="chtext">
                  <div className="kick">At your workplace or online</div>
                  <h3><b>02</b>AI training<br />for your team</h3>
                  <p className="read">We come to you, or run it online, and teach your people to put AI to work on the jobs they already do.</p>
                  <p className="small leave">Every team is different, so every quote is too</p>
                  <WipeLink className="more" to="/corporate">How team training runs <b>→</b></WipeLink>
                </div>
              </article>

              <article className="panel panel--ch">
                <div className="photos">
                  <Pol src="x-ch3b.jpg" cap="Built for you" cls="pol--small" rot={-5} style={{ left: '6%', top: 0, width: '28%' }} />
                  <Pol src="/images/dash-hub.webp" cls="pol--small2" rot={-3} style={{ left: '8%', top: '52%', width: '20%' }} />
                  <Pol src="x-ch3.jpg" cap="03 · Runs on its own" cls="pol--big" rot={2.5} style={{ left: '40%', width: '48%' }} />
                  <Ast style={{ left: '30%', top: '70%' }} />
                </div>
                <div className="chtext">
                  <div className="kick">Built in your own accounts</div>
                  <h3><b>03</b>Automations<br />and agents</h3>
                  <p className="read">The jobs you dread, running on their own. No IT team needed.</p>
                  <p className="small leave">Yours to keep</p>
                  <WipeLink className="more" to="/builds">See what we build <b>→</b></WipeLink>
                </div>
              </article>

              <article className="panel panel--ch">
                <div className="photos">
                  <Pol src="x-ch4.jpg" cap="04 · Coming soon" cls="pol--big" rot={-1.5} />
                  <Pol src="x-ch4b.jpg" cls="pol--small" rot={4} style={{ top: '22%' }} />
                  <div className="sticky hand" style={{ left: '-2%', top: '62%', transform: 'rotate(-5deg)' }}>keep getting better</div>
                </div>
                <div className="chtext">
                  <div className="kick">Coming soon</div>
                  <h3><b>04</b>The<br />membership</h3>
                  <p className="read">A home for small business owners who are short on time and want to keep getting better with AI.</p>
                  <WipeLink className="more" to="/membership">Join the wait list <b>→</b></WipeLink>
                </div>
              </article>

              <div className="panel panel--end">
                <h2 className="h">Not sure which one <I>of the</I> four is yours?</h2>
                <p className="small">Tick a few things that sound like your week and we'll point you to where we'd start.</p>
                <div><a className="obtn obtn--red obtn--first" href="#check">Take the two-minute check <b>→</b></a></div>
                <div className="sticky hand sticky--flow">I don't know what I need, help me!</div>
              </div>
            </div>
          </div>
        </section>

        <section className="how" id="about">
          <div>
            <div className="how__kick">Hey, we're Bel and Claudette <button className="how__pause" type="button" onClick={() => setPaused((p) => !p)}>{paused ? 'Play' : 'Pause'}</button></div>
            <div className="how__sub">We teach and build<Ast /></div>
            <div className="roll" aria-label={WORDS.join(', ')}>
              {[...WORDS[wi].toUpperCase()].map((c, i) => <span key={`${wi}-${i}`} aria-hidden="true" style={{ animationDelay: `${i * 45}ms` }}>{c}</span>)}
            </div>
            <p className="read">Two business owners who got chatting, and kept chatting, until it turned into Unfussy.</p>
            <WipeLink className="obtn obtn--first" to="/about">Our story <b>→</b></WipeLink>
          </div>
          <div className="collage rise">
            <div className="sheet">
              <dl>
                <dt>Behind the brief</dt><dd>Two business owners with years of real-world experience between us. We do the thinking and the checking, and AI does the heavy lifting.</dd>
                <dt>Claudette</dt><dd>From one-woman shows to running small teams, Claudette gets the daily grind and the juggle. She turns messy jobs into calm, simple systems, and built the ones Unfussy runs on.</dd>
                <dt>Bel</dt><dd>The curious one. Bel has spent years bringing AI into enterprise-level businesses and helping contact centres put AI to work in their customer conversations.</dd>
              </dl>
              <img src="/images/us-beach.webp" alt="Claudette and Bel on a deck above the water on Sydney's Northern Beaches" loading="lazy" />
              <Mark className="sheet__mark" />
            </div>
            <div className="card card--red">Worldwide <I>from</I> Sydney's Northern Beaches.<Mark table="#fff" /></div>
            <div className="card card--dark">Give <I>the</I> fussy jobs <I>to</I> AI. Keep <I>the</I> work only you can do.<Mark table="#CDEBE6" /></div>
          </div>
        </section>

        <section className="cases" id="builds">
          <div className="cases__l"><div>
            <h2 className="h rise">We've built <I>for</I> recruiters, health clinics, NDIS providers <I>and</I> travel businesses, always <I>in</I> their own accounts<Ast /></h2>
            <p className="rev rise">“Such an incredible coaching experience to take me from zero clues to zero stress. The automations in my business are life changing.”<small>Anna, Artist, <a href="https://share.google/oexcCBhwuDWcPRi2t" target="_blank" rel="noopener">on Google</a></small></p>
            {/* NOT YET APPROVED: this link's wording. */}
            <p className="rev__leave rise"><a href="https://g.page/r/CeiFsdKAp_-zEAE/review" target="_blank" rel="noopener">Been to a course? Leave us a review <b aria-hidden="true">→</b></a></p>
          </div></div>
          <div className="cases__r">
            {EXAMPLES.map((ex, i) => (
              <article className="case rise" key={ex.title}>
                <div className="case__ph"><img src={`/images/ex/x-case${i + 1}.jpg`} alt="" loading="lazy" /></div>
                <div className="case__t">
                  <h3>{ex.title}</h3>
                  <span className="tag">{ex.tag}</span>
                  <p className="read">{ex.text}</p>
                  <a className={`obtn obtn--first${i === 0 ? ' obtn--red' : ''}`} href="#talk">Ask about this one <b>→</b></a>
                </div>
                {i === 0 && <Ast />}
                {i === 1 && <div className="sticky hand">nothing paid till they sign</div>}
                {i === 3 && <div className="sticky hand">no retyping</div>}
              </article>
            ))}
          </div>
        </section>

        <section className="check" id="check">
          <h2 className="h rise">Tick what sounds familiar, <I>and</I> we'll show you where we'd start, before you talk <I>to</I> either <I>of</I> us.</h2>
          <Check now={now} />
        </section>

        <div className="oddp home-faq">
          <section className="ofaq">
            <h2 className="h rise">Good <I>questions</I></h2>
            <div className="ofaq__l">
              {HOME_FAQ.map((it) => (
                <details key={it.q} className="ofaq__q rise"><summary><h3>{it.q}</h3><span aria-hidden="true">+</span></summary><p className="read">{it.a}</p></details>
              ))}
            </div>
          </section>
        </div>

        <section className="oband">
          <img src="/images/ex/x-band.jpg" alt="" loading="lazy" />
          <div className="oband__in">
            <h2 className="h rise">Want <I>to</I> know what we could build <I>for</I> you?</h2>
            <p className="rise">We'll come back to you within 24 hours. We love our AI, but two real humans still need to check their calendars.</p>
            <a className="obtn obtn--red rise obtn--wide" href="#talk">Talk to us <b>→</b></a>
          </div>
          <Mark table="#1A8A82" className="oband__mark" />
        </section>

        <div id="talk" className="odd-talk"><PullUpAChair light /></div>

        <footer className="foot">
          <h2 className="big">
            <Ast style={{ left: '1%', top: '-14%' }} />
            <span>Let's</span> <span style={{ transitionDelay: '.12s' }}>talk</span>
            <Ast style={{ left: '58%', top: '-4%', width: '.5em', height: '.5em' }} />
            <figure className="ph"><img src="/images/us-selfie.webp" alt="Claudette and Bel" loading="lazy" /></figure>
          </h2>
          <div className="cols">
            <div>
              <h4>Start a chat</h4>
              <a className="mail" href="mailto:hello@unfussy.ai">hello@unfussy.ai</a>
              <a className="obtn obtn--first" href="#talk">Talk to us <b>→</b></a>
              <div className="odd-news"><Newsletter bare /></div>
            </div>
            <div><h4>Pages</h4><ul className="bigl"><li><WipeLink to="/">Home</WipeLink></li><li><WipeLink to="/about">About</WipeLink></li><li><WipeLink to="/courses">Courses</WipeLink></li><li><WipeLink to="/corporate">Training</WipeLink></li><li><WipeLink to="/builds">Builds</WipeLink></li></ul></div>
            <div><h4>Explore</h4><ul>
              <li><WipeLink to="/courses/your-first-ai">Your First AI</WipeLink></li>
              <li><WipeLink to="/courses/agents-and-automations">Agents &amp; Automations</WipeLink></li>
              <li><WipeLink to="/courses/put-ai-to-work">Put AI to Work</WipeLink></li>
              <li><WipeLink to="/courses/diy-pa">DIY PA</WipeLink></li>
              <li><WipeLink to="/membership">Membership</WipeLink></li>
              <li><a href="#check">Two-minute check</a></li>
              <li><WipeLink to="/calculator">Time calculator</WipeLink></li>
              <li><WipeLink to="/blog">Blog</WipeLink></li>
            </ul></div>
            <div><h4>Social</h4><ul>{SOCIAL.map((s) => <li key={s.label}><a href={s.href} rel="noopener">{s.label}</a></li>)}</ul></div>
            <div><h4>Based on</h4><div className="place">Sydney's Northern Beaches</div><div className="time">{clock || '--:--'} local time</div><div className="note">Worldwide from Sydney's Northern Beaches.</div></div>
          </div>
          <div className="legal"><Mark /><span>© 2026 Unfussy AI</span><nav><WipeLink to="/privacy">Privacy</WipeLink><WipeLink to="/booking-terms">Booking terms</WipeLink><a href="#top" onClick={(e) => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }) }}>Back to top ↑</a></nav></div>
        </footer>
      </div>
    </div>
  )
}
