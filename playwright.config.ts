import { defineConfig } from "@playwright/test";

export default defineConfig({
  // Browser tests against the built static site.
  baseDir: ".",
  testDir: "tests/browser",
});