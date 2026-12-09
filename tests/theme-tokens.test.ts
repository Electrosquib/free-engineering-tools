import { describe, expect, it } from "vitest";
import tokens from "../src/assets/design/tokens.json";

// Sanity check: theme.css custom properties must match tokens.json values.
import { readFileSync } from "node:fs";

const cssText = readFileSync(new URL("../src/assets/design/theme.css", import.meta.url), "utf8");

const extract = (block: string): Record<string, string> => {
  const vars: Record<string, string> = {};
  for (const m of block.matchAll(/--([a-z-]+):\s*(#[0-9A-Fa-f]{6,8});/g)) {
    vars[m[1]] = m[2];
  }
  return vars;
};

describe("theme tokens", () => {
  it("light block matches tokens.json", () => {
    const lightBlock = cssText.slice(cssText.indexOf(":root"), cssText.indexOf('[data-theme="dark"]'));
    expect(extract(lightBlock)).toEqual(tokens.light);
  });

  it("dark block matches tokens.json", () => {
    const darkBlock = cssText.slice(cssText.indexOf('[data-theme="dark"]'));
    // Exclude color-scheme / non-token lines by only matching -- vars.
    expect(extract(darkBlock)).toEqual(tokens.dark);
  });
});