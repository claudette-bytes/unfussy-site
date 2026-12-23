import { useState, type FormEvent } from 'react'
import { sendForm } from '../lib/forms'

// Skool wait list (Claudette, 18 December 2026: it opens Friday 22 January 2027).
// It sends through the newsletter route, so the CRM keeps the consent record and its note says
// the person joined from /membership, which is how the wait list is told apart.
// NOT YET APPROVED: every line in this form.
export function Waitlist({ id = 'waitlist' }: { id?: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('sending')
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setState((await sendForm('subscribe', { ...data, interest: 'Skool community wait list' })) ? 'sent' : 'failed')
  }
  if (state === 'sent') return <p className="waitlist__done" role="status"><strong>You're on the list. We'll tell you the day it opens.</strong></p>
  return (
    <form className="waitlist" onSubmit={send}>
      <label className="sr" htmlFor={`${id}-email`}>Your email</label>
      <input id={`${id}-email`} name="email" type="email" placeholder="Your email" autoComplete="email" required />
      <input className="sr" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Join the wait list'}</button>
      <p className="waitlist__small">You'll also get our newsletter, every 10 days or so. You can leave any time.</p>
      {state === 'failed' && <p role="alert">That one got stuck on the way. Please email <a href="mailto:hello@unfussy.ai?subject=Community%20wait%20list">hello@unfussy.ai</a> and we'll add you.</p>}
    </form>
  )
}
