// Runs after the build. Renders every real page to its own HTML file, so the words, title,
// description and structured data are in the page source for Google and for AI crawlers,
// which do not run JavaScript. Also writes sitemap.xml.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve, dirname } from 'node:path'

const SITE = 'https://unfussy.ai'
const dist = resolve('dist')
const shell = readFileSync(resolve(dist, 'index.html'), 'utf8')
const { render, routes, posts } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)

const HEAD_TAG = /^(?:<title>[\s\S]*?<\/title>|<meta[^>]*>|<link[^>]*>)/
let ok = 0
for (const route of routes) {
  try {
    let html = render(route)
    // React puts the title, meta and link tags first. Move them into the head.
    let head = ''
    for (let m = html.match(HEAD_TAG); m; m = html.match(HEAD_TAG)) { head += m[0]; html = html.slice(m[0].length) }
    // Tags React leaves inline are lifted too, so each page has exactly one title and description.
    html = html.replace(/<title>[\s\S]*?<\/title>|<meta (?:name|property)="[^"]*" content="[^"]*"\/?>|<link rel="canonical"[^>]*>/g, (t) => { head += t; return '' })
    const page = shell.replace('</head>', `${head}</head>`).replace('<div id="root"></div>', `<div id="root">${html}</div>`)
    // /about is written as about.html. Static hosts serve that at /about with no redirect,
    // which matches the canonical address, the sitemap and every link on the site.
    const file = route === '/' ? resolve(dist, 'index.html') : resolve(dist, `${route.slice(1)}.html`)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, page)
    ok++
  } catch (err) {
    console.warn(`prerender skipped ${route}: ${err.message}`)
  }
}
// The page a host serves for an unknown address (Cloudflare Pages and Netlify both read 404.html).
try {
  let html = render('/page-not-found'), head = ''
  for (let m = html.match(HEAD_TAG); m; m = html.match(HEAD_TAG)) { head += m[0]; html = html.slice(m[0].length) }
  html = html.replace(/<title>[\s\S]*?<\/title>|<meta (?:name|property)="[^"]*" content="[^"]*"\/?>|<link rel="canonical"[^>]*>/g, (t) => { head += t; return '' })
  writeFileSync(resolve(dist, '404.html'), shell.replace('</head>', `${head}</head>`).replace('<div id="root"></div>', `<div id="root">${html}</div>`))
} catch (err) { console.warn(`404 page skipped: ${err.message}`) }
const today = new Date().toISOString().slice(0, 10)
writeFileSync(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.filter((r) => r !== '/options' && r !== '/thanks' && !r.startsWith('/go/')).map((r) => `  <url><loc>${SITE}${r === '/' ? '/' : r}</loc></url>`).join('\n')}\n</urlset>\n`)

// Blog feed, so readers and AI tools can follow new posts.
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const items = [...posts].sort((a, b) => b.date.localeCompare(a.date)).map((p) => `  <item>\n    <title>${esc(p.title)}</title>\n    <link>${SITE}/blog/${p.slug}</link>\n    <guid>${SITE}/blog/${p.slug}</guid>\n    <pubDate>${new Date(p.date + 'T09:00:00+11:00').toUTCString()}</pubDate>\n    <dc:creator>${esc(p.by)}</dc:creator>\n    <description>${esc(p.description)}</description>\n  </item>`).join('\n')
writeFileSync(resolve(dist, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n  <title>Unfussy AI blog</title>\n  <link>${SITE}/blog</link>\n  <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/>\n  <description>Plain-word notes on AI for small business, from Bel and Claudette at Unfussy AI.</description>\n  <language>en-AU</language>\n${items}\n</channel>\n</rss>\n`)
console.log(`prerendered ${ok} of ${routes.length} pages, sitemap written`)
