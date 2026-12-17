import { defineConfig } from "playwright/test";

const port = 4178;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests/browser",
  testMatch: "**/*.browser.ts", // Keep these out of Vitest's unit-test discovery.
  outputDir: "./node_modules/.cache/playwright-results",
  forbidOnly: true,
  use: {
    baseURL,
    browserName: "chromium",
    locale: "en-US",
    trace: "retain-on-failure",
  },
  webServer: {
    // Test the default ad-free build: the live AdSense loader throws in headless Chromium.
    command: `npm run build && npm run preview -- --host 127.0.0.1 --port ${port}`,
    env: { PUBLIC_ADSENSE_CLIENT: '', PUBLIC_AD_UNIT: '', PUBLIC_AD_UNIT_MAP: '', PUBLIC_CF_ANALYTICS_TOKEN: '' },
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});