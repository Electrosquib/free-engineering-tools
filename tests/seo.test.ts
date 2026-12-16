import { expect, it } from 'vitest';
import { LAST_REVIEWED, metaDescription, seoTitle, toolFaq } from '../src/engine/seo';
import { toolDetails } from '../src/engine/tool-details';
import { publishedCategories, publishedTools } from '../src/engine/index';

it('keeps every page title within the 60 character SERP budget', () => {
  for (const spec of publishedTools) {
    expect(seoTitle(spec.title).length).toBeLessThanOrEqual(60);
  }
  expect(seoTitle('Ohm’s Law Calculator')).toBe('Ohm’s Law Calculator — Free Engineering Tools');
  expect(seoTitle('Electrical Energy Consumption and Electricity Cost Calculator')).toBe('Electrical Energy Consumption and Electricity Cost');
});

it('keeps meta descriptions between 70 and 160 characters', () => {
  for (const text of [...publishedTools.map(s => s.description), ...publishedCategories.map(c => c.description), undefined]) {
    const length = metaDescription(text).length;
    expect(length).toBeGreaterThanOrEqual(70);
    expect(length).toBeLessThanOrEqual(160);
  }
  expect(metaDescription('x'.repeat(400)).length).toBeLessThanOrEqual(160);
});

it('generates a question/answer FAQ for every published calculator', () => {
  for (const spec of publishedTools) {
    const details = toolDetails(spec);
    const faq = toolFaq({
      title: spec.title, formulas: spec.formulas,
      inputs: spec.inputs.map(i => ({ label: i.label, unit: i.unit.symbol })),
      outputs: spec.outputs.map((o, i) => ({ label: o.label, unit: details.outputUnits[i] })),
      assumptions: details.assumptions, reference: details.reference, example: details.example,
    });
    expect(faq.length).toBe(3);
    for (const item of faq) {
      expect(item.question.length).toBeGreaterThan(10);
      expect(item.answer.length).toBeGreaterThan(30);
      expect(item.answer).not.toMatch(/undefined|NaN/);
    }
  }
});

it('uses an ISO review date for sitemap lastmod and schema dateModified', () => {
  expect(LAST_REVIEWED).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});
