import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { WipeLink } from './PageWipe'
import { LogoMark } from './Logo'
import { Newsletter } from './Layout'

/* The home page's pieces, shared by every inner page (28 December 2026, night). Claudette: inner pages are built
   only from her home page (her "odd" example), never from new patterns. Home.tsx keeps its own copy, untouched.
   Styles: src/styles/home-odd.css (.odd) and src/styles/odd-pages.css (.oddp, inner pages only). */

export const NAV = [
  { to: '/courses', label: 'Courses' }, { to: '/corporate', label: 'Training' }, { to: '/builds', label: 'Builds' },
  { to: '/membership', label: 'Membership' }, { to: '/blog', label: 'Blog' }, { to: '/about', label: 'About' },
]
export const SOCIAL = [
  { href: 'https://www.instagram.com/unfussy.ai/', label: 'Instagram' },
  { href: 'https://www.facebook.com/profile.php?id=1258531824000106', label: 'Facebook' },
  { href: 'https://www.linkedin.com/company/unfussy-ai', label: 'LinkedIn' },
  { href: 'https://www.youtube.com/@unfussyai', label: 'YouTube' },
  { href: 'https://www.tiktok.com/@unfussy.ai', label: 'TikTok' },
]

export function Mark({ table, className }: { table?: string; className?: string }) {
  return <span className={`odd-mark ${className || ''}`} style={table ? ({ '--sea': table } as CSSProperties) : undefined}><LogoMark /></span>
}
export function Ast({ style, className = '' }: { style?: CSSProperties; className?: string }) {
  return (
    <svg className={`odd-ast ${className}`} data-spin viewBox="0 0 100 100" style={style} aria-hidden="true">
      <path d="M50 50 L52 8 M50 50 L84 22 M50 50 L93 54 M50 50 L78 86 M50 50 L46 94 M50 50 L14 80 M50 50 L7 46 M50 50 L22 14" />
    </svg>
  )
}
export const I = ({ children }: { children: ReactNode }) => <span className="i">{children}</span>

// A heading from pages.json parts: the highlighted words become the slanted serif, the way the home page does it.
export function Words({ parts }: { parts: { hl: boolean; t: string }[] }) {
  return <>{parts.map((p, i) => <span key={i}>{p.hl ? <I>{p.t}</I> : p.t}{i < parts.length - 1 ? ' ' : ''}</span>)}</>
}

// Words that rise one at a time at the top of a page (CSS, so they paint before the script).
export function TopWords({ parts }: { parts: { hl: boolean; t: string }[] }) {
  let n = 0
  return <>{parts.map((p, i) => p.t.split(' ').map((w, j) => {
    const d = 0.1 + n++ * 0.1
    return <Fragment key={`${i}-${j}`}><span className="tw" style={{ animationDelay: `${d}s` }}>{p.hl ? <I>{w}</I> : w}</span>{' '}</Fragment>
  }))}</>
}

export function OBtn({ to, children, red, wide }: { to: string; children: ReactNode; red?: boolean; wide?: boolean }) {
  const cls = `obtn obtn--first${red ? ' obtn--red' : ''}${wide ? ' obtn--wide' : ''}`
  if (to.startsWith('/')) return <WipeLink to={to} className={cls}>{children} <b>→</b></WipeLink>
  const ext = to.startsWith('http')
  return <a className={cls} href={to} {...(ext ? { target: '_blank', rel: 'noopener' } : {})}>{children} <b>→</b></a>
}

// Top A, the statement: cream, centred, big narrow capitals, the logo divider, spinning asterisks.
export function TopA({ h1, line, children, hand, sub }: { h1: { hl: boolean; t: string }[]; line?: string; children?: ReactNode; hand?: string; sub?: string }) {
  return (
    <section className="ostate otop">
      <Ast style={{ left: '6%', bottom: '14%', width: 80, height: 80 }} />
      <Ast style={{ right: '8%', top: '24%', width: 46, height: 46 }} />
      <h1 className="h"><TopWords parts={h1} />{sub && <>{' '}<span className="h1sub">{sub}</span></>}</h1>
      <div className="divider tw-in"><Mark /></div>
      {line && <p className="otop__line tw-in">{line}</p>}
      {children && <div className="otop__more tw-in">{children}</div>}
      {hand && <div className="sticky hand otop__hand">{hand}</div>}
    </section>
  )
}

