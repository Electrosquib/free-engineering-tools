import { compile } from "mathjs";
import type { EngineResult } from "./schema";

// Mathematical function registry. Expressions come from spec formulas and from
// visitor-entered inputs; everything evaluates through mathjs so the browser
// never sees eval(). Results are guarded for finiteness before use.

type NumFn = (...args: number[]) => number;

const SAFE_FUNCTIONS: Record<string, NumFn> = {
  sqrt: Math.sqrt,
  cbrt: Math.cbrt,
  abs: Math.abs,
  exp: Math.exp,
  log: Math.log,
  log10: Math.log10,
  log2: Math.log2,
  ln: Math.log,
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  asin: Math.asin,
  acos: Math.acos,
  atan: Math.atan,
  pow: Math.pow,
  round: Math.round,
  floor: Math.floor,
  ceil: Math.ceil,
  min: Math.min,
  max: Math.max,
};

/** Evaluate a mathjs expression against a scope of named variables. */
export function evaluate(expression: string, scope: Record<string, number> = {}): EngineResult {
  const trimmed = expression.trim();
  if (!trimmed) return { kind: "error", reason: "Expression is empty." };
  try {
    const node = compile(trimmed);
    // Variables win over the function registry so a spec can shadow `log` etc.
    const value = node.evaluate({ ...SAFE_FUNCTIONS, ...scope }) as number;
    if (typeof value !== "number" || !Number.isFinite(value)) {
      return { kind: "error", reason: "Expression did not evaluate to a finite number." };
    }
    return { kind: "ok", value };
  } catch (err) {
    return { kind: "error", reason: err instanceof Error ? err.message : "Invalid expression." };
  }
}

/** True when every value in the scope is finite — guards division and roots. */
export function allFinite(...values: number[]): boolean {
  return values.every((v) => typeof v === "number" && Number.isFinite(v));
}

export { SAFE_FUNCTIONS };