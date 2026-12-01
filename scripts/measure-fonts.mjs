#!/usr/bin/env node
// Measures the `size-adjust` of each metric-matched fallback face in
// src/styles/index.css: the width of sample text set in the web font at a
// given weight, divided by the width of the same text in the local fallback
// font at the same size. Run against a served build (it loads the site's own
// fonts):
//
//   npm run build:demo && node scripts/serve.mjs dist --port 4187 &
//   node scripts/measure-fonts.mjs [http://127.0.0.1:4187/]
//
// Needs Playwright's Chromium. Prints one line per case; copy the
// percentages into the @font-face rules.
import { chromium } from '@playwright/test';

const url = process.argv[2] ?? 'http://127.0.0.1:4187/';
const HEADLINES = ['The right air, every season.', 'Six ways we move heat and air.', 'What we ask before we quote — and why.', 'Tell us about your home.', 'Tell us about your home'];
const TEXT = [
  'Boilers and heating, air source heat pumps, air conditioning and ventilation across Leicester — designed around your home, explained in plain words, quoted after a proper look.',
  'Smell gas or hear a carbon monoxide alarm? Don’t wait for a form. What to do now',
  'Request a quote Open the grille Services Projects About Areas Contact',
];
const CASES = [
  { use: 'display (Instrument Serif 400)', family: "'Instrument Serif'", weight: 400, fallback: "'Times New Roman'", fallbackWeight: 400, samples: HEADLINES, spacing: '-0.012em' },
  { use: 'text (Instrument Sans 400)', family: "'Instrument Sans Variable'", weight: 400, fallback: 'Arial', fallbackWeight: 400, samples: TEXT },
  { use: 'text bold (Instrument Sans 600)', family: "'Instrument Sans Variable'", weight: 600, fallback: 'Arial', fallbackWeight: 700, samples: TEXT },
];

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(url, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const results = await page.evaluate(async (CASES) => {
  const measure = (family, weight, text, spacing = '0') => {
    const span = document.createElement('span');
    span.textContent = text;
    Object.assign(span.style, { position: 'absolute', whiteSpace: 'nowrap', fontFamily: family, fontWeight: String(weight), fontSize: '100px', letterSpacing: spacing });
    document.body.append(span);
    const w = span.getBoundingClientRect().width;
    span.remove();
    return w;
  };
  const out = [];
  for (const c of CASES) {
    await document.fonts.load(`${c.weight} 100px ${c.family}`);
    let web = 0;
    let local = 0;
    for (const t of c.samples) {
      web += measure(c.family, c.weight, t, c.spacing);
      local += measure(c.fallback, c.fallbackWeight, t, c.spacing);
    }
    out.push({ use: c.use, fallback: c.fallback, sizeAdjust: `${((web / local) * 100).toFixed(1)}%` });
  }
  return out;
}, CASES);
console.table(results);
await browser.close();
