# Scout Agentics website

Next.js (App Router), TypeScript, Tailwind CSS and Motion.

| Page | Route |
|---|---|
| Home | `/` |
| Agent Studio | `/feature/agentstudio` |
| Total Signal (Event Intelligence) | `/feature/eis` |
| Reliability Intelligence Index (RI²) | `/feature/rpi` |
| Promise Theory | `/promise-theory` |
| Mission Control | `/solutions/missioncontrol` |
| Agentic Ignition (ATP) | `/solutions/atp` |
| Contact | `/contact-us` |
| Case Studies | `/case-studies` |
| Help Guides | `/help-guide` |
| Documentation | `/documentation` |
| Agentic Assessment | `/assessment` |
| Legacy Liftoff (RecodeIT) | `/solutions/recodeit` |
| Healthcare AI Agents | `/solutions/healthcare-ai-agent` |

Agent Studio sections live in `src/components/agent-studio/`. Its laptop (`macbook-scroll` idea)
is adapted from Aceternity UI. The vortex and warp fields, the
sprawl-to-studio scroll story, 3D agent assembly (lifecycle), builder demo and 3D safeguard ring are custom.
The builder demo uses example values and is labelled "Illustrative demo".

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Layout

| Path | Contents |
|---|---|
| `src/app/` | Layout, home page, theme colours (`globals.css`) |
| `src/components/home/` | One file per home page section |
| `src/components/layout/` | Navbar, footer, newsletter form |
| `src/components/ui/` | Reusable effects |
| `src/data/` | Navigation links and FAQ text |
| `public/images/` | Images copied from the live site |

## Third-party components

| Section | Source |
|---|---|
| Hero spotlight and button border | Aceternity UI: `spotlight`, `hover-border-gradient` |
| Promise Theory beams | Aceternity UI: `background-beams` |
| Navbar hover style | Aceternity UI: `navbar-menu` (markup is custom) |
| AI risk card stack | Skiper UI: `skiper16` |
| Case study panels | Skiper UI: `skiper52` |
| Footer links | Skiper UI: `skiper40` |
| FAQ | Radix Accordion, shadcn/ui style |

Also adapted from Aceternity UI: `comet-card` / `3d-card` (tilt), `meteors`, `text-generate-effect` (headings),
`aurora-background` and `card-spotlight` (ideas only, rewritten).

The agent orbit, particle network, risk illustrations, the Why Scout capability card and the two live product card visuals and the shared blog section with its covers are custom. No Animmaster Lib code is used.

## Before launch

- **Licences:** the free Skiper UI components require attribution (the footer credit; do not remove it
  without a Pro licence). The site terms of both Aceternity UI and Skiper UI appear to conflict with
  their component permissions, so get written confirmation from both.
- **Newsletter:** the form validates input but sends nothing. The live site uses HubSpot.
- **Links:** pages not rebuilt yet point to www.scoutagentics.com (`src/data/site.ts`). "Book a Demo" and
  other contact buttons open the new contact form (`DEMO_URL`).
- **Not carried over:** analytics / Tag Manager, cookie banner and the "Book a Demo" popup form.

## Blog sections

All ten use the home page's design, from `src/components/blog/blog-showcase.tsx` (covers in
`blog-covers.tsx`). Change the design there. Each page passes in only its own heading, articles,
links and pictures. Each picture is the main image from that article's own blog page, saved as
`public/images/blog/<article-slug>.webp`. An article without `href` shows as "Upcoming" and uses its
`icon` instead. The top of the large card is 1200x630 and pictures are shown without zoom, so save
new pictures at that shape. Four originals were 1.5:1; their `-wide.webp` versions continue the
background at both sides and keep the artwork whole. "View more blogs" appears only on pages that already had
it (`viewMore`). The home and RI² pages share the list in `src/components/home/insights.tsx`.

## Case study sections

