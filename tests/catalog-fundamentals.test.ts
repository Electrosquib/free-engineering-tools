import { expect, it } from 'vitest';
import { definitionById } from '../src/engine';
import { fundamentals } from '../src/engine/catalog/fundamentals';
import { runCatalog } from '../src/engine/catalog/run';

it.each(fundamentals)('$slug is registered and matches independent default outputs', tool => {
  expect(definitionById.get(tool.slug)?.category.id).toBe(tool.category);
  const result = runCatalog(tool, tool.fields.map(f => ({ value: f.value, unit: f.unit })));
  if (!('values' in result)) throw new Error(result.error);
  expect(result.values.length).toBe(tool.example.length);
  result.values.forEach((value, i) => expect(value).toBeCloseTo(tool.example[i], 6));
});

function run(slug: string, ...values: number[]) {
  const tool = fundamentals.find(t => t.slug === slug)!;
  return runCatalog(tool, values.map((value, i) => ({ value, unit: tool.fields[i].unit })));
}
it('rejects a triangle that cannot close and a degenerate right triangle', () => {
  expect(run('triangle-area', 2, 5, 8)).toHaveProperty('error');
  expect(run('right-triangle', 0, 2)).toHaveProperty('error');
});
it('handles real quadratic roots without catastrophic cancellation, and rejects complex roots', () => {
  const result = run('quadratic-roots', 1, 1e8, 1);
  if (!('values' in result)) throw new Error(result.error);
  expect(result.values[1] / -1e-8).toBeCloseTo(1, 7);
  expect(run('quadratic-roots', 1, 0, 1)).toHaveProperty('error');
  expect(run('quadratic-roots', 0, 5, 1)).toHaveProperty('error');
});
it('keeps the sign of cooling and downhill grade', () => {
  expect(run('sensible-heat', 2, 4180, -5)).toEqual({ values: [-41800] });
  const grade = run('slope-grade', -1, 10);
  if (!('values' in grade)) throw new Error(grade.error);
  expect(grade.values[0]).toBe(-10);
});
