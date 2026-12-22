export interface Vec2 {
  x: number;
  y: number;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

export function det2(v1: Vec2, v2: Vec2): number {
  return v1.x * v2.y - v1.y * v2.x;
}

export function dot2(v1: Vec2, v2: Vec2): number {
  return v1.x * v2.x + v1.y * v2.y;
}

export function norm2(v: Vec2): number {
  return Math.hypot(v.x, v.y);
}

export function angleBetweenDeg(v1: Vec2, v2: Vec2): number {
  const n1 = norm2(v1);
  const n2 = norm2(v2);
  if (n1 === 0 || n2 === 0) return 0;
  const cos = Math.max(-1, Math.min(1, dot2(v1, v2) / (n1 * n2)));
  return (Math.acos(cos) * 180) / Math.PI;
}

export interface Fraction {
  num: number;
  den: number;
  value: number;
}

export function generateFareySequence(order: number): Fraction[] {
  const n = Math.max(1, Math.floor(order));
  const fracs: Fraction[] = [];
  for (let q = 1; q <= n; q++) {
    for (let p = 0; p <= q; p++) {
      if (gcd(p, q) === 1) {
        fracs.push({num: p, den: q, value: p / q});
      }
    }
  }
  fracs.sort((a, b) => a.value - b.value);
  return fracs;
}

export function fordCircle(f: Fraction): {cx: number; cy: number; r: number} {
  const r = 1 / (2 * f.den * f.den);
  return {cx: f.value, cy: r, r};
}

export function areFordCirclesTangent(a: Fraction, b: Fraction): boolean {
  if (gcd(a.num, a.den) !== 1 || gcd(b.num, b.den) !== 1) {
    return false;
  }
  return Math.abs(a.num * b.den - b.num * a.den) === 1;
}

export function polygonSignedArea(vertices: Vec2[]): number {
  let sum = 0;
  for (let i = 0; i < vertices.length; i++) {
    const a = vertices[i];
    const b = vertices[(i + 1) % vertices.length];
    sum += a.x * b.y - b.x * a.y;
  }
  return sum / 2;
}

function orient(a: Vec2, b: Vec2, c: Vec2): number {
  return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

export function isPolygonSelfIntersecting(vertices: Vec2[]): boolean {
  const n = vertices.length;
  if (n < 4) return false;
  for (let i = 0; i < n; i++) {
    const a = vertices[i];
    const b = vertices[(i + 1) % n];
    for (let j = i + 1; j < n; j++) {
      if (j === i || j === (i + 1) % n || (i === 0 && j === n - 1)) continue;
      const c = vertices[j];
      const d = vertices[(j + 1) % n];
      const o1 = orient(a, b, c);
      const o2 = orient(a, b, d);
      const o3 = orient(c, d, a);
      const o4 = orient(c, d, b);
      if (o1 * o2 < 0 && o3 * o4 < 0) {
        return true;
      }
    }
  }
  return false;
}

export function countBoundaryLatticePoints(vertices: Vec2[]): number {
  let total = 0;
  for (let i = 0; i < vertices.length; i++) {
    const a = vertices[i];
    const b = vertices[(i + 1) % vertices.length];
    total += gcd(b.x - a.x, b.y - a.y);
  }
  return total;
}

function pointOnSegment(p: Vec2, a: Vec2, b: Vec2): boolean {
  if (Math.abs(orient(a, b, p)) > 1e-9) return false;
  return (
    p.x >= Math.min(a.x, b.x) - 1e-9 &&
    p.x <= Math.max(a.x, b.x) + 1e-9 &&
    p.y >= Math.min(a.y, b.y) - 1e-9 &&
    p.y <= Math.max(a.y, b.y) + 1e-9
  );
}

export function countInteriorLatticePoints(vertices: Vec2[]): {
  interior: Vec2[];
  boundary: Vec2[];
} {
  if (vertices.length < 3) return {interior: [], boundary: []};
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const v of vertices) {
    minX = Math.min(minX, Math.floor(v.x));
    maxX = Math.max(maxX, Math.ceil(v.x));
    minY = Math.min(minY, Math.floor(v.y));
    maxY = Math.max(maxY, Math.ceil(v.y));
  }

  const interior: Vec2[] = [];
  const boundary: Vec2[] = [];

  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const p = {x, y};
      let onBoundary = false;
      for (let i = 0; i < vertices.length; i++) {
        if (pointOnSegment(p, vertices[i], vertices[(i + 1) % vertices.length])) {
          onBoundary = true;
          break;
        }
      }
      if (onBoundary) {
        boundary.push(p);
        continue;
      }

      // Ray casting with slight vertical offset avoidance
      let inside = false;
      for (let i = 0, j = vertices.length - 1; i < vertices.length; j = i++) {
        const xi = vertices[i].x;
        const yi = vertices[i].y;
        const xj = vertices[j].x;
        const yj = vertices[j].y;
        const intersect =
          yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
        if (intersect) inside = !inside;
      }
      if (inside) interior.push(p);
    }
  }

  return {interior, boundary};
}

export function pickStats(vertices: Vec2[]) {
  const area = Math.abs(polygonSignedArea(vertices));
  const selfIntersecting = isPolygonSelfIntersecting(vertices);
  const {interior, boundary} = countInteriorLatticePoints(vertices);
  const bExact = countBoundaryLatticePoints(vertices);
  const iCount = interior.length;
  const pickEstimate = iCount + bExact / 2 - 1;
  return {
    area,
    selfIntersecting,
    interior,
    boundary,
    iCount,
    bCount: bExact,
    pickEstimate,
    matches: !selfIntersecting && Math.abs(area - pickEstimate) < 1e-9,
  };
}

