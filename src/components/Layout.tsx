import { Confetti } from './Confetti'
import { useEffect, useId, useState, type FormEvent } from 'react'
import { sendForm } from '../lib/forms'
import { Outlet, useLocation } from 'react-router-dom'
import { Logo, LogoMark } from './Logo'
import { WipeLink, WipeProvider } from './PageWipe'
import { ScrollTint } from './ScrollTint'
import { PageContours } from './PageContours'
import { Social } from './Social'
import { StickyBook } from './StickyBook'

const NAV = [
  { to: '/courses', label: 'Courses' },
  { to: '/corporate', label: 'Training' },
  { to: '/builds', label: 'Builds' },
  { to: '/membership', label: 'Membership' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
]

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open])

  return (
    <header className={`site-head${' site-head--pill'}`}>
      <div className="wrap site-head__row">
        <Logo />
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <WipeLink key={n.to} to={n.to} aria-current={pathname === n.to ? 'page' : undefined}>
              {n.label}
            </WipeLink>
          ))}
        </nav>
        <div className="head-actions">
          <WipeLink to="/#pull-up-a-chair" className="btn btn--small">Talk to us</WipeLink>
          <button className="menu-btn" aria-expanded={open} aria-controls="menu-panel" onClick={() => setOpen((o) => !o)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu-panel" className="menu-panel" aria-label="Main">
          <div className="wrap">
            {NAV.map((n) => (
              <WipeLink key={n.to} to={n.to} aria-current={pathname === n.to ? 'page' : undefined}>
                {n.label}
              </WipeLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}

// Newsletter sign-up, in the footer of every page. Wording approved 22 November 2026.
// It goes to the CRM, which is the consent record; the CRM's daily sync adds the person to the Brevo list.
export function Newsletter({ bare }: { bare?: boolean }) {
  const fid = useId()
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('sending')
    setState((await sendForm('subscribe', Object.fromEntries(new FormData(e.currentTarget)))) ? 'sent' : 'failed')
  }
  return (
    <div className="foot-news">
      {!bare && <h2>Join the newsletter</h2>}
      <p>Every 10 days or so, we send you the AI news that matters, in plain words. What changed, what it means for you, and a free prompt to try.</p>
      <p>Useful stuff only, and you can leave any time.</p>
      {state === 'sent' ? (
        <p role="status"><Confetti pieces={90} /><strong>You're in. Talk soon.</strong></p>
      ) : (
        <form onSubmit={send}>
          <label className="sr" htmlFor={fid}>Your email</label>
          <input id={fid} name="email" type="email" placeholder="Your email" autoComplete="email" required />
          <input className="sr" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Sign me up'}</button>
          {state === 'failed' && <p role="alert">That one got stuck on the way. Please email <a href="mailto:hello@unfussy.ai?subject=Newsletter">hello@unfussy.ai</a> and we'll add you.</p>}
        </form>
      )}
    </div>
  )
}

function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap foot-grid">
        <div className="foot-brand">
          {/* The two figures at the table, drawn big: the brand's own picture (Claudette chose A, 1 December 2026). */}
          <span className="foot-mark"><LogoMark /></span>
          <Logo />
        </div>
        <div>
          <Newsletter />
          <div className="foot-links">
            {NAV.map((n) => (
              <WipeLink key={n.to} to={n.to}>{n.label}</WipeLink>
            ))}
          </div>
          <div className="foot-meta">
            <a href="mailto:hello@unfussy.ai">hello@unfussy.ai</a>
            <WipeLink to="/privacy">Privacy</WipeLink>
            <WipeLink to="/booking-terms">Booking terms</WipeLink>
            <span>Based on Sydney's Northern Beaches, working with small businesses across Australia.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Scrolls to a section when the address has a hash, once the page has rendered.
function ScrollToHash() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60)
    return () => clearTimeout(t)
  }, [pathname, hash])
  return null
}

export default function Layout() {
  // Every page brings its own menu and footer now (28 December 2026, from Claudette's example). Only /preview keeps the old ones.
  const home = useLocation().pathname !== '/preview'
  return (
    <WipeProvider>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollToHash />
      <ScrollTint />
      <PageContours />
      {!home && <Header />}
      <main id="main">
        <Outlet />
      </main>
      {!home && <Social />}
      {!home && <Footer />}
      {!home && <StickyBook />}
    </WipeProvider>
  )
}
