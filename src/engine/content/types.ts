/**
 * Editorial content per calculator: plain-language explanation, variable
 * glossary, and a short origin story. Keyed by tool slug; every published tool
 * must have an entry (enforced by tests/content.test.ts).
 */
export interface ToolContent {
  /** How the calculator works, in one short paragraph (no jargon dumps). */
  how: string;
  /** The variables in the formula / fields, in display order. */
  vars: { sym: string; text: string }[];
  /** Short story about where the formula, its inventor, or its name came from. */
  origin: string;
}
