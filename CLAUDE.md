# unfussy.ai website, build brief

Owner: Claudette Good (claudette@good.id.au), with business partner Bel. Written 16 October 2026 from decisions Claudette made that day. Where anything here is unclear, ask Claudette one short question. Fill no gaps with your own taste.

## What this is

A new website for Unfussy AI, built from scratch to replace the current Grok-built site. Two business owners teach small businesses to use AI and build automations for them. The site must be very user friendly and give an "oh, that's a cool website" feeling. It keeps the boldness of the current site, scaled back, and every element has a purpose.

## Stack and hosting

- Vite + React + TypeScript. Motion for animation (the free `motion` package from motion.dev). Content pages and blog posts as Markdown.
- Repo on GitHub under Claudette's account `claudette-bytes`. Deploy to Cloudflare Pages from the repo, so a push is a deploy. Work on the pages.dev preview address first.
- Leave unfussy.ai alone. It currently points at a Cloudflare Worker `unfussy-site-proxy`. Switching the domain to the new site is Claudette's call at launch.
- No paid libraries. The motion.dev clip wipe is a paid Motion+ feature, so build our own version with CSS `clip-path` and Motion.

## Brand (locked 16 October 2026)

Full kit is the Google Doc "Unfussy brand kit" on the Unfussy Content shared drive. Summary:

- Colours: Paper #FFFFFF, Ink #2A221C (headings and body), Soft #6F655C (labels), Sea #0F6F69 (accent, buttons, links, big numbers), Sea hover #1A8A82, Clay #C4623A (accent, handwriting labels, small marks), Sea highlight #CDEBE6 and Clay highlight #F9DCCB (soft block behind one key phrase per heading), Ghost #FBF7F2 (light panels), Rule #EDE5DA (hairlines). No other colours. Body text is always Ink.
- Type (Google Fonts): Crimson Pro Light for big headings, Regular for smaller titles, always upright, never italic. DM Sans Regular and SemiBold for everything people read. Oooh Baby for small handwritten accents only, set a little larger, never on timelines or page headers.
- Look: bright and light, white pages, lots of air, hairlines, no drop shadows. One highlighted phrase per heading. Big Sea numbers (01, 02, 03) for numbered items. Buttons are rounded pills.
- Logo: two figures at a table, Ink with the table in Sea, "unfussy.ai" small underneath with ".ai" in Sea. Use the exact mark from the current unfussy.ai, never redraw it.
- Images: Grok-generated images of Bel and Claudette for now, in the brand photo style (real rooms, warm light, wood and plants, teal clothing, mid-laugh). Real photos replace them later.

## Voice and copy rules

Light-hearted, like a wine and a laugh with friends who happen to know this stuff. A conversation, not comedy. Plain words, short sentences, Australian English with no slang. Positive framing always. No em dashes, no colons mid-sentence, no emojis, no hashtags, no taglines, no "here's the thing" style lines. Never ask people to save or share. "Chicks" is fine. Northern Beaches appears as where Unfussy is based ("worldwide from Sydney's Northern Beaches"), not as positioning. No seat counts or scarcity. Write every page's copy as a draft for Claudette to approve.

## Motion

Clean, gentle and purposeful, never in your face.
- Headings, cards and buttons fade and rise gently as they scroll into view, from a visible resting state.
- A full-colour panel wipes across between pages (our own clip wipe), on page changes only.
- Course and offer cards spring slightly when hovered, scaled to pointer speed (like the motion.dev bobble hover example).
- On What we do, a line draws itself on scroll and branches like a flow chart.
- Respect reduced motion: everything appears without movement. Anything that loops gets a pause control.

## Small elements that fill space

Small pills fill dead space, each carrying something real: course facts ("Half day", "Avalon"), job pills, a floating card holding a real prompt beside the hero, and the odd handwritten note in Oooh Baby. Our own style, not Trusst's.

## Home page, top to bottom