export function reeveVolume(k: number): number {
  return Math.max(0, k) / 6;
}

export interface GaussStep {
  v1: Vec2;
  v2: Vec2;
  mu: number;
  swapped: boolean;
  angleDeg: number;
  reduced: boolean;
  action: string;
}

export function isGaussReduced(v1: Vec2, v2: Vec2): boolean {
  const n1Sq = dot2(v1, v1);
  const n2Sq = dot2(v2, v2);
  if (n1Sq === 0) return false;
  return n1Sq <= n2Sq + 1e-9 && 2 * Math.abs(dot2(v1, v2)) <= n1Sq + 1e-9;
}

export function lagrangeGaussTrace(startV1: Vec2, startV2: Vec2, maxSteps = 20): GaussStep[] {
  let v1 = {...startV1};
  let v2 = {...startV2};
  const steps: GaussStep[] = [
    {
      v1: {...v1},
      v2: {...v2},
      mu: 0,
      swapped: false,
      angleDeg: angleBetweenDeg(v1, v2),
      reduced: isGaussReduced(v1, v2),
      action: 'Initial basis',
    },
  ];

  if (Math.abs(det2(v1, v2)) < 1e-9) {
    return steps;
  }

  for (let i = 0; i < maxSteps; i++) {
    if (dot2(v1, v1) > dot2(v2, v2)) {
      const tmp = v1;
      v1 = v2;
      v2 = tmp;
      steps.push({
        v1: {...v1},
        v2: {...v2},
        mu: 0,
        swapped: true,
        angleDeg: angleBetweenDeg(v1, v2),
        reduced: isGaussReduced(v1, v2),
        action: 'Swap v₁ and v₂ so ||v₁|| ≤ ||v₂||',
      });
    }

    const n1Sq = dot2(v1, v1);
    const mu = Math.round(dot2(v1, v2) / n1Sq);
    if (mu === 0) {
      steps[steps.length - 1].reduced = true;
      break;
    }

    v2 = {x: v2.x - mu * v1.x, y: v2.y - mu * v1.y};
    const reduced = isGaussReduced(v1, v2);
    steps.push({
      v1: {...v1},
      v2: {...v2},
      mu,
      swapped: false,
      angleDeg: angleBetweenDeg(v1, v2),
      reduced,
      action: `Subtract ${mu}·v₁ from v₂`,
    });
    if (reduced) break;
  }

  return steps;
}

export function thuePackingDensity(angleDeg: number): number {
  const rad = (angleDeg * Math.PI) / 180;
  const sinVal = Math.sin(rad);
  if (sinVal <= 1e-6) return 0;
  // Equal-norm lattice with basis length 2r has covolume 4r^2 sin(theta), disk area pi r^2
  return Math.PI / (4 * sinVal);
}

export type ConvexShape = 'parallelogram' | 'octagon' | 'ellipse';

export function isPointInSymmetricBody(
  px: number,
  py: number,
  shape: ConvexShape,
  scale: number,
  openBoundary: boolean,
  shiftX = 0,
): boolean {
  if (scale <= 0) return false;
  const x = (px - shiftX) / scale;
  const y = py / scale;
  const tol = openBoundary ? -1e-9 : 1e-9;

  if (shape === 'ellipse') {
    return (x * x) / (1.35 * 1.35) + (y * y) / (0.95 * 0.95) <= 1 + tol;
  }
  if (shape === 'octagon') {
    // Symmetric regular-ish octagon inscribed in [-1, 1]^2
    const ax = Math.abs(x);
    const ay = Math.abs(y);
    return ax <= 1 + tol && ay <= 1 + tol && ax + ay <= 1.55 + tol;
  }
  // Parallelogram/square: default at scale = 1 is [-1, 1]^2 with area 4
  return Math.abs(x) <= 1 + tol && Math.abs(y) <= 1 + tol;
}

export function bodyBaseArea(shape: ConvexShape): number {
  if (shape === 'ellipse') {
    return Math.PI * 1.35 * 0.95;
  }
  if (shape === 'octagon') {
    // Area of [-1, 1]^2 minus 4 corner right triangles of leg (2 - 1.55) = 0.45
    return 4 - 4 * 0.5 * 0.45 * 0.45;
  }
  return 4;
}

export function linearFormDet(a: number, b: number, c: number, d: number): number {
  return Math.abs(a * d - b * c);
}

export function findLinearFormWitness(
  a: number,
  b: number,
  c: number,
  d: number,
  c1: number,
  c2: number,
  range = 5,
): Vec2 | null {
  let best: Vec2 | null = null;
  let bestNorm = Infinity;
  for (let x = -range; x <= range; x++) {
    for (let y = -range; y <= range; y++) {
      if (x === 0 && y === 0) continue;
      const l1 = Math.abs(a * x + b * y);
      const l2 = Math.abs(c * x + d * y);
      if (l1 <= c1 + 1e-9 && l2 <= c2 + 1e-9) {
        const n = x * x + y * y;
        if (n < bestNorm) {
          bestNorm = n;
          best = {x, y};
        }
      }
    }
  }
  return best;
}

export function unimodularInverse2(a: number, b: number, c: number, d: number): {
  valid: boolean;
  det: number;
  entries?: [number, number, number, number];
} {
  const det = a * d - b * c;
  if (Math.abs(det) !== 1) {
    return {valid: false, det};
  }
  const nz = (v: number) => (v === 0 ? 0 : v);
  return {
    valid: true,
    det,
    entries: [nz(d / det), nz(-b / det), nz(-c / det), nz(a / det)],
  };
}
