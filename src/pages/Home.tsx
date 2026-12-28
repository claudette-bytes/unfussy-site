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
import PullUpAChair from '../components/PullUpAChair'

// The home page, rebuilt from an empty page on 28 December 2026 (Claudette: "do a full rebuild").
// Layout rules: src/styles/home-new.css (from the layout research). Root class is "hp", so none of the
// older home styles (all scoped to .home) reach it. Only approved words and parts were carried over.
// NOT YET APPROVED: "Courses and dates", the calendar step labels, the dashboard caption,
// "Not ready for a chat? Stay in the loop.", the review credits.
export default function Home() {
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
            <Reveal now><h1>Two chicks.<br />Zero <span className="hp-fuss">fuss.</span></h1></Reveal>
            <Reveal now delay={0.15}>
              <p className="hp-lead">We teach you AI. We train your team. We build the automations that give you your time back.</p>
              <p className="hp-why">Get your evenings back.</p>
            </Reveal>
            <Reveal now delay={0.25}>
              <div className="hp-actions">
                <WipeLink to="/#pull-up-a-chair" className="hp-btn hp-btn--light">Pull up a chair</WipeLink>
                <WipeLink to="/courses" className="hp-btn hp-btn--line">See the courses</WipeLink>
              </div>
            </Reveal>
            <Reveal now delay={0.35}>
              <p className="hp-proof"><span aria-label="5 out of 5 stars">★★★★★</span> “Every single one was mind-blowing.” <small>Casey, Biznaga, on Google</small></p>
            </Reveal>
          </div>
          <Reveal now delay={0.3} className="hp-hero__demo"><HeroAsk /></Reveal>
        </div>
      </section>

      {/* 2. What we do: two things of equal weight, each shown with a picture. */}
      <section className="hp-sec" id="what-we-do" data-tint="var(--paper)">
        <div className="hp-wrap">
          <Reveal><h2>Learn it with us, or have it <Hl>built for you</Hl></h2></Reveal>
          <div className="hp-two">
            <Reveal className="hp-way">
              <img src="/images/class-avalon.webp" alt="Bel teaching a small class on their laptops at Avalon, the ocean through the windows" width={1200} height={900} loading="lazy" />
              <span className="hand">learn it</span>
              <h3>Training</h3>
              <p>Leave with a job off your plate, not a pile of notes. Bring a real task and walk out with it handled.</p>
              <p className="hp-links"><WipeLink to="/courses" className="hp-link">Individual courses</WipeLink><WipeLink to="/corporate" className="hp-link">Corporate and small group training</WipeLink></p>
            </Reveal>
            <Reveal delay={0.1} className="hp-way">
              <img src="/images/dash-social.webp" alt="A social media dashboard we built: every channel's numbers on one screen, the week's posts below and posts waiting for a yes" width={1200} height={833} loading="lazy" />
              <span className="hand">or hand it over</span>
              <h3>Builds</h3>
              <p>The jobs you dread, running on their own. No IT team needed.</p>
              <p className="hp-cap">One screen instead of six apps. Posts go out on their own, once she says yes.</p>
              <p className="hp-links"><WipeLink to="/builds" className="hp-link">Automations and agents</WipeLink></p>
            </Reveal>
          </div>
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

      {/* 4. The whole point, one line on teal. */}
      <section className="hp-sec hp-statement" data-tint="var(--sea)">
        <div className="hp-wrap">
          <Reveal><span className="hand">the whole point</span></Reveal>
          <Reveal delay={0.1}><p className="hp-statement__line">Give the <em>fussy jobs</em> to AI. Keep the work only <em>you</em> can do.</p></Reveal>
        </div>
      </section>

      {/* 5. Proof: one lead review, one supporting. */}
      <section className="hp-sec" aria-labelledby="hp-rev" data-tint="var(--paper)">
        <div className="hp-wrap">
          <Reveal><span className="hand">in their words</span><h2 id="hp-rev">What people <Hl>say after</Hl></h2></Reveal>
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
