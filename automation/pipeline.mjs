#!/usr/bin/env node
// Local catalog-expansion pipeline: discover -> generate -> validate.
// Never imported by the site. Reads/writes JSON under automation/ only.
// Usage: node automation/pipeline.mjs <discover|generate <slug>|validate|status>
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const auto = join(root, 'automation');
const CATEGORIES = ['electrical', 'electronics', 'energy', 'rf', 'mechanical', 'conversions', 'math', 'civil', 'materials'];
const readJson = (p, fallback) => (existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : fallback);
const writeJson = (p, data) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, JSON.stringify(data, null, 2) + '\n'); };

/** Slugs currently published in the site source (catalog literals, generated converters, pilots, engine specs). */
function existingSlugs() {
  const files = [
    join(root, 'src/engine/index.ts'), join(root, 'src/engine/pilots.ts'),
    ...readdirSync(join(root, 'src/engine/catalog')).filter(f => f.endsWith('.ts')).map(f => join(root, 'src/engine/catalog', f)),
  ];
  const slugs = new Set();
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    for (const re of [/slug:\s*'([^']+)'/g, /functionId:\s*'([^']+)'/g, /id:\s*'([^']+)'/g, /\bt\('[a-z]+',\s*'([a-z0-9-]+)'/g]) {
      for (const m of text.matchAll(re)) slugs.add(m[1]);
    }
    for (const m of text.matchAll(/converter\('([^']+)'/g)) slugs.add(`${m[1].toLowerCase().replace(' ', '-')}-conversion`);
  }
  return slugs;
}

