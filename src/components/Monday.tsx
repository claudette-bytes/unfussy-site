import { useState } from 'react'

// The morning email our own Hub sends at 6am, laid out the way the real one is (src/daily-email.ts in unfussy-crm).
// Every name and number is test data (Claudette, 23 December 2026). Never put a real client here.
const APPROVE = ['Send Test Physio their quote, $1,234', 'Reply to Sample Plumbing about Thursday', 'Post tonight\'s reel']
const REST: { title: string; lines: string[] }[] = [
  { title: 'Today', lines: ['9.30am, call with Test Physio', '1pm, site visit at Sample Plumbing'] },
  { title: 'To do today', lines: ['Claudette, check the florist\'s test invoice', 'Bel, prep Thursday\'s team session'] },
  { title: 'Quotes out over a week', lines: ['Example Florist, $2,345, 9 days'] },
]

export function Monday() {
  const [done, setDone] = useState<number[]>([])
  const left = APPROVE.length - done.length
  return (
    <section className="pg-sec monday" data-tint="var(--paper)" data-bg="W">
      <div className="wrap monday__grid">
        <div className="monday__text">
          <h2>Our real Monday</h2>
          <p className="pg-para">This is the email our helpers send us at 6am. They read the inbox, check the calendar and draft the replies. We tap yes, and it goes.</p>
          <p className="monday__note">It's the layout we wake up to, with test names and numbers. Tap Approve and have a go.</p>
        </div>
        <div className="monday__mail">
          <div className="monday__top"><p><strong>Unfussy Hub</strong><span>6.00am</span></p><p className="monday__subject">Monday: {left} to approve, 2 meetings</p></div>
          <h3>To approve</h3>
          <ol className="monday__approve">
            {APPROVE.map((t, i) => {
              const ok = done.includes(i)
              return (
                <li key={t} className={ok ? 'is-done' : ''}>
                  <span>{t}</span>
                  <button type="button" disabled={ok} onClick={() => setDone([...done, i])} aria-label={ok ? `Approved, ${t}` : `Approve, ${t}`}>{ok ? 'Done' : 'Approve'}</button>
                </li>
              )
            })}
          </ol>
          {REST.map((s) => <div key={s.title}><h3>{s.title}</h3><ul>{s.lines.map((l) => <li key={l}>{l}</li>)}</ul></div>)}
          <p className="monday__end" aria-live="polite">{left === 0 ? 'All approved. Time for a coffee.' : ''}</p>
        </div>
      </div>
    </section>
  )
}
