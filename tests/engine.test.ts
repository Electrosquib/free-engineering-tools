import { describe, expect, it } from "vitest";
import { definitionById, counts } from "../src/engine/index";
import { ohmsResistance, ohmsVoltage, ohmsCurrent } from "../src/engine/ohms";

// Sanity check: the single spec (ohms-law) must produce ≥1 self-check per
// spec (§22), and the engine functions must produce correct results.

describe("engine registry", () => {
  it("counts derive from the registry, not hardcoded (§20)", () => {
    // Only one spec, pending + unpublished.
    expect(counts.published()).toBe(0);
    expect(counts.verified()).toBe(0);
    expect(counts.pending()).toBe(1);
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

  it("registry testCases match ohmsResistance outputs", () => {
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