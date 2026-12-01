# Making Temperate Heating & Air yours

Most of the website is the owner's to change in the dashboard, without code.
A few things are code on purpose: the layout, the services' questions, the
colours the design can carry, the bundled photographs.

## In the dashboard (`/admin/`)

**Settings** — the business's name (the wordmark, page titles and footer),
phone (it appears in the footer, the contact page and the request page), email,
address, messaging link, the website's address, **Region and currency**
(prices show only once a currency is chosen), **Service areas** (name +
postcode beginnings), taking online requests on or off, the **urgent notice**
(shown when a visitor says they can smell gas, a carbon monoxide alarm is
sounding or someone feels unwell near an appliance — it must send them to the
gas emergency line or the emergency services, never promise a response time
or a visit; at most 300 characters), **Email** (the sender of request
emails). The default words of the website name no business and no town: read
every section of **Website** anyway and make it yours.

**Services** — names, summaries, descriptions, starting price and price note,
a photo per service, which services are offered, and the request form's
questions. In a description, lines that start with `- ` become the
**Included** checklist on the service page and in the open slat of the
grille; blank lines separate paragraphs. The services appear as the slats of
**the grille** on the home page in this order, numbered 01, 02… — their order
in the dashboard is their order in the grille.

**Projects** — the portfolio: title, place (a neighbourhood, never a street
address), month, services, summary, story and photos. Give two of your own
photos of the same room, wall or installation the roles **Before** and
**After** with the same pair number and the project page shows a
before-and-after comparison. Only published projects are public. Describe
what the photos show; never a saving or an efficiency you have not measured.

**Website** — the words and pictures of `src/site/content.ts`:

