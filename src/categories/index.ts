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
  /** Hue in degrees used for the category accent (icon chip, badge, hover ring). */
  hue: number;
}

/** Canonical category list (order defines homepage card order). */
export const categories: CalculatorCategory[] = [
  { id: "electrical", name: "Electrical Engineering", description: "Circuit analysis, power calculations, and electrical engineering fundamentals.", icon: "electrical", hue: 214 },
  { id: "electronics", name: "Electronics", description: "Semiconductor, amplifier, and component-level electronics calculations.", icon: "electronics", hue: 268 },
  { id: "mechanical", name: "Mechanical Engineering", description: "Statics, dynamics, machine design, and mechanical fundamentals.", icon: "mechanical", hue: 52 },
  { id: "civil", name: "Civil Engineering", description: "Structural, geotechnical, and construction-related calculations.", icon: "civil", hue: 151 },
  { id: "materials", name: "Materials & Metallurgy", description: "Material properties, stress-strain relations, and metallurgy data.", icon: "materials", hue: 194 },
  { id: "energy", name: "Energy & Power Systems", description: "Energy conversion, power systems, and efficiency calculations.", icon: "energy", hue: 145 },
  { id: "conversions", name: "Unit Conversions", description: "Engineering unit conversions across SI, US customary, and other systems.", icon: "conversions", hue: 251 },
  { id: "math", name: "Engineering Math", description: "Mathematical tools used in engineering analysis and computation.", icon: "math", hue: 292 },
  { id: "rf", name: "RF & Radio Frequency", description: "Transmission line, impedance, and RF engineering calculations.", icon: "rf", hue: 306 },
];

/** Lookup map keyed by category id, built from `categories`. */
export const categoryById = new Map<string, CalculatorCategory>(
  categories.map(c => [c.id, c]),
);