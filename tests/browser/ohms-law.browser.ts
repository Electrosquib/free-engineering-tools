import { expect, test } from 'playwright/test';

const path = '/calculators/ohms-law/';

test('homepage worked-example link loads Ohm’s Law inputs and result', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /try a worked example/i }).click();
  await expect(page).toHaveURL(/\/calculators\/ohms-law\/#ohms-example$/);
  await expect(page.getByRole('spinbutton', { name: /^voltage/i })).toHaveValue('12');
  await expect(page.getByRole('spinbutton', { name: /^resistance/i })).toHaveValue('100');
  await expect(page.getByRole('spinbutton', { name: /^current/i })).toHaveValue('');
  await expect(page.getByRole('region', { name: 'Results' }).getByRole('status')).toContainText('0.12 A');
  await expect(page.getByRole('region', { name: 'Results' })).toContainText('1.44 W');
});

test('Ohm’s Law solves the missing quantity live and clears results', async ({ page }) => {
  await page.goto(path);
  const voltage = page.getByRole('spinbutton', { name: /^voltage/i });
  const current = page.getByRole('spinbutton', { name: /^current/i });
  const resistance = page.getByRole('spinbutton', { name: /^resistance/i });
  const result = page.getByRole('region', { name: 'Results' }).getByRole('status');

  await current.fill('0.2');
  await resistance.fill('120');
  await expect(result).toContainText('24 V');
  await resistance.fill('');
  await voltage.fill('12');
  await expect(result).toContainText('60 Ω');

  await page.getByRole('button', { name: 'Clear' }).click();
  for (const input of [voltage, current, resistance]) await expect(input).toHaveValue('');
  await expect(result).toHaveText(/Solved value\s*—/);
});

test('Ohm’s Law reports division by zero and refuses a fully filled form', async ({ page }) => {
  await page.goto(path);
  const result = page.getByRole('region', { name: 'Results' }).getByRole('status');
  await page.getByRole('button', { name: 'Load example' }).click();
  await expect(result).toContainText('0.12 A');

  await page.getByRole('spinbutton', { name: /^resistance/i }).fill('0');
  await expect(result).toContainText(/division by zero/i);
  await expect(result).not.toContainText('0.12 A');
  await page.getByRole('spinbutton', { name: /^current/i }).fill('1');
  await expect(result).toContainText(/leave one field blank/i);
});
