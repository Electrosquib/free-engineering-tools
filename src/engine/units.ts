import type { EngineResult, InputUnit } from "./schema";

// Unit conversions for calculator inputs. Canonical SI base is implied by the
// spec's unit table; conversions are factor + optional offset (temperature).
//
// Contract (mirrors tests/engine.test.ts):
//   toSiBase(value, unit)          -> value * factor
//   toSiBaseWithOffset(value, unit)-> value * factor - offset
//   fromSiBase(si, unit)           -> (si + offset) / factor

export const VOLT_UNITS: Record<string, InputUnit> = {
  V: { symbol: "V", siBase: "V", factor: 1 },
  kV: { symbol: "kV", siBase: "V", factor: 1e3 },
  mV: { symbol: "mV", siBase: "V", factor: 1e-3 },
  uV: { symbol: "µV", siBase: "V", factor: 1e-6 },
};

export const AMP_UNITS: Record<string, InputUnit> = {
  A: { symbol: "A", siBase: "A", factor: 1 },
  kA: { symbol: "kA", siBase: "A", factor: 1e3 },
  mA: { symbol: "mA", siBase: "A", factor: 1e-3 },
  uA: { symbol: "µA", siBase: "A", factor: 1e-6 },
};

export const OHM_UNITS: Record<string, InputUnit> = {
  Ω: { symbol: "Ω", siBase: "Ω", factor: 1 },
  kΩ: { symbol: "kΩ", siBase: "Ω", factor: 1e3 },
  MΩ: { symbol: "MΩ", siBase: "Ω", factor: 1e6 },
  mΩ: { symbol: "mΩ", siBase: "Ω", factor: 1e-3 },
};

// Temperature units carry an offset because their zero points differ from K.
export const TEMP_UNITS: Record<string, InputUnit> = {
  K: { symbol: "K", siBase: "K", factor: 1 },
  C: { symbol: "°C", siBase: "K", factor: 1, offset: -273.15 },
  F: { symbol: "°F", siBase: "K", factor: 5 / 9, offset: -459.67 },
};

/** Convert a display-unit value to the SI base used by the calculation. */
export function toSiBase(value: number, unit: InputUnit): EngineResult {
  if (!Number.isFinite(value)) {
    return { kind: "error", reason: "Input must be a finite number." };
  }
  if (unit.factor === 0) {
    return { kind: "error", reason: "Conversion factor is zero." };
  }
  return { kind: "ok", value: value * unit.factor };
}

/** Convert to SI base for units whose zero point is offset from the base (temperature). */
export function toSiBaseWithOffset(value: number, unit: InputUnit): EngineResult {
  if (!Number.isFinite(value)) {
    return { kind: "error", reason: "Input must be a finite number." };
  }
  if (unit.factor === 0) {
    return { kind: "error", reason: "Conversion factor is zero." };
  }
  const offset = unit.offset ?? 0;
  return { kind: "ok", value: value * unit.factor - offset };
}

/** Convert an SI base value back to the caller's display unit. */
export function fromSiBase(si: number, unit: InputUnit): EngineResult {
  if (!Number.isFinite(si)) {
    return { kind: "error", reason: "Input must be a finite number." };
  }
  if (unit.factor === 0) {
    return { kind: "error", reason: "Conversion factor is zero." };
  }
  const offset = unit.offset ?? 0;
  return { kind: "ok", value: (si + offset) / unit.factor };
}

/**
 * Render a calculation result as text for the UI and for copy-to-clipboard.
 * `format` is an optional unit symbol appended to the value.
 */
export function formatResult(result: EngineResult, format = ""): string {
  if (result.kind === "error") return `Error: ${result.reason}`;
  if (result.kind === "empty") return "Result: —";
  const suffix = format ? ` ${format}` : "";
  return `Result: ${result.value}${suffix}`;
}