import { createContext, useCallback, useContext, useRef, type ReactNode, type AnchorHTMLAttributes } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { animate, useReducedMotion } from 'motion/react'
import { LogoMark } from './Logo'

type Go = (to: string) => void
const WipeContext = createContext<Go>(() => {})

const EASE = [0.76, 0, 0.24, 1] as const

// A full-colour panel wipes across, the route changes behind it, then it wipes away.
// Built with CSS clip-path and Motion. Reduced motion changes the page directly.
export function WipeProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const reduce = useReducedMotion()
  const panel = useRef<HTMLDivElement>(null)
  const busy = useRef(false)

  const go = useCallback<Go>(
    async (to) => {
      const target = to.split('#')[0] || location.pathname
      const el = panel.current
      if (busy.current) return
      if (reduce || !el || target === location.pathname) {
        navigate(to)
        if (!to.includes('#')) window.scrollTo({ top: 0, behavior: 'instant' })
        return
      }
      busy.current = true
      await animate(el, { clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'] }, { duration: 0.5, ease: EASE })
      navigate(to)
      window.scrollTo({ top: 0, behavior: 'instant' })
      await new Promise((r) => setTimeout(r, 120))
      await animate(el, { clipPath: ['inset(0 0% 0 0)', 'inset(0 0% 0 100%)'] }, { duration: 0.5, ease: EASE })
      el.style.clipPath = 'inset(0 100% 0 0)'
      busy.current = false
    },
    [navigate, location.pathname, reduce],
  )

  return (
    <WipeContext.Provider value={go}>
      {children}
      <div ref={panel} className="wipe" aria-hidden="true">
        <LogoMark tableColour="var(--clay)" />
      </div>
    </WipeContext.Provider>
  )
}

export function WipeLink({ to, children, onClick, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const go = useContext(WipeContext)
  return (
    <Link
      to={to}
      {...rest}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        go(to)
      }}
    >
      {children}
    </Link>
  )
}
