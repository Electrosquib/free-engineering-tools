import { describe, expect, it } from "vitest";
import { validateInput, validateValues } from "../src/engine/validate";
import type { CalculatorInput } from "../src/engine/schema";

const volts: CalculatorInput = { label: "Voltage", unit: { symbol: "V", siBase: "V", factor: 1 } };
const amps: CalculatorInput = { label: "Current", unit: { symbol: "A", siBase: "A", factor: 1 } };

describe("validateInput", () => {
  it("accepts a number", () => {
    expect(validateInput(12, volts)).toEqual({ kind: "ok", value: 12 });
  });

  it("coerces a numeric string", () => {
    expect(validateInput(" 12.5 ", volts)).toEqual({ kind: "ok", value: 12.5 });
  });

  it("errors on an empty value", () => {
    expect(validateInput("", volts)).toEqual({ kind: "error", reason: "Voltage is required." });
  });

  it("errors on a non-numeric string", () => {
    expect(validateInput("abc", volts)).toEqual({
      kind: "error",
      reason: "Voltage must be a finite number.",
    });
  });

  it("errors on NaN and Infinity", () => {
    expect(validateInput(NaN, volts).kind).toBe("error");
    expect(validateInput(Infinity, volts).kind).toBe("error");
  });

  it("enforces a minimum", () => {
    expect(validateInput(-1, volts, { min: 0 })).toEqual({
      kind: "error",
      reason: "Voltage must be at least 0.",
    });
    expect(validateInput(0, volts, { min: 0 })).toEqual({ kind: "ok", value: 0 });
  });

  it("enforces a maximum", () => {
    expect(validateInput(1000, volts, { max: 100 })).toEqual({
      kind: "error",
      reason: "Voltage must be at most 100.",
    });
  });

  it("rejects zero when required (divisor guard)", () => {
    expect(validateInput(0, amps, { required: true })).toEqual({
      kind: "error",
      reason: "Current is required and cannot be zero.",
    });
  });
});

describe("validateValues", () => {
  it("returns every value when all are valid", () => {
    expect(validateValues([12, 2], [volts, amps])).toEqual({ ok: true, values: [12, 2] });
  });

  it("returns the first error with its reason", () => {
    expect(validateValues([12, "x"], [volts, amps])).toEqual({
      ok: false,
      reason: "Current must be a finite number.",
    });
  });

  it("errors when the input count mismatches the spec", () => {
    expect(validateValues([12], [volts, amps])).toEqual({
      ok: false,
      reason: "Input count does not match the calculator definition.",
    });
  });

  it("applies per-index rules", () => {
    expect(validateValues([12, 0], [volts, amps], [{}, { required: true }])).toEqual({
      ok: false,
      reason: "Current is required and cannot be zero.",
    });
  });

  it("lets an optional blank field through as null", () => {
    expect(
      validateValues(["12", "", "6"], [volts, amps, volts], [
        { min: 0, optional: true },
        { min: 0, optional: true },
        { min: 0, optional: true },
      ]),
    ).toEqual({ ok: true, values: [12, null, 6] });
  });
});