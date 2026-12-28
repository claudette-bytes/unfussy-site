import { Seo } from '../components/Seo'
import { Reveal } from '../components/Reveal'
import { WipeLink } from '../components/PageWipe'
import { HeroAsk } from '../components/HeroAsk'
import { CourseCalendar } from '../components/CourseCalendar'
import { Newsletter } from '../components/Layout'
import { LogoMark } from '../components/Logo'
import { Bobble } from '../components/Bobble'
import { POSTS } from './Blog'
import Calculator from '../components/Calculator'
import PullUpAChair from '../components/PullUpAChair'
import { useReducedMotion } from 'motion/react'
import type { MouseEvent } from 'react'

// Home page, rebuilt 28 December 2026 from Claudette's references, not from taste:
// - the 3 September 2026 plan (artifact "Unfussy Site Rebuild"): short screens, hero with a typing box and two buttons,
//   three doors that each open a real page, next dates, proof, a small who-we-are, latest notes;
// - Trusst: the typing box; Kaffeen: the logo used big as a picture; motion.dev: cards that bobble with pointer speed.
// White page with teal accents only. No handwriting font on this page. One Clay mark, the line under "fuss.".
// Styles: src/styles/home-q.css (root .hq). Words are from approved pages unless marked NOT YET APPROVED.
// NOT YET APPROVED: "Three ways we help", "What's on", "What you get back", "Who you'll be working with",
// "Latest notes", the door facts and links, the shortened bios, "Talk to us".

const DOORS = [
  { n: '01', to: '/courses', name: 'Hands-on AI courses', line: 'Leave with a job off your plate, not a pile of notes. Bring a real task and walk out with it handled.', fact: 'In person or online. From $49.', go: 'See courses and dates' },
  { n: '02', to: '/corporate', name: 'AI training for your team', line: 'We come to you, or run it online, and teach your people to put AI to work on the jobs they already do.', fact: 'Every team is different, so every quote is too.', go: 'How team training runs' },
  { n: '03', to: '/builds', name: 'Automations and agents', line: 'The jobs you dread, running on their own. No IT team needed.', fact: 'Built in your own accounts. Yours to keep.', go: 'See what we build' },
]

const WINS = [
  { big: 'Mornings back.', proof: 'Applications sorted before the inbox opens, LinkedIn answered in their own words, prep calls booked and follow-ups sent.', who: 'A recruitment agency build' },
  { big: 'Quotes in minutes, not hours.', proof: 'Quotes built from the NDIS price guide, service agreements signed on a phone and filed to Teams.', who: 'An NDIS provider build' },
  { big: 'Enquiry to deposit, on its own.', proof: 'New enquiries followed up, deposits and instalments chased on schedule, and bookings flowing through to Xero without retyping.', who: 'A travel business build' },
]

