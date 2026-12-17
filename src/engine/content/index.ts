import type { ToolContent } from './types';
import { electricalContent } from './electrical';
import { electronicsContent } from './electronics';
import { energyContent } from './energy';
import { rfContent } from './rf';
import { mechanicalContent } from './mechanical';
import { conversionsContent } from './conversions';
import { fundamentalsContent } from './fundamentals';
import { expansionContent } from '../catalog/expansion';

export type { ToolContent } from './types';

/** Editorial content keyed by calculator slug; every published tool must exist here (tests/content.test.ts). */
export const contentBySlug = new Map<string, ToolContent>([
  ...Object.entries(electricalContent),
  ...Object.entries(electronicsContent),
  ...Object.entries(energyContent),
  ...Object.entries(rfContent),
  ...Object.entries(mechanicalContent),
  ...Object.entries(conversionsContent),
  ...Object.entries(fundamentalsContent),
  ...Object.entries(expansionContent),
]);
