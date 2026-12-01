# Design — Temperate Heating & Air ("Louvre")

Temperate is a **fictional** heating, ventilation and air-conditioning company
in Leicester, made to show what this starter looks like with a complete
business in it. The concept study (two compositions and the choice) is in
`concepts/hvac-company-louvre/`.

**Name check (2026-11-30).** *Temperate Heating & Air* is a fictional
demonstration business, renamed before release after a name check.
Preliminary searches (the web and Companies House) found no business of this
name in the same trade. **No legal or trade-mark clearance is claimed** — an
owner using this starter replaces the name with their own.

## The business

Researched on **2026-11-27** from the pages listed under "Sources" (each read
once, by an ordinary page fetch or search). This shapes the services, the
form's questions and what the website refuses to say.

**What an HVAC contractor sells (UK, domestic and small commercial).**
Boiler replacements and heating systems (radiators, cylinders, controls),
air source heat pumps (designed from a room-by-room heat loss calculation,
with radiators sized for lower flow temperatures and a hot water cylinder),
split-system air conditioning (indoor and outdoor units joined by refrigerant
pipework, with drains and an electrical supply), ventilation (extractor
fans, whole-home ventilation with heat recovery, the causes of condensation
and mould), servicing of each of these, and repairs.

**What the contractor needs before replying** — and therefore what the
request form asks, in the order a surveyor asks it:

| Step | Question(s) | Why |
|---|---|---|
| The work | the service; what the visitor wants done (replace a boiler, a heat pump or a hybrid, cooling only or cooling and heating, which rooms, what moisture problem, which appliances to service, what the fault is) | each is surveyed and priced differently |
| The system now | the fuel or heat source now (mains gas, oil, LPG, electric, heat pump, solid fuel, none); combi, system or regular boiler; radiators or underfloor; roughly how many radiators; room for a hot water cylinder; age; existing cooling or ventilation; when last serviced; make and model; any fault code | what the new work connects to — a combi has no cylinder, a heat pump usually needs one; off-gas-grid homes often move from oil or LPG |
| The home | type (detached, semi, terraced, bungalow, flat, workplace), rough build period, bedrooms and bathrooms, insulation the owner knows about, outside space for a unit, an EPC, whether a landlord or freeholder must agree | the home's size and fabric set the heat it needs; outdoor units need space and, in flats, permission; some schemes ask for an EPC |
| You and where | area (required), postcode (optional), when would suit (a preference, not a booking), anything else; name, email or phone, how to reply | to reply and to know whether the address is in the service area |

For **repairs**, the first question is "Can you smell gas, is a carbon
monoxide alarm sounding, or does anyone feel dizzy, sick or drowsy near an
appliance?" — "Yes" shows the urgent notice at once (`urgentWhen`).