const fmt = (d: string) => new Date(d).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Home() {
  const reduce = useReducedMotion()
  const go = (e: MouseEvent, id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }
  return (
    <div className="hp hq">
      <Seo
        title="Unfussy AI | AI training and automation for small business, Sydney"
        description="AI training, team workshops and automation builds for small businesses without an IT team. Unfussy AI, based on Sydney's Northern Beaches."
        path="/"
        schema={[{ '@type': 'WebSite', name: 'Unfussy AI', url: 'https://unfussy.ai', inLanguage: 'en-AU' }]}
      />

      {/* 01 Hero. What we sell, the headline, two buttons. The logo drawn big, the two of them at the table with the typing box. */}
      <section className="hq-sec hq-hero" data-tint="var(--paper)">
        <div className="hp-wrap hq-hero__grid">
          <div>
            <Reveal now><p className="hq-what">AI courses, team training and automation builds for small business</p></Reveal>
            <Reveal now delay={0.05}><h1>Two chicks.<br />Zero <span className="hp-fuss">fuss.</span></h1></Reveal>
            <Reveal now delay={0.15}><p className="hq-sub">We teach you AI. We train your team. We build the automations that give you your time back.</p></Reveal>
            <Reveal now delay={0.25}>
              <div className="hq-actions">
                <a href="#next" className="hq-btn" onClick={(e) => go(e, 'next')}>See what's on</a>
                <a href="#pull-up-a-chair" className="hq-btn hq-btn--line" onClick={(e) => go(e, 'pull-up-a-chair')}>Talk to us</a>
              </div>
            </Reveal>
            <Reveal now delay={0.35}>
              <p className="hq-proof"><span className="hq-stars" aria-label="5 out of 5 stars">★★★★★</span> “Every single one was mind-blowing.” <small>Casey, Biznaga, on Google</small></p>
            </Reveal>
          </div>
          <div className="hq-table">
            <div className="hq-table__mark logo" aria-hidden="true"><LogoMark /></div>
            <Reveal now delay={0.5} className="hq-table__box"><HeroAsk /></Reveal>
          </div>
        </div>
      </section>

      {/* 02 Three doors, each opening its own page. */}
      <section className="hq-sec hq-doors" id="offer" data-tint="var(--paper)">
        <div className="hp-wrap">
          <Reveal><h2>Three ways we help</h2></Reveal>
          <div className="hq-doors__grid">
            {DOORS.map((d, i) => (
              <Reveal key={d.to} delay={i * 0.08}>
                <Bobble className="hq-door">
                  <WipeLink to={d.to} className="hq-door__link">
                    <span className="hq-num">{d.n}</span>
                    <h3>{d.name}</h3>
                    <p>{d.line}</p>
                    <p className="hq-fact">{d.fact}</p>
                    <span className="hq-door__go">{d.go}<span aria-hidden="true">→</span></span>
                  </WipeLink>
                </Bobble>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 What's on: pick a course, see what you get, then the day and the price. */}
      <section className="hq-sec" id="next" data-tint="var(--paper)">
        <div className="hp-wrap">
          <Reveal><h2>What's on</h2></Reveal>
          <CourseCalendar />
          <p className="hq-more"><WipeLink to="/courses" className="hp-link">See every course and date</WipeLink></p>
        </div>
      </section>

      {/* 04 Proof: what changed, from real builds, and what people said. */}
      <section className="hq-sec hq-proofs" data-tint="var(--paper)">
        <div className="hp-wrap">
          <Reveal><h2>What you get back</h2></Reveal>
          <ol className="hq-wins">
            {WINS.map((w, i) => (
              <Reveal key={w.big} delay={i * 0.08} className="hq-win">
                <li>
                  <p className="hq-win__big">{w.big}</p>
                  <p>{w.proof}</p>
                  <p className="hq-win__who">{w.who}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="hq-quotes">
            <Reveal className="hq-quote">
              <blockquote><p>“Such an incredible coaching experience to take me from zero clues to zero stress. The automations in my business are life changing.”</p></blockquote>
              <p className="hq-win__who">Anna, Artist, on Google</p>
            </Reveal>
            <Reveal delay={0.08} className="hq-quote">
              <blockquote><p>“Every single one was mind-blowing. I learnt so much, they were so practical and everything was explained so clearly.”</p></blockquote>
              <p className="hq-win__who">Casey, Biznaga, on Google</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05 The calculator, the one thing people play with. */}
      <Calculator />

      {/* 06 Who we are. Small, one photo, words from the approved About page. */}
      <section className="hq-sec hq-us" id="who" data-tint="var(--paper)">
        <div className="hp-wrap hq-us__grid">
          <Reveal><img src="/images/us-beach-500.webp" alt="Claudette and Bel on a deck above the water on Sydney's Northern Beaches" width={500} height={425} loading="lazy" /></Reveal>
          <Reveal delay={0.08}>
            <h2>Who you'll be working with</h2>
            <p>We're Bel and Claudette. Two business owners who got chatting over tea breaks, after swims in the rock pools and on the sidelines of kids' sport, until the chatting turned into Unfussy.</p>
            <p>Claudette knows small business operations from the inside. Bel has spent years bringing AI into enterprise-level businesses, and uses AI agents every day herself.</p>
            <p className="hq-more"><WipeLink to="/about" className="hp-link">Our story</WipeLink></p>
          </Reveal>
        </div>
      </section>

      {/* 07 Talk to us: the fill-in form, on white. */}
      <PullUpAChair light />

      {/* 08 Latest notes. */}
      <section className="hq-sec hq-notes" data-tint="var(--paper)">
        <div className="hp-wrap">
          <Reveal><h2>Latest notes</h2></Reveal>
          <ul className="hq-notes__list">
            {POSTS.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <li>
                  <WipeLink to={`/blog/${p.slug}`} className="hq-note">
                    <span className="hq-note__date">{fmt(p.date)}</span>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                  </WipeLink>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 09 Keep in touch. */}
      <section className="hq-sec hq-keep" id="keep-in-touch" data-tint="var(--paper)">
        <div className="hp-wrap hq-keep__grid">
          <Reveal><h2>Not ready for a chat? Stay in the loop.</h2></Reveal>
          <Reveal delay={0.08}><Newsletter bare /></Reveal>
        </div>
      </section>
    </div>
  )
}
