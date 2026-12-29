import { Confetti } from './Confetti'
import { useId, useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { sendForm } from '../lib/forms'
import { Reveal } from './Reveal'
import { Hl } from './Hl'
import { Magnetic } from './Magnetic'
import { Bobble } from './Bobble'
import { Glows } from './Glows'
import { Contours } from './Contours'
import { MoveGradient } from './MoveGradient'

// Real builds from Unfussy's quotes and proposals, Sept and Oct 2026. No client names on the public site.
export const EXAMPLES = [
  {
    tag: 'Recruitment agency',
    title: 'Mornings back',
    text: 'Applications sorted before the inbox opens, LinkedIn answered in their own words, prep calls booked and follow-ups sent.',
  },
  {
    tag: 'Health clinic',
    title: 'No signature, no spend',
    text: 'Nothing gets set up and no software gets paid for until the contract is signed. A monthly check finds anyone who has gone quiet.',
  },
  {
    tag: 'NDIS provider',
    title: 'Quotes in minutes, not hours',
    text: 'Quotes built from the NDIS price guide, service agreements signed on a phone and filed to Teams, and staff compliance tracked from the expiry emails.',
  },
  {
    tag: 'Travel business',
    title: 'Enquiry to deposit, on its own',
    text: 'New enquiries followed up, deposits and instalments chased on schedule, and bookings flowing through to Xero without retyping.',
  },
]
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const TIMES = ['Morning', 'Afternoon']

function Toggle({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  const reduce = useReducedMotion()
  return (
    <motion.button
      type="button"
      className="chip"
      aria-pressed={on}
      onClick={onClick}
      whileTap={reduce ? undefined : { scale: 0.9 }}
      animate={reduce ? undefined : { scale: on ? [1, 1.1, 1] : 1 }}
      transition={{ type: 'spring', stiffness: 380, damping: 16 }}
    >
      {label}
    </motion.button>
  )
}

export default function PullUpAChair({ bg, light }: { bg?: boolean; light?: boolean }) {
  const reduce = useReducedMotion()
  const id = useId()
  const [days, setDays] = useState<string[]>([])
  const [times, setTimes] = useState<string[]>([])
  const [sent, setSent] = useState<string | null>(null)

  const flip = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

  const [state, setState] = useState<'idle' | 'sending' | 'failed'>('idle')
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    setState('sending')
    if (await sendForm('enquiry', { ...data, days, times })) setSent(String(data.name || '').split(' ')[0] || 'there')
    else setState('failed')
  }

  return (
    <section className="band chair has-glows" id="pull-up-a-chair" data-tint={light ? 'var(--paper)' : 'var(--sea)'}>
      {bg ? <><MoveGradient tone="light" /><Contours tone="sea" /></> : <Glows flip />}
      <div className="wrap">
        <Reveal>
          <h2>
            Want to know what we could <Hl clay>build for you</Hl>?
          </h2>
          <p className="chair__intro">Here is what a build can look like.</p>
        </Reveal>
        {/* 28 December 2026: the photo of the two of them lives here, small, beside the contact form (faces lower down, per the 3 September research). */}
        <Reveal className="chair__us">
          <figure><img src="/images/us-beach.webp" alt="Claudette and Bel on a deck above the water on Sydney's Northern Beaches" width={560} height={476} loading="lazy" /><figcaption className="hand">Claudette and Bel</figcaption></figure>
        </Reveal>

        {/* 28 December 2026: the four builds as one hairline list, titles only (the detail lives on the Builds page). */}
        <div className="examples">
          {EXAMPLES.map((ex, i) => (
            <Reveal key={ex.title} delay={i * 0.06}>
              <Bobble className={`example example--${i + 1}`}>
                <span className="example__tag">{ex.tag}</span>
                <h3>{ex.title}</h3>
              </Bobble>
            </Reveal>
          ))}
        </div>

        <Reveal pop tilt={1} className="chair__card">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="thanks"
                className="thanks"
                initial={reduce ? false : { opacity: 0, scale: 0.9, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 16 }}
              >
                <svg className="thanks__tick" viewBox="0 0 60 60" aria-hidden="true">
                  <motion.circle cx="30" cy="30" r="26" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
                  <motion.path d="M18 31 L26 39 L43 21" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.5 }} />
                </svg>
                <Confetti />
                <p className="hand thanks__hand">Thanks {sent}!</p>
                <p>We'll come back to you within 24 hours. We love our AI, but two real humans still need to check their calendars.</p>
              </motion.div>
            ) : (
              <motion.form key="form" className="chair__form" onSubmit={submit} exit={reduce ? undefined : { opacity: 0, y: -20 }}>
                {/* Fill-in-the-blank form. Wording NOT YET APPROVED by Claudette. */}
                <p className="mad">
                  Hi, I'm{' '}
                  <label className="sr-only" htmlFor={`${id}-name`}>Your name</label>
                  <input className="mad__in" id={`${id}-name`} name="name" autoComplete="name" required placeholder="your name" />
                  {' '}and my business{' '}
                  <label className="sr-only" htmlFor={`${id}-do`}>What does your business do?</label>
                  <input className="mad__in mad__in--long" id={`${id}-do`} name="business" required placeholder="does what, for who" />.
                </p>
                <p className="mad">
                  The job eating my week is{' '}
                  <label className="sr-only" htmlFor={`${id}-time`}>What's taking up your time?</label>
                  <input className="mad__in mad__in--long" id={`${id}-time`} name="timeTakers" placeholder="invoices, emails" />.
                  {' '}Right now I use{' '}
                  <label className="sr-only" htmlFor={`${id}-use`}>What do you use now?</label>
                  <input className="mad__in" id={`${id}-use`} name="tools" placeholder="Xero, Gmail" />.
                </p>
                <p className="mad">
                  A good time to chat is{' '}
                  <span className="mad__chips" role="group" aria-label="Which days suit you?">
                    {DAYS.map((d) => <Toggle key={d} label={d} on={days.includes(d)} onClick={() => flip(days, setDays, d)} />)}
                  </span>
                  {' '}in the{' '}
                  <span className="mad__chips" role="group" aria-label="Morning or afternoon?">
                    {TIMES.map((t) => <Toggle key={t} label={t.toLowerCase()} on={times.includes(t)} onClick={() => flip(times, setTimes, t)} />)}
                  </span>.
                </p>
                <p className="mad">
                  Email me at{' '}
                  <label className="sr-only" htmlFor={`${id}-email`}>Email</label>
                  <input className="mad__in mad__in--long" id={`${id}-email`} name="email" type="email" autoComplete="email" required placeholder="you@email.com" />
                  {' '}or call{' '}
                  <label className="sr-only" htmlFor={`${id}-phone`}>Phone</label>
                  <input className="mad__in" id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" placeholder="04" />.
                </p>

                <div className="chair__send">
                  <Magnetic>
                    <button type="submit" className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send it to us'}</button>
                  </Magnetic>
                  <p className="chair__promise">We'll come back to you within 24 hours. We love our AI, but two real humans still need to check their calendars.</p>
                </div>
                <input className="sr-only" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                {state === 'failed' && <p role="alert" className="chair__failed">That one got stuck on the way. Please email <a href="mailto:hello@unfussy.ai?subject=Enquiry">hello@unfussy.ai</a> and we'll pick it up from there.</p>}
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
