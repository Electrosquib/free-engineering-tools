import { conversions } from './conversions';
import { fundamentals } from './fundamentals';
import { electrical } from './electrical';
import { electronics } from './electronics';
import { energy } from './energy';
import { mechanical } from './mechanical';
import { rf } from './rf';
import { expansionTools } from './expansion';
import type { CatalogTool } from './types';

export const catalog: readonly CatalogTool[] = [...electrical, ...electronics, ...energy, ...rf, ...mechanical, ...conversions, ...fundamentals, ...expansionTools];
export const catalogBySlug = new Map(catalog.map(t => [t.slug, t]));
