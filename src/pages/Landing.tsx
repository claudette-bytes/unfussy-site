import { useParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import PullUpAChair from '../components/PullUpAChair'
import { OddShell, TopB, OBtn } from '../components/Odd'
import { PAGES } from './SitePage'
import { Section } from './OddPage'
import NotFound from './NotFound'

/* Landing pages for ads and links, 28 December 2026 (night). /go/<name>. One offer, one button, no menu to wander off
   through. Built from the matching page's approved wording in pages.json, so nothing new to approve except which
   pages exist. Kept out of search (noindex, not in the sitemap), because the full pages are the ones that should rank.
   Add one by adding a line to LANDINGS. */
export const LANDINGS: Record<string, { page: string; img: string; alt: string; keep: string[] }> = {
  'your-first-ai': { page: 'courses/your-first-ai', img: '/images/class-avalon.webp', alt: 'A class at Avalon Beach, laptops open around the table', keep: ['glance', 'band', 'dates', 'faq', 'closer'] },
  'agents-and-automations': { page: 'courses/agents-and-automations', img: '/images/ex/x-ch3.jpg', alt: '', keep: ['glance', 'steps', 'dates', 'faq', 'closer'] },
  'put-ai-to-work': { page: 'courses/put-ai-to-work', img: '/images/ex/x-ch2.jpg', alt: '', keep: ['glance', 'steps', 'dates', 'faq', 'closer'] },
  'diy-pa': { page: 'courses/diy-pa', img: '/images/ex/x-ch3b.jpg', alt: '', keep: ['glance', 'band', 'dates', 'faq', 'closer'] },
  'team-training': { page: 'corporate', img: '/images/ex/x-ch2.jpg', alt: 'A small team working together around a table', keep: ['band', 'rows', 'prose', 'faq', 'closer'] },
  'builds': { page: 'builds', img: '/images/ex/x-ch2b.jpg', alt: '', keep: ['band', 'steps', 'rows', 'faq', 'closer'] },
}

export default function Landing({ slug: fixed }: { slug?: string }) {
  const params = useParams()
  const slug = fixed ?? params.slug ?? ''
  const l = LANDINGS[slug]
  const p = l && PAGES.find((x) => x.path === l.page)
  if (!l || !p) return <NotFound />
  const hero = p.sections.find((s) => s.type === 'hero')!
  if (hero.type !== 'hero') return null
  const chair = hero.href === '#chair'
  const to = chair ? '#talk' : '#dates'
  return (
    <OddShell bare photoTop talk={chair ? '#talk' : 'mailto:hello@unfussy.ai'} className="oddp--landing">
      <Seo title={p.title} description={p.description} path={`go/${slug}`} noindex />
      <TopB h1={hero.h1} line={hero.statement} img={l.img} alt={l.alt}>
        {hero.price && <p className="otop__facts">{hero.price}</p>}
        <div className="otop__cta"><OBtn to={to} red>{hero.cta}</OBtn></div>
      </TopB>
      {p.sections.filter((s) => l.keep.includes(s.type) && !(s.type === 'rows' && s.items.some((x) => !x.h))).map((s, i) => <Section key={i} s={s} p={p} />)}
      {chair && <div id="talk" className="odd-talk"><PullUpAChair light /></div>}
    </OddShell>
  )
}
