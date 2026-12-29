import type { ReactElement } from 'react'
import { useParams } from 'react-router-dom'
import { Seo, SITE, PEOPLE } from '../components/Seo'
import { WipeLink } from '../components/PageWipe'
import { OddShell, TopA, Ast } from '../components/Odd'
import { Next } from './OddPage'
import NotFound from './NotFound'
import fatigue from '../content/blog/ai-fatigue.md?raw'
import howTo from '../content/blog/how-to-use-ai.md?raw'
import meetings from '../content/blog/claude-meetings.md?raw'

// Blog articles live as Markdown files in src/content/blog. To add one: drop the file in, import it here,
// and add a line to POSTS. Paragraphs and "## " headings are all the Markdown the articles use.
// Inline links in posts: [words](/path) becomes a site link, [words](https://...) an outside one.
function inline(t: string) {
  const out: (string | ReactElement)[] = []
  let last = 0
  for (const m of t.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    out.push(t.slice(last, m.index))
    out.push(m[2].startsWith('/') ? <WipeLink key={m.index} to={m[2]}>{m[1]}</WipeLink> : <a key={m.index} href={m[2]} target="_blank" rel="noopener">{m[1]}</a>)
    last = (m.index ?? 0) + m[0].length
  }
  out.push(t.slice(last))
  return out
}

export type Post = { slug: string; title: string; seo?: string; date: string; description: string; by: string; body: string }
export const POSTS: Post[] = [
  { slug: 'how-to-use-ai', seo: 'How to use AI in your business, a plain English start', title: 'How to use AI in your business, starting this week', date: '2026-12-29', by: 'Bel and Claudette', description: "Give AI one real job from your week, tell it who you are, and talk back until it's right. A plain English start, with a prompt to try today.", body: howTo },
  { slug: 'claude-meetings', title: 'We invited Claude to our meeting and got the silent treatment', date: '2026-11-21', by: 'Bel and Claudette', description: 'Claude Meetings is new and clever, and it has a habit worth knowing about before you put it in front of a client.', body: meetings },
  { slug: 'ai-fatigue', seo: 'AI fatigue is real. Here is where to start', title: 'AI fatigue is real, and holding back is the sane response. Here is where to start anyway.', date: '2026-10-07', by: 'Claudette', description: 'If AI has felt like a lot lately, you are in good company. Why the overwhelm makes sense, and one small place to start.', body: fatigue },
]
const nice = (d: string) => new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Australia/Sydney' }).format(new Date(`${d}T12:00:00+11:00`))

export function BlogList() {
  return (
    <OddShell className="oddp--blog">
      <Seo title="Blog | Plain-word notes on AI for small business | Unfussy AI" description="Plain-word articles on using AI in a small business, from Bel and Claudette at Unfussy AI on Sydney's Northern Beaches." path="blog" schema={[{ '@type': 'Blog', name: 'Unfussy AI blog', url: `${SITE}/blog`, blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE}/blog/${p.slug}`, datePublished: p.date })) }]} />
      <TopA h1={[{ hl: false, t: 'The' }, { hl: true, t: 'blog' }]} line="Plain-word notes on AI for small business, from the two of us." />
      <section className="oposts">
        {POSTS.map((p, i) => (
          <article className="case opost rise" key={p.slug} style={{ transform: `rotate(${i % 2 ? 0.6 : -0.6}deg)` }}>
            <div className="case__t">
              <span className="tag"><time dateTime={p.date}>{nice(p.date)}</time> · {p.by}</span>
              <h2><WipeLink to={`/blog/${p.slug}`}>{p.title}</WipeLink></h2>
              <p className="read">{p.description}</p>
              <WipeLink className="obtn obtn--first" to={`/blog/${p.slug}`}>Read it <b>→</b></WipeLink>
            </div>
            {i === 0 && <Ast style={{ right: 18, top: 18, width: 40, height: 40 }} />}
          </article>
        ))}
      </section>
      <Next path="blog" />
    </OddShell>
  )
}

export function BlogPost({ slug: fixed }: { slug?: string }) {
  const params = useParams()
  const slug = fixed ?? params.slug
  const p = POSTS.find((x) => x.slug === slug)
  if (!p) return <NotFound />
  const blocks = p.body.trim().split(/\n\s*\n/)
  const url = `${SITE}/blog/${p.slug}`
  return (
    <OddShell className="oddp--post">
      <Seo title={`${p.seo ?? p.title} | Unfussy AI`} description={p.description} path={`blog/${p.slug}`} schema={[
        { '@type': 'BlogPosting', headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, url, mainEntityOfPage: url, inLanguage: 'en-AU', author: p.by.split(' and ').map((n) => ({ '@type': 'Person', '@id': `${SITE}/about#${n.toLowerCase()}`, name: (PEOPLE as Record<string, { name: string }>)[n.toLowerCase()]?.name ?? n, url: `${SITE}/about` })), publisher: { '@id': `${SITE}/#org` } },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` }, { '@type': 'ListItem', position: 3, name: p.title, item: url }] },
      ]} />
      <section className="ostate otop otop--post">
        <p className="otop__meta"><WipeLink to="/blog">Blog</WipeLink> · <time dateTime={p.date}>{nice(p.date)}</time> · {p.by}</p>
        <h1 className="h"><span className="tw">{p.title}</span></h1>
      </section>
      <article className="oarticle">
        <div className="oarticle__in">
          {blocks.map((b, i) => b.startsWith('## ') ? <h2 key={i}>{b.slice(3)}</h2> : b.startsWith('> ') ? <blockquote key={i} className="oarticle__prompt"><p>{inline(b.slice(2))}</p></blockquote> : <p key={i}>{inline(b)}</p>)}
          <p className="oarticle__by">Written by {p.by} at Unfussy AI, who teach AI in plain words and build automations for small businesses from Sydney's Northern Beaches. <WipeLink to="/about">About us</WipeLink></p>
        </div>
      </article>
      <Next path="blog" />
    </OddShell>
  )
}
