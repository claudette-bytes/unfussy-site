import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App'
import { PAGES } from './pages/SitePage'
import { POSTS } from './pages/Blog'

// Used only at build time by scripts/prerender.mjs, so search engines and AI crawlers get real page text.
export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  )
}
export const routes = ['/', '/options', '/courses', '/calculator', ...PAGES.map((p) => `/${p.path}`), '/blog', '/privacy', '/booking-terms', ...POSTS.map((p) => `/blog/${p.slug}`)]