1. **Bold open.** Large Crimson Pro headline with one highlighted word, two pill buttons, a photo with a text card overlapping it, faint Sea and Clay colour washes behind. A floating prompt card fills the empty space.
2. **What we do.** Two side-by-side cards, Training and Builds. A line draws itself and branches. Training goes to Corporate and small group training, and to Individual courses. Builds goes to Automations and agents. Courses show as numbered cards (01, 02, 03) with Learn more pills.
3. **The calculator.** See below.
4. **Dates.** A clean table of upcoming events (name, date, place, price, a Book pill to its Stripe link). Read from `src/data/events.json` so dates are easy to change.
5. **Membership.** A band introducing the membership. Claudette is building the membership now, so use clearly marked placeholder copy.
6. **Pull up a chair.** See below.
7. **Keep in touch.** Newsletter sign-up for people not ready to meet. Draft copy: "Not ready for a chat yet? Stay in the loop. About three emails a month with what's new in AI, a helpful prompt or two, and what's working for us. That's it." First name and email only.
8. **About.** Short: two business owners with years of experience who got chatting, kept chatting between ocean swims and hot tea breaks, and put their skills to work. Systems and training delivered worldwide from Sydney's Northern Beaches. Ends with a Want to know more link to the About page.
9. **Footer.** Links, hello@unfussy.ai, Privacy, Terms.

Page sections sit on soft colour bands (white, Ghost, one Sea band) so the page reads in chapters.

## The calculator (a play thing, not a sales tool)

No reveal moment, no email capture, no sliders. The visitor plays with numbers and sees for themselves what a job costs them in time.
- One input for their hourly rate, with a toggle to enter a salary instead (salary divided by 38 hours a week, 52 weeks).
- Eight jobs, two roomy columns of four, each with an hours-a-week number box and plus and minus buttons: Emails and the inbox; Invoicing and chasing payments; Quotes and proposals; Reports and board papers; Meetings, notes and follow-ups; Bookings, scheduling and rosters; Social posts and marketing; Admin, forms and data entry.
- Invoicing starts filled in at 6 hours a week as an example, so the chart is already alive.
- Beside it, a live bar chart, one bar per job, showing what each costs a year (hours x rate x 48 weeks). Bars and figures update instantly as numbers change. A running total sits at the top.
- One soft line underneath, such as "Imagine getting even half of that back." Label it as an estimate from their own numbers. Nothing to sign up for.

## Pull up a chair (contact, its own section)

Framed as "want to know what we could build for you?". Every business is different and every quote has been different, so there is no one-size-fits-all package and no calendar booking link.
- Two or three short example cards of very different builds (Claudette to supply the wording).
- Free-text questions: What does your business do? What's taking up your time? What do you use now (Xero, Gmail, a booking system)?
- Which days suit (Mon to Fri pills) and morning or afternoon.
- Name, email, phone.
- Reply promise: "We'll come back to you within 24 hours. We love our AI, but two real humans still need to check their calendars."
- On send: the request goes to the Unfussy CRM and emails hello@unfussy.ai, belodwyer@gmail.com and claudette@good.id.au.

## Forms, how they connect

Both forms POST to the Unfussy CRM (Cloudflare Worker `unfussy-crm`, separate repo). The CRM needs two new public endpoints, built in that repo, not here:
- `/api/public/enquiry` for Pull up a chair: create or update the person, add a note with their answers, send the email to the three addresses through Brevo.
- `/api/public/subscribe` for Keep in touch: create or update the person with email marketing consent on. The CRM is the only way contacts enter; they flow on to Brevo from there.
Add basic spam protection (Cloudflare Turnstile, free). Until the endpoints exist, the forms show a working success state and log to the console.

## Other pages

