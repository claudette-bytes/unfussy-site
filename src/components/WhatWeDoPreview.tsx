import { Reveal } from './Reveal'
import { WipeLink } from './PageWipe'
import { CourseCalendar } from './CourseCalendar'
import { MiniReview } from './MiniReview'
import { Hl } from './Hl'

// What we do, 28 December 2026 (second pass): Training leads with a real class photo, Builds sits beside it
// with a real dashboard we built (client name, initials and post titles removed, numbers rounded).
// The pinned branching line was removed: Claudette said it served no purpose. The links sit under each side instead.
// Training and Builds lines approved 28 December 2026 (outcome first). NOT YET APPROVED: the dashboard caption.
export default function WhatWeDoPreview() {
  return (
    <section className="band p-what" id="what-we-do" data-tint="var(--paper)">
      <div className="wrap">
        <Reveal>
          <h2>Learn it with us, or have it <Hl>built for you</Hl></h2>
        </Reveal>

        <div className="what2">
          <Reveal className="what2__lead">
            <figure className="what2__img"><img src="/images/class-avalon.webp" alt="Bel teaching a small class on their laptops at Avalon, the ocean through the windows" width={1200} height={900} loading="lazy" /></figure>
            <div className="what2__body">
              <span className="hand">learn it</span>
              <h3>Training</h3>
              <p>Leave with a job off your plate, not a pile of notes. Bring a real task and walk out with it handled.</p>
              <p className="what2__links"><WipeLink to="/courses" className="p-link">Individual courses</WipeLink> <WipeLink to="/corporate" className="p-link">Corporate and small group training</WipeLink></p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="what2__side">
            <span className="hand">or hand it over</span>
            <h3>Builds</h3>
            <p>The jobs you dread, running on their own. No IT team needed.</p>
            <figure className="what2__shot">
              <img src="/images/dash-social.webp" alt="A social media dashboard we built: every channel's numbers on one screen, the week's posts below and posts waiting for a yes" width={1200} height={833} loading="lazy" />
              <figcaption>One screen instead of six apps. Posts go out on their own, once she says yes.</figcaption>
            </figure>
            <p className="what2__links"><WipeLink to="/builds" className="p-link">Automations and agents</WipeLink></p>
          </Reveal>
        </div>

        {/* 28 December 2026: the dates as a calendar you flick through (Claudette). Heading NOT YET APPROVED. */}
        <div className="cal-wrap" id="courses">
          <Reveal><h2 className="cal-wrap__h">Courses and <Hl>dates</Hl></h2></Reveal>
          <CourseCalendar />
          <MiniReview />
          <p className="dates__more"><WipeLink to="/courses" className="btn btn--ghost">See every course and date</WipeLink></p>
        </div>
      </div>
    </section>
  )
}
