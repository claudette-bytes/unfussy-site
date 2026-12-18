## Changes 23 November 2026 (after the audit)

Claudette and Bel's brief: teal and white are the focus, with highlights. The page is always white.
- A coloured section is teal and carries its own background (pages.css, `[data-tint]` rules). The old scroll tint that recoloured the whole page is gone, because short sections were wearing their neighbour's colour. `ScrollTint.tsx` now only tells the menu what colour is under it.
- No Clay or Ink fills and no peach anywhere. Clay is a pen mark only (handwriting, arrow, card edge). Cards are white or teal.
- Nothing people read is under 16px (the logo word is the one exception).
- Card grids on inner pages became plain lists with hairlines. "Where to next" and the social strip are single lines of links, not tiles.
- `main.tsx` hydrates the prerendered page (hydrateRoot) instead of rebuilding it. This removed the duplicate titles and conflicting canonical addresses.
- The top of every page animates in CSS (`Reveal now`, `Rise now`), so the first words paint without waiting for the script. A noscript rule in index.html shows everything when scripts are off.
- Pages are prerendered as flat files (`about.html`), so `/about` is served with no redirect on Cloudflare Pages or Netlify. Test locally with `npx serve dist`, not `vite preview` (vite preview serves the home page for every address).
- Contour lines are drawn in the browser only and add nothing to the page source.
- Both forms send to the CRM through `src/lib/forms.ts` (`/public/enquiry` and `/public/subscribe`). They show a plain "please email us" line when the send fails. The CRM routes must be deployed and let through Cloudflare Access.
- `/privacy` and `/booking-terms` carry wording Claudette approved on 23 November 2026, checked against OAIC, ACMA and ACCC guidance. The booking terms line with its link sits beside the Book buttons on course pages and date lists.
- Wait list rows are no longer marked up as a course for sale. Date rows are proper list items with h3 headings. The menu closes on Escape. There is a site icon (`public/favicon.svg`).
- Still to do, agreed order: prices and button labels, one distinct device per page, proof (reviews, photos, who teaches).

## Later on 23 November 2026: colour glide and one idea per page

- Colour glides like /preview: the section at the middle of the screen sets the page colour (ScrollTint.tsx), the page fades to it, every word follows through the --fg, --fg-soft and --accent variables. Cards set their own text colour. A section below the middle whose colour the page has not turned to yet waits faint until it does.
- One idea per page (src/components/Devices.tsx, swapped in by deviceFor in SitePage.tsx): Your First AI a clock line, Agents & Automations a job card passed along, Put AI to Work a 9am to 4pm train line, DIY PA a shelf of AI tools, Team training two calendars and a team-size slider, Builds a week grid, About a coastline and the two of us, Membership a ten-second ring, Courses a staircase plus course and in-person/online filters.
- Wording not yet approved: the Friday invoices job card, the calendar slider lines, all of the week grid, the course filter labels and empty line, "tap one" and "We'll point you to the one that fits.", "us" on the map, "Start"/"Finish", "lunch".
- Old copies of every replaced file are in scratch/replaced-2026-11-23b.
