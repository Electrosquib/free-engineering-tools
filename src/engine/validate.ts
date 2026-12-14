import type { CalculatorInput, EngineResult } from "./schema";

// Input validation for calculator specs (§11): invalid inputs return an
// explicit error, never a silent zero.

export interface ValidationRule {
  /** Reject values below this (inclusive). */
  min?: number;
  /** Reject values above this (inclusive). */
  max?: number;
  /** Require a non-zero value (e.g. a divisor). */
  required?: boolean;
  /** Allow a blank field (e.g. "solve for this quantity"). */
  optional?: boolean;
}

/** Validate one raw input value against its spec entry and rules. */
export function validateInput(
  raw: unknown,
  input: CalculatorInput,
  rule: ValidationRule = {},
): EngineResult {
  const blank = raw === "" || raw === null || raw === undefined;
  if (blank) {
    if (rule.optional) return { kind: "empty" };
    return { kind: "error", reason: `${input.label} is required.` };
  }
  const value = typeof raw === "number" ? raw : Number(String(raw).trim());
  if (!Number.isFinite(value)) {
    return { kind: "error", reason: `${input.label} must be a finite number.` };
  }
  if (rule.min !== undefined && value < rule.min) {
    return { kind: "error", reason: `${input.label} must be at least ${rule.min}.` };
  }
  if (rule.max !== undefined && value > rule.max) {
    return { kind: "error", reason: `${input.label} must be at most ${rule.max}.` };
  }
  if (rule.required && value === 0) {
    return { kind: "error", reason: `${input.label} is required and cannot be zero.` };
  }
  return { kind: "ok", value };
}

/** Collect every validated value (null for a blank optional field), or the first error. */
export function validateValues(
  raws: unknown[],
  inputs: CalculatorInput[],
  rules: ValidationRule[] = [],
): { ok: true; values: (number | null)[] } | { ok: false; reason: string } {
  if (raws.length !== inputs.length) {
    return { ok: false, reason: "Input count does not match the calculator definition." };
  }
  const values: (number | null)[] = [];
  for (let i = 0; i < inputs.length; i++) {
    const result = validateInput(raws[i], inputs[i], rules[i] ?? {});
    if (result.kind === "error") return { ok: false, reason: result.reason };
    values.push(result.kind === "empty" ? null : result.value);
  }
  return { ok: true, values };
}