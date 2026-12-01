import { expect, test, type Page } from '@playwright/test';
import { collectErrors, isDemoBuild, PHONE } from './site';

async function openForm(page: Page, query = '') {
  await page.goto('/quote/' + query, { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { level: 2, name: /The work/ })).toBeVisible();
}

test('from the work to a receipt: five steps in the order a surveyor asks, a grouped review, and an honest receipt', async ({ page }) => {
  const errors = collectErrors(page);
  await openForm(page);
  await expect(page.getByRole('listitem').filter({ hasText: 'The work' }).first()).toHaveAttribute('aria-current', 'step');
  await page.getByRole('radio', { name: /^Air source heat pumps/ }).check();
  await page.getByRole('radio', { name: 'Finding out whether my home is suitable' }).check();
  // The system and the home wait for their own steps.
  await expect(page.getByRole('group', { name: 'What heats your home now?' })).toBeHidden();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /The system now/ })).toBeFocused();
  await page.getByRole('radio', { name: 'Heating oil' }).check();
  await page.getByRole('radio', { name: 'Radiators' }).check();
  await page.getByRole('radio', { name: 'Yes, there is a cupboard or space' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /The home/ })).toBeFocused();
  await page.getByRole('radio', { name: 'A semi-detached house' }).check();
  await page.getByRole('radio', { name: 'About 1930 to 1980' }).check();
  await page.getByLabel('How many bedrooms?').fill('3');
  await page.getByRole('checkbox', { name: 'Loft insulation' }).check();
  await page.getByRole('radio', { name: /^Yes — a garden, yard or driveway/ }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /You and where/ })).toBeFocused();
  await page.getByLabel('Area or neighbourhood').fill('Oadby');
  await page.getByLabel(/Postcode/).fill('LE2 5AA');
  await page.getByRole('radio', { name: 'In a few months' }).check();
  await page.getByLabel(/Anything else we should know/).fill('The oil tank is at the end of the garden.');
  await page.getByLabel('Your name').fill('Rowan Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('rowan@visitor.example');
  await page.getByRole('radio', { name: 'Email' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  // Four blades tilted open: the steps already done.
  await expect(page.locator('.steps li.done')).toHaveCount(4);
  const review = page.locator('.review');
  await expect(review.getByRole('region', { name: 'The work' })).toContainText('Air source heat pumps');
  await expect(review.getByRole('region', { name: 'The system now' })).toContainText('Heating oil');
  await expect(review.getByRole('region', { name: 'The home' })).toContainText('A semi-detached house');
  await expect(review.getByRole('region', { name: 'The home' })).toContainText('Loft insulation');
  await expect(review.getByRole('region', { name: 'You and where' })).toContainText('Oadby, LE2 5AA');
  await expect(review.getByRole('region', { name: 'You and where' })).toContainText('In a few months');
  await expect(page.getByText('This asks for a quotation — it is not a booking.')).toBeVisible();
  await page.getByRole('button', { name: 'Send request' }).click();

  const receipt = page.locator('.receipt');
  await expect(receipt).toBeFocused();
  if (await isDemoBuild(page)) {
    await expect(receipt).toContainText('Demo request recorded');
    await expect(receipt).toContainText('Demo request — it was not sent to anyone.');
  }
  await expect(receipt.locator('.receipt-reference')).not.toBeEmpty();
  await expect(receipt).toContainText('Nothing is booked unless you accept the quotation.');
  await page.getByRole('button', { name: 'Start another request' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The work/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test('a step cannot be skipped: the problems are listed, linked and the first one focused', async ({ page }) => {
  await openForm(page);
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Choose a service.');
  await expect(page.getByRole('radio', { name: /^Heating systems and boilers/ })).toBeFocused();
  await page.getByRole('radio', { name: /^Heating systems and boilers/ }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Choose an option.');
  const group = page.getByRole('group', { name: 'What would you like done?' });
  await expect(group).toHaveAttribute('aria-describedby', /error/);
});

test('repairs: gas or carbon monoxide now shows the safety notice at once — 0800 111 999 or 999, not a quotation', async ({ page }) => {
  await openForm(page, '?service=repairs');
  await expect(page.locator('.notice--urgent')).toHaveCount(0);
  const danger = page.getByRole('group', { name: /smell gas, is a carbon monoxide alarm sounding/ });
  await danger.getByRole('radio', { name: 'Yes' }).check();
  const notice = page.locator('.notice--urgent');
  await expect(notice).toBeVisible();
  await expect(notice).toHaveAttribute('role', 'alert');
  await expect(notice).toContainText('This form is not for emergencies.');
  await expect(notice).toContainText('0800 111 999');
  await expect(notice).toContainText('call 999');
  // It promises no response time and offers no call-out.
  expect(await notice.innerText()).not.toMatch(/24\s*\/\s*7|within|minutes|call-?out|same day/i);
  await danger.getByRole('radio', { name: 'No' }).check();
  await expect(notice).toHaveCount(0);
});

test('the form names what it never asks for, and offers the gas and carbon monoxide guidance before anything else', async ({ page }) => {
  await openForm(page);
  const inline = page.locator('.safety-inline');
  await expect(inline).toBeVisible();
  await inline.locator('summary').click();
  await expect(inline).toContainText('0800 111 999 in Great Britain');
  await page.getByRole('radio', { name: /^Ventilation and condensation/ }).check();
  await page.getByRole('checkbox', { name: 'Condensation on windows' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('radio', { name: 'A flat or apartment' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Please don’t include alarm or key-safe codes, when the home is empty, or bank or card details.')).toBeVisible();
  // Never asked as a question: codes, when the home is empty, bank details, income or benefits.
  const legends = (await page.locator('.quote-form legend, .quote-form label.field-label').allInnerTexts()).join('\n');
  expect(legends).not.toMatch(/\bcodes?\b|empty|away|bank|sort code|account|income|benefit/i);
});

test('contact details: an email or a phone is needed, and a chosen reply method needs its detail', async ({ page }) => {
  await openForm(page, '?service=air-conditioning');
  await expect(page.getByRole('radio', { name: /^Air conditioning/ })).toBeChecked();
  await page.getByRole('radio', { name: 'Cool rooms in summer' }).check();
  await page.getByRole('checkbox', { name: 'Bedrooms' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('radio', { name: 'A bungalow' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Area or neighbourhood').fill('Thurmaston');
  await page.getByLabel('Your name').fill('Sam Example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Enter an email address or a phone number.');
  await page.getByRole('radio', { name: 'Phone call' }).check();
  await page.getByRole('textbox', { name: /^Email/ }).fill('sam@visitor.example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Add your phone number, or choose another way to contact you.');
  await page.getByRole('textbox', { name: /^Phone/ }).fill('0116 496 0999');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  await page.getByRole('button', { name: /Change\s*the home/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The home/ })).toBeFocused();
});

test('while the business pauses requests, the form gives way to the phone and email', async ({ page }) => {
  test.skip(!(await page.goto('/').then(() => isDemoBuild(page))), 'demo dashboard only (the live rehearsal pauses a live business)');
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/settings/inquiries');
  const toggle = page.getByRole('switch', { name: 'Take requests online' });
  await expect(toggle).toBeChecked();
  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await page.locator('form').filter({ has: toggle }).getByRole('button', { name: /^Save/ }).click();
  await expect(page.getByRole('status').or(page.getByRole('alert')).filter({ hasText: /saved/i }).first()).toBeVisible();
  await page.goto('/quote/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { name: 'Online requests are paused' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(page.locator('.quote-main').getByRole('link', { name: PHONE })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continue' })).toHaveCount(0);
});
