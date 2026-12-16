import { describe, expect, it } from "vitest";
import { definitionById, counts } from "../src/engine/index";
import { ohmsResistance, ohmsVoltage, ohmsCurrent } from "../src/engine/ohms";
import { toSiBase, toSiBaseWithOffset, fromSiBase, formatResult } from "../src/engine/units";

// Sanity check: the single spec (ohms-law) must produce ≥1 self-check per
// spec (§22), and the engine functions must produce correct results.

describe("engine registry", () => {
  it("counts derive from the registry, not hardcoded (§20)", () => {
    const tools = [...definitionById.values()];
    expect(tools.map(t => t.slug)).toEqual(expect.arrayContaining(['ohms-law', 'voltage-divider', 'rc-low-pass-filter', 'battery-runtime', 'free-space-path-loss']));
    expect(new Set(tools.map(t => t.slug)).size).toBe(tools.length);
    expect(counts.published()).toBe(tools.length);
    expect(counts.verified()).toBe(tools.length);
    expect(counts.pending()).toBe(0);
  });

  it("definitionById resolves the ohms-law spec by slug", () => {
    const spec = definitionById.get("ohms-law");
    expect(spec?.title).toBe("Ohm’s Law Calculator");
  });
});

describe("ohms law functions", () => {
  it("ohmsResistance computes V/I correctly", () => {
    const r = ohmsResistance(12, 2);
    expect(r).toEqual({ kind: "ok", value: 6 });
  });

  it("ohmsResistance errors on zero current", () => {
    const r = ohmsResistance(12, 0);
    expect(r).toEqual({ kind: "error", reason: "Current is zero — division by zero." });
  });

  it("ohmsVoltage computes I×R correctly", () => {
    const r = ohmsVoltage(2, 6);
    expect(r).toEqual({ kind: "ok", value: 12 });
  });

  it("ohmsCurrent computes V/R correctly", () => {
    const r = ohmsCurrent(12, 6);
    expect(r).toEqual({ kind: "ok", value: 2 });
  });

  it("ohmsCurrent errors on zero resistance", () => {
    const r = ohmsCurrent(12, 0);
    expect(r).toEqual({ kind: "error", reason: "Resistance is zero — division by zero." });
  });

  it("non-finite inputs error out", () => {
    expect(ohmsResistance(NaN, 2)).toEqual({ kind: "error", reason: "Inputs must be finite numbers." });
    expect(ohmsVoltage(2, Infinity)).toEqual({ kind: "error", reason: "Inputs must be finite numbers." });
    expect(ohmsCurrent(12, NaN)).toEqual({ kind: "error", reason: "Inputs must be finite numbers." });
  });
});

describe("unit conversions", () => {
  const unit = { symbol: "V", siBase: "V", factor: 1 };

  it("toSiBase multiplies by factor", () => {
    expect(toSiBase(2, unit)).toEqual({ kind: "ok", value: 2 });
  });

  it("toSiBase errors on non-finite input", () => {
    expect(toSiBase(NaN, unit)).toEqual({ kind: "error", reason: "Input must be a finite number." });
  });

  it("toSiBaseWithOffset subtracts offset then applies factor", () => {
    const temp = { symbol: "°C", siBase: "K", factor: 1, offset: -273.15 };
    expect(toSiBaseWithOffset(0, temp)).toEqual({ kind: "ok", value: 273.15 });
    expect(toSiBaseWithOffset(100, temp)).toEqual({ kind: "ok", value: 373.15 });
  });

  it("fromSiBase applies offset then divides by factor", () => {
    const temp = { symbol: "°C", siBase: "K", factor: 1, offset: -273.15 };
    expect(fromSiBase(273.15, temp)).toEqual({ kind: "ok", value: 0 });
    expect(fromSiBase(373.15, temp)).toEqual({ kind: "ok", value: 100 });
  });

  it("fromSiBase errors on zero factor", () => {
    const zero = { symbol: "x", siBase: "x", factor: 0 };
    expect(fromSiBase(1, zero)).toEqual({ kind: "error", reason: "Conversion factor is zero." });
  });

  it("formatResult renders ok value or error reason", () => {
    expect(formatResult({ kind: "ok", value: 6 })).toBe("Result: 6");
    expect(formatResult({ kind: "error", reason: "Current is zero — division by zero." })).toBe("Error: Current is zero — division by zero.");
  });
});

describe("registry testCases", () => {
  it("each registry testCase aligns with the engine function", () => {
    const spec = definitionById.get("ohms-law");
    if (!spec) return;
    for (const tc of spec.testCases) {
      const v = tc.input.find(i => i.label === "Voltage")?.defaultValue ?? 0;
      const i = tc.input.find(i => i.label === "Current")?.defaultValue ?? 0;
      const result = ohmsResistance(v, i);
      // Expected results come from the same inputs; verify they align.
      expect(result).toEqual(tc.expected);
    }
  });
});