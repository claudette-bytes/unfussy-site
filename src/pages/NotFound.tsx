import { Seo } from '../components/Seo'
import { OddShell, TopA } from '../components/Odd'
import { Next } from './OddPage'

// Shown for any address the site does not have. Approved 30 December 2026: the two lines of wording (22 November 2026).
export default function NotFound() {
  return (
    <OddShell className="oddp--404">
      <Seo title="Page not found | Unfussy AI" description="That page is not here. Try one of these instead." path="/404" noindex />
      <TopA h1={[{ hl: false, t: 'That page has' }, { hl: true, t: 'wandered off' }]} line="Here are some good places to go instead." />
      <Next path="404" />
    </OddShell>
  )
}