**What the form never asks:** when the home is empty, alarm or key-safe
codes, bank or card details, income or benefits (grant eligibility is
discussed in person, never collected by a website), exact address (area
required, postcode optional, street address hidden), photographs (the engine
takes no visitor attachments; the reply may ask for a photo of the boiler or
a unit's label).

**What a quote is and is not.** A written quotation after a survey or a
conversation; nothing is booked or owed until it is accepted. No price is
computed by the website; starting prices appear only where the owner sets
them ("From £…", demo values).

**Honesty rules for this trade (enforced in the copy):**

- **Gas emergencies are not a form.** If someone smells gas or a CO alarm
  sounds: open doors and windows, don't use flames or switches, turn the gas
  off at the meter if safe, get outside and call the gas emergency line —
  **0800 111 999** in Great Britain (National Gas Emergency Service, run for
  the gas networks), **0800 002 001** in Northern Ireland; LPG customers call
  their supplier; anyone unwell → **999**. Shown on the home page, the
  contact page (`#safety`), the request page, the heating and repairs service
  pages and, for repairs, as the urgent notice (under the engine's 300
  characters). No "24/7", no response time, no visit promised.
- **Regulated work in general terms.** Gas work must be done by an engineer
  registered for it (Gas Safe Register in Great Britain); refrigerant
  handling needs F-gas certification; heat-pump grants and permitted
  development rely on MCS-certified installation. The site says this
  generally and names **no** registration, certification, manufacturer
  accreditation or scheme membership — the owner adds their own
  (CUSTOMIZE.md).
- **No numbers we cannot stand behind:** no SEER/COP/SCOP, efficiency
  percentages, bill or carbon savings, grant or rebate amounts, noise figures,
  lifespans, warranties or guarantees. Grants and planning rules change (the
  Planning Portal notes the heat-pump permitted-development rules changed in
  2025–26): the FAQ says they are confirmed when quoting.

**Sources (read 2026-11-27):**
- Cadent, "Gas safety advice" — https://cadentgas.com/gas-safety-advice (0800 111 999 for a gas smell or suspected carbon monoxide; symptoms of CO poisoning)
- Search summary of council and network pages (e.g. Newport City Council, Salford City Council, Renfrewshire Council gas-safety pages) — the steps (open windows, gas off at the meter, no flames or switches, call from outside), the Northern Ireland number 0800 002 001, LPG → supplier
- Energy Saving Trust heat pump guidance (as quoted in search results; the page refused an automated fetch) — space for a hot water cylinder, MCS-certified installers; CIBSE domestic factsheets — radiator suitability from a room-by-room heat loss calculation
- Planning Portal, "Heat pumps" — https://planningportal.co.uk/info/200130/common_projects/27/heat_pumps/2 — permitted development, MCS 020, size limits (rules recently changed: never quoted on the site)
- Air-conditioning quote guides (Checkatrade, British Gas "How to install air conditioning", LAC "Your domestic air conditioning quote explained") — a site survey of rooms, unit positions, pipe routes and power; F-gas certification for refrigerant work

## Creative direction

**Idea: the louvre.** Heating and air are invisible; what everyone sees is
the grille in front of them — on the outdoor unit, the air conditioner, the
extractor, the supply register. The site is built from horizontal blades.

**Composition (home).** A night-indigo hero band with faint horizontal rules
(like light through slats): eyebrow in ice, a very large serif headline with
its last words in ember italic, the introduction, an ember button and "Open
the grille", and a plain safety line ("Smell gas or hear a carbon monoxide
alarm? Don't wait for a form. What to do now"). On the right, the photograph
in a rounded **register** frame, with nine blades in front of it that tilt
open as the page arrives, and a thin "Cool — Warm" scale beneath. Then **the
grille** on mist, the **survey sheet** (A–E: what we ask and why), the gas
and CO notice as a night panel with four numbered steps, recent work
(rounded-top "register" cards), regulated work, "How a quote works" along an
airflow line from cool to warm, the areas in large serif, and a night closing
band.

**Signature: the grille** (`src/components/Grille.tsx`). Six `<details>` in
one exclusive group (`name="grille"`) inside a perforated frame (a CSS dot
pattern, no image). Each closed slat is a band of fine horizontal rules: a
small blade, the number, the service name in display serif, and a tag (Heat,
Cool, Air, All year). Open, the blade tilts and turns the accent colour,
three air lines drift beside it (still under reduced motion), and the panel
shows the service photograph, what is included (the "- " lines of the
description), the price or how it is quoted, "Ask about …" (the form with
that service chosen) and "More about …". Native `<details>`: one open at a
time by mouse, keyboard or without JavaScript, announced as expandable by
screen readers, and identical in the built HTML and the browser.

**Type.** Instrument Serif (display; one weight and its italic; large sizes,
tight leading) and Instrument Sans (text and interface, variable weight). No
monospace. Fallbacks measured with `scripts/measure-fonts.mjs` against the
local Times New Roman (81.4%) and Arial (101.8% regular, 97% bold), so a late
font keeps the hero's lines (`tests/fonts.spec.ts`).

**Palette.** Plaster `#f4f2ec` (page), paper `#fbfaf6` (cards), mist
`#e6e9ee` (the grille section), ink `#171a2e` (text, 15.3:1 on plaster),
muted `#4c5269` (6.9:1 on plaster, 6.35:1 on mist), night indigo `#181c38`
(hero, safety, closing). On night only: ember `#ff9a6c` (8.0:1; buttons with
night text) and ice `#a9d4f0` (10.6:1; labels), on-night text `#f4f2ec`
(14.9:1) and muted `#b9bfd6` (9.1:1). Owner accents (`src/site/palette.ts`):
Indigo `#3a43a3` (default), Petrol `#12596b`, Crimson `#a3283a`, Pine
`#22604a`, Charcoal `#33363f` — each AA with white text and as text on
plaster.

**Shapes.** Rounded registers (26 px frame, 16 px photo), rounded-top cards
(22/6 px), pill buttons, skewed blade bars for list bullets, the divider and
the menu icon. No drop shadows.

**Motion.** The hero blades open once (1.1 s, staggered); the open slat's
blade tilts; air lines drift. Under `prefers-reduced-motion` nothing
animates: the blades stand open, the air lines are still.

**The request form** (`src/quote/QuoteForm.tsx`) — a survey in five steps:
The work → The system now → The home → You and where → Check and send.
Progress is a column of five blades beside the form on desktop (a row on
phones) that tilt as each step is done. The review is grouped by step with a
"Change" per group. The inline note "Smell gas, or a carbon monoxide alarm
sounding?" sits above the service choice on every request.

## How it differs from the collection

See `concepts/hvac-company-louvre/CONCEPT.md` → "How it differs from the
collection": no other starter uses a night-indigo hero, a serif-and-sans
Instrument pairing, a louvre/grille signature, a perforated frame, or a
system-before-home survey; the place (Leicester) is unused.

## Accessibility

One `h1` per page; skip link; visible focus (3 px accent, ice on night);
44 px targets; axe (WCAG 2.2 AA) on every page, the open grille and every
form step; the grille and the menu work without JavaScript; every image
described; reduced motion respected; no sideways scrolling at 1440, 1280,
768, 390 and 320 px.
