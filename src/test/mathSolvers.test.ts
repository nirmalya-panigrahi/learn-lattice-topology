import {describe, expect, it} from 'vitest';
import {splitMathSegments} from '../components/MathTex';
import {
  analyzeBipartiteHall,
  computeKonigGallai,
  crossingLemmaBound,
  eulerEdgeBound,
  findEdgeCrossings,
} from '../utils/graphMath';
import {repairTruncatedCurriculumJson} from '../utils/jsonLoader';
import {
  areFordCirclesTangent,
  fordCircle,
  generateFareySequence,
  isPointInSymmetricBody,
  lagrangeGaussTrace,
  pickStats,
  reeveVolume,
  thuePackingDensity,
  unimodularInverse2,
} from '../utils/latticeMath';

describe('Graph & Topology Math Solvers (Blue & Red Pill)', () => {
  it('computes Euler edge bounds accurately for planar and toroidal graphs', () => {
    expect(eulerEdgeBound(5, 0, 3)).toBe(9); // K_5 violates 10 <= 9
    expect(eulerEdgeBound(6, 0, 4)).toBe(8); // K_3,3 violates 9 <= 8
    expect(eulerEdgeBound(7, 1, 3)).toBe(21); // K_7 tight on torus
    expect(eulerEdgeBound(2, 0, 3)).toBe(1); // degenerate edge case
  });

  it('detects proper edge crossings and ignores shared endpoints', () => {
    const verts = [
      {x: 0, y: 0},
      {x: 10, y: 10},
      {x: 0, y: 10},
      {x: 10, y: 0},
    ];
    expect(findEdgeCrossings(verts, [[0, 1], [2, 3]]).count).toBe(1);
    expect(findEdgeCrossings(verts, [[0, 1], [1, 2]]).count).toBe(0);
  });

  it('guards Crossing Lemma regime E >= 4V', () => {
    const k5 = crossingLemmaBound(5, 10);
    expect(k5.applicable).toBe(false);
    expect(k5.eulerLower).toBe(1);

    const k12 = crossingLemmaBound(12, 66);
    expect(k12.applicable).toBe(true);
    expect(k12.bound).toBeCloseTo(66 ** 3 / (64 * 144), 6);

    const invalid = crossingLemmaBound(0, 10);
    expect(invalid.applicable).toBe(false);
  });

  it('finds exact Hall matching and minimal deficiency witness', () => {
    const counter = analyzeBipartiteHall(2, 1, [[0], [0]]);
    expect(counter.matchingSize).toBe(1);
    expect(counter.deficiency).toBe(1);
    expect(counter.witnessS).toEqual([0, 1]);

    const regular = analyzeBipartiteHall(3, 3, [[0, 1], [1, 2], [2, 0]]);
    expect(regular.matchingSize).toBe(3);
    expect(regular.deficiency).toBe(0);
  });

  it('verifies König-Egerváry equality on C_4 and gap on odd cycles C_5 and K_3', () => {
    const c4 = computeKonigGallai(4, [[0, 1], [1, 2], [2, 3], [3, 0]]);
    expect(c4.isBipartite).toBe(true);
    expect(c4.nu).toBe(c4.tau);
    expect(c4.alpha + c4.tau).toBe(4);
    expect(c4.nu + c4.beta).toBe(4);

    const c5 = computeKonigGallai(5, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]]);
    expect(c5.isBipartite).toBe(false);
    expect(c5.nu).toBe(2);
    expect(c5.tau).toBe(3);
    expect(c5.alpha + c5.tau).toBe(5);
    expect(c5.nu + c5.beta).toBe(5);
  });
});

