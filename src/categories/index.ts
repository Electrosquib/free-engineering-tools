/**
 * Category registry for the calculator site.
 *
 * Categories are the top-level grouping used on the homepage and on
 * dedicated category pages. Every calculator (see `src/engine/schema.ts`)
 * references a category id from this list.
 *
 * NOTE: Do not hardcode category counts anywhere. The number of published
 * calculators is derived from the registry of calculators itself
 * (`src/engine/index.ts`), and the category count is derived from this file.
 */

export interface CalculatorCategory {
  /** Stable slug used for URLs, e.g. `/calculators/electrical/`. */
  id: string;
  /** Display name, e.g. "Electrical Engineering". */
  name: string;
  /** One-sentence description shown on the category page and homepage card. */
  description: string;
  /** Icon asset name under `src/assets/icons/` (inline SVG, inherits currentColor). */
  icon: string;
}

/** Canonical category list (order defines homepage card order). */
export const categories: CalculatorCategory[] = [
  { id: "electrical", name: "Electrical Engineering", description: "Circuit analysis, power calculations, and electrical engineering fundamentals.", icon: "electrical" },
  { id: "electronics", name: "Electronics", description: "Semiconductor, amplifier, and component-level electronics calculations.", icon: "electronics" },
  { id: "mechanical", name: "Mechanical Engineering", description: "Statics, dynamics, machine design, and mechanical fundamentals.", icon: "mechanical" },
  { id: "civil", name: "Civil Engineering", description: "Structural, geotechnical, and construction-related calculations.", icon: "civil" },
  { id: "materials", name: "Materials & Metallurgy", description: "Material properties, stress-strain relations, and metallurgy data.", icon: "materials" },
  { id: "energy", name: "Energy & Power Systems", description: "Energy conversion, power systems, and efficiency calculations.", icon: "energy" },
  { id: "conversions", name: "Unit Conversions", description: "Engineering unit conversions across SI, US customary, and other systems.", icon: "conversions" },
  { id: "math", name: "Engineering Math", description: "Mathematical tools used in engineering analysis and computation.", icon: "math" },
  { id: "rf", name: "RF & Radio Frequency", description: "Transmission line, impedance, and RF engineering calculations.", icon: "rf" },
];

/** Lookup map keyed by category id, built from `categories`. */
export const categoryById = new Map<string, CalculatorCategory>(
  categories.map(c => [c.id, c]),
);