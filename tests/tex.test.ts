import { expect, it } from 'vitest';
import katex from 'katex';
import { texFor } from '../src/engine/tex';
import { publishedTools } from '../src/engine/index';

it('renders every displayed formula as valid MathML', () => {
  const formulas = new Set<string>(['P = V × I']);
  for (const spec of publishedTools) for (const formula of spec.formulas) formulas.add(formula);
  for (const formula of formulas) {
    const tex = texFor(formula);
    expect(tex, `no LaTeX for: ${formula}`).toBeTruthy();
    expect(() => katex.renderToString(tex!, { output: 'mathml', throwOnError: true, strict: false }), formula).not.toThrow();
  }
});

it('renders converter ratios and base-unit lines through the generated pattern', () => {
  expect(texFor('1 m = 1000 mm')).toBe('1\\;\\text{m} = 1000\\;\\text{mm}');
  expect(texFor('Base unit: m²')).toBe('\\text{Base unit: }\\text{m²}');
  expect(texFor('some unknown text')).toBeUndefined();
});