The home page and the nine product, solution and feature pages use one component,
`src/components/case-studies/case-showcase.tsx` (the home page's expanding panels, adapted from
Skiper UI "skiper52"). Change the design there. Each page passes in only its own heading and stories.
`highlight` (and `caption`) is the short line some pages show above a story title. Pictures fill the
panels, so their sides are cropped, most on the narrow panels. The `/case-studies` library page has
its own layout.

## Total Signal page

Sections live in `src/components/eis/`. The event rain, correlation console, animated flow diagram,
alert storm, honeycomb, capability illustrations, outcome gauges and industry stage are custom. The
step path follows Aceternity UI `tracing-beam` and the quote wall `infinite-moving-cards` (both
rewritten). Alert messages in the storm are examples and are labelled "Illustrative alerts".
Check testimonials, review rating and statistics against evidence before launch.

## RI² page

Sections live in `src/components/rpi/`; all visuals are custom. Calculator rules are in `src/lib/rpi.ts`, copied from the live page: 100 minus the
total of 13 factors (0 to 8 each) as a share of 104. The four figures beside the dial are fixed on
the live page and stay fixed here.

## Promise Theory page

Sections live in `src/components/promise/`; the visuals are custom. The handshake, engine flow and
terminal log replace the live site's three diagram images and reuse their labels and values. The
failure simulation is illustrative and labelled so.

**Demo form:** it validates input but sends nothing. The live page submits to HubSpot; connect it
only when the team wants real leads from this site.

## Mission Control page

Sections live in `src/components/mission-control/`; all visuals are custom. The 13 agents are listed
in `src/data/workforce.ts`. The command table, the scroll-driven Org Chart / Network / Groups stage,
the agent doors and the command deck replace the live page's static org chart and capability pills.

These parts are illustrative, and the page says so:

- **Network view:** the connections between agents are examples.
- **Agent doors:** the questions and the fixed reply are written for this build; there is no live chat.
- **Command deck:** the launch, approval, access, log and rename behaviour is a browser-only demo.
  Confirm with the product team that it matches how Mission Control works.

The live "Explore the Platform" button opens a popup; here it scrolls to the three views. The live
"See what you can run" link goes nowhere; here it jumps to the agent doors.

## Agentic Ignition (ATP) page

Sections live in `src/components/atp/`; all visuals are custom: the opportunity terrain, the shadow
agent X-ray, the scroll-driven rocket launch, the split-flap assessment board, the coordination circuit (domains section),
and the ignition countdown.

- **Illustrations:** the terrain ranking and the X-ray (rooms and seven "example" shadow agents) are
  not real data, and the page says so.
- The live "Explore the Platform" button opens a popup; here it scrolls to the discovery section.

## Contact page

Sections live in `src/components/contact/`; contact details are in `src/data/contact.ts`. The page
keeps a simple two-column layout (heading and contact cards beside the form) on the dark theme, with
aurora and particle-network backgrounds, spotlight cards and a glowing form card. A white form panel and a cursor-tracking form border
were rejected.

**Connect the form before launch.** It has the live HubSpot form's three required fields (`firstname`,
`mobilephone`, `email`) and button text, but sends nothing to HubSpot. After validation it offers an
email to sales that the visitor must send from their own email app, or copy. Leads sent this way are
not recorded in HubSpot. The live form also appears to use HubSpot's default email block list, which
is not copied here. To send contact buttons back to the live page, change `DEMO_URL` to
`live("/contact-us.html")`.

**Phone number:** the live page shows +1 770-614-8246 but its link dials +1 603-852-6076. This build
dials the number shown. Confirm which is correct.

## Agentic Assessment page

Sections live in `src/components/assessment/`; all visuals are custom: particle words, the chatbot
comparison slider, the 73-tile scan, the falling AWS blocks, the funded-ticket form, the three "Why
Assess?" drawings.

- **Illustrations (labelled on the page):** the comparison scene and its example chat and business
  areas; the tile and week scan (not the real order or schedule); the block order (not an architecture
  diagram); the "Why Assess?" drawings (not measured results).
