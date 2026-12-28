import { WipeLink } from './PageWipe'

// The mark is copied exactly from the current unfussy.ai. Do not redraw.
// 28 December 2026 (Claudette): it animates without changing its shape. The table draws in, the two of them
// sit down one after the other and nod, and they lean in on hover. Styles in global.css (.lm-*).
export function LogoMark({ tableColour = 'var(--sea)' }: { tableColour?: string }) {
  return (
    <svg viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="presentation" aria-hidden="true">
      <g className="lm-a"><circle className="lm-head" cx="15" cy="8.5" r="4.4" fill="currentColor" />
            <rect x="13.1" y="13.2" width="3.8" height="9.4" rx="1.8" fill="currentColor" /></g>
      <g className="lm-b"><circle className="lm-head" cx="33" cy="8.5" r="4.4" fill="currentColor" />
      <rect x="31.1" y="13.2" width="3.8" height="9.4" rx="1.8" fill="currentColor" /></g>
      <rect className="lm-table" x="5" y="23.6" width="38" height="3.6" rx="1.8" fill={tableColour} />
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
