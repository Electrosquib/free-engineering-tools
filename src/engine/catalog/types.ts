export type CatalogCategory = 'electrical' | 'electronics' | 'energy' | 'rf' | 'mechanical' | 'conversions' | 'math' | 'civil' | 'materials';
export interface CatalogUnit { symbol: string; factor: number; offset?: number }
export interface CatalogField {
  label: string; unit: string; value: number;
  min?: number; exclusiveMin?: boolean; max?: number; integer?: boolean;
  units?: readonly CatalogUnit[];
}
export interface CatalogTool {
  slug: string; title: string; description: string; category: CatalogCategory;
  fields: readonly CatalogField[];
  outputs: readonly { label: string; unit: string; formula: string }[];
  solve: (values: readonly number[]) => readonly number[] | string;
  example: readonly number[];
  assumptions: string;
  reference: { title: string; url: string };
  keywords?: readonly string[];
}
