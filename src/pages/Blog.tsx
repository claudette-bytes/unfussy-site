import { useParams } from 'react-router-dom'
import { Seo, SITE } from '../components/Seo'
import { Reveal } from '../components/Reveal'
import { Bobble } from '../components/Bobble'
import { WipeLink } from '../components/PageWipe'
import { Rise, WhereNext, usePageTone } from './SitePage'
import NotFound from './NotFound'
import fatigue from '../content/blog/ai-fatigue.md?raw'
import meetings from '../content/blog/claude-meetings.md?raw'

// Blog articles live as Markdown files in src/content/blog. To add one: drop the file in, import it here,
// and add a line to POSTS. Paragraphs and "## " headings are all the Markdown the articles use.
export type Post = { slug: string; title: string; date: string; description: string; by: string; body: string }
export const POSTS: Post[] = [
  { slug: 'claude-meetings', title: 'We invited Claude to our meeting and got the silent treatment', date: '2026-11-21', by: 'Bel and Claudette', description: 'Claude Meetings is new and clever, and it has a habit worth knowing about before you put it in front of a client.', body: meetings },
  { slug: 'ai-fatigue', title: 'AI fatigue is real, and holding back is the sane response. Here is where to start anyway.', date: '2026-10-07', by: 'Claudette', description: 'If AI has felt like a lot lately, you are in good company. Why the overwhelm makes sense, and one small place to start.', body: fatigue },
]
const nice = (d: string) => new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Australia/Sydney' }).format(new Date(`${d}T12:00:00+11:00`))

export function BlogList() {
  usePageTone('blog')
  return (
    <div className="pg">
      <Seo title="Blog | Plain-word notes on AI for small business | Unfussy AI" description="Plain-word articles on using AI in a small business, from Bel and Claudette at Unfussy AI on Sydney's Northern Beaches." path="blog" schema={[{ '@type': 'Blog', name: 'Unfussy AI blog', url: `${SITE}/blog`, blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE}/blog/${p.slug}`, datePublished: p.date })) }]} />
      <section className="pg-sec pg-hero pg-hero--short" data-tint="var(--paper)" data-bg="W">
        <div className="hero__wash hero__wash--sea" aria-hidden="true" />
        <div className="wrap">
          <h1 className="pg-h1"><Rise now parts={[{ hl: false, t: 'The' }, { hl: true, t: 'blog' }]} delay={0.1} /></h1>
          <div className="pg-posts">
            {POSTS.map((p, i) => (
              <Reveal now key={p.slug} pop tilt={i % 2 ? 2 : -2} delay={0.2 + i * 0.1}>
                <Bobble className={`pg-card pg-post pg-card--${i % 2 ? 'paper' : 'sea'}`}>
                  <p className="example__tag">{nice(p.date)}</p>
                  <h2 className="pg-card__title"><WipeLink to={`/blog/${p.slug}`}>{p.title}</WipeLink></h2>
                  <p>{p.description}</p>
                  <span className="pg-door__go" aria-hidden="true">&rarr;</span>
                </Bobble>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <WhereNext path="blog" />
    </div>
  )
}

export function BlogPost({ slug: fixed }: { slug?: string }) {
  const params = useParams()
  const slug = fixed ?? params.slug
  usePageTone(`blog/${slug}`)
  const p = POSTS.find((x) => x.slug === slug)
  if (!p) return <NotFound />
  const blocks = p.body.trim().split(/\n\s*\n/)
  const url = `${SITE}/blog/${p.slug}`
  return (
    <div className="pg">
      <Seo title={`${p.title} | Unfussy AI`} description={p.description} path={`blog/${p.slug}`} schema={[
        { '@type': 'BlogPosting', headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, url, mainEntityOfPage: url, inLanguage: 'en-AU', author: { '@type': 'Organization', name: 'Unfussy AI', url: SITE }, publisher: { '@id': `${SITE}/#org` } },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` }, { '@type': 'ListItem', position: 3, name: p.title, item: url }] },
      ]} />
      <article className="pg-sec pg-article" data-tint="var(--paper)" data-bg="W">
        <div className="wrap pg-article__in">
          <p className="pg-article__meta"><WipeLink to="/blog">Blog</WipeLink> · <time dateTime={p.date}>{nice(p.date)}</time> · {p.by}</p>
          <h1 className="pg-article__title">{p.title}</h1>
          {blocks.map((b, i) => b.startsWith('## ') ? <h2 key={i}>{b.slice(3)}</h2> : <p key={i}>{b}</p>)}
        </div>
      </article>
      <WhereNext path="blog" />
    </div>
  )
}
