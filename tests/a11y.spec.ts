import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { PAGES, toDetailsStep } from './site';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const scan = async (page: Page) => (await new AxeBuilder({ page }).withTags(TAGS).analyze()).violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(', ')}`);

for (const path of [...PAGES, '/no-such-page/']) {
  test(`axe: ${path}`, async ({ page }) => {
    // axe-core on a long page in Firefox needs more than 90 s on a busy shared machine (load ~450 measured).
    test.setTimeout(180_000);
    await page.goto(path, { waitUntil: 'networkidle' });
    expect(await scan(page)).toEqual([]);
  });
}

test('axe: the grille with another slat open, at phone width', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('#the-grille summary', { hasText: 'Ventilation and condensation' }).click();
  await expect(page.locator('#the-grille details.slat').nth(3)).toHaveAttribute('open', '');
  expect(await scan(page)).toEqual([]);
});

test('axe: the request form, step by step, with errors showing, the urgent notice, and the receipt', async ({ page, browserName }) => {
  // Firefox 159 (Playwright's build) crashes the page when the form moves on after axe-core has run on it
  // (collection TESTING.md, Phase 07B). Test tooling, not a visitor-facing crash: kept in Chromium and WebKit.
  test.skip(browserName === 'firefox', 'Firefox crashes after axe-core runs mid-form (test tooling, documented in TESTING.md)');
  test.setTimeout(180_000);
  await page.goto('/quote/?service=repairs', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Continue' }).click(); // errors shown
  expect(await scan(page)).toEqual([]);
  await page.getByRole('group', { name: /smell gas, is a carbon monoxide alarm sounding/ }).getByRole('radio', { name: 'Yes' }).check();
  await expect(page.locator('.notice--urgent')).toBeVisible();
  expect(await scan(page)).toEqual([]);
  await toDetailsStep(page);
  expect(await scan(page)).toEqual([]);
  await page.getByLabel('Your name').fill('Alex Example');
  await page.getByRole('textbox', { name: /^Phone/ }).fill('0116 496 0777');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  expect(await scan(page)).toEqual([]);
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.locator('.receipt')).toBeVisible();
  expect(await scan(page)).toEqual([]);
});

test('keyboard: the skip link leads to the content and focus is always visible', async ({ page, browserName }) => {
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.keyboard.press(tab);
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press(tab);
    const outline = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return 'none';
      const s = getComputedStyle(el);
      return s.outlineStyle === 'none' || s.outlineWidth === '0px' ? 'none' : s.outlineStyle;
    });
    expect(outline).not.toBe('none');
  }
});

test('reduced motion: the hero blades stand open without animating, and links move without a transition', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/');
  expect(await page.locator('.link-arrow').first().evaluate((el) => getComputedStyle(el, '::after').transitionDuration)).toBe('0s');
  const blade = page.locator('.register-blades .blade').first();
  expect(await blade.evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
  // Already open: the photograph is visible at once.
  expect(await blade.evaluate((el) => getComputedStyle(el).transform)).not.toBe('none');
  expect(await page.locator('.slat-blade').first().evaluate((el) => getComputedStyle(el).transitionDuration)).toBe('0s');
  await context.close();
});

test('touch targets: links and buttons in the header, grille, form and footer are at least 44 px high', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['/', '/quote/', '/projects/two-outdoor-units-in-ivy/', '/contact/']) {
    await page.goto(path, { waitUntil: 'networkidle' });
    const small = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('header a, header summary, main button, main .choice, main .link-arrow, main summary, footer a, .crumbs a, .hero-safety a, .safety-inline summary')]
        .filter((el) => el.offsetParent !== null)
        .filter((el) => el.getBoundingClientRect().height < 44)
        .map((el) => `${el.tagName.toLowerCase()}.${el.className}: ${Math.round(el.getBoundingClientRect().height)}px "${el.textContent?.trim().slice(0, 30)}"`),
    );
    expect(small, path).toEqual([]);
  }
});
