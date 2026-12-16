import { expect, test } from 'playwright/test';
import { catalog } from '../../src/engine/catalog';

for (const tool of catalog) {
  test(`${tool.slug} renders its independently expected outputs`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    const response = await page.goto(`/calculators/${tool.slug}/`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(tool.title);
    const outputs = page.locator('[data-result]');
    await expect(outputs).toHaveCount(tool.example.length);
    await expect(outputs.first()).not.toHaveText('—');
    for (const [i, expected] of tool.example.entries()) {
      const text = await outputs.nth(i).innerText();
      const unit = tool.outputs[i].unit;
      if (unit) expect(text.endsWith(` ${unit}`)).toBe(true);
      const actual = Number(text.trim().split(/\s+/, 1)[0].replaceAll(',', ''));
      expect(Math.abs(actual - expected), `${tool.slug}: ${text}`).toBeLessThanOrEqual(Math.max(1e-12, Math.abs(expected) * 1e-6));
    }
    expect(errors).toEqual([]);
  });
}

test('a conversion updates on units, rejects invalid values, and resets', async ({ page }) => {
  await page.goto('/calculators/temperature-conversion/');
  const input = page.getByRole('spinbutton', { name: 'Temperature to convert', exact: true });
  const unit = page.getByLabel('Temperature to convert unit', { exact: true });
  const results = page.locator('[data-result]');
  await expect(results).toHaveText(['273.15 K', '0 °C', '32 °F']);
  await unit.selectOption('°F');
  await input.fill('212');
  await input.press('Enter');
  await expect(results).toHaveText(['373.15 K', '100 °C', '212 °F']);
  await input.fill('-500');
  await expect(results).toHaveText(['—', '—', '—']);
  await expect(page.getByText(/outside the permitted range/)).toBeVisible();
  await page.getByRole('button', { name: 'Reset example' }).click();
  await expect(results).toHaveText(['273.15 K', '0 °C', '32 °F']);
});
