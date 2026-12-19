# Taifa Sacco concept site: Claude Code prompt pack

Paste ONE prompt at a time into Claude Code. After each one, run `npm run dev`,
open http://localhost:5173 in your browser, check the list under "Check before moving on",
then commit:  git add -A && git commit -m "<what you just built>"

The full spec is the "Taifa Sacco website design paper". All facts come from src/data.

---

## Prompt 1: Foundation

Read CLAUDE.md and every file in src/data first. This is a Vite + React + TypeScript project.

Set up the foundation:
- Install and configure Tailwind CSS (Vite plugin), React Router, Leaflet + react-leaflet,
  @phosphor-icons/react, and self-hosted fonts via @fontsource (Plus Jakarta Sans 400/500/600/700/800
  and Instrument Serif italic). No fonts or scripts from CDNs.
- Put the design tokens from CLAUDE.md into the Tailwind theme as named colours.
- Layout: utility bar (phones, Paybill, hours), sticky header with Home, About, Leadership,
  Products, Branches, Membership, News, Contact and a "Become a member" button,
  an English/Kiswahili toggle (strings in src/i18n/en.ts and sw.ts), a four-column footer,
  and a fixed bottom action bar on phones (Call, Copy Paybill, Nearest branch, Ask Taifa).
- Create a route and an empty page with a proper <h1> for every page in the design paper.
- Add "test": "vitest run" with one test that src/data/contacts has a paybill.

Check before moving on:
- Every menu link opens a page with a heading
- At 375 px wide (browser dev tools, Ctrl+Shift+M) nothing scrolls sideways
- `npm run build` finishes with no errors

## Prompt 2: Home

Build the Home page from the design paper, reading only from src/data:
Mount Kenya hero (forest gradient, one Instrument Serif italic accent phrase) with a season selector
(planting, school fees, harvest, business, festive) that changes the suggested product;
lime stats bar from stats.ts; "Who we serve" mosaic (farmers, tea, dairy, schools, matatus,
town businesses); FOSA/BOSA/Insurance product tabs from products.ts; loan calculator teaser;
branch map teaser; latest 3 items from news.ts; membership call to action.
Use Wikimedia Commons photos only where the design paper lists them, with alt text and credits in the footer.

Check before moving on:
- Paybill 930642 shows; stats match stats.ts exactly
- Text on lime uses lime-ink, never white; nothing is pale grey on white

## Prompt 3: Branches map

Build /branches with Leaflet + OpenStreetMap tiles from branches.ts.
Pins for every branch with lat/lng; branches without coordinates listed with "Call for directions".
Tap a pin: card with phone (tel: link), hours, an "Open now / Closed" badge worked out in
Africa/Nairobi time, a "Distance from me" button that asks for location only when tapped and gets
driving distance and time from the public OSRM server, and a Directions button that opens Google Maps.
"Nearest branch" button, searchable list grouped by county. Keep working if location is refused.

Check before moving on:
- Map shows on phone and desktop; tapping a pin opens its card
- Refusing location shows a friendly message, not an error

## Prompt 4: Leadership and About

Build /leadership: a governance chart drawn in HTML/CSS (members → delegates and ADM →
board and supervisory committee → CEO → management → service centres), then monogram cards
(initials, no photos) for leaders.ts, split into Board and Management.
Show each leader's source in small text. Never add names that are not in leaders.ts.
Build /about: history timeline (1974 founding, 1998 Nyeri Farmers Sacco, 2005 rebrand to Taifa,
Golden Jubilee and new headquarters), mission, vision and PRECIOUS values.

Check before moving on:
- Every name on the page is in src/data/leaders.ts
- James Macharia shows "confirm with Taifa" wording if his role note says so

## Prompt 5: Products, loan calculator, Membership

Build /products with FOSA, BOSA and Insurance (Taifa Bima Agency) sections from products.ts,
and a full loan calculator (reducing balance, amount, months, rate input labelled "sample rate,
confirm at your branch"), showing monthly payment, total interest and a donut chart in SVG.
Build /membership: who can join, steps to join, documents to bring, and a "visit a branch" link.
Any figure not in src/data reads "Confirmed at your branch".

## Prompt 6: News, Stories, Partners

Build /news from news.ts (newest first; undated items last, marked "date not stated").
Build /stories: success stories from stories.ts; where consent is false show only the headline,
the publication name and a link, no quotes or photos.
Build /partners from partners.ts as cards saying what each partnership does for members.

## Prompt 7: Diaspora and Property

Build /diaspora (saving from abroad: internet banking, Pesalink, steps, a "talk to the diaspora desk"
contact using the head-office phone) and /property (how Taifa Housing and partners such as
Certified Homes work with Taifa financing). No listings or prices unless they are in src/data;
show "Listings coming soon" otherwise.

## Prompt 8: Taifa AI chat

Build the "Ask Taifa" chat as a slide-up panel: answers come from a built-in knowledge base generated
from src/data (contacts, products, branches, hours, how to join), loan questions use the calculator logic,
branch questions match by town name, greetings in English and Kiswahili.
Any message mentioning PIN, password or OTP gets a warning never to share them.
Leave a clearly marked AI_ENDPOINT constant empty for a future live mode. No API keys in the code.

## Prompt 9: Polish and tests

Run the Playwright tests (npx playwright test) and fix every failure.
Check every page at 375 px and 1440 px with the Playwright MCP and fix layout defects.
Check colour contrast is 4.5:1 or better everywhere. Add a 404 page.
Make sure `npm run lint`, the type check and `npm run build` all pass.