- One page per course, each with what you'll leave with, good to know, and a Book pill to its Stripe link.
- Corporate and small group training (Enquire, goes to Pull up a chair).
- Builds: automations and agents.
- Membership (placeholder until Claudette's membership is ready).
- About (the full story, linked from the About section).
- Blog: a list page and one page per post, from Markdown files, with published and updated dates, an RSS feed and a sitemap.
- Privacy and Terms: copy them from the current site.

## Known content

- Automations and Agents (intermediate, Claude based), Thursday 19 November 2026, Avalon, 9am to 2pm, $399 or $319 for graduates with code GRADUATE. Stripe link https://buy.stripe.com/6oU4gs9mxdIm98H9Ht3ZK0a
- The 29 October Your First AI and Talking Social day is not happening. Leave it off.
- Other courses (Your First AI, Talking Social) show as "dates coming".
- Course change policy: move your place to the next course any time; full refund if cancelled more than 72 hours before the start; within 72 hours, a place at the next course in place of a refund.

## Build order

1. Scaffold, brand tokens, fonts, layout and the page wipe.
2. Home page sections 1, 2 and 9.
3. The calculator.
4. Dates, Membership, Keep in touch, About, Pull up a chair (forms in their placeholder state).
5. Course pages, Builds, Corporate, About, Blog, Privacy, Terms.
6. Deploy to the pages.dev preview and send Claudette the link.

Check each step at phone width (about 400px) and desktop before moving on, and tell Claudette what was done in plain words.

## Changes 19 and 20 October 2026

The site was edited directly in this folder from another Claude session on 19 and 20 October 2026. These changes are intended. Do not undo, rename or "tidy" them.

**What changed**
- New components in `src/components`: Hl, Magnetic, Rolling, TypeOn, Pixels, ScrollTint, Glows, ImageWipe, Contours, FlowLine, MoveGradient, Statement, StatementPreview, WhatWeDoPreview, Membership, PullUpAChair, Dates. PageLine and BigWord are unused. Leave them in place.
- New page `src/pages/Preview.tsx`, served at `/preview`. It is a test page for Claudette to compare against the home page. Do not merge it into the home page until she says so.
- New data file `src/data/events.ts` holds upcoming dates (it supersedes the `events.json` idea above). New styles file `src/styles/preview.css` applies only to `/preview`.
- Four images added to `public/images`: training-f, automation-e, course-d, membership-f.
- Edited: Hero, WhatWeDo, Calculator, Reveal, Layout, App, pages/Home, global.css, layout.css, home.css, calculator.css, main.tsx, index.html.

**Decisions to keep**
- Hero headline is "Two chicks. Zero fuss." with "fuss." highlighted. Handwritten name tags sit on each photo and link to About.
- The words "small business" are not used anywhere on the site.
- The green band line is "Give the fussy jobs to AI. Keep the work only you can do."
- Pull up a chair shows four real build examples by industry, with no client names.
- Membership copy is a marked placeholder until Claudette supplies it.
- Motion target is 5.5 on Claudette's scale, smooth and expensive rather than bouncy.

**Date changes (20 October 2026), superseding "Known content" above**
- The Automations and Agents day on 19 November 2026 is removed from `events.ts`. Its course card shows "Join the waitlist".
- Your First AI is Thursday 12 November 2026, Avalon Beach, $249, time to come. No booking link yet, so it shows "Join the wait list". Its course card shows "Beginner", "Avalon Beach", "Thu 12 Nov".
- Kitchen Table in the City (11 March 2027, Sydney CBD) is unchanged.

## Changes 22 November 2026

Built from a Claude chat session with Claudette on 22 November 2026. These changes are intended. Do not undo, rename or "tidy" them. A copy of the code as it was before is in `scratch/backup-2026-11-22`.

**What was built**
- Eight inner pages, all drawn by `src/pages/SitePage.tsx` from one content file, `src/data/pages.json`: `/courses/your-first-ai`, `/courses/agents-and-automations`, `/courses/put-ai-to-work`, `/courses/diy-pa`, `/corporate` (Training), `/builds`, `/about`, `/membership`. Every word in pages.json was approved by Claudette that day and is recorded in `claude/current-state.md` in the unfussy-crm repo. Change words in pages.json, never in the component.
- Styles in `src/styles/pages.css`. Search and AI markup in `src/components/Seo.tsx`. The newsletter sign-up is in the footer of every page (`Layout.tsx`).
- Prerendering: `npm run build` now also runs `scripts/prerender.mjs`, which writes real HTML for every page into `dist` plus `sitemap.xml`. `public/robots.txt` and `public/_redirects` (old Grok addresses) are new.

**Decisions to keep (hers, 22 November 2026)**
- Inner pages use solid Sea, Clay and Ink sections with white between, a blend strip between colours, and no pastel backgrounds. Pale Sea appears only in the highlighter stroke.
- The highlight is a highlighter pen stroke through the lower part of the words (`.pg-hl`), never a box, never rounded. The older rounded `.hl` box is still on the home page and has not been changed.
- The same text order is never repeated down a page (small line, big line, explainer). Layouts vary section to section.
- Nothing under 17px. Reading text is 21 to 24px. Book buttons are big. Long detail folds open on a tap, and the folded text stays in the page code for search.
- The top of each inner page has no photo.
- The site says "small business" again (21 November 2026), which replaces the earlier rule above.

**Still to do**
- The home page changes agreed on 21 November 2026 (new top line, 2027 dates, the membership countdown block, the movement fixes) are in current-state and not yet applied here.
- Blog, Privacy and Terms are still holding pages and are kept out of search until they have content.
- The membership "Join the wait list" button opens an email to hello@unfussy.ai until a wait list form exists.
- The newsletter form logs to the console until the CRM's `/api/public/subscribe` endpoint exists.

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

## Changes 30 November 2026

- The colour glide follows the scroll itself (`ScrollTint.tsx`): as the next section rises through the lower part of the screen, the page blends from the current colour to the next with `color-mix`, and settles on one flat colour once that section reaches the middle. Never a gradient on screen. The `.tint` transition is now .12s linear so it tracks the scroll.
- The moving colour blobs (MoveGradient), soft washes (Glows, hero washes) and the page-wide contour lines are switched off with one CSS rule at the end of `pages.css`, not deleted. Remove that rule to bring them back.
- Old copies are in `scratch/replaced-2026-11-30`. Tested 30 November in a build: the page goes white, then pale teal, then teal, with no errors.
- Course pages have an at-a-glance block straight under the top (section type `glance` in pages.json, `Glance` in SitePage.tsx, `.pg-glance` in pages.css): What to expect, What you'll learn (teal), What you'll walk away with. Wording approved by Claudette 30 November 2026.
- The moving card now sits beside the heading on Your First AI, Agents & Automations, DIY PA, Training and Builds (HERO in SitePage.tsx). Put AI to Work keeps 9 to 4. The examples in `src/data/prompts.ts` were rewritten and approved by Claudette 30 November 2026, each showing something people don't know AI can do. Glance headings name the course (for AI search).
- Later on 30 November 2026 (Claudette): the top of Your First AI, Agents & Automations, DIY PA, Training and Builds is centred with nothing beside it (HERO kind `center`). The moving card moved into its own teal "Have a play" section just before the dates (section type `play` in pages.json; before the questions on Training and Builds). Agents & Automations cards carry a small note saying when each one runs (`note` in prompts.ts).

## Graphics and movement, 30 November 2026 (night)

Claudette: the inner pages looked flat. Agreed: pen marks, little working demos, one line down the page, bouncy cards. The object illustrations are old branding and are never used.
- `src/components/Ink.tsx`: Clay pen marks that draw themselves (PenTick, PenRing, PenArrow). Ticks replace the dots in the at-a-glance boxes; an arrow beside "start here" at the top and beside the closing Book button.
- `src/components/Demo.tsx`: a working scene drawn in code (an email lands, the invoice fills itself in and is stamped Drafted, the calendar books itself). Loops while on screen, Pause button, finished state when motion is off. Scenes live in DEMOS by page path; only Agents & Automations has one so far. The sample names and labels in it are not yet approved by Claudette.
- `src/components/PageThread.tsx`: a Sea line down the left margin that draws with the scroll and branches in at each section. Shows only on screens wide enough to have a margin.
- At-a-glance boxes tilt slightly and spring on hover; the teal one sits higher.
- Old copies in `scratch/replaced-2026-11-30/*.live1`.

## Home page A, 1 December 2026

Claudette chose A from the home page review (B, "the kitchen table", is hers to play with later).
- All in `src/styles/home-a.css`, loaded last, scoped to `.home` except the footer logo and the Pull up a chair fold.
- Headline about 1.6 times bigger, "fuss." on a solid Clay highlighter stroke; every home heading highlight is a Clay stroke, never pale.
- Photos bigger and overlapping the headline; on a phone they come straight after the headline.
- "Give the fussy jobs to AI" is one solid Clay screen, every word readable from the start (StatementPreview.tsx). White on Clay is used only at this large size, where it passes contrast.
- Each home section carries its own solid colour, so the scroll glide never paints pale in-between shades.
- Section eyebrow labels and 01 02 03 on lists that are not steps are gone from the home page.
- Calculator jobs two to a row on a phone; Pull up a chair folds "What do you use now?" and the days under "More details, if you like".
- The logo mark drawn big in the footer of every page.
- Pictures served as WebP (public/images/*.webp), the two hero photos with phone and computer sizes.
- Home chapter photos (29 December 2026): real Avalon class for courses, laptop for "Or online", a real build screen (dash-hub) in place of the Paris café.
- Training questions "Can you come to us?", "Which AI do you teach?", "Can you shape it around our work?", "How long is it?", "Can you set things up before the training?", "What happens after?", and "across Sydney and in Cairns" on Courses (29 December 2026): approved 30 December 2026.
- Home collage wording (Behind the brief, Claudette, Bel, and the Clay card "Worldwide from Sydney's Northern Beaches."), 29 December 2026: approved 30 December 2026. The "two real humans" line stays only by the contact forms.
- Still to come: proof near the top (needs Claudette's quotes and numbers) and the Instagram strip (needs the Meta app).
- Old copies in `scratch/replaced-2026-12-01`.

## Changes 28 December 2026

Claudette, 28 December 2026. These are intended. Do not undo them.
- Square corners everywhere, buttons included. This replaces "Buttons are rounded pills" in the October brief.
- No cream. The page is white and teal only, with Clay as a pen mark (the line under "fuss.", handwriting).
- The home top is a teal band: headline left, and a box right that types approved requests from prompts.ts (`HeroAsk.tsx`). No photo at the top. The photo of the two of them sits small in Pull up a chair. Invoices are never the lead example.
- Home dates are a calendar you flick through (`CourseCalendar.tsx`), reading pages.json.
- The colour fade is back on the home page. Sections are see-through, and ScrollTint settles the colour as a section enters the lower part of the screen.
- The side line, the unlaunched apps section and the pinned branching line are gone.
- `public/llms.txt` was added for AI assistants.

## Home rebuild, 28 December 2026 (evening)

Claudette: "do a full rebuild". The home page was rebuilt from an empty page.
- `src/pages/Home.tsx` is new, root class `hp`. Its only styles are `src/styles/home-new.css`, scoped to `.hp`, so the older `.home` rules (home-a.css, refresh.css home parts, system.css) no longer reach it. system.css is no longer loaded.
- Rules come from the layout research: five text sizes, body 18 to 20px, text no wider than 60 characters, one 8px spacing scale, one section padding, 1200px grid.
- Corners (replaces "square everywhere"): one small soft corner, 8px, on buttons, fields, boxes and photos; 6px for anything nested in a box. Never pills, never big bubbles.
- The whole screen is one flat colour that glides between sections; words follow it (Ink on white, white on teal), so they always read. White boxes on top keep Ink.
- Reused parts: HeroAsk, CourseCalendar (pick a course first), Calculator, PullUpAChair (story left, form right), Newsletter. The footer sign-up is hidden on the home page because Keep in touch is there.
- Hero.tsx, WhatWeDoPreview.tsx, StatementPreview.tsx, KeepInTouch.tsx are no longer used by the home page. Left in place.
- Later 28 December: the hero has three doors ("I want to… do a hands-on course / train my team / have it built for me", big lines with a white wipe on hover, not cards) that scroll to Courses, Team training (`#teams`) and Builds (`#builds`) on the home page. Team training and Builds are full sections with equal weight to Courses, using approved pages.json words. The four build examples moved from Pull up a chair into Builds. Door wording NOT YET APPROVED.
- The logo animates without changing its shape (Logo.tsx, `.lm-*` in global.css): the table draws in, the two figures sit down and nod, and they lean in on hover. Off when motion is reduced.
- Designer pass, 28 December: no pale highlight strokes on home headings and no handwritten eyebrow above each heading. The one signature mark is the Clay line under "fuss.", echoed under "you" in the whole-point line. Handwriting only where it says something (just ask, I want to…, Claudette and Bel). Headings balance their lines.
- "I can't even see what you are selling" (Claudette, 28 December): the first screen now names the three products. A plain line above the headline ("AI courses, team training and automation builds for small business"), and the three doors are Hands-on AI courses (In person or online. From $49.), AI training for your team (At your workplace or online.) and Automations and agents (Built around how you work. Yours to keep.). The "We teach you AI…" line was cut because the doors now say it. All NOT YET APPROVED.

## Home rebuilt from her references, 28 December 2026 (late)

Claudette: "do a rebuild again if you need instead of more fixes", "boring", "nothing sells", "movement ideas over ridden with teal wash and bad handwriting fonts".
- `src/pages/Home.tsx` rebuilt to the 3 September 2026 plan (artifact "Unfussy Site Rebuild"): hero (what we sell, headline, See what's on and Talk to us, typing box), three doors that open real pages (/courses, /corporate, /builds), What's on (the calendar), proof (three build outcomes and two reviews), the calculator, a small Who you'll be working with, the fill-in form, latest notes, keep in touch.
- References used: Trusst's typing box, Kaffeen's logo used big as a picture (the two figures sit at the table above the typing box), motion.dev bobble on the door cards.
- White page, teal accents only. All home sections are `var(--paper)` so the scroll glide never washes teal. No handwriting font on the home page. One Clay mark, the line under "fuss.".
- Styles: `src/styles/home-q.css` (root `.hq`, used alongside `.hp` for the shared type scale and grid). PullUpAChair takes `light` to run on white.
- Header button and form button say "Talk to us" and "Send it to us", because strangers didn't know what "Pull up a chair" meant.

## Home copied from Claudette's example, 28 December 2026 (night)

Claudette sent a Dribbble design ("odd", editorial consultancy site) as a screen recording and said "copy exactly with my wording". Home is now that copy.
- `src/pages/Home.tsx` (root `.odd`) and `src/styles/home-odd.css`. The home page brings its own menu and footer; Layout hides the site header, social strip, footer and sticky book bar on `/` only.
- Sections: full-screen photo with "Two chicks. Zero fuss.", the big statement, Four ways we help (sideways scroll, photos pinned on a Clay string), About with the rolling word and the paper collage (one short line, then Our story), builds by industry with Anna's review, the two-minute tick check, the photo band, the fill-in form, the giant LET'S TALK footer with Sydney time.
- Fonts: Barlow Condensed for the narrow capitals (as in the example), Crimson Pro slanted for the small words in headings, DM Sans for reading text, Oooh Baby on sticky notes. Claudette: use her fonts where they keep the feel.
- Colours: the example's green and blue are Sea, its red is Clay, its cream is Ghost.
- PHOTOS in `public/images/ex`: every example photo was replaced on 28 December 2026 with free Unsplash stock Claudette downloaded (originals in the Unfussy Content shared drive), plus our own photos in About and the footer. Her, Bel's and family photos can replace stock later. Never generate images (Canva or otherwise); she said no.
- Wording not yet approved: Four ways we help heading and intro, chapter kickers and sticky notes, the short About line, the builds heading, the two-minute check, the footer layout.
- To do, in Claudette's words (28 December 2026): fix the fonts and the logo on the home page, then bring the other pages (blog, about and the rest) into this look. "Onboarding with a gate" was renamed "Nothing starts until they sign" on 28 December 2026, wording NOT YET APPROVED.
- Fonts on the home page (Claudette, 28 December 2026): keep option A.The line under the headline is Crimson Pro slanted, sentence case (her choice). The logo word is Familjen Grotesk Bold beside the mark, as on the old unfussy.ai. Narrow capitals (Barlow Condensed) for headings, with Crimson Pro slanted (italic) for the small words. This replaces the "never italic" rule, on the home page only.

**Inner page tops (Claudette, 28 December 2026, night):** Courses, Training (/corporate) and Membership get the shorter photo top (option B on /options, about two-thirds of a screen). Every other inner page gets the big statement top (option A, cream, centred, spinning asterisks). This replaces her 22 November "no photo at the top" rule for those three pages. Courses uses the real Avalon class photo. What's on for Courses is the calendar and the month's list together.

## Inner pages rebuilt in the home page style, 28 December 2026 (overnight)

Claudette asked for every page to be built overnight in the home page's style, with an SEO and AEO check.
- `src/components/Odd.tsx`: the home page's menu, footer, asterisks, logo divider and movement, shared by every page except Home (which keeps its own copy) and /preview. `Layout.tsx` hides the old menu and footer everywhere but /preview.
- `src/pages/OddPage.tsx` draws the eight pages from pages.json (words unchanged): photo top on Training and Membership, statement top elsewhere, paper sheets for at a glance, teal statement lines, teal steps panel with paper cards, real build case cards, polaroids of the two of us, dates as the big list, questions that fold, a photo band closer, and the fill-in form on Training, Builds and About.
- `src/pages/Courses.tsx`: photo top (real Avalon class), the one-question quiz, what's on as calendar plus the month's list, the four courses as case cards, the mini calculator, the team band, a real "Dates don't suit?" fill-in that sends to the CRM.
- `/calculator` (`CalculatorPage.tsx`), linked from the home footer and the Courses mini calculator.
- Landing pages at `/go/<name>` (`Landing.tsx`): your-first-ai, agents-and-automations, put-ai-to-work, diy-pa, team-training, builds. No menu, one button, approved wording only, kept out of search.
- Blog, posts, Privacy, Booking terms and Not found use the statement top and the same footer.
- SEO/AEO: one h1 a page, footer labels are no longer headings, Person schema for Bel and Claudette (About, blog authors), Organization knowsAbout and contact point, calculator as a free WebApplication, llms.txt with quick facts and every page.
- Styles: `src/styles/odd-pages.css` (.oddp). The /options styles now also apply to inner pages.
- Old copies in `scratch/replaced-2026-12-28` (not in git).
- NOT YET APPROVED: Courses quiz short labels, "Four courses, one calm start" and its line, the mini calculator lines, the fill-in wording, the calculator page top and band lines, "Real builds from our own quotes. No client names.", "two chicks, zero fuss" note, "Something like this" button, the blog list line, the post author line, which landing pages exist.

## Photos, 29 December 2026
- The single headshots on About are real: each of us cropped from the beach photo (`claudette-beach.webp`, `bel-beach.webp`). The older `claudette*.webp` and `bel*.webp` files are AI images of us and are not used on the live pages.
- Photos of people keep faces in frame (`object-position: 50% 22%` in home-odd.css). Collage cards sit over the photo, never the words.
- About story: neurospicy line replaced with the hands-on learning line, approved by Claudette 29 December 2026. Trusst AI stays in Bel's About bio (her call); it is off the home line.
- 29 December 2026 (later): case and course photos crop on the people on a phone; ticks sit inside their boxes; the Cairns 12 January 2027 date removed (Cairns is still named in the Your First AI title, the Courses line and llms.txt); Bel's About bio and home line now start "the curious one"; more questions on every course page and Builds. All new wording NOT YET APPROVED.
- Wording review, 29 December 2026: Claudette approved items 1 to 30 of the review list (home collage lines and card, Bel's About bio, the "two chicks, zero fuss" note, Courses page lines, quiz, mini calculator, "Dates don't suit?" form, calculator page top and bottom lines, Builds lines and "Something like this", blog line, the Training questions, and the shared course questions on AI, safety, team, both courses, replay, Agents & Automations in person or online). Changes she asked for: health clinic build is "No signature, no spend"; "Can you come to us?" ends "Tropical islands especially welcome." Items 31 to 40 approved the same day (Put AI to Work, DIY PA and Builds questions, and keeping all six landing pages). The whole review list is approved. "Found the big one?" replaced with "Which job would you give away?" (her pick, B).
- Calculator page (29 December 2026): no serif lines; headings, job rows and the total use the condensed heading font; "or have us build it" is a teal block with a Clay edge.
- Keyword lines inside the h1 (approved 29 December 2026): home "AI courses, team training and automations. Sydney and online." (Two chicks. Zero fuss. stays as the big line); Courses "AI courses in Sydney, Cairns and online."; About "Bel and Claudette, AI consultants and trainers on Sydney's Northern Beaches."; Membership "An AI membership for small business. Join the wait list." Home Google title "AI courses, team training and automations, Sydney and online | Unfussy AI". Calculator: no handwriting; the two buttons read "Learn it yourself" and "Have us build it" (approved).
- SEO and AI search fixes after the audit (29 December 2026): course schema has early bird and full price as dated offers, suburb in each place, teachers and language; Facebook added to the organisation; raster logo (`public/logo.png`); landing pages point their canonical at the main page; WebP hero; no build-date stamps in the sitemap; short page title for the AI fatigue post (`seo` field in Blog.tsx, NOT YET APPROVED); `public/_headers` keeps pages.dev out of search. Still open, needs Claudette: keyword in the home, Courses, About and Membership h1s; surnames and LinkedIn for Bel and Claudette; FAQ answers that stand alone; a short home FAQ; Google Business Profile and more reviews; an RSS feed.
- Home questions (29 December 2026): six questions near the bottom of the home page (HOME_FAQ in Home.tsx, with FAQPage schema), wording approved, chosen from Australian Google search volumes (AI course 3,600 a month, AI consultant 880, Claude AI course 480, AI course Sydney 390). The heading "Good questions" is approved. Blog feed at /rss.xml. FAQ answers on inner pages rewritten to stand on their own (approved). Team training groups are not capped; sessions usually four hours each, changeable.
- Founders' full names and LinkedIn are in the structured data (PEOPLE in Seo.tsx), approved 29 December 2026: Bel Roets (always Bel, never Belinda) and Claudette Good. Shown on About under each photo, with a LinkedIn link (approved 29 December 2026).
- Google Business Profile link (share.google/oexcCBhwuDWcPRi2t) is in the organisation data on every page and links the "on Google" review credits (29 December 2026). Facebook is facebook.com/unfussyai.
- "Been to a course? Leave us a review" under the home review links to g.page/r/CeiFsdKAp_-zEAE/review (wording approved, no underline).
- Blog post /blog/how-to-use-ai published 29 December 2026 (approved). Posts can now hold a paste-in prompt box (a paragraph starting '> ') and links written [words](/path).
- Confetti (Confetti.tsx, brand colours, no library, still for reduced motion) plays on every form's thank-you state and on /thanks, the after-payment page for Stripe links (noindex, out of the sitemap, wording approved by Claudette 29 December 2026).

## Wording sign-off, 30 December 2026

Claudette went through every line still marked NOT YET APPROVED on the live pages (home, Courses, calculator page, membership wait list, reviews, social strip, blog lines, not-found, date filter, Training questions) and approved them all. One change: the calculator page hand note is now "go on, have a play". Older NOT YET APPROVED notes above for pieces no longer on the site (Preview, Options, SitePage devices, Built, KeepInTouch, CourseCalendar) do not apply to anything live.
