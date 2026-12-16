import type { CatalogTool } from './types';

export type CatalogInput = { value: number; unit: string };
export type CatalogResult = { values: readonly number[] } | { error: string; field?: number };

export function runCatalog(tool: CatalogTool, inputs: readonly CatalogInput[]): CatalogResult {
  if (inputs.length !== tool.fields.length) return { error: 'Enter every parameter.' };
  const base: number[] = [];
  for (const [i, field] of tool.fields.entries()) {
    const { value, unit } = inputs[i];
    const scale = field.units ? field.units.find(u => u.symbol === unit) : unit === field.unit ? { factor: 1, offset: 0 } : undefined;
    if (!scale) return { error: `Choose a valid unit for ${field.label}.`, field: i };
    const n = value * scale.factor + (scale.offset ?? 0);
    if (!Number.isFinite(n)) return { error: `Enter a finite value for ${field.label}.`, field: i };
    const bounds = field.min !== undefined && (field.exclusiveMin ? n <= field.min : n < field.min)
      || field.max !== undefined && n > field.max || field.integer && !Number.isSafeInteger(n);
    if (bounds) return { error: `${field.label} is outside the permitted range${field.integer ? ' or is not a whole number' : ''}.`, field: i };
    base.push(n);
  }
  const values = tool.solve(base);
  if (typeof values === 'string') return { error: values };
  if (values.length !== tool.outputs.length || !values.every(Number.isFinite)) return { error: 'Result is outside the numeric range.' };
  return { values };
}
