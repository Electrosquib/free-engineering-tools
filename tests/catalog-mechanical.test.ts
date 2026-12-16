import { expect, it } from 'vitest';
import { mechanical } from '../src/engine/catalog/mechanical';
import type { CatalogTool } from '../src/engine/catalog/types';

function get(slug: string): CatalogTool {
  const tool = mechanical.find((entry) => entry.slug === slug);
  if (!tool) throw new Error(`Missing mechanical calculator: ${slug}`);
  return tool;
}

it('computes torque using the perpendicular moment arm, including zero arm', () => {
  const tool = get('torque');
  expect(tool.solve([80, 0.25])).toEqual([20]);
  expect(tool.solve([80, 0])).toEqual([0]);
});

it('computes shaft power and US mechanical horsepower', () => {
  const tool = get('rotational-power');
  const result = tool.solve([45, 2]);
  expect(result[0]).toBe(90);
  expect(result[1]).toBeCloseTo(0.12069198346412545, 12);
  expect(tool.solve([45, 0])).toEqual([0, 0]);
});

it('computes the reduction and output speed for a meshed gear pair', () => {
  const tool = get('gear-ratio');
  expect(tool.solve([20, 60, 900])).toEqual([3, 300]);
  expect(tool.solve([60, 20, 300])).toEqual([1 / 3, 900]);
  expect(tool.fields.slice(0, 2).every((field) => field.integer && field.min === 1)).toBe(true);
});

it('converts either angular velocity unit and preserves rotation sign', () => {
  const tool = get('rpm-angular-velocity');
  const rpm = tool.fields[0].units?.find(({ symbol }) => symbol === 'rpm');
  expect(rpm).toBeDefined();
  const fromRpm = tool.solve([-60 * rpm!.factor]);
  expect(fromRpm[0]).toBeCloseTo(-6.283185307179586, 12);
  expect(fromRpm[1]).toBeCloseTo(-60, 12);
  expect(tool.solve([10])[1]).toBeCloseTo(95.4929658551372, 12);
  expect(tool.solve([0])).toEqual([0, 0]);
});

it('computes ideal lever advantage below and above one', () => {
  const tool = get('mechanical-advantage');
  expect(tool.solve([0.2, 0.8])).toEqual([0.25]);
  expect(tool.solve([0.8, 0.2])).toEqual([4]);
  expect(tool.fields[1]).toMatchObject({ min: 0, exclusiveMin: true });
});

it('infers positive spring rate from measured force and deflection magnitudes', () => {
  const tool = get('spring-rate');
  expect(tool.solve([25, 0.01])).toEqual([2500]);
  expect(tool.fields[1]).toMatchObject({ min: 0, exclusiveMin: true });
});

it('returns a restoring force opposite the displacement', () => {
  const tool = get('hookes-law');
  expect(tool.solve([250, 0.04])).toEqual([-10]);
  expect(tool.solve([250, -0.04])).toEqual([10]);
  expect(tool.solve([250, 0])).toEqual([0]);
});

it('computes translational kinetic energy, including at rest', () => {
  const tool = get('kinetic-energy');
  expect(tool.solve([3, 4])).toEqual([24]);
  expect(tool.solve([3, 0])).toEqual([0]);
});

it('reports a signed change in gravitational potential energy', () => {
  const tool = get('potential-energy');
  expect(tool.solve([2.5, -4, 10])).toEqual([-100]);
  expect(tool.solve([2.5, 0, 10])).toEqual([0]);
});

it('computes inward acceleration and net radial force', () => {
  const tool = get('centripetal-force');
  expect(tool.solve([3, 8, 2])).toEqual([96, 32]);
  expect(tool.solve([3, 0, 2])).toEqual([0, 0]);
  expect(tool.fields[2]).toMatchObject({ min: 0, exclusiveMin: true });
});

it('computes mass moment of inertia for a solid or hollow cylinder', () => {
  const tool = get('moment-of-inertia');
  expect(tool.solve([4, 0.5, 0])).toEqual([0.5]);
  expect(tool.solve([4, 0.5, 0.25])).toEqual([0.625]);
});

it('rejects an inner radius at or beyond the outer radius', () => {
  const tool = get('moment-of-inertia');
  expect(tool.solve([4, 0.5, 0.5])).toMatch(/inner radius.*smaller/i);
  expect(tool.solve([4, 0.5, 0.75])).toMatch(/inner radius.*smaller/i);
});

it('computes signed ideal piston force using equal pressure areas', () => {
  const tool = get('hydraulic-cylinder-force');
  expect(tool.solve([125000, 0.008])).toEqual([1000]);
  expect(tool.solve([-125000, 0.008])).toEqual([-1000]);
  expect(tool.solve([0, 0.008])).toEqual([0]);
});

it('uses the pulley pitch diameter and accepts pulley speed in RPM', () => {
  const tool = get('belt-speed');
  const rpm = tool.fields[1].units?.find(({ symbol }) => symbol === 'rpm');
  expect(rpm).toBeDefined();
  expect(tool.solve([0.2, 120 * rpm!.factor])[0]).toBeCloseTo(1.2566370614359172, 12);
  expect(tool.solve([0.2, 0])).toEqual([0]);
});

it.each(mechanical)('$slug gives the published example for its default inputs', (tool) => {
  const result = tool.solve(tool.fields.map(({ value }) => value));
  if (typeof result === 'string') throw new Error(result);
  expect(result).toHaveLength(tool.outputs.length);
  expect(tool.example).toHaveLength(tool.outputs.length);
  result.forEach((value, index) => expect(value).toBeCloseTo(tool.example[index], 12));
});
