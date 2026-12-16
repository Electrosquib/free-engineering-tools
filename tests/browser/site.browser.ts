import { expect, test } from 'playwright/test';

test('homepage search opens the matching calculator with the keyboard', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Engineering made simpler.');
  const search = page.getByRole('searchbox');
  await search.fill('OHM LAW');
  await search.press('Enter');

  await expect(page).toHaveURL(/\/calculators\/\?q=OHM\+LAW$/);
  await expect(page.getByRole('searchbox')).toHaveValue('OHM LAW');
  const results = page.getByRole('region', { name: 'Calculators' });
  const ohms = results.getByRole('link', { name: /^Ohm’s Law Calculator\b/i });
  await ohms.focus();
  await ohms.press('Enter');
  await expect(page).toHaveURL(/\/calculators\/ohms-law\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/ohm/i);
});

test('editing an unmatched search restores the directory', async ({ page }) => {
  await page.goto('/calculators/?q=no-such-calculator-zz99');
  const results = page.getByRole('region', { name: 'Calculators' });
  await expect(results.getByRole('status')).toHaveText('0 matches');
  const empty = results.getByText(/no matching calculators/i);
  await expect(empty).toBeVisible();
  await expect(results.getByRole('link', { name: /ohm/i })).toHaveCount(0);
  await page.getByRole('searchbox').clear();
  await expect(empty).toBeHidden();
  await expect(results.getByRole('link', { name: /^Ohm’s Law Calculator\b/i })).toBeVisible();
});

test('theme follows the system and a manual override persists across navigation', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const document = page.locator('html');
  const toggle = page.getByRole('button', { name: 'Dark mode' });
  await expect(document).toHaveAttribute('data-theme', 'dark');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');

  await toggle.click();
  await expect(document).toHaveAttribute('data-theme', 'light');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Calculators' }).click();
  await expect(page).toHaveURL(/\/calculators\/$/);
  await expect(document).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(document).toHaveAttribute('data-theme', 'light');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
});

test('directory disciplines link to populated static category pages', async ({ page }) => {
  await page.goto('/calculators/');
  const browse = page.getByRole('navigation', { name: 'Browse disciplines' });
  const links = await browse.getByRole('link').evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute('href')!));
  expect(links).toEqual(expect.arrayContaining(['conversions', 'electrical', 'electronics', 'energy', 'rf'].map(slug => `/calculators/${slug}/`)));
  expect(new Set(links).size).toBe(links.length);
  for (const path of links) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    const tools = page.getByRole('region', { name: 'Calculators', exact: true }).getByRole('link');
    expect(await tools.count()).toBeGreaterThan(0);
    expect(await tools.first().getAttribute('href')).not.toBe(path);
  }
});

test('calculator pages carry FAQ content, structured data, and social metadata', async ({ page }) => {
  await page.goto('/calculators/ohms-law/');
  expect(await page.locator('.faq-item h3').count()).toBeGreaterThanOrEqual(2);
  expect(await page.locator('.var-list li').count()).toBeGreaterThanOrEqual(3);
  await expect(page.getByRole('heading', { name: 'How it works' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Origin' })).toBeVisible();
  expect(await page.locator('.formula-math math').count()).toBeGreaterThanOrEqual(3);
  await expect(page.locator('.panel', { hasText: 'Assumptions & source' }).getByRole('link').first()).toHaveAttribute('href', /^https:\/\//);
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!);
  const types = ld['@graph'].map((node: { '@type': string }) => node['@type']);
  expect(types).toEqual(expect.arrayContaining(['Organization', 'WebSite', 'WebPage', 'BreadcrumbList', 'WebApplication', 'FAQPage']));
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/assets\/og\/electrical\.png$/);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://freeengineeringtools.com/calculators/ohms-law/');
  expect((await page.request.get('/llms.txt')).status()).toBe(200);
  expect((await page.request.get('/robots.txt')).status()).toBe(200);
  expect((await page.request.get('/sitemap.xml')).status()).toBe(200);
});

test('homepage, directory, and Ohm’s Law fit a narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const path of ['/', '/calculators/', '/calculators/ohms-law/']) {
    await test.step(path, async () => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }
});
