// Phone-width guards: buttons that fit, a grille that fits, grids that follow their count.
import { expect, test, type Page } from '@playwright/test';
import { toDetailsStep } from './site';

const NARROW = [320, 360, 390];
const CTA_PAGES = ['/', '/contact/', '/services/heat-pumps/', '/services/ventilation/', '/quote/', '/no-such-page/'];

const measureButtons = (page: Page) =>
  page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    return [...document.querySelectorAll<HTMLElement>('.button')]
      .filter((el) => el.offsetParent)
      .map((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const lines = new Set([...range.getClientRects()].filter((r) => r.width > 1).map((r) => Math.round(r.top))).size;
        const box = el.getBoundingClientRect();
        return { text: el.textContent?.trim() ?? '', lines, height: box.height, overflow: box.left < -0.5 || box.right > vw + 0.5 || el.scrollWidth > el.clientWidth + 1 };
      });
  });

for (const width of NARROW) {
  test(`at ${width} px every button label fits in at most two lines, inside its frame, 44 px or taller`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of CTA_PAGES) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      for (const b of await measureButtons(page)) {
        expect.soft(b.lines, `${path} "${b.text}"`).toBeLessThanOrEqual(2);
        expect.soft(b.overflow, `${path} "${b.text}" overflows`).toBe(false);
        expect.soft(b.height, `${path} "${b.text}" target`).toBeGreaterThanOrEqual(44);
      }
    }
  });

  test(`at ${width} px every slat of the grille stays inside its frame, its name unclipped`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const r = await page.evaluate(() => {
      const frame = document.querySelector('.grille-blades')!.getBoundingClientRect();
      return [...document.querySelectorAll<HTMLElement>('.slat-head')].map((s) => {
        const b = s.getBoundingClientRect();
        const name = s.querySelector<HTMLElement>('.slat-name')!;
        const n = name.getBoundingClientRect();
        return { inside: b.left >= frame.left - 0.5 && b.right <= frame.right + 0.5 && n.right <= frame.right + 0.5, height: b.height, clipped: name.scrollWidth > name.clientWidth + 1 };
      });
    });
    expect(r).toHaveLength(6);
    for (const s of r) {
      expect(s.inside).toBe(true);
      expect(s.clipped).toBe(false);
      expect(s.height).toBeGreaterThanOrEqual(44);
    }
  });
}

test('Back and Send request share one row at 320 px, each label on one line', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await toDetailsStep(page);
  await page.getByLabel('Your name').fill('Sam Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('sam@visitor.example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('button', { name: 'Send request' })).toBeVisible();
  const nav = (await measureButtons(page)).filter((b) => b.text === 'Back' || b.text === 'Send request');
  expect(nav).toHaveLength(2);
  for (const b of nav) {
    expect(b.lines, b.text).toBe(1);
    expect(b.overflow, b.text).toBe(false);
  }
});

test('project grids leave no half-empty last row', async ({ page }) => {
  for (const [width, path] of [
    [1440, '/projects/'],
    [768, '/projects/'],
    [1440, '/'],
    [768, '/'],
    [1440, '/projects/radiator-pipework-on-the-bench/'],
  ] as const) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(path, { waitUntil: 'networkidle' });
    const rows = await page.locator('.works').last().evaluate((grid) => {
      const g = grid.getBoundingClientRect();
      const byRow = new Map<number, number>();
      for (const c of grid.children) {
        const b = c.getBoundingClientRect();
        byRow.set(Math.round(b.top), (byRow.get(Math.round(b.top)) ?? 0) + b.width);
      }
      return [...byRow.values()].map((w) => w / g.width);
    });
    for (const filled of rows) expect(filled, `${width} ${path}`).toBeGreaterThan(0.9);
  }
});
