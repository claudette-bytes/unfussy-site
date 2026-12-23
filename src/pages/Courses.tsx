import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Seo, SITE } from '../components/Seo'
import { Reveal } from '../components/Reveal'
import { WipeLink } from '../components/PageWipe'
import Dates from '../components/Dates'
import { Staircase } from '../components/Devices'
import { courses } from '../data/courses'
import { Rise, Cta, Shot, WhereNext, usePageTone } from './SitePage'

// The courses page: a little picker that points you to the right course, the four courses, then every date.
// NOT YET APPROVED by Claudette: the heading, the picker questions and the page description are new (22 November 2026).
// The course names and their one-liners are her approved wording.
const QUESTIONS = [
  { q: 'Where are you with AI right now?', a: [['Brand new, or tried it once', 'your-first-ai'], ['I use it most weeks', 'agents-and-automations'], ['I want a whole day to set it all up', 'put-ai-to-work'], ['I just want a PA', 'diy-pa']] as [string, string][] },
]
const TITLE = 'AI courses for beginners and small business | Unfussy AI, Sydney and online'
const DESC = 'Four AI courses from Unfussy AI: Your First AI, Agents & Automations, Put AI to Work and DIY PA. In person in Sydney and Cairns, and online, from $49.'

export default function Courses() {
  usePageTone('courses')
  const [pick, setPick] = useState<string | null>(null)
  const [mode, setMode] = useState<'all' | 'in' | 'online'>('all')
  const chosen = courses.find((c) => c.slug === pick)
  return (
    <div className="pg">
      <Seo title={TITLE} description={DESC} path="courses" schema={[{ '@type': 'ItemList', name: 'Unfussy AI courses', itemListElement: courses.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.title, url: `${SITE}/courses/${c.slug}` })) }]} />
      <section className="pg-sec pg-hero" data-tint="var(--paper)" data-bg="W">
        
        <div className="wrap pg-hero__grid">
          <div className="pg-hero__text">
            <h1 className="pg-h1"><Rise now parts={[{ hl: false, t: 'Pick your' }, { hl: true, t: 'course' }]} delay={0.1} /></h1>
            <Reveal now delay={0.2}><p className="pg-statement">Four courses, in person in Sydney and Cairns, and online. One question finds yours.</p></Reveal>
          </div>
          <div className="pg-hero__side">
            <Reveal now delay={0.2} className="pg-chat-wrap">
              <div className="pg-chat pg-picker">
                <p className="pg-chat__ask">{QUESTIONS[0].q}</p>
                <div className="pg-picker__opts">
                  {QUESTIONS[0].a.map(([label, slug]) => (
                    <button key={slug} type="button" className={`pg-chip${pick === slug ? '' : ' pg-chip--ghost'}`} aria-pressed={pick === slug} onClick={() => setPick(slug)}>{label}</button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  {chosen && (
                    <motion.div key={chosen.slug} className="pg-chat__reply pg-picker__result" initial={{ opacity: 0, y: 14, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 18 }}>
                      <strong>{chosen.title}</strong>
                      <span>{chosen.blurb}</span>
                      <Cta label={`See ${chosen.title}`} href={`/courses/${chosen.slug}`} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      {/* The staircase: each course a step. Your answer above lights your step and filters the dates below. */}
      <section className="pg-sec dev-stairs-sec" data-tint="var(--paper)" data-bg="W">
        <div className="wrap">
          <Staircase courses={courses} pick={pick} onPick={(s) => setPick(pick === s ? null : s)} />
          {chosen && <p className="dev-stairs__go"><WipeLink to={`/courses/${chosen.slug}`} className="btn">All about {chosen.title}</WipeLink></p>}
        </div>
      </section>
      <div className="wrap"><Shot className="shot--wide shot--ocean" src="room-ocean" w={1600} h={984} alt="Guests by the glass doors with the surf rolling in behind them" note="The view from our Avalon courses, Bangalley Bar" /></div>
      <section className="pg-sec pg-dates" data-tint="var(--paper)" data-bg="W" id="dates">
        <div className="wrap">
          {/* NOT YET APPROVED: the filter labels and the empty line. */}
          <div className="dev-filter" role="group" aria-label="Show dates for">
            <button type="button" className={`pg-chip${pick ? ' pg-chip--ghost' : ''}`} aria-pressed={!pick} onClick={() => setPick(null)}>Every course</button>
            {courses.map((c) => <button key={c.slug} type="button" className={`pg-chip${pick === c.slug ? '' : ' pg-chip--ghost'}`} aria-pressed={pick === c.slug} onClick={() => setPick(c.slug)}>{c.title}</button>)}
          </div>
          <div className="dev-filter dev-filter--mode" role="group" aria-label="In person or online">
            {(['all', 'in', 'online'] as const).map((m) => <button key={m} type="button" className={`pg-chip${mode === m ? '' : ' pg-chip--ghost'}`} aria-pressed={mode === m} onClick={() => setMode(m)}>{m === 'all' ? 'In person and online' : m === 'in' ? 'In person' : 'Online'}</button>)}
          </div>
          <Dates limit={0} title={chosen ? `${chosen.title} dates` : 'Every date, soonest first'} filter={{ course: chosen?.title ?? null, mode }} />
        </div>
      </section>
      <WhereNext path="courses" />
    </div>
  )
}
