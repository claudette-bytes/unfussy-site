import { useEffect, useState } from 'react'
import { upcoming } from './Dates'
import { useNow, liveRow } from '../lib/live'
import { WipeLink } from './PageWipe'

// A Book bar stuck to the bottom of the screen on phones, with the next date and price in full
// (research, 28 December 2026). Shows once you scroll past the top, hides at the footer.
export function StickyBook() {
  const now = useNow()
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => {
      const foot = document.querySelector('.site-foot')
      const nearFoot = foot ? foot.getBoundingClientRect().top < window.innerHeight : false
      setShow(window.scrollY > 520 && !nearFoot)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  // The next date people can actually book (a wait list row is skipped).
  const next = upcoming(0, now).find((x) => x.r.cta === 'Book')
  if (!next) return null
  const r = liveRow(next.r, now)
  return (
    <div className={`stickybook${show ? ' is-on' : ''}`} aria-hidden={!show}>
      <WipeLink to={next.link} className="stickybook__info" tabIndex={show ? 0 : -1}>
        <strong>{next.course}</strong>
        <span>{r.date} · {r.price}</span>
      </WipeLink>
      <a className="btn btn--small" href={r.href} tabIndex={show ? 0 : -1}>{r.cta}</a>
    </div>
  )
}
