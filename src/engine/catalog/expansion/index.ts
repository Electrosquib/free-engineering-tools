import { xt, type ExprRow } from '../expr';
import type { CatalogTool } from '../types';
import type { ToolContent } from '../../content/types';
import { convRows } from './conv2';
import { mathRows } from './math';
import { electricalRows } from './electrical';
import { electronicsRows } from './electronics';
import { rfRows } from './rf';
import { energyRows } from './energy';
import { mechanicalRows } from './mechanical';
import { civilRows } from './civil';
import { materialsRows } from './materials';

/** All expression-driven expansion rows, in registry order. */
export const expansionRows: ExprRow[] = [...convRows, ...mathRows, ...electricalRows, ...electronicsRows, ...rfRows, ...energyRows, ...mechanicalRows, ...civilRows, ...materialsRows];

const built = expansionRows.map(xt);
export const expansionTools: readonly CatalogTool[] = built.map(b => b.tool);
export const expansionContent: Record<string, ToolContent> = Object.fromEntries(
  expansionRows.map((row, i) => [row.slug, built[i].content]),
);
