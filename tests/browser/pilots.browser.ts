import { expect, test, type Locator } from 'playwright/test';

const pilots = [
  {
    slug: 'voltage-divider', title: /^voltage divider/i,
    labels: [/^supply voltage\b/i, /^upper resistance\b/i, /^lower resistance\b/i],
    editedIndex: 0, newInput: '24', invalidInput: '',
    before: 4, after: 8, unit: 'V', tolerance: 0.001,
  },
  {
    slug: 'rc-low-pass-filter', title: /RC low[ -]pass filter/i,
    labels: [/^resistance\b/i, /^capacitance\b/i, /^signal frequency\b/i],
    editedIndex: 0, newInput: '2', invalidInput: '0',
    before: 1591.54943, after: 795.774715, unit: 'Hz', tolerance: 0.01,
  },
  {
    slug: 'battery-runtime', title: /battery runtime/i,
    labels: [/^usable capacity\b/i, /^average current\b/i],
    editedIndex: 1, newInput: '500', invalidInput: '0',
    before: 10, after: 5, unit: 'h', tolerance: 0.001,
  },
  {
    slug: 'free-space-path-loss', title: /free[ -]space path loss/i,
    labels: [/^frequency\b/i, /^distance\b/i],
    editedIndex: 1, newInput: '2', invalidInput: '0',
    before: 100.052008, after: 106.072608, unit: 'dB', tolerance: 0.01,
  },
] as const;

function readQuantity(text: string | null, unit: string): number {
  const match = text?.match(new RegExp(`([+−-]?[\\d,]+(?:\\.\\d+)?(?:e[+\\-]?\\d+)?)\\s*${unit}\\b`, 'i'));
  return match ? Number(match[1].replaceAll(',', '').replace('−', '-')) : NaN;
}

async function expectQuantity(result: Locator, unit: string, value: number, tolerance: number) {
  await expect(result).toBeVisible();
  await expect.poll(async () => Math.abs(readQuantity(await result.textContent(), unit) - value), {
    message: `expected a rendered result of ${value} ${unit} ± ${tolerance}`,
  }).toBeLessThanOrEqual(tolerance);
}

for (const pilot of pilots) {
  test(`${pilot.slug} is linked and recalculates from valid input`, async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    const path = `/calculators/${pilot.slug}/`;

    await page.goto('/calculators/');
    const directory = page.getByRole('region', { name: 'Calculators' });
    const link = directory.getByRole('link', { name: pilot.title });
    await expect(link).toHaveAttribute('href', path);
    await link.click();
    await expect(page).toHaveURL(path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(pilot.title);

    const fields = pilot.labels.map(name => page.getByRole('spinbutton', { name }));
    for (const field of fields) await expect(field).toBeEditable();
    const primary = page.locator('[data-result]').first();
    await expectQuantity(primary, pilot.unit, pilot.before, pilot.tolerance);

    const edited = fields[pilot.editedIndex];
    await edited.fill(pilot.newInput);
    await expectQuantity(primary, pilot.unit, pilot.after, pilot.tolerance);

    await edited.fill(pilot.invalidInput);
    await expect.poll(async () => (await primary.allTextContents()).some(text =>
      Number.isFinite(readQuantity(text, pilot.unit))), {
      message: 'invalid input must not leave a numeric result visible',
    }).toBe(false);
    await edited.fill(pilot.newInput);
    await expectQuantity(primary, pilot.unit, pilot.after, pilot.tolerance);
    await page.getByRole('button', { name: 'Reset example' }).click();
    await expectQuantity(primary, pilot.unit, pilot.before, pilot.tolerance);
    expect(pageErrors).toEqual([]);
  });
}

test('RC low-pass filter applies frequency units and resets the worked example', async ({ page }) => {
  await page.goto('/calculators/rc-low-pass-filter/');
  const results = page.getByRole('region', { name: 'Results' });
  const gain = results.locator('[data-result]').nth(1);
  const chart = page.getByRole('img', { name: /RC magnitude response/i });
  const frequency = page.getByRole('spinbutton', { name: 'Signal frequency', exact: true });
  const unit = page.getByRole('combobox', { name: 'Signal frequency unit' });

  await expect(chart).toBeVisible();
  await expect(unit).toHaveValue('kHz');
  await expectQuantity(gain, 'dB', -1.44507, 0.001);
  await unit.selectOption('Hz');
  await expectQuantity(gain, 'dB', -0.00000171452555, 0.00000001);
  await frequency.fill('1000');
  await expectQuantity(gain, 'dB', -1.44507, 0.001);

  await page.getByRole('button', { name: 'Reset example' }).click();
  await expect(frequency).toHaveValue('1');
  await expect(unit).toHaveValue('kHz');
  await expectQuantity(gain, 'dB', -1.44507, 0.001);
});
