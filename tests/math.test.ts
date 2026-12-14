import { describe, expect, it } from "vitest";
import { evaluate, allFinite } from "../src/engine/math";

// math.ts is the expression evaluator backing spec formulas and visitor input.
// Every path must return EngineResult and never throw.

describe("evaluate", () => {
  it("evaluates arithmetic", () => {
    expect(evaluate("2 + 3 * 4")).toEqual({ kind: "ok", value: 14 });
  });

  it("evaluates against a variable scope", () => {
    expect(evaluate("v / i", { v: 12, i: 2 })).toEqual({ kind: "ok", value: 6 });
  });

  it("exposes the function registry (sqrt, log10, pow)", () => {
    expect(evaluate("sqrt(16)")).toEqual({ kind: "ok", value: 4 });
    expect(evaluate("log10(1000)")).toEqual({ kind: "ok", value: 3 });
    expect(evaluate("pow(2, 10)")).toEqual({ kind: "ok", value: 1024 });
  });

  it("lets scope variables shadow registry functions", () => {
    expect(evaluate("log", { log: 42 })).toEqual({ kind: "ok", value: 42 });
  });

  it("errors on an empty expression", () => {
    expect(evaluate("   ")).toEqual({ kind: "error", reason: "Expression is empty." });
  });

  it("errors on a syntax error without throwing", () => {
    const r = evaluate("2 +* 3");
    expect(r.kind).toBe("error");
  });

  it("errors on division by zero (Infinity is not finite)", () => {
    expect(evaluate("1 / 0")).toEqual({
      kind: "error",
      reason: "Expression did not evaluate to a finite number.",
    });
  });

  it("errors on sqrt of a negative number (NaN)", () => {
    expect(evaluate("sqrt(-1)")).toEqual({
      kind: "error",
      reason: "Expression did not evaluate to a finite number.",
    });
  });
});

describe("allFinite", () => {
  it("is true when every value is finite", () => {
    expect(allFinite(1, 2, 3)).toBe(true);
  });

  it("is false on NaN, Infinity, or non-numbers", () => {
    expect(allFinite(1, NaN)).toBe(false);
    expect(allFinite(1, Infinity)).toBe(false);
    expect(allFinite(1, "2" as unknown as number)).toBe(false);
  });
});