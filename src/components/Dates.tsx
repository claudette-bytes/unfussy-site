import { Reveal } from './Reveal'
import { WipeLink } from './PageWipe'
import { DateRow, PAGES } from '../pages/SitePage'
import { useNow } from '../lib/live'
import { MiniReview } from './MiniReview'

// Upcoming dates across every course, soonest first, straight from the course pages' own dates.
export function upcoming(limit?: number, now = 0) {
  const rows = PAGES.flatMap((p) => {
    const d = p.sections.find((s) => s.type === 'dates')
    return d && d.type === 'dates' ? d.rows.map((r) => ({ r, course: d.course, link: `/${p.path}` })) : []
  })
    .filter((x) => new Date(x.r.end).getTime() > now)
    .sort((a, b) => a.r.start.localeCompare(b.r.start))
  return limit ? rows.slice(0, limit) : rows
}

export type DateFilter = { course?: string | null; mode?: 'all' | 'in' | 'online' }
const isOnline = (venue: string) => /online/i.test(venue)

export default function Dates({ limit = 5, title = 'Upcoming dates', filter }: { limit?: number; title?: string; filter?: DateFilter }) {
  const now = useNow()
  const rows = upcoming(filter ? 0 : limit, now)
    .filter((x) => !filter?.course || x.course === filter.course)
    .filter((x) => !filter?.mode || filter.mode === 'all' || (filter.mode === 'online') === isOnline(x.r.venue))
  return (
    <div className="dates" id="courses">
      <Reveal>
        <h3 className="courses__title">{title}</h3>
        <p className="pg-terms">Move to the next course any time. Full refund up to 72 hours before. <WipeLink to="/booking-terms">Booking terms</WipeLink></p>
      </Reveal>
      {/* Approved 30 December 2026: the empty line. */}
      {rows.length === 0 && <p className="pg-after">Nothing on that mix yet. Try the other option, or join the newsletter and hear first.</p>}
      <ol className="dates__list">
        {rows.map((x, i) => <DateRow key={x.course + x.r.date} r={x.r} course={x.course} link={x.link} i={i} />)}
      </ol>
      <MiniReview />
      {limit > 0 && (
        <Reveal>
          <p className="dates__more"><WipeLink to="/courses" className="btn btn--ghost">See every course and date</WipeLink></p>
        </Reveal>
      )}
    </div>
  )
}