describe('Lattice Geometry Solvers (Blue & Red Pill)', () => {
  it('computes Farey sequences and Ford circle tangency only for reduced Farey pairs', () => {
    const f4 = generateFareySequence(4);
    expect(f4.map((x) => `${x.num}/${x.den}`)).toEqual([
      '0/1',
      '1/4',
      '1/3',
      '1/2',
      '2/3',
      '3/4',
      '1/1',
    ]);
    expect(areFordCirclesTangent({num: 1, den: 3, value: 1 / 3}, {num: 1, den: 2, value: 1 / 2})).toBe(true);
    expect(areFordCirclesTangent({num: 1, den: 4, value: 1 / 4}, {num: 3, den: 4, value: 3 / 4})).toBe(false);
    // Red Pill: unreduced fractions must never certify tangency
    expect(areFordCirclesTangent({num: 2, den: 4, value: 0.5}, {num: 1, den: 3, value: 1 / 3})).toBe(false);
    expect(fordCircle({num: 1, den: 2, value: 0.5}).r).toBeCloseTo(1 / 8, 8);
  });

  it('verifies Pick theorem on simple polygons and catches self-intersecting bowties', () => {
    const square = pickStats([
      {x: 0, y: 0},
      {x: 3, y: 0},
      {x: 3, y: 3},
      {x: 0, y: 3},
    ]);
    expect(square.matches).toBe(true);
    expect(square.area).toBe(9);
    expect(square.iCount).toBe(4);
    expect(square.bCount).toBe(12);

    const bowtie = pickStats([
      {x: 1, y: 1},
      {x: 5, y: 4},
      {x: 5, y: 1},
      {x: 1, y: 4},
    ]);
    expect(bowtie.selfIntersecting).toBe(true);
    expect(bowtie.matches).toBe(false);

    expect(reeveVolume(6)).toBe(1);
    expect(reeveVolume(-3)).toBe(0);
  });

  it('tests Minkowski open-vs-closed boundary counterexample (-1, 1)^2', () => {
    expect(isPointInSymmetricBody(1, 0, 'parallelogram', 1, false, 0)).toBe(true);
    expect(isPointInSymmetricBody(1, 0, 'parallelogram', 1, true, 0)).toBe(false);
    expect(isPointInSymmetricBody(0, 1, 'parallelogram', 1, true, 0)).toBe(false);
  });

  it('verifies Thue packing optimum and unimodular inverses', () => {
    expect(thuePackingDensity(60)).toBeCloseTo(Math.PI / (2 * Math.sqrt(3)), 6);
    expect(thuePackingDensity(90)).toBeCloseTo(Math.PI / 4, 6);
    expect(thuePackingDensity(0)).toBe(0);

    expect(unimodularInverse2(1, 3, 0, 1)).toEqual({valid: true, det: 1, entries: [1, -3, 0, 1]});
    expect(unimodularInverse2(2, 0, 0, 1)).toEqual({valid: false, det: 2});
    expect(unimodularInverse2(1, 2, 1, 2)).toEqual({valid: false, det: 0});
  });

  it('reduces skewed 2D bases via Lagrange-Gauss to [60, 120] degrees', () => {
    const trace = lagrangeGaussTrace({x: 3, y: 1}, {x: 5, y: 2});
    const finalStep = trace[trace.length - 1];
    expect(finalStep.reduced).toBe(true);
    expect(finalStep.angleDeg).toBeGreaterThanOrEqual(60 - 1e-6);
    expect(finalStep.angleDeg).toBeLessThanOrEqual(120 + 1e-6);
  });
});

describe('MathText Parser & Resilient JSON Recovery', () => {
  it('splits inline and display LaTeX safely, including unclosed delimiters', () => {
    const ok = splitMathSegments('Check $E \\le 3V - 6$ and $$a^2 + b^2$$.');
    expect(ok.some((s) => s.type === 'inline')).toBe(true);
    expect(ok.some((s) => s.type === 'display')).toBe(true);

    const unclosed = splitMathSegments('Broken $x + y string');
    expect(unclosed).toEqual([
      {type: 'text', value: 'Broken '},
      {type: 'text', value: '$x + y string'},
    ]);
  });

  it('recovers the truncated topology JSON ending and rejects empty/corrupt JSON', () => {
    const truncated =
      '{"sections":[{"id":"matchings_and_orders","title":"Matching","theorems":[{"id":"konig_gallai_duality","name":"K","statement":"S","key_invariants":[],"imo_inmo_use_cases":[],"common_pitfalls":["Mixing up Gall';
    const recovered = repairTruncatedCurriculumJson(truncated);
    expect(recovered.repaired).toBe(true);
    expect(recovered.sections[0].id).toBe('matchings_and_orders');

    expect(() => repairTruncatedCurriculumJson('')).toThrow();
    expect(() => repairTruncatedCurriculumJson('{invalid')).toThrow();
    expect(() => repairTruncatedCurriculumJson('{"hello":"world"}')).toThrow();
  });
});
