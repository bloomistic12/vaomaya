import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
const art = JSON.parse(readFileSync('src/content/artwork.json', 'utf8'));
test.beforeEach(async ({ page }) => {
  page.errors = [];
  page.on('pageerror', (err) => page.errors.push(err.message));
  page.on('response', (r) => {
    if (r.status() >= 400) page.errors.push(r.url());
  });
  await page.goto('/');
  await expect(page.locator('#thoughts button')).toHaveCount(4);
});
test.afterEach(async ({ page }) => expect(page.errors).toEqual([]));
test('All 16 readings and back navigation', async ({ page }) => {
  const options = page.locator('#thoughts button');
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      await options.nth(i).click();
      await options.nth(j).click();
      await expect(page.locator('#consult .byline')).toBeVisible();
      await page.locator('#consult .back').first().click();
      await page.locator('#consult .back').first().click();
    }
});
test('Artwork opens and enlarges', async ({ page }) => {
  const controls = page.locator('.artTap,#goods button');
  await expect(controls).toHaveCount(14);
  for (const control of await controls.all()) {
    await control.evaluate((b) => b.click());
    await expect(page.locator('#box .label').first()).toHaveText(art.en[0]);
    await expect(page.locator('#box blockquote p')).toBeVisible();
    await page.locator('.artImage').click();
    await expect(page.locator('#largeView')).toBeVisible();
    await page.locator('#largeView button').first().click();
    await page.locator('#box .close').first().click();
  }
});
test('Language picker and translated artwork headings', async ({ page }) => {
  for (const lang of Object.keys(art)) {
    await page.locator('#locale').click();
    const option = page.locator('#langList button[lang="' + lang + '"]');
    if (!(await option.count())) await page.locator('#langList button.wide').click();
    await option.first().click();
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await page
      .locator('.artTap')
      .first()
      .evaluate((b) => b.click());
    await expect(page.locator('#box .label').first()).toHaveText(art[lang][0]);
    await page.locator('#box .close').first().click();
  }
});
test('Seven tour stops', async ({ page }) => {
  await page.locator('#ask').click();
  await page.locator('#tourBegin').click();
  for (let i = 0; i < 7; i++) {
    await expect(page.locator('.taraFocus')).toHaveCount(1);
    await page.locator('#tourAdvance').click();
  }
  await expect(page.locator('#fairyBox')).toBeHidden();
});
test('Assessment validates missing answers and produces a summary', async ({ page }) => {
  await page.locator('#startQuiz').click();
  const next = page.locator('#panel .dark').last();
  await next.click();
  await expect(page.locator('#missing')).not.toBeEmpty();
  for (let i = 0; i < 4; i++) {
    const fields = page.locator('#panel fieldset');
    await expect(fields).toHaveCount(5);
    for (const field of await fields.all())
      await field
        .locator('input')
        .first()
        .evaluate((b) => b.click());
    await next.click();
  }
  await next.click();
  await expect(page.locator('#modalTitle')).toHaveText('Your first insight');
});
