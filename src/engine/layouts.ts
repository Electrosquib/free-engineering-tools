/**
 * Calculator layout registry.
 *
 * Two layout kinds exist per PROJECT_SPEC.md §9:
 *   - simple: a single input set + one result, no extra controls.
 *   - advanced: multiple inputs, optional controls/parameters, richer output.
 *
 * LayoutKind comes from src/engine/schema.ts — canonical.
 * Layout counts derived from this registry plus per-calculator assignment.
 * Do not hardcode counts.
 */

import { LayoutKind } from './schema';

export interface LayoutSpec {
  /** Layout identifier, e.g. "simple" or "advanced". */
  kind: LayoutKind;
  /** Human-readable description of what this layout enables. */
  description: string;
}

/** Canonical layout specs. */
export const layouts: LayoutSpec[] = [
  {
    kind: "simple",
    description: "Single set of inputs with one immediate result — the fastest path for a quick calculation.",
  },
  {
    kind: "advanced",
    description: "Multiple inputs plus optional controls and parameters for in-depth engineering analysis.",
  },
];

/** Lookup map keyed by layout kind. */
export const layoutByKind = new Map<LayoutKind, LayoutSpec>(
  layouts.map(l => [l.kind, l]),
);