| Section | What it controls |
|---|---|
| Brand | logo (optional; otherwise the name is the wordmark, with its degree ring), accent colour (Indigo, Petrol, Crimson, Pine, Charcoal — every one keeps text readable; it also colours the open slat and the form's progress), the short descriptor beside the name |
| Home page — top | the line above the headline, the headline (words between `*asterisks*` are set in the ember italic), the introduction, the main photo (upright), the button and the second link |
| Gas and carbon monoxide notice | the title, introduction and up to four steps — shown on the home page, the contact page (`/contact/#safety`), the request page and the heating and repairs service pages. **Check the numbers for your country** (the demo's are Great Britain's 0800 111 999, Northern Ireland's 0800 002 001, and 999) |
| The grille | its title and introduction (the slats themselves are your services) |
| What we ask before quoting | the survey sheet on the home page: title, introduction, up to six lines |
| Home page — sections | the projects title and introduction, **Regulated work** (gas and refrigerant work in general terms — add your own registrations here), the steps of “How a quote works”, the closing call to action |
| About page | title, introduction, text, photo, up to four principles |
| Service areas page | title, introduction, photo (the list itself is in Settings) |
| Contact page | introduction, when you answer (optional) |
| Questions and answers | up to eight, shown on Contact and on the request page |
| Privacy page | the text. **Check it against how you really handle requests before publishing** |
| Footer | short line, legal line (company number, and any registration you actually hold), Instagram, “Owner sign-in” link on or off |
| Search engines | the home page's description |

Save draft → Preview → Publish (and confirm). Published words show at once;
the pages search engines read change at the next build (README,
“Publishing”).

## Your registrations, certifications and guarantees

The starter names none, on purpose: they are facts about **your** business.
Work on gas appliances must be done by an engineer registered for it (in
Great Britain, on the Gas Safe Register; elsewhere, the scheme where you
work), and handling refrigerant — air conditioning and heat pumps — needs the
certification your country requires. Heat-pump installers may also hold a
certification that customers' grants or schemes ask for. If you hold any of
these, or a manufacturer's approval, say so in **Website → Home page —
sections → Regulated work** and in the **Footer → Legal line**, with the
registration number if the scheme asks you to show it. Name only what you
hold today; remove it the day it lapses.

Do the same for warranties and guarantees: the default words promise none.
Never add efficiency ratings (SEER, COP, SCOP), energy or bill savings,
grant or rebate amounts, response times or "24/7" you cannot stand behind.
Grants and schemes change often: the default FAQ says you confirm them when
you quote — keep it that way.

## Selling outside the UK

The demo business is in Leicester, so the samples are British: English as
written in the UK, pounds, the London time zone, metres and postcodes. A
business elsewhere changes these in the dashboard, without code:

- **Settings → Region and currency.** *Language and region* (a code such as
  `en-US`, `en-IE`, `fr-FR`) sets how dates and amounts are written and
  the language every page declares (`<html lang>`, written into the pages at
  the next build). *Currency* — choose it before entering prices: it cannot
  change once amounts are recorded. *Time zone* — request times follow it (a
  new installation starts on UTC). *Measurements* — metric or imperial.
- **Number questions are counts** (rooms, radiators, bedrooms, appliances),
  so they need no unit; an area question you add asks in the unit
  *Measurements* names, stored as typed.
- **Phone numbers.** Write the public phone (Settings → Contact methods) the
  way your customers dial it. The call link keeps only the digits and a
  leading `+`, so the international form works from anywhere.
- **Words that are code.** The form's own labels (“Postcode”, “Your name”…)
  and the page furniture are English in `src/quote/QuoteForm.tsx` and
  `src/components`. The form's “Smell gas…?” note names **0800 111 999,
  0800 002 001 and 999** (in `src/quote/QuoteForm.tsx`), and the default
  urgent notice (Settings) and the gas and carbon monoxide notice (Website)
  name them too — change all three for another country (in the US, for example, leave and
  call the gas utility or 911 from outside). Words such as “boiler”, “combi”
  and “cylinder” are British; “furnace”, “water heater” elsewhere: change
  them in the dashboard (Services, Request form) or in `src/site/niche.ts`
  before setup.

## In the code

| To change | Edit | Then |
|---|---|---|
| The services and their questions for a **new** installation | `src/site/niche.ts` | `setup` installs them in a new project. On a running website, change them in the dashboard instead — never reuse an option id for a different meaning |
| The defaults of the dashboard's fields, or add a field | `src/site/content.ts` (+ the component that shows it) | Keep field ids: they are the stored keys |
| The accent colours the owner may choose | `src/site/palette.ts` → `ACCENTS` | Each must keep 4.5:1 with white text and as text on plaster (`#f4f2ec`) — check before adding one |
| The tag on each slat (Heat, Cool, Air, All year) | `src/site/model.ts` → `airOf` | A service without one shows no tag |
| Which questions sit on “The system now”, “The home” and “You and where” | `src/quote/QuoteForm.tsx` → `SYSTEM_KEYS`, `HOME_KEYS`, `TIMING_KEYS` | Any other question of a service is asked on “The work” |
| Colours, type, spacing | `src/styles/index.css` (tokens at the top) | DESIGN.md says what each is for; re-measure the fallback fonts after a type change (`scripts/measure-fonts.mjs`) |
| The demo | `src/site/demo.ts` | Fictional data only: `.example` addresses, drama-range phone numbers |
| The address and indexing | `.env` → `SITE_URL`, `SITE_INDEXING=off` | — |

### Replacing the bundled photographs

The bundled photographs are real stock photographs under the Pexels licence
(PHOTOS.md; credits in ASSETS.md) — illustration, never your business's work.
They fill the home page, the six service pages and the About and Areas pages
until the owner uploads photos in the dashboard — the dashboard's photos
always win. Projects never use bundled photos on a live website.

To change the bundled set itself: put your masters (at least 2000 px wide) in
a folder **outside** the repository, edit `photos.json` (one entry per photo:
id, master file, source, widths, crop, retouch, alternative text), then in
this folder:

```bash
npm install --no-save sharp@0.34.5          # once: the image tool (not part of the website)
node scripts/process-photos.mjs --masters <folder>
```

It writes AVIF and WebP at three or four widths to `public/photos/` and the
registry `src/site/photos.generated.ts`. Update PHOTOS.md and ASSETS.md with
where each photo came from and its licence. Never hotlink; never use a photo
whose licence you cannot state.

### What to leave alone

- The request form's rules (validation, request keys, retries, urgency, a
  changed form, a paused business) belong to the engine's form controller.
  Change the layout in `src/quote/QuoteForm.tsx`, never the rules.
- `src/site/templates.tsx` renders the same components the browser does; the
  data it embeds is public data only. Never pass it anything private.
- The dashboard is the engine's (`/admin/`). Do not build another one.
