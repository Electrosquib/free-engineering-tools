import { expect, test } from 'playwright/test';

const path = '/calculators/voltage-divider/';

test('a favorite persists and directory filtering follows add and remove', async ({ page }) => {
  await page.goto(path);
  const favorite = page.getByRole('button', { name: 'Favorite', exact: true });
  await expect(favorite).toHaveAttribute('aria-pressed', 'false');
  await favorite.click();
  await expect(favorite).toHaveAttribute('aria-pressed', 'true');

  await page.goto('/calculators/');
  const directory = page.getByRole('region', { name: 'Calculators' });
  const onlyFavorites = directory.getByRole('button', { name: 'Favorites only' });
  await onlyFavorites.click();
  await expect(onlyFavorites).toHaveAttribute('aria-pressed', 'true');
  await expect(directory.getByRole('link')).toHaveCount(1);
  await directory.getByRole('link', { name: /^voltage divider/i }).click();
  await expect(favorite).toHaveAttribute('aria-pressed', 'true');
  await favorite.click();
  await expect(favorite).toHaveAttribute('aria-pressed', 'false');

  await page.goto('/calculators/');
  await onlyFavorites.click();
  await expect(directory.getByRole('link')).toHaveCount(0);
  await expect(directory.getByRole('status')).toHaveText('0 matches');
  await onlyFavorites.click();
  await expect(directory.getByRole('link', { name: /^voltage divider/i })).toBeVisible();
});

test('a copied share link restores values and units in an isolated session', async ({ page, context, browser }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(path);
  await page.getByRole('spinbutton', { name: 'Supply voltage' }).fill('24000');
  await page.getByRole('combobox', { name: 'Supply voltage unit' }).selectOption('mV');
  await expect(page.locator('[data-result]')).toHaveText('8 V');
  await page.getByRole('button', { name: 'Copy share link' }).click();
  await expect(page.getByText(/share link copied/i)).toBeVisible();
  const share = new URL(await page.evaluate(() => navigator.clipboard.readText()));
  expect(share.origin).toBe(new URL(page.url()).origin);
  expect(share.pathname).toBe(path);
  expect(share.search).toBe('');
  expect(share.hash).toMatch(/^#calc=.+/);

  const recipient = await browser.newContext();
  try {
    const sharedPage = await recipient.newPage();
    await sharedPage.goto(share.href);
    await expect(sharedPage.getByRole('spinbutton', { name: 'Supply voltage' })).toHaveValue('24000');
    await expect(sharedPage.getByRole('combobox', { name: 'Supply voltage unit' })).toHaveValue('mV');
    await expect(sharedPage.locator('[data-result]')).toHaveText('8 V');
  } finally {
    await recipient.close();
  }
});

test('Print opens the browser print flow and retains the result in print media', async ({ page }) => {
  await page.goto(path);
  await page.evaluate(() => { window.print = () => document.dispatchEvent(new Event('beforeprint')); });
  const print = page.getByRole('button', { name: 'Print', exact: true });
  await page.evaluate(() => {
    document.addEventListener('beforeprint', () => { document.documentElement.dataset.printRequested = 'true'; }, { once: true });
  });
  await print.click();
  await expect(page.locator('html')).toHaveAttribute('data-print-requested', 'true');
  await page.emulateMedia({ media: 'print' });
  await expect(print).toBeHidden();
  await expect(page.locator('[data-result]')).toBeVisible();
  await expect(page.locator('[data-result]')).toHaveText('4 V');
});
