import { expect, it } from 'vitest';
import { formatNumber } from '../src/engine/format';

it('formats small and large values without hiding a nonzero result', () => {
  expect(formatNumber(0)).toBe('0');
  expect(formatNumber(0.12)).toBe('0.12');
  expect(formatNumber(1e-9)).toBe('1.00000e-9');
  expect(formatNumber(-1e10)).toBe('-1.00000e+10');
});
