import { Seo } from '../components/Seo'
import { Reveal } from '../components/Reveal'
import { Hl } from '../components/Hl'
import { WipeLink } from '../components/PageWipe'
import { HeroAsk } from '../components/HeroAsk'
import { CourseCalendar } from '../components/CourseCalendar'
import { MiniReview } from '../components/MiniReview'
import { REVIEWS } from '../components/Reviews'
import { Newsletter } from '../components/Layout'
import Calculator from '../components/Calculator'
import PullUpAChair, { EXAMPLES } from '../components/PullUpAChair'
import { useReducedMotion } from 'motion/react'
import type { MouseEvent } from 'react'

// The home page, rebuilt from an empty page on 28 December 2026 (Claudette: "do a full rebuild").
// Layout rules: src/styles/home-new.css (from the layout research). Root class is "hp", so none of the
// older home styles (all scoped to .home) reach it. Only approved words and parts were carried over.
// NOT YET APPROVED: "Courses and dates", the calendar step labels, the dashboard caption,
// "Not ready for a chat? Stay in the loop.", the review credits.
const DOORS = [
  // Product names and facts from the approved course, Training and Builds pages (pages.json). Layout NOT YET APPROVED.
  { id: 'courses', want: 'Hands-on AI courses', fact: 'In person or online. From $49.', to: 'See dates' },
  { id: 'teams', want: 'AI training for your team', fact: 'At your workplace or online.', to: 'How it runs' },
  { id: 'builds', want: 'Automations and agents', fact: 'Built around how you work. Yours to keep.', to: 'See builds' },
]

