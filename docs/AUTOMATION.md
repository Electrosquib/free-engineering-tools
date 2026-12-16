# Adding calculator batches (local automation, Phase 8)

The pipeline lives in `automation/` and is never imported by the site or shipped to `dist/`. It has no dependencies beyond Node 22+.

## Files

- `automation/pipeline.mjs` — CLI: `discover`, `generate <slug>`, `validate`, `status`.
- `automation/seeds.json` — editorial candidate queue (`priority` 3 = clearly useful/well-defined, 2 = useful, 1 = nice-to-have). No search-volume numbers; traffic only enters via the feedback file.
- `automation/analytics-feedback.json` — optional aggregate page views per tool slug from the host's analytics export. **Only page views**; never calculator inputs or URL fragments. Leave `pages: {}` while analytics is off.
- `automation/opportunities.json` — generated ranking (score = priority + 2 × (1 − category coverage) + 3 × analytics demand share).
- `automation/drafts/<slug>.json` — one draft spec per candidate, validated before implementation.

## Batch process

1. **Discover**: `node automation/pipeline.mjs discover` — dedupes seeds against published slugs (scraped from `src/engine/`), scores candidates, writes `opportunities.json`.
2. **Generate**: `node automation/pipeline.mjs generate <slug>` — writes an empty draft template to `automation/drafts/`.
3. **Fill the draft**: description (≥40 chars), 1–8 fields with units/default values, 1–6 outputs with formulas, `example` = one independently computed expected value per output, assumptions (≥40 chars), and a named https reference that actually documents the formula.
4. **Validate**: `node automation/pipeline.mjs validate` — must print `ok` (exit 0). The validator rejects slug collisions, missing fields, placeholder URLs (`example.com`, `localhost`), and mismatched example lengths.
5. **Implement**: add the entry to the matching `src/engine/catalog/<category>.ts` file (or a new file re-exported from `catalog/index.ts`), following the existing `CatalogTool` shape. Keep input values in SI base units and list alternates in `units` as in the existing catalog.
6. **Test the math independently**: add the case to `tests/catalog-<category>.test.ts` with expected values computed by hand or from an external source — never copied from the code's own output. Safety-critical formulas also need the review note from `AGENTS.md`.
7. **Gate**: `npm run lint && npm test && npm run build && npm run test:browser`, then update `PROGRESS.md` and delete or mark the draft `implemented`.

## Analytics feedback loop

When aggregate page-view analytics exist, paste `{ "<slug>": <views> }` into `automation/analytics-feedback.json` (`windowDays` = export window) and rerun `discover`. Candidates in categories that attract traffic score higher; a blank file simply means discovery ranks by priority and coverage only.
