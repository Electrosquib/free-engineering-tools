import type { ToolContent } from '../content/types';
import type { CatalogCategory, CatalogField, CatalogTool } from './types';
import { compile } from 'mathjs';
import { evaluate, SAFE_FUNCTIONS } from '../math';

export type Units = readonly { symbol: string; factor: number; offset?: number }[];
export type Ref = CatalogTool['reference'];

/** Field shorthand: label, unit, default value, optional unit list, optional bounds. */
export const f = (
  label: string, unit: string, value: number, units?: Units,
  opts: Partial<Pick<CatalogField, 'min' | 'exclusiveMin' | 'max' | 'integer'>> = {},
): CatalogField => ({ label, unit, value, ...(units ? { units } : {}), ...opts });

/** Output shorthand: label, unit, displayed formula, and mathjs expression over inputs a, b, c, d. */
export type Out = readonly [label: string, unit: string, formula: string, expr: string];

export interface ExprRow {
  slug: string; title: string; description: string; category: CatalogCategory;
  fields: CatalogField[]; outs: Out[]; how: string; origin: string;
  assumptions: string; ref: Ref; keywords?: string[]; guard?: readonly [cond: string, message: string];
}

/** Row builder curried with the category of the file it lives in. */
export function rowFor(category: CatalogCategory) {
  return (
    slug: string, title: string, description: string, fields: CatalogField[], outs: Out[],
    how: string, origin: string, assumptions: string, ref: Ref, keywords?: string[],
    guard?: readonly [cond: string, message: string],
  ): ExprRow => ({ slug, title, description, category, fields, outs, how, origin, assumptions, ref, keywords, guard });
}


/** Accept author-friendly notation (π, √, ×, −, ², ³) in expressions by mapping to mathjs syntax. */
const norm = (e: string) => e
  .replaceAll('√3', 'sqrt(3)').replaceAll('√2', 'sqrt(2)')
  .replaceAll('π', 'pi').replaceAll('×', '*').replaceAll('−', '-').replaceAll('√', 'sqrt')
  .replaceAll('²', '^2').replaceAll('³', '^3').replaceAll('½', '(1/2)').replaceAll('⁻¹', '^(-1)')
  .replaceAll(' ', '');

const NAMES = ['a', 'b', 'c', 'd', 'e'];

/** Turn a compact row into a catalog tool (expression-driven solve) plus its editorial content. */
export function xt(r: ExprRow): { tool: CatalogTool; content: ToolContent } {
  if (r.fields.length > NAMES.length) throw new Error(`${r.slug}: too many fields`);
  const run = (vals: readonly number[]) => {
    const scope: Record<string, number> = {};
    vals.forEach((v, i) => { scope[NAMES[i]] = v; });
    if (r.guard) {
      const g = compile(norm(r.guard[0])).evaluate({ ...SAFE_FUNCTIONS, ...scope }) as unknown;
      const hit = typeof g === 'boolean' ? g : typeof g === 'number' && g > 0;
      if (hit) return r.guard[1];
    }
    const values: number[] = [];
    for (const [, , , expr] of r.outs) {
      const res = evaluate(norm(expr), scope);
      if (res.kind !== 'ok') return res.kind === 'error' ? res.reason : `${r.slug}: empty result`;
      values.push(res.value);
    }
    return values;
  };
  const baseDefault = (field: CatalogField) => {
    if (!field.units) return field.value;
    const unit = field.units.find(u => u.symbol === field.unit);
    return unit ? field.value * unit.factor + (unit.offset ?? 0) : field.value;
  };
  const example = run(r.fields.map(baseDefault));
  if (typeof example === 'string') throw new Error(`${r.slug}: default example rejected: ${example}`);
  const tool: CatalogTool = {
    slug: r.slug, title: r.title, description: r.description, category: r.category,
    fields: r.fields, outputs: r.outs.map(([label, unit, formula]) => ({ label, unit, formula })),
    solve: run, example, assumptions: r.assumptions, reference: r.ref, keywords: r.keywords,
  };
  const vars = [
    ...r.fields.slice(0, 2).map(field => ({ sym: field.label, text: `${field.label}, entered in ${field.unit || 'the shown unit'}.` })),
    ...r.outs.slice(0, 2).map(([label, unit]) => ({ sym: label, text: `${label}, reported in ${unit || 'number'} where applicable.` })),
  ];
  return { tool, content: { how: r.how, vars, origin: r.origin } };
}