const WINS = [
  { big: 'Mornings back.', proof: 'Applications sorted before the inbox opens, LinkedIn answered in their own words, prep calls booked and follow-ups sent.', who: 'A recruitment agency build' },
  { big: 'From zero clues to zero stress.', proof: '“The automations in my business are life changing, especially the connectors help and social media dashboard.”', who: 'Anna, Artist, on Google' },
  { big: 'Quotes in minutes, not hours.', proof: 'Quotes built from the NDIS price guide, service agreements signed on a phone and filed to Teams.', who: 'An NDIS provider build' },
]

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
    <div className="hp">
      <Seo
        title="Unfussy AI | AI training and automation for small business, Sydney"
        description="AI training, team workshops and automation builds for small businesses without an IT team. Unfussy AI, based on Sydney's Northern Beaches."
        path="/"
        schema={[{ '@type': 'WebSite', name: 'Unfussy AI', url: 'https://unfussy.ai', inLanguage: 'en-AU' }]}
      />

      {/* 1. Opening: what it is, two ways in, and a demo of it working. */}
      <section className="hp-sec hp-hero" data-tint="var(--sea)">
        <div className="hp-wrap hp-hero__grid">
          <div>
            <Reveal now><p className="hp-what">AI courses, team training and automation builds for small business</p></Reveal>
            <Reveal now><h1>Two chicks.<br />Zero <span className="hp-fuss">fuss.</span></h1></Reveal>
            <Reveal now delay={0.15}>
              <p className="hp-lead hp-why">Get your evenings back.</p>
            </Reveal>
            <Reveal now delay={0.25}>
              <div className="hp-actions">
                <a href="#offer" className="hp-btn hp-btn--light" onClick={(e) => go(e, 'offer')}>See what we do</a>
                <a href="#pull-up-a-chair" className="hp-btn hp-btn--line" onClick={(e) => go(e, 'pull-up-a-chair')}>Talk to us</a>
              </div>
            </Reveal>
          </div>
          <Reveal now delay={0.3} className="hp-hero__demo"><HeroAsk />
              <Reveal now delay={0.35}>
                <p className="hp-proof"><span aria-label="5 out of 5 stars">★★★★★</span> “Every single one was mind-blowing.” <small>Casey, Biznaga, on Google</small></p>
              </Reveal>
          </Reveal>
        </div>
      </section>

      {/* What we sell, its own section straight after the top (Claudette, 28 December 2026). Heading NOT YET APPROVED. */}
      <section className="hp-sec hp-offer" id="offer" data-tint="var(--paper)">
        {/* The three ways in (Claudette, 28 December 2026: "I am interested in courses and it takes you to the courses area").
            Each door scrolls to its own section below. Door wording NOT YET APPROVED. */}
        <nav className="hp-wrap hp-doors" aria-label="What we do">
          <Reveal><h2 className="hp-offer__h">Three ways we help</h2></Reveal>
          {DOORS.map((d, i) => (
            <Reveal delay={i * 0.08} key={d.id}>
              <a className="hp-row" href={`#${d.id}`} onClick={(e) => go(e, d.id)}>
                <span className="hp-row__name"><span className="hp-row__want">{d.want}</span><span className="hp-row__fact">{d.fact}</span></span>
                <span className="hp-row__to">{d.to}<span className="hp-row__arrow" aria-hidden="true">↓</span></span>
              </a>
            </Reveal>
          ))}
        </nav>
      </section>

      {/* Who we are. Words from the approved About page (pages.json). */}
      <section className="hp-sec hp-us" id="who" data-tint="var(--paper)">
        <div className="hp-wrap hp-us__grid">
          <Reveal className="hp-us__photo">
            <img src="/images/us-beach.webp" alt="Claudette and Bel on a deck above the water on Sydney's Northern Beaches" width={1000} height={850} loading="lazy" />
            <span className="hand">Claudette and Bel</span>
          </Reveal>
          <div>
            <Reveal>
              <h2>Who you'll be working with</h2>
              <p className="hp-lead">We're Bel and Claudette. Two business owners who got chatting over tea breaks, after swims in the rock pools and on the sidelines of kids' sport, until the chatting turned into Unfussy.</p>
            </Reveal>
            <div className="hp-us__two">
              <Reveal className="hp-us__one">
                <h3>Claudette</h3>
                <p>Claudette's home ground is organisation, operations and small business. She has owned a few businesses of one to five people, so she knows the day to day grunt work from the inside.</p>
              </Reveal>
              <Reveal delay={0.08} className="hp-us__one">
                <h3>Bel</h3>
                <p>Bel brings the tech and customer experience know-how. She has spent years bringing AI into enterprise-level businesses, and she uses AI agents every day herself.</p>
              </Reveal>
            </div>
            <Reveal><p className="hp-us__where">We're based on Sydney's Northern Beaches and work with small businesses across Australia. <WipeLink to="/about" className="hp-link">Our story</WipeLink></p></Reveal>
          </div>
        </div>
      </section>

      {/* What changes, with the proof beside each outcome (28 December 2026, Claudette: "nothing about it sells").
          Outcomes and proof are approved words: the Builds examples (pages.json) and the two Google reviews.
          The heading is NOT YET APPROVED. */}
      <section className="hp-sec hp-wins" data-tint="var(--sea)">
        <div className="hp-wrap">
          <Reveal><h2>What you get back</h2></Reveal>
          <ol className="hp-wins__list">
            {WINS.map((w, i) => (
              <Reveal key={w.big} delay={i * 0.08} className="hp-win">
                <li>
                  <p className="hp-win__big">{w.big}</p>
                  <p className="hp-win__proof">{w.proof}</p>
                  <p className="hp-win__who">{w.who}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Courses: pick a course, see what you get, then the day and the price. */}
      <section className="hp-sec hp-courses" id="courses" data-tint="var(--paper)">
        <div className="hp-wrap">
          <Reveal><h2>Courses and <Hl>dates</Hl></h2></Reveal>
          <CourseCalendar />
          <div className="hp-after"><MiniReview /><WipeLink to="/courses" className="hp-link">See every course and date</WipeLink></div>
        </div>
      </section>

      {/* Team training. Words from the approved Training page (pages.json, corporate). */}
      <section className="hp-sec hp-teams" id="teams" data-tint="var(--sea)">
        <div className="hp-wrap">
          <div className="hp-split">
            <Reveal>
              <h2>AI training for <Hl>your team</Hl></h2>
              <p className="hp-lead">We come to you, or run it online, and teach your people to put AI to work on the jobs they already do.</p>
              <p className="hp-note">Most of the teams we train run without an IT department. We're the AI people they call.</p>
            </Reveal>
            <Reveal delay={0.1}>
              <img className="hp-photo" src="/images/class-avalon.webp" alt="Bel teaching a small class on their laptops at Avalon, the ocean through the windows" width={1200} height={900} loading="lazy" />
            </Reveal>
          </div>
          <div className="hp-formats">
            <Reveal className="hp-format">
              <span className="hp-num">01</span>
              <h3>Two sessions, a week apart</h3>
              <p>About two and a half hours each, with time between to try things on real work. Small groups of up to six, so everyone gets hands-on help. You finish with a written report on where AI can take more work off your team next.</p>
            </Reveal>
            <Reveal delay={0.08} className="hp-format">
              <span className="hp-num">02</span>
              <h3>A training day at your place</h3>
              <p>Your whole team in one room for a course run just for your business, built around your own work.</p>
            </Reveal>
            <Reveal delay={0.16} className="hp-format">
              <span className="hp-num">03</span>
              <h3>A monthly check-in, if you'd like one</h3>
              <p>It keeps the momentum going.</p>
            </Reveal>
          </div>
          <Reveal className="hp-example">
            <span className="label">A health clinic team</span>
            <p>They learned to draft replies in their own voice, so emails sound like them and take a fraction of the time.</p>
          </Reveal>
          <div className="hp-cta">
            <a href="#pull-up-a-chair" className="hp-btn" onClick={(e) => go(e, 'pull-up-a-chair')}>Tell us about your team</a>
            <WipeLink to="/corporate" className="hp-link">More about team training</WipeLink>
          </div>
        </div>
      </section>

      {/* Builds. Words from the approved Builds page (pages.json, builds) and the home Builds line. */}
      <section className="hp-sec hp-builds" id="builds" data-tint="var(--paper)">
        <div className="hp-wrap">
          <div className="hp-split hp-split--flip">
            <Reveal>
              <h2>Automations and agents, built for <Hl>your business</Hl></h2>
              <p className="hp-lead">The jobs you dread, running on their own. No IT team needed.</p>
              <p className="hp-note">Made around how your business already runs. It lives in your own accounts, and once it's paid for, you own it.</p>
            </Reveal>
            <Reveal delay={0.1}>
              <figure className="hp-shot">
                <img className="hp-photo" src="/images/dash-social.webp" alt="A social media dashboard we built: every channel's numbers on one screen, the week's posts below and posts waiting for a yes" width={1200} height={833} loading="lazy" />
                <figcaption className="hp-cap">One screen instead of six apps. Posts go out on their own, once she says yes.</figcaption>
              </figure>
            </Reveal>
          </div>
          <div className="hp-builds__list">
            {EXAMPLES.map((ex, i) => (
              <Reveal key={ex.title} delay={i * 0.06} className="hp-build">
                <span className="label">{ex.tag}</span>
                <h3>{ex.title}</h3>
                <p>{ex.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="hp-steps">
            <span className="label">How a build runs</span>
            <ol>
              <li><strong>We start with a chat.</strong> What's eating your week, and what you use now.</li>
              <li><strong>You get a price range, then a firm quote.</strong></li>
              <li><strong>We build it around how you already work.</strong></li>
              <li><strong>You test it with us.</strong> We adjust until it fits.</li>
              <li><strong>We train you and hand it over.</strong> Two weeks of questions are included.</li>
            </ol>
          </Reveal>
          <div className="hp-cta">
            <a href="#pull-up-a-chair" className="hp-btn" onClick={(e) => go(e, 'pull-up-a-chair')}>Tell us what's eating your week</a>
            <WipeLink to="/builds" className="hp-link">More about builds</WipeLink>
          </div>
        </div>
      </section>

      {/* 4. The whole point, one line on teal. */}
      <section className="hp-sec hp-statement" data-tint="var(--sea)">
        <div className="hp-wrap">
          <Reveal delay={0.1}><p className="hp-statement__line">Give the fussy jobs to AI. Keep the work only <span className="hp-fuss hp-fuss--late">you</span> can do.</p></Reveal>
        </div>
      </section>

      {/* 5. Proof: one lead review, one supporting. */}
      <section className="hp-sec" aria-labelledby="hp-rev" data-tint="var(--paper)">
        <div className="hp-wrap">
          <Reveal><h2 id="hp-rev">What people <Hl>say after</Hl></h2></Reveal>
          <div className="hp-reviews">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.1} className={`hp-review${i === 1 ? ' hp-review--lead' : ''}`}>
                <figure>
                  <span className="hp-stars" aria-label="5 out of 5 stars">★★★★★</span>
                  <blockquote><p>{r.quote}</p></blockquote>
                  <figcaption><strong>{r.name}</strong>, {r.what}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <p className="hp-cap">Both from our Google reviews.</p>
        </div>
      </section>

      {/* 6 and 7: the calculator and Pull up a chair, approved parts, restyled under .hp in home-new.css. */}
      <Calculator />
      <PullUpAChair bg />

      {/* 8. Keep in touch. */}
      <section className="hp-sec hp-keep" id="keep-in-touch" data-tint="var(--sea)">
        <div className="hp-wrap hp-keep__grid">
          <Reveal><h2>Not ready for a chat? Stay in the loop.</h2></Reveal>
          <Reveal delay={0.1}><Newsletter bare /></Reveal>
        </div>
      </section>
    </div>
  )
}
