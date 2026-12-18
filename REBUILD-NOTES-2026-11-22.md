
## Rebuild, night of 22 November 2026

Claudette called /preview "spot on", so the whole site now continues it.
- Home (`src/pages/Home.tsx`) is the preview composition with the approved home wording.
- Inner pages render from `src/data/pages.json` through `src/pages/SitePage.tsx`: heading left and a moving card right (`src/data/prompts.ts`), mostly white with one or two full-colour sections (the fill-in line and the closer), coloured cards, a "where to next" strip. Styles in `src/styles/pages.css`.
- The coloured squares (Pixels) are gone everywhere. Contour lines are one page-wide layer (`PageContours.tsx`), so they are never cut at a section edge. The old per-section ones are hidden in CSS.
- The highlight is a pen stroke through the lower part of the words everywhere (`.hl` in global.css, `.pg-hl` in pages.css). Never a box.
- New pages: `/courses` (picker, four courses, every date from pages.json), `/blog` and `/blog/<slug>` (Markdown in `src/content/blog`, listed in `src/pages/Blog.tsx`), a real not-found page (`dist/404.html`).
- `Social.tsx` is the strip across the bottom of every page. `Dates.tsx` reads dates from pages.json, so a date changes in one place.
- SEO: every page prerendered with real spaces between heading words, the membership price in the source, og:image (`public/og.png`), Organization sameAs, BlogPosting and ItemList schema.
- Wording Claudette has not approved yet: `src/data/prompts.ts`, the /courses heading, picker and description, the blog page title and two article descriptions, the social strip heading and tile notes, the "where to next" lines, the not-found page.
- Still to wire: the enquiry form and the newsletter form only write to the console. Privacy and Terms are holding pages.
