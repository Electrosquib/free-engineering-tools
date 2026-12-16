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
  /** Two-sentence introduction shown on the category page (unique per discipline). */
  intro: string;
  /** Icon asset name under `src/assets/icons/` (inline SVG, inherits currentColor). */
  icon: string;
  /** Hue in degrees used for the category accent (icon chip, badge, hover ring). */
  hue: number;
}

/** Canonical category list (order defines homepage card order). */
export const categories: CalculatorCategory[] = [
  { id: "electrical", name: "Electrical Engineering", description: "Circuit analysis, power calculations, and electrical engineering fundamentals.", intro: "Check Ohm's law results, power, voltage drop, three-phase loads, transformer ratios, and series or parallel component combinations before you build. Each tool states its formula, assumptions, and a worked example you can reproduce by hand.", icon: "electrical", hue: 214 },
  { id: "electronics", name: "Electronics", description: "Semiconductor, amplifier, and component-level electronics calculations.", intro: "Size LED resistors, filter and timing networks, amplifier gains, 555 timer intervals, and ADC or DAC resolution with component-scale units such as kΩ, µF, and nF. Every page lists the ideal model behind the result and the data-sheet or textbook reference it follows.", icon: "electronics", hue: 268 },
  { id: "mechanical", name: "Mechanical Engineering", description: "Statics, dynamics, machine design, and mechanical fundamentals.", intro: "Work through torque, rotational power, gear ratios, leverage, spring rate, moment of inertia, and hydraulic force for sizing checks and coursework. Results are ideal-case values; confirm them against real friction, efficiency, and material limits before building.", icon: "mechanical", hue: 52 },
  { id: "civil", name: "Civil Engineering", description: "Structural, geotechnical, and construction-related calculations.", intro: "Estimate slope grade, container volume, and volumetric flow from basic geometry, then check the units and assumptions listed on each page. These are preliminary geometry and flow tools, not stamped structural or code-compliance calculations.", icon: "civil", hue: 151 },
  { id: "materials", name: "Materials & Metallurgy", description: "Material properties, stress-strain relations, and metallurgy data.", intro: "Calculate density, thermal expansion, sensible and latent heat, and ideal-gas quantities from standard physical relations. Property values depend on the exact alloy or fluid, so compare against the cited reference before relying on a result.", icon: "materials", hue: 194 },
  { id: "energy", name: "Energy & Power Systems", description: "Energy conversion, power systems, and efficiency calculations.", intro: "Plan battery packs, runtime, charging time, solar output, and payback from capacity, load, and efficiency inputs. Each tool exposes the assumptions that matter most, such as depth of discharge, inverter losses, and available sun hours.", icon: "energy", hue: 145 },
  { id: "conversions", name: "Unit Conversions", description: "Engineering unit conversions across SI, US customary, and other systems.", intro: "Convert length, area, volume, pressure, temperature, energy, power, speed, frequency, and data rate using exact SI factors. Temperature conversions use offsets rather than a single multiplier, so negative and absolute values behave correctly.", icon: "conversions", hue: 251 },
  { id: "math", name: "Engineering Math", description: "Mathematical tools used in engineering analysis and computation.", intro: "Solve right triangles, Heron's formula areas, real quadratic roots, and z-scores with the steps and domain limits shown alongside each result. These tools support engineering analysis rather than replace it.", icon: "math", hue: 292 },
  { id: "rf", name: "RF & Radio Frequency", description: "Transmission line, impedance, and RF engineering calculations.", intro: "Budget RF links, convert dBm, dBW, and watts, and check antenna lengths, VSWR, return loss, Fresnel zones, noise floor, and Doppler shift. Free-space path loss lives here too; every RF page names the ideal propagation model and its reference.", icon: "rf", hue: 306 },
];

/** Lookup map keyed by category id, built from `categories`. */
export const categoryById = new Map<string, CalculatorCategory>(
  categories.map(c => [c.id, c]),
);