// Top B, a shorter photo: the home page top at about two thirds of a screen.
export function TopB({ h1, line, img, alt, children, sub }: { h1: { hl: boolean; t: string }[]; line?: string; img: string; alt: string; children?: ReactNode; sub?: string }) {
  return (
    <section className="ohero otopb">
      <img src={img} alt={alt} fetchPriority="high" />
      <div className="ohero__in">
        <h1 className="h"><TopWords parts={h1} />{sub && <>{' '}<span className="h1sub">{sub}</span></>}</h1>
        {line && <p>{line}</p>}
        {children && <div className="otopb__more">{children}</div>}
      </div>
    </section>
  )
}

function useSydneyClock() {
  const [clock, setClock] = useState('')
  useEffect(() => {
    const f = new Intl.DateTimeFormat('en-AU', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Australia/Sydney' })
    const tick = () => setClock(f.format(new Date()))
    tick()
    const t = setInterval(tick, 20000)
    return () => clearInterval(t)
  }, [])
  return clock
}

export function OddFoot({ talk = '/#talk' }: { talk?: string }) {
  const clock = useSydneyClock()
  return (
    <footer className="foot">
      <p className="big" aria-hidden="true">
        <Ast style={{ left: '1%', top: '-14%' }} />
        <span>Let's</span> <span style={{ transitionDelay: '.12s' }}>talk</span>
        <Ast style={{ left: '58%', top: '-4%', width: '.5em', height: '.5em' }} />
        <span className="ph"><img src="/images/us-selfie.webp" alt="" loading="lazy" /></span>
      </p>
      <div className="cols">
        <div>
          <p className="h4">Start a chat</p>
          <a className="mail" href="mailto:hello@unfussy.ai">hello@unfussy.ai</a>
          <OBtn to={talk}>Talk to us</OBtn>
          <div className="odd-news"><Newsletter bare /></div>
        </div>
        <div><p className="h4">Pages</p><ul className="bigl"><li><WipeLink to="/">Home</WipeLink></li><li><WipeLink to="/about">About</WipeLink></li><li><WipeLink to="/courses">Courses</WipeLink></li><li><WipeLink to="/corporate">Training</WipeLink></li><li><WipeLink to="/builds">Builds</WipeLink></li></ul></div>
        <div><p className="h4">Explore</p><ul>
          <li><WipeLink to="/courses/your-first-ai">Your First AI</WipeLink></li>
          <li><WipeLink to="/courses/agents-and-automations">Agents &amp; Automations</WipeLink></li>
          <li><WipeLink to="/courses/put-ai-to-work">Put AI to Work</WipeLink></li>
          <li><WipeLink to="/courses/diy-pa">DIY PA</WipeLink></li>
          <li><WipeLink to="/membership">Membership</WipeLink></li>
          <li><WipeLink to="/calculator">Time calculator</WipeLink></li>
          <li><WipeLink to="/blog">Blog</WipeLink></li>
        </ul></div>
        <div><p className="h4">Social</p><ul>{SOCIAL.map((s) => <li key={s.label}><a href={s.href} rel="noopener">{s.label}</a></li>)}</ul></div>
        <div><p className="h4">Based on</p><div className="place">Sydney's Northern Beaches</div><div className="time">{clock || '--:--'} local time</div><div className="note">Worldwide from Sydney's Northern Beaches.</div></div>
      </div>
      <div className="legal"><Mark /><span>© 2026 Unfussy AI</span><nav aria-label="Legal"><WipeLink to="/privacy">Privacy</WipeLink><WipeLink to="/booking-terms">Booking terms</WipeLink><a href="#top" onClick={(e) => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }) }}>Back to top ↑</a></nav></div>
    </footer>
  )
}