- **Form:** same three required fields (`firstname`, `company`, `email`) and button text as the live
  HubSpot form, but it sends nothing to HubSpot. It prepares an email to sales that the visitor must
  send. Connect HubSpot before launch. The live form redirects to a "meeting scheduled" page on
  scoutitai.com, which this build does not do.
- Confirm the conditions behind "Fully Funded by AWS!", the 3X-10X claim and all badges.

## RecodeIT page

Sections live in `src/components/recodeit/`; FAQ text is in `src/data/recodeit-faqs.ts` (copied from the
live page by script). All visuals are custom: the recoding monitor, the punch card reader and
the masking wall.

- **Illustrations (labelled on the page):** the Java and C++ on the monitor are hand-written, not
  RecodeIT output; the masking wall uses invented values and does not show how the product masks.
- The live "See How It Works" button opens a popup; here it scrolls to the product picture.
- **Check before launch:** the case studies sit under "Real-world results with RecodeIT" but their
  summaries do not mention RecodeIT. "Raw company data is never sent to AI" is absolute, while the
  FAQ says the approach "is designed to prevent" it.

## Healthcare AI Agents page

Sections live in `src/components/healthcare/`; agent text is in `agents-data.ts`. All visuals are
custom: the heart monitor hero, the flipping chart clipboard, the sign-to-review desk, the privacy
rings, the care route map and the heartbeat ending.
The FAQ and the article and case images are shared with other pages.

- **Examples are invented** and labelled. Keep them free of real patient data, drug names, billing
  codes, wound pictures and measurements. Have a clinician review them before launch.
- The signature box and the review rule slider are browser-only illustrations; nothing is saved.
- **Check before launch:** the page says "HIPAA-aware deployment" and that HIPAA needs are evaluated,
  while the shared FAQ says "HIPAA compliant for healthcare-ready deployments"; the page uses both
  "Amazon Transcribe Medical" and "AWS Transcribe Medical"; the FAQ is the general home page FAQ;
  and none of the three case studies' titles or summaries is about healthcare.

## Case Studies page

`src/components/case-studies/`; the 42 cards are in `src/data/case-studies.ts` (extracted from the
live page by script) and the search and paging rules, matching the live script, in
`src/lib/case-search.ts`. The stories themselves still open on the live site, in a new tab.

- **Topic filters are new.** The live page has none; the groups follow the image file families.
- **Adding a story:** add an entry to the data file and its picture as `public/images/case-studies/{id}.webp`.
- **Fix before launch:** card 3 ("...Financial Services Firm") opens a public safety story, and card 4
  ("...Manufacturing Company") opens a healthcare security story. Their pictures match the stories,
  not the card titles.

## Help Guides page

`src/components/help-guide/`; the four cards are in `src/data/help-guides.ts`. The guides
themselves are not rebuilt and open on the live site.

- Each card also shows the guide's opening sentence and section headings. These come from the guide
  pages, not the live listing, so update them when a guide changes.
- The screenshots still show the "ScoutITAi" name; replace them if the product is now "Scout".

## Documentation page

`src/components/documentation/`. All 35 sections and the sidebar are in `src/data/documentation.json`,
converted from the live page by script and checked word for word. Each node is a small tree of
allowed tags (no HTML is injected); diagrams are in `public/images/documentation/`. To edit text,
change the JSON: `content` is what shows, and each section's `text` is what search reads, so keep
both in step. Search rules are in `src/lib/doc-search.ts`.

- **New compared with the live page:** search, a shareable address for each section
  (`/documentation#slack-webhook`), previous/next links and click-to-enlarge diagrams.
- **Fix before launch** (kept exactly as on the live page):
  - RI²: the text says lower values mean higher resilience; the diagram, and a score that starts
    at 100 and loses points, say higher is better.
  - Sections: the text lists seven (including RecodeIT and AGI), the portal diagram shows six
    (no RecodeIT, "Agent Ops" instead of AGI) and the screenshot shows "ModernizeIT".
  - "MP" means "Management Pack" here but "Monitoring Point" in the Help Guides.
  - Portal address and support email differ from other pages (see the report).
  - Review whether the page index (including admin page paths) and release notes should be public.
