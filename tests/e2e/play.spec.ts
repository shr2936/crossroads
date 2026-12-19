import { expect, test, type Page } from '@playwright/test';

async function decide(page: Page, option: number) {
  await page.locator('input[name=option]').nth(option).check();
  await page.locator('input[name=why]').first().check();
  await page.getByRole('button', { name: 'Decide' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
}

let errors: string[];
test.beforeEach(({ page }) => {
  errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
});
test.afterEach(() => expect(errors).toEqual([]));

test('six figures; play history to the end, with progress kept across a reload', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.tile')).toHaveCount(6);
  await page.getByRole('link', { name: /Gandhi/ }).click();
  await page.getByRole('button', { name: 'Step into their place' }).click();
  await decide(page, 0);
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('How should the defiance begin?');
  await decide(page, 0);
  await decide(page, 0);
  await expect(page.locator('.branch-map')).toBeVisible();
  await expect(page.locator('.score')).toContainText('3 of 3');
  await expect(page.getByRole('heading', { name: 'What really happened next' })).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test('a counterfactual road is marked speculative and still reaches a conclusion', async ({ page }) => {
  await page.goto('/#/kennedy');
  await page.getByRole('button', { name: 'Step into their place' }).click();
  await decide(page, 1);
  await expect(page.locator('.banner')).toContainText('speculative');
  await decide(page, 1);
  await expect(page.getByText('An ending that did not happen.')).toBeVisible();
  await expect(page.locator('.score')).toContainText('0 of 1');
  await page.getByRole('button', { name: 'Play again' }).click();
  await expect(page.getByRole('button', { name: 'Step into their place' })).toBeVisible();
});

test('every figure can be started by keyboard', async ({ page }) => {
  for (const id of ['gandhi', 'mandela', 'kennedy', 'petrov', 'khanna', 'owens']) {
    await page.goto(`/#/${id}`);
    await page.getByRole('button', { name: 'Step into their place' }).press('Enter');
    await page.locator('input[name=option]').first().press('Space');
    await page.locator('input[name=why]').first().press('Space');
    await page.getByRole('button', { name: 'Decide' }).press('Enter');
    await expect(page.locator('.panel.yourchoice')).toBeVisible();
  }
});
