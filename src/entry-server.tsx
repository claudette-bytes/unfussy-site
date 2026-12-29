import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App'
import { PAGES } from './pages/SitePage'
import { POSTS } from './pages/Blog'
import { LANDINGS } from './pages/Landing'

// Used only at build time by scripts/prerender.mjs, so search engines and AI crawlers get real page text.
export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  )
}
export const routes = ['/', '/options', '/courses', '/calculator', ...PAGES.map((p) => `/${p.path}`), '/blog', '/thanks', '/privacy', '/booking-terms', ...POSTS.map((p) => `/blog/${p.slug}`), ...Object.keys(LANDINGS).map((k) => `/go/${k}`)]

// For the blog feed (rss.xml), written by scripts/prerender.mjs.
export const posts = POSTS.map(({ slug, title, date, description, by }) => ({ slug, title, date, description, by }))
