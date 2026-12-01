import { expect, test } from '@playwright/test';
import { isDemoBuild, PAGES, PHONE } from './site';

// Search engines and visitors without JavaScript get complete pages.
test.use({ javaScriptEnabled: false });

test.describe('without JavaScript', () => {
  for (const path of PAGES) {
    test(`${path} is readable and linked`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).not.toBeEmpty();
      await expect(page.locator('header nav').first().getByRole('link', { name: 'Services' })).toHaveCount(1);
      await expect(page.locator('footer')).toContainText('Privacy and your request');
      expect((await page.locator('main').innerText()).length).toBeGreaterThan(200);
    });
  }

  test('the request page offers the phone and email instead of a form that cannot work', async ({ page }) => {
    await page.goto('/quote/');
    await expect(page.getByText('The request form needs JavaScript')).toBeVisible();
    await expect(page.getByRole('link', { name: new RegExp(`phone \\(${PHONE}\\)`) })).toBeVisible();
    await expect(page.getByText('Loading the form…')).toBeHidden();
  });

  test('the grille still opens, one slat at a time, and leads to every service', async ({ page }) => {
    await page.goto('/');
    const grille = page.locator('#the-grille');
    await expect(grille.locator('details.slat')).toHaveCount(6);
    await expect(grille.getByRole('heading', { level: 3, name: 'Heating systems and boilers' })).toBeVisible();
    await grille.locator('summary', { hasText: 'Servicing and maintenance' }).click();
    await expect(grille.getByRole('heading', { level: 3, name: 'Servicing and maintenance' })).toBeVisible();
    await expect(grille.locator('details.slat').first()).not.toHaveAttribute('open', '');
    await grille.getByRole('link', { name: 'More about servicing and maintenance' }).click();
    await expect(page).toHaveURL(/\/services\/servicing\/$/);
  });

  test('a service page carries its description, its price and what is included', async ({ page }) => {
    await page.goto('/services/servicing/');
    await expect(page.getByRole('heading', { level: 1, name: 'Servicing and maintenance' })).toBeVisible();
    if (await isDemoBuild(page)) await expect(page.getByText('From £95')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Included' })).toBeVisible();
    await expect(page.getByText('A written record of every visit')).toBeVisible();
  });

  test('a project page shows its photograph, described, and says it is a demonstration', async ({ page }) => {
    await page.goto('/projects/two-outdoor-units-in-ivy/');
    const photo = page.locator('.project-cover img');
    await expect(photo).toBeVisible();
    expect(await photo.getAttribute('alt')).toBeTruthy();
    if (await isDemoBuild(page)) await expect(page.getByText("Demonstration project — stock photographs, not this business's own work.")).toBeVisible();
  });

  test('the menu opens without JavaScript on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/');
    await page.locator('.nav-narrow summary').click();
    await expect(page.locator('.nav-narrow').getByRole('link', { name: 'Contact' })).toBeVisible();
  });
});
