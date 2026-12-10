# Calculator Engine — Registry and Layouts

Central registry for calculator definitions. All counts derive from this
registry; nothing is hardcoded (§20).

## Categories

9 engineering disciplines (`src/categories/index.ts`):

| # | Category | Description |
|---|--------|-------------|
| 1 | Electrical & Electronics | Circuit analysis, power, signal processing |
| 2 | Mechanical Engineering | Mechanics, kinematics, structural analysis |
| 3 | Civil & Structural | Structural loads, soil, water, materials |
| 4 | Chemical & Process | Reactions, thermodynamics, process control |
| 5 | Fluid & Thermal | Fluid mechanics, heat transfer, CFD |
| 6 | Control & Instrumentation | Control theory, PID, measurement, calibration |
| 7 | RF & Radio Frequency | RF design, signal integrity, antenna theory |
| 8 | Energy & Renewable Power | Renewable systems, energy efficiency |
| 9 | Mathematics | Linear algebra, calculus, statistics, numerical methods |

## Layouts

`src/engine/layouts.ts` defines the layout shapes (simple, workbench,
advanced). Layout components live in `src/layouts/` and are shared across
all calculator pages; each spec declares its layout via the `layout` field.

## Engine Registry

- `specs` array holds all calculator definitions (`src/engine/index.ts`).
- `definitionById` maps specs by slug.
- `counts` object derives published/verified/pending counts from specs —
  no hardcoded numbers (§20).
- Verification and publish status tracked per spec (§11, §12).