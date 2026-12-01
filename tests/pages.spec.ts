import { expect, test } from '@playwright/test';
import { collectErrors, isDemoBuild, PAGES, PHONE, sideways, solidPng, WIDTHS } from './site';

test.describe('every page', () => {
  for (const path of PAGES) {
    test(`${path} — one h1, no errors, every image described, nothing sideways`, async ({ page }) => {
      const errors = collectErrors(page);
      const response = await page.goto(path, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('main')).toBeVisible();
      expect(await page.locator('img:not([alt])').count()).toBe(0);
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        expect(await sideways(page), `${path} at ${width}px`).toBeLessThanOrEqual(0);
      }
      expect(errors).toEqual([]);
    });
  }
});

test('a built page is drawn once: when nothing changed since the build, its live refresh changes nothing', async ({ page }) => {
  for (const path of ['/', '/projects/a-heat-pump-beside-a-white-wall/', '/services/heat-pumps/', '/quote/']) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-live-data', 'unchanged');
  }
});

test('an unknown address answers 404 with a "Page not found" page and the way back', async ({ page }) => {
  const errors = collectErrors(page);
  const response = await page.goto('/no-such-page/', { waitUntil: 'networkidle' });
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Home' }).first()).toBeVisible();
  expect(errors).toEqual([]);
});

test('the header menu works on a phone, and the current page is marked', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/about/');
  const menu = page.locator('.nav-narrow summary');
  await expect(menu).toBeVisible();
  await menu.click();
  const about = page.locator('.nav-narrow').getByRole('link', { name: 'About' });
  await expect(about).toHaveAttribute('aria-current', 'page');
  await page.locator('.nav-narrow').getByRole('link', { name: 'Services' }).click();
  await expect(page).toHaveURL(/\/services\/$/);
});

test('the grille: one slat per service, one open at a time, each opening onto its service', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto('/', { waitUntil: 'networkidle' });
  const grille = page.locator('#the-grille');
  const slats = grille.locator('details.slat');
  await expect(slats).toHaveCount(6);
  // The first slat is open: its photograph, what is included and the way to ask.
  await expect(slats.nth(0)).toHaveAttribute('open', '');
  await expect(grille.getByRole('heading', { level: 3, name: 'Heating systems and boilers' })).toBeVisible();
  // Opening another closes the first (one exclusive group).
  const ac = grille.locator('summary', { hasText: 'Air conditioning' });
  await ac.click();
  await expect(slats.nth(2)).toHaveAttribute('open', '');
  await expect(slats.nth(0)).not.toHaveAttribute('open', '');
  await expect(grille.getByRole('heading', { level: 3, name: 'Air conditioning' })).toBeVisible();
  await expect(slats.nth(2)).toContainText('From £1,800');
  // The open blade is drawn tilted and in the accent colour, not only announced.
  await expect.poll(() => slats.nth(2).locator('.slat-blade').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(58, 67, 163)');
  await slats.nth(2).getByRole('link', { name: 'Ask about air conditioning' }).click();
  await expect(page).toHaveURL(/\/quote\/\?service=air-conditioning$/);
  await expect(page.getByRole('radio', { name: /^Air conditioning/ })).toBeChecked();
  // The keyboard reaches and opens a slat.
  await page.goto('/');
  const repairs = grille.locator('summary', { hasText: 'Repairs and fault finding' });
  await repairs.focus();
  await page.keyboard.press('Enter');
  await expect(slats.nth(5)).toHaveAttribute('open', '');
  await expect(slats.nth(5).getByRole('link', { name: 'More about repairs and fault finding' })).toHaveAttribute('href', '/services/repairs/');
  expect(errors).toEqual([]);
});

test('the gas and carbon monoxide notice: on the home page, the contact page (#safety) and the request form — never an emergency promise', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Smell gas? Carbon monoxide alarm sounding?' }).first()).toBeVisible();
  // The demo's words name Great Britain's numbers; a live business sets its own (CUSTOMIZE.md).
  if (await isDemoBuild(page)) await expect(page.locator('#home-safety')).toContainText('0800 111 999');
  await page.getByRole('link', { name: 'What to do now' }).click();
  await expect(page).toHaveURL(/\/contact\/#safety$/);
  await expect(page.locator('#safety')).toBeInViewport();
  for (const path of ['/', '/services/', '/contact/', '/quote/']) {
    await page.goto(path);
    const body = await page.locator('body').innerText();
    expect(body, path).not.toMatch(/24\s*\/\s*7|24 hours|emergency call-?out|any time of (the )?day|same[- ]day|rapid response/i);
  }
});

test('projects: filtering by service, and the demonstration label on every project', async ({ page }) => {
  test.skip(!(await page.goto('/').then(() => isDemoBuild(page))), 'demo projects only');
  await page.goto('/projects/', { waitUntil: 'networkidle' });
  await expect(page.locator('.work')).toHaveCount(5);
  await page.getByRole('button', { name: 'Heating systems and boilers' }).click();
  await expect(page.locator('.work')).toHaveCount(3);
  await expect(page.getByRole('status')).toHaveText('3 projects shown');
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await expect(page.locator('.work')).toHaveCount(5);
  await page.goto('/projects/two-outdoor-units-in-ivy/');
  await expect(page.getByText("Demonstration project — stock photographs, not this business's own work.")).toBeVisible();
});

test('before and after: an owner pairs two photos, and visitors get a slider that works with the keyboard', async ({ page }) => {
  test.skip(!(await page.goto('/').then(() => isDemoBuild(page))), 'demo dashboard only');
  // The bundled demo has no before/after (no genuine matching stock pair exists), so the owner adds
  // one in the demo dashboard — with two plain synthetic images, never unrelated photographs.
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/projects');
  await page.getByRole('link', { name: /A wall thermostat/ }).first().click();
  await page.locator('#sbe-photos input[type=file]').setInputFiles([
    { name: 'before.png', mimeType: 'image/png', buffer: await solidPng(640, 427, [168, 150, 132]) },
    { name: 'after.png', mimeType: 'image/png', buffer: await solidPng(640, 427, [47, 74, 63]) },
  ]);
  for (const [n, role] of [[2, 'Before'], [3, 'After']] as const) {
    await page.getByLabel(`Describe photo ${n}`).fill(`Test image ${role.toLowerCase()}`);
    await page.locator('#sbe-photos .sbe-image-card').nth(n - 1).getByLabel('Shows').selectOption({ label: role });
  }
  await page.getByRole('button', { name: 'Save photos' }).click();
  await expect(page.getByText('Photos saved')).toBeVisible();
  await page.goto('/projects/a-wall-thermostat/', { waitUntil: 'networkidle' });
  const slider = page.getByRole('slider', { name: /Compare before and after/ });
  await expect(slider).toHaveValue('50');
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(slider).toHaveValue('52');
  await expect(slider).toHaveAttribute('aria-valuetext', '52% before, 48% after');
});

test('the demo is never indexed and says it is a demo on every page', async ({ page, request }) => {
  test.skip(!(await page.goto('/').then(() => isDemoBuild(page))), 'demo build only (seo.spec.ts covers a live build)');
  for (const path of ['/', '/services/heat-pumps/', '/quote/']) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.getByRole('note').first()).toContainText('Demo website');
  }
  expect((await request.get('/sitemap.xml')).status()).toBe(404);
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
  void PHONE;
});