// The page frame: the home page menu, the page, the home page footer, and the home page's movement.
// photoTop: the menu starts see-through over a photo and turns solid once past it.
export function OddShell({ children, photoTop, talk, className = '', bare }: { children: ReactNode; photoTop?: boolean; talk?: string; className?: string; bare?: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  useEffect(() => {
    const el = root.current!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const phone = () => innerWidth <= 900
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target) } }), { threshold: 0.12 })
    el.querySelectorAll('.rise, .big').forEach((x) => io.observe(x))
    const nav = el.querySelector<HTMLElement>('.odd-nav')!
    const top = el.querySelector<HTMLElement>('.otopb')
    const ch = el.querySelector<HTMLElement>('.ch')
    const track = el.querySelector<HTMLElement>('.ch__track')
    const str = el.querySelector<SVGSVGElement>('.ch__string')
    const bands = [...el.querySelectorAll<HTMLElement>('.oband')]
    const sway = [...el.querySelectorAll<HTMLElement>('[data-sway]')].map((x) => ({ x, base: Number(x.dataset.sway) }))
    const spins = [...el.querySelectorAll<SVGElement>('[data-spin]')]
    const size = () => {
      if (!ch || !track || !str) return
      if (phone()) { ch.style.height = ''; return }
      ch.style.height = innerHeight + track.scrollWidth - innerWidth + 'px'
      const w = track.scrollWidth, y = innerHeight * 0.2 - 4
      str.setAttribute('width', String(w)); str.setAttribute('height', String(innerHeight))
      let d = `M0 ${y}`
      for (let x = 0; x < w; x += 600) d += ` Q ${x + 300} ${y + 26} ${x + 600} ${y}`
      str.querySelector('path')!.setAttribute('d', d)
    }
    let lastY = scrollY, vel = 0, raf = 0
    const frame = () => {
      const y = scrollY, dy = y - lastY
      const overBand = bands.some((b) => { const r = b.getBoundingClientRect(); return r.top < 60 && r.bottom > 60 })
      nav.classList.toggle('solid', (photoTop && top ? y > top.offsetHeight - 80 : true) && !overBand)
      if (Math.abs(dy) > 2) nav.classList.toggle('hide', dy > 0 && y > innerHeight * 0.6)
      if (!reduce) {
        vel += (dy - vel) * 0.12
        if (ch && track && !phone()) {
          const p = Math.min(1, Math.max(0, (y - ch.offsetTop) / (ch.offsetHeight - innerHeight)))
          track.style.transform = `translateX(${-p * (track.scrollWidth - innerWidth)}px)`
        }
        const r = Math.max(-6, Math.min(6, vel * 0.18))
        sway.forEach((s) => (s.x.style.transform = `rotate(${s.base - r}deg)`))
        spins.forEach((s, i) => (s.style.transform = `rotate(${(i % 2 ? -1 : 1) * y * 0.12}deg)`))
        bands.forEach((b) => { const br = b.getBoundingClientRect(); const img = b.querySelector<HTMLElement>(':scope > img'); if (img && br.bottom > 0 && br.top < innerHeight) img.style.transform = `translateY(${(br.top / innerHeight) * -8}%)` })
      }
      lastY = y
      raf = requestAnimationFrame(frame)
    }
    size(); frame()
    addEventListener('resize', size)
    const t = setTimeout(size, 600)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); clearTimeout(t); io.disconnect() }
  }, [pathname, photoTop])

  return (
    <div className={`odd oddp ${className}`} ref={root}>
      <header className={`odd-nav${photoTop ? '' : ' solid'}`}>
        <WipeLink to="/" className="odd-nav__logo" aria-label="Unfussy AI, home"><Mark table="#1A8A82" /><span>unfussy<em>.ai</em></span></WipeLink>
        {!bare && <nav aria-label="Main"><ul>{NAV.map((n) => <li key={n.to}><WipeLink to={n.to} aria-current={pathname === n.to || pathname.startsWith(n.to + '/') ? 'page' : undefined}>{n.label}</WipeLink></li>)}</ul></nav>}
        <OBtn to={talk ?? '/#talk'} red>{bare ? 'Ask us anything' : 'Talk to us'}</OBtn>
      </header>
      {children}
      {bare ? <footer className="foot foot--bare"><div className="legal"><Mark /><span>© 2026 Unfussy AI · <a href="mailto:hello@unfussy.ai">hello@unfussy.ai</a></span><nav aria-label="Legal"><WipeLink to="/">unfussy.ai</WipeLink><WipeLink to="/privacy">Privacy</WipeLink><WipeLink to="/booking-terms">Booking terms</WipeLink></nav></div></footer> : <OddFoot talk={talk} />}
    </div>
  )
}
