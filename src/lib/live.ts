import { useEffect, useState } from 'react'

// The time the site was built. The prerendered pages and the first render in the browser both use it,
// so they match; straight after that the browser switches to the real time (useNow).
declare const __BUILD_TIME__: number
export const BUILD_TIME: number = typeof __BUILD_TIME__ === 'number' ? __BUILD_TIME__ : Date.now()

export function useNow() {
  const [now, setNow] = useState(BUILD_TIME)
  useEffect(() => setNow(Date.now()), [])
  return now
}

type DateRowData = { price: string; note: string; href: string; end: string; earlyUntil?: string; fullPrice?: string }

// End of the early bird's last day, Sydney time (11:59pm AEDT is safe all year for these dates).
const earlyEnds = (day: string) => new Date(`${day}T23:59:59+11:00`).getTime()

// A date row as it stands right now: once the early bird has ended, the full price shows,
// the early bird line goes, and the Book link no longer fills in the expired code.
export function liveRow<R extends DateRowData>(r: R, now: number): R {
  if (!r.earlyUntil || !r.fullPrice || now <= earlyEnds(r.earlyUntil)) return r
  return { ...r, price: r.fullPrice, note: '', href: r.href.replace(/\?prefilled_promo_code=[^&]*$/, '') }
}

// Dates that have not finished yet.
export const notOver = (r: { end: string }, now: number) => new Date(r.end).getTime() > now
