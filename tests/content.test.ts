import { expect, it } from 'vitest';
import { contentBySlug } from '../src/engine/content/index';
import { publishedTools } from '../src/engine/index';
import { toolDetails } from '../src/engine/tool-details';

it('has how-it-works, variable glossary, and origin content for every published calculator', () => {
  for (const spec of publishedTools) {
    const content = contentBySlug.get(spec.slug);
    expect(content, spec.slug).toBeDefined();
    expect(content!.how.split(/\s+/).length, `${spec.slug} how`).toBeLessThanOrEqual(60);
    expect(content!.origin.split(/\s+/).length, `${spec.slug} origin`).toBeLessThanOrEqual(60);
    expect(content!.vars.length, `${spec.slug} vars`).toBeGreaterThanOrEqual(2);
    for (const item of content!.vars) {
      expect(item.sym, spec.slug).toBeTruthy();
      expect(item.text.length, `${spec.slug} ${item.sym}`).toBeGreaterThan(8);
    }
  }
  expect(contentBySlug.size).toBe(publishedTools.length);
});

it('gives every published calculator a clickable source reference', () => {
  for (const spec of publishedTools) {
    const reference = toolDetails(spec).reference;
    expect(reference?.url, spec.slug).toMatch(/^https:\/\//);
    expect(reference?.title, spec.slug).toBeTruthy();
  }
});
