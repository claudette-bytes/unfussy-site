import { WipeLink } from './PageWipe'

// The mark is copied exactly from the current unfussy.ai. Do not redraw.
export function LogoMark({ tableColour = 'var(--sea)' }: { tableColour?: string }) {
  return (
    <svg viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="presentation" aria-hidden="true">
      <circle cx="15" cy="8.5" r="4.4" fill="currentColor" />
      <circle cx="33" cy="8.5" r="4.4" fill="currentColor" />
      <rect x="13.1" y="13.2" width="3.8" height="9.4" rx="1.8" fill="currentColor" />
      <rect x="31.1" y="13.2" width="3.8" height="9.4" rx="1.8" fill="currentColor" />
      <rect x="5" y="23.6" width="38" height="3.6" rx="1.8" fill={tableColour} />
    </svg>
  )
}

export function Logo() {
  return (
    <WipeLink to="/" className="logo" aria-label="Unfussy AI, home">
      <LogoMark />
      <span className="logo__word">unfussy<span>.ai</span></span>
    </WipeLink>
  )
}
