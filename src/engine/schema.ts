/**
 * §10 engine schema. One typed definition per calculator; every tool page
 * renders from these fields. No hardcoding of calculator counts anywhere —
 * counts derive from the registry of specs itself.
 */
import type { CalculatorCategory } from '../categories/index';

/** §11 verification status; §12 publish status. */
export type VerificationStatus = 'pending' | 'verified' | 'needs-review';
export type PublishStatus = 'published' | 'unpublished';

/** §11: a result is never silently replaced with zero — invalid inputs,
 * division by zero, and out-of-domain values return an explicit error. */
export type EngineResult =
  | { kind: 'ok'; value: number }
  | { kind: 'empty' }
  | { kind: 'error'; reason: string };

export interface InputUnit {
  /** Allowed symbol; the input UI renders this. */
  symbol: string;
  /** SI base unit reference. */
  siBase: string;
  /** Conversion factor to SI base. */
  factor: number;
  /** Offset for non-linear conversions (e.g. °C → K). */
  offset?: number;
}

export interface CalculatorInput {
  /** UI field label. */
  label: string;
  /** The unit this input is expressed in. */
  unit: InputUnit;
  /** Optional default value, rendered in the UI. */
  defaultValue?: number;
}

export interface CalculatorOutput {
  /** UI label for the computed result. */
  label: string;
  /** Formula shown in the result card. */
  formula: string;
}

/** §9 layout kinds: simple (single input set, one result) or advanced
 * (multiple inputs, optional controls). */
export type LayoutKind = 'simple' | 'advanced';

export interface CalculatorSpec {
  /** Stable unique id, e.g. 'ohms-law'. */
  id: string;
  /** URL slug for the tool page. */
  slug: string;
  /** Human-readable title. */
  title: string;
  /** One-sentence description for search and the tool page. */
  description: string;
  /** Category the tool belongs to (an actual CalculatorCategory object). */
  category: CalculatorCategory;
  /** Search keywords derived from the spec, never hardcoded (§20). */
  keywords: string[];
  /** Inputs rendered by the layout component. */
  inputs: CalculatorInput[];
  /** Outputs computed from the engine functions. */
  outputs: CalculatorOutput[];
  /** The engine function id (single function per tool; §11). */
  functionId: string;
  /** Formula(s) shown on the page, derived from the spec. */
  formulas: string[];
  /** Self-check cases (Vitest); at least one per spec (§22). */
  testCases: { input: CalculatorInput[]; expected: EngineResult }[];
  /** Layout kind assigned to this tool. */
  layout: LayoutKind;
  /** Verification status — unverified tools must not auto-publish (§12). */
  verificationStatus: VerificationStatus;
  /** Publish status — derived from verificationStatus, never hardcoded (§20). */
  publishStatus: PublishStatus;
  /** Optional modelling assumptions shown in the page FAQ (catalog tools carry their own). */
  assumptions?: string;
  /** Optional source reference for tools that do not come from the catalog or pilot registries. */
  reference?: { title: string; url: string };
}

/** Canonical engine registry (interface declared in schema.ts). */
export interface EngineRegistry {
  /** All calculator specs, one per tool. */
  specs: CalculatorSpec[];
}