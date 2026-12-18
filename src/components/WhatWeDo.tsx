import { useRef, type RefObject } from 'react'
import { motion, useReducedMotion, useScroll } from 'motion/react'
import { Reveal } from './Reveal'
import { Bobble } from './Bobble'
import { WipeLink } from './PageWipe'
import { courses } from '../data/courses'
import { Hl } from './Hl'
import { Glows } from './Glows'
import { ImageWipe } from './ImageWipe'

// A line that draws itself as the section scrolls into view.
function Line({ paths, className }: { paths: string[]; className: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref as unknown as RefObject<HTMLElement>, offset: ['start 92%', 'start 55%'] })
  const pathLength = reduce ? 1 : scrollYProgress
  return (
    <svg ref={ref} className={className} viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
      {paths.map((d) => (
        <motion.path key={d} d={d} style={{ pathLength }} />
      ))}
    </svg>
  )
}

// Branches on wide screens, a single stem when the cards stack.
function Connector({ paths, clay }: { paths: string[]; clay?: boolean }) {
  const c = clay ? ' flow__line--clay' : ''
  return (
    <>
      <Line paths={paths} className={`flow__line flow__line--branch${c}`} />
      <Line paths={['M50 0 V40']} className={`flow__line flow__line--stem${c}`} />
    </>
  )
}

function Node({ title, text, to, cta, tilt = -3 }: { title: string; text: string; to: string; cta: string; tilt?: number }) {
  return (
    <Reveal pop tilt={tilt}>
      <Bobble className="node">
        <h3>{title}</h3>
        <p>{text}</p>
        <WipeLink to={to} className="btn btn--ghost btn--small">{cta}</WipeLink>
      </Bobble>
    </Reveal>
  )
}

export default function WhatWeDo() {
  return (
    <section className="band has-glows" id="what-we-do" data-tint="var(--paper)">
      <Glows flip />
      <div className="wrap">
        <Reveal>
          <p className="label">What we do</p>
          <h2>
            Learn it with us, or have it <Hl>built for you</Hl>
          </h2>
        </Reveal>

        <div className="flow">
          <div className="flow__col">
            <Reveal pop>
              <div className="flow__card flow__card--sea">
                <ImageWipe src="/images/training-f.webp" alt="Claudette teaching a room of people on their laptops" tone="clay" className="flow__img" />
                <span className="hand">learn it</span>
                <h3>Training</h3>
                <p>Courses and sessions that have you using Claude on your own work by the end of the day.</p>
              </div>
            </Reveal>
            <Connector paths={['M50 0 V12 C50 22 25 18 25 40', 'M50 12 C50 22 75 18 75 40']} />
            <div className="flow__nodes flow__nodes--two">
              <Node
                title="Corporate and small group training"
                text="Training for your whole team, held where it suits you."
                to="/corporate"
                cta="Enquire"
              />
              <Node
                title="Individual courses"
                text="Small classes, one topic at a time."
                to="/#courses"
                cta="See the courses"
                tilt={3}
              />
            </div>
          </div>

          <div className="flow__col">
            <Reveal pop>
              <div className="flow__card flow__card--ink">
                <ImageWipe src="/images/automation-e.webp" alt="Relaxing with a cup of tea while the laptop does the work" tone="sea" className="flow__img" />
                <span className="hand">or hand it over</span>
                <h3>Builds</h3>
                <p>Automations and agents made around how your business already runs.</p>
              </div>
            </Reveal>
            <Connector paths={['M50 0 V40']} clay />
            <div className="flow__nodes">
              <Node
                title="Automations and agents"
                text="Every business is different, so every build is quoted to fit."
                to="/builds"
                cta="See builds"
              />
            </div>
          </div>
        </div>

        <div className="courses" id="courses">
          <Reveal>
            <h3 className="courses__title">Individual courses</h3>
          </Reveal>
          <div className="courses__grid">
            {courses.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.1} pop tilt={i % 2 ? 4 : -4}>
                <Bobble className={`course course--${i + 1}`}>
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{c.title}</h3>
                  <p>{c.blurb}</p>
                  <div className="course__facts">
                    {c.facts.map((f) => (
                      <span className="pill" key={f}>{f}</span>
                    ))}
                  </div>
                  <WipeLink to={`/courses/${c.slug}`} className="btn btn--small">Learn more</WipeLink>
                </Bobble>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