/** Published tools per category, counted from source so coverage can be scored. */
function categoryCounts() {
  const counts = Object.fromEntries(CATEGORIES.map(c => [c, 0]));
  const dir = join(root, 'src/engine/catalog');
  for (const f of readdirSync(dir).filter(f => f.endsWith('.ts'))) {
    const text = readFileSync(join(dir, f), 'utf8');
    if (f === 'conversions.ts') { counts.conversions += [...text.matchAll(/converter\('/g)].length; continue; }
    for (const m of text.matchAll(/category:\s*'([a-z]+)'|t\('([a-z]+)'/g)) counts[m[1] ?? m[2]] = (counts[m[1] ?? m[2]] ?? 0) + 1;
  }
  return counts;
}

function discover() {
  const seeds = readJson(join(auto, 'seeds.json'), { candidates: [] }).candidates;
  const feedback = readJson(join(auto, 'analytics-feedback.json'), { pages: {} }).pages ?? {};
  const existing = existingSlugs();
  const counts = categoryCounts();
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const views = Object.values(feedback).reduce((a, b) => a + (Number(b) || 0), 0);

  const rows = seeds.filter(s => !existing.has(s.slug)).map(s => {
    const coverage = counts[s.category] / total;              // crowded categories score lower
    const demand = views > 0 ? (Number(feedback[s.slug]) || 0) / views : 0;
    const score = Number((s.priority + (1 - coverage) * 2 + demand * 3).toFixed(3));
    return { ...s, score, coverage: Number(coverage.toFixed(3)), ...(views > 0 ? { demandShare: Number(demand.toFixed(3)) } : {}) };
  }).sort((a, b) => b.score - a.score);

  const out = { generatedAt: new Date().toISOString(), analyticsAvailable: views > 0, categoryCounts: counts, opportunities: rows };
  writeJson(join(auto, 'opportunities.json'), out);
  console.log(`discovered ${rows.length} opportunities (${existing.size} tools published; analytics ${views > 0 ? 'applied' : 'absent — priority + coverage only'})`);
  for (const r of rows) console.log(`  ${r.score.toFixed(2)}  ${r.slug}  [${r.category}]  ${r.title}`);
}

function generate(slug) {
  const opp = readJson(join(auto, 'opportunities.json'), { opportunities: [] }).opportunities.find(o => o.slug === slug)
    ?? readJson(join(auto, 'seeds.json'), { candidates: [] }).candidates.find(o => o.slug === slug);
  if (!opp) { console.error(`Unknown slug "${slug}". Run discover first or add it to seeds.json.`); process.exit(1); }
  if (existingSlugs().has(slug)) { console.error(`"${slug}" is already published.`); process.exit(1); }
  const path = join(auto, 'drafts', `${slug}.json`);
  if (existsSync(path)) { console.error(`Draft already exists: ${path}`); process.exit(1); }
  writeJson(path, {
    status: 'draft', slug, title: opp.title, category: opp.category, keywords: opp.keywords ?? [],
    description: '', fields: [], outputs: [], example: [], assumptions: '',
    reference: { title: '', url: '' },
    checklist: ['formula + units', 'independently computed expected outputs in example', 'named reference URL', 'assumptions stated'],
  });
  console.log(`wrote ${path}`);
}

const isUrl = s => /^https:\/\/[^\s]+$/.test(s) && !/example\.(com|org)|localhost|your-?site/i.test(s);

function validate() {
  const dir = join(auto, 'drafts');
  const existing = existingSlugs();
  const files = existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.json')) : [];
  let failures = 0;
  for (const f of files) {
    const d = readJson(join(dir, f), {});
    const errors = [];
    const str = (v, min = 1) => typeof v === 'string' && v.trim().length >= min;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(d.slug ?? '') || (d.slug ?? '').length > 60) errors.push('slug must be lowercase kebab-case (<=60 chars)');
    if (existing.has(d.slug)) errors.push('slug collides with a published tool');
    if (`${d.slug}.json` !== f) errors.push('filename must match slug');
    if (!str(d.title, 8)) errors.push('title missing');
    if (!str(d.description, 40)) errors.push('description must be >= 40 chars');
    if (!CATEGORIES.includes(d.category)) errors.push(`category must be one of ${CATEGORIES.join(', ')}`);
    if (!Array.isArray(d.keywords) || d.keywords.length < 1 || !d.keywords.every(k => str(k))) errors.push('at least one keyword required');
    if (!Array.isArray(d.fields) || d.fields.length < 1 || d.fields.length > 8) errors.push('1-8 fields required');
    else d.fields.forEach((x, i) => {
      if (!str(x.label) || typeof x.unit !== 'string' || typeof x.value !== 'number' || !Number.isFinite(x.value)) errors.push(`field ${i + 1}: label/unit/numeric default value required`);
      if (x.units && (!Array.isArray(x.units) || x.units.some(u => !str(u.symbol) || !(u.factor > 0)) || new Set(x.units.map(u => u.symbol)).size !== x.units.length)) errors.push(`field ${i + 1}: units need unique symbols and positive factors`);
    });
    if (!Array.isArray(d.outputs) || d.outputs.length < 1 || d.outputs.length > 6) errors.push('1-6 outputs required');
    else d.outputs.forEach((o, i) => { if (!str(o.label) || typeof o.unit !== 'string' || !str(o.formula)) errors.push(`output ${i + 1}: label/unit/formula required`); });
    if (!Array.isArray(d.example) || !Array.isArray(d.outputs) || d.example.length !== d.outputs.length || !d.example.every(Number.isFinite)) errors.push('example must list one finite expected value per output');
    if (!str(d.assumptions, 40)) errors.push('assumptions must be >= 40 chars');
    if (!d.reference || !str(d.reference.title, 6) || !isUrl(d.reference.url ?? '')) errors.push('named reference with an https URL required');
    console.log(`${errors.length ? 'FAIL' : 'ok  '} ${f}${errors.length ? '\n       - ' + errors.join('\n       - ') : ''}`);
    failures += errors.length ? 1 : 0;
  }
  if (!files.length) console.log('no drafts to validate');
  process.exit(failures ? 1 : 0);
}

function status() {
  const counts = categoryCounts();
  console.log('published tools (from source):', Object.values(counts).reduce((a, b) => a + b, 0));
  console.table(counts);
  const opps = readJson(join(auto, 'opportunities.json'), null);
  const drafts = existsSync(join(auto, 'drafts')) ? readdirSync(join(auto, 'drafts')).filter(f => f.endsWith('.json')).length : 0;
  console.log(`opportunities.json: ${opps ? opps.opportunities.length + ' rows' : 'not run yet'} · drafts: ${drafts}`);
}

const [cmd, arg] = process.argv.slice(2);
({ discover, generate: () => generate(arg), validate, status }[cmd] ?? (() => { console.error('usage: node automation/pipeline.mjs <discover|generate <slug>|validate|status>'); process.exit(1); }))();
