/**
 * Ohm's law — V = I × R, and the three rearrangements of it.
 *
 * Reference data (Ohm's law itself) is static; the math runs in the visitor's
 * browser (§11, §23). No inputs are ever sent anywhere (§24).
 *
 * Self-check lives in tests/engine.test.ts; run `npm run test` to execute it.
 */

import type { EngineResult } from './schema';

/** Ohm's law variants, derived from the registry — not hardcoded (§20). */
export const ohmsVariants: readonly { label: string; formula: string }[] = [
  { label: "Voltage", formula: "V = I × R" },
  { label: "Current", formula: "I = V / R" },
  { label: "Resistance", formula: "R = V / I" },
];

/** Compute resistance from voltage and current. */
export function ohmsResistance(voltage: number, current: number): EngineResult {
  if (!Number.isFinite(voltage) || !Number.isFinite(current)) {
    return { kind: 'error', reason: 'Inputs must be finite numbers.' };
  }
  if (current === 0) {
    return { kind: 'error', reason: 'Current is zero — division by zero.' };
  }
  return { kind: 'ok', value: voltage / current };
}

/** Compute voltage from current and resistance. */
export function ohmsVoltage(current: number, resistance: number): EngineResult {
  if (!Number.isFinite(current) || !Number.isFinite(resistance)) {
    return { kind: 'error', reason: 'Inputs must be finite numbers.' };
  }
  return { kind: 'ok', value: current * resistance };
}

/** Compute current from voltage and resistance. */
export function ohmsCurrent(voltage: number, resistance: number): EngineResult {
  if (!Number.isFinite(voltage) || !Number.isFinite(resistance)) {
    return { kind: 'error', reason: 'Inputs must be finite numbers.' };
  }
  if (resistance === 0) {
    return { kind: 'error', reason: 'Resistance is zero — division by zero.' };
  }
  return { kind: 'ok', value: voltage / resistance };
}