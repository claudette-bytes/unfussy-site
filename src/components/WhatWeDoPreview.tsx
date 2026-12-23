import { Reveal } from './Reveal'
import { Bobble } from './Bobble'
import { WipeLink } from './PageWipe'
import { Contours } from './Contours'
import { MoveGradient } from './MoveGradient'
import { FlowLine } from './FlowLine'

// Mixed card sizes and the flow line. Card wording approved by Claudette 21 November 2026.
const BRANCHES = [
  { d: 'M33.3 0 V38 C33.3 70 16.7 62 16.7 100', end: 16.7, tone: 'sea' as const },
  { d: 'M33.3 38 C33.3 70 50 62 50 100', end: 50, tone: 'sea' as const },
  { d: 'M83.3 0 V100', end: 83.3, tone: 'sea' as const },
]

export default function WhatWeDoPreview() {
  return (
    <section className="band p-what has-glows" id="what-we-do" data-tint="var(--paper)">
      <MoveGradient tone="light" />
      <Contours tone="sea" />
      <div className="wrap">
        <Reveal>
          <h2>
            Learn it with us, or have it built for you
          </h2>
        </Reveal>

        <div className="p-flow">
          <Reveal className="p-card p-card--training">
            <div className="p-card__img"><img src="/images/room-wide.webp" alt="Guests at high tables with laptops, Bel teaching at the front of the room" /></div>
            <div className="p-card__body">
              <h3>Training</h3>
              <p>AI courses and team training in plain words. Bring a real job from your week and we'll show you how AI handles it.</p>
              <p className="shot__note">Bangalley Bar, Avalon Beach, 30 July 2026</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="p-card p-card--builds">
            <h3>Builds</h3>
            <p>We're the AI people for small businesses that run without an IT team.</p>
          </Reveal>

          <div className="p-flow__line">
            <FlowLine branches={BRANCHES} starts={[33.3, 83.3]} />
          </div>

          <Reveal className="p-offer">
            <Bobble className="p-offer__inner">
              <h3>Corporate and small group training</h3>
              <p>Training for your whole team, held where it suits you.</p>
              <WipeLink to="/corporate" className="p-link">Enquire</WipeLink>
            </Bobble>
          </Reveal>
          <Reveal delay={0.08} className="p-offer p-offer--sea">
            <Bobble className="p-offer__inner">
              <h3>Individual courses</h3>
              <p>Small classes, one topic at a time.</p>
              <WipeLink to="/courses" className="p-link">See the courses</WipeLink>
            </Bobble>
          </Reveal>
          <Reveal delay={0.16} className="p-offer">
            <Bobble className="p-offer__inner">
              <h3>Automations and agents</h3>
              <p>Every business is different, so every build is quoted to fit.</p>
              <WipeLink to="/builds" className="p-link">See builds</WipeLink>
            </Bobble>
          </Reveal>
        </div>

      </div>
    </section>
  )
}
