export interface Point2D {
  x: number;
  y: number;
}

export type EdgePair = [number, number];

const EPS = 1e-9;

function cross2(a: Point2D, b: Point2D, c: Point2D): number {
  return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

export function segmentsProperlyCross(
  a: Point2D,
  b: Point2D,
  c: Point2D,
  d: Point2D,
): Point2D | null {
  const d1 = cross2(a, b, c);
  const d2 = cross2(a, b, d);
  const d3 = cross2(c, d, a);
  const d4 = cross2(c, d, b);

  if (
    ((d1 > EPS && d2 < -EPS) || (d1 < -EPS && d2 > EPS)) &&
    ((d3 > EPS && d4 < -EPS) || (d3 < -EPS && d4 > EPS))
  ) {
    const t = d3 / (d3 - d4);
    return {
      x: a.x + t * (b.x - a.x),
      y: a.y + t * (b.y - a.y),
    };
  }
  return null;
}

export interface CrossingResult {
  count: number;
  points: Point2D[];
  edgePairs: Array<[number, number]>;
}

export function findEdgeCrossings(vertices: Point2D[], edges: EdgePair[]): CrossingResult {
  const points: Point2D[] = [];
  const edgePairs: Array<[number, number]> = [];

  for (let i = 0; i < edges.length; i++) {
    const [u1, v1] = edges[i];
    for (let j = i + 1; j < edges.length; j++) {
      const [u2, v2] = edges[j];
      if (u1 === u2 || u1 === v2 || v1 === u2 || v1 === v2) {
        continue;
      }
      const p1 = vertices[u1];
      const p2 = vertices[v1];
      const p3 = vertices[u2];
      const p4 = vertices[v2];
      if (!p1 || !p2 || !p3 || !p4) {
        continue;
      }
      const hit = segmentsProperlyCross(p1, p2, p3, p4);
      if (hit) {
        points.push(hit);
        edgePairs.push([i, j]);
      }
    }
  }

  return {count: points.length, points, edgePairs};
}

export function eulerEdgeBound(v: number, genus: number, girth: number): number {
  if (v < 3 || girth < 3) {
    return Math.max(0, v - 1);
  }
  return Math.floor((girth / (girth - 2)) * (v - 2 + 2 * genus));
}

export function crossingLemmaBound(v: number, e: number): {
  applicable: boolean;
  bound: number;
  eulerLower: number;
  ratio: number;
} {
  if (v <= 0 || e < 0) {
    return {applicable: false, bound: 0, eulerLower: 0, ratio: 0};
  }
  const ratio = e / v;
  const eulerLower = Math.max(0, e - (3 * v - 6));
  const applicable = e >= 4 * v;
  const bound = (e * e * e) / (64 * v * v);
  return {applicable, bound, eulerLower, ratio};
}

export function crossingSampleStats(v: number, e: number, cr: number, p: number): {
  expectedV: number;
  expectedE: number;
  expectedCr: number;
  lhs: number;
  rhs: number;
} {
  const clampedP = Math.max(0, Math.min(1, p));
  const expectedV = clampedP * v;
  const expectedE = clampedP * clampedP * e;
  const expectedCr = Math.pow(clampedP, 4) * cr;
  const lhs = expectedE - expectedCr;
  const rhs = 3 * expectedV - 6;
  return {expectedV, expectedE, expectedCr, lhs, rhs};
}

export interface HallAnalysis {
  matchA: Array<number | null>;
  matchB: Array<number | null>;
  matchingSize: number;
  witnessS: number[];
  neighborsS: number[];
  deficiency: number;
  augmentingPath: Array<{side: 'A' | 'B'; index: number}>;
}

export function analyzeBipartiteHall(
  sizeA: number,
  sizeB: number,
  adj: number[][],
): HallAnalysis {
  const matchA: Array<number | null> = Array(sizeA).fill(null);
  const matchB: Array<number | null> = Array(sizeB).fill(null);

  function tryAugment(a: number, visitedB: boolean[]): boolean {
    const neighbors = adj[a] ?? [];
    for (const b of neighbors) {
      if (b < 0 || b >= sizeB || visitedB[b]) continue;
      visitedB[b] = true;
      const partner = matchB[b];
      if (partner === null || tryAugment(partner, visitedB)) {
        matchA[a] = b;
        matchB[b] = a;
        return true;
      }
    }
    return false;
  }

  let matchingSize = 0;
  for (let a = 0; a < sizeA; a++) {
    const visitedB: boolean[] = Array(sizeB).fill(false);
    if (tryAugment(a, visitedB)) {
      matchingSize++;
    }
  }

  // Alternating reachability from unmatched vertices in A yields a max-deficiency Hall witness S
  const visitedA: boolean[] = Array(sizeA).fill(false);
  const visitedB: boolean[] = Array(sizeB).fill(false);
  const queueA: number[] = [];

  for (let a = 0; a < sizeA; a++) {
    if (matchA[a] === null) {
      visitedA[a] = true;
      queueA.push(a);
    }
  }

  while (queueA.length > 0) {
    const a = queueA.shift()!;
    for (const b of adj[a] ?? []) {
      if (b < 0 || b >= sizeB || visitedB[b]) continue;
      visitedB[b] = true;
      const partner = matchB[b];
      if (partner !== null && !visitedA[partner]) {
        visitedA[partner] = true;
        queueA.push(partner);
      }
    }
  }

  const witnessS: number[] = [];
  const neighborsS: number[] = [];
  for (let a = 0; a < sizeA; a++) {
    if (visitedA[a]) witnessS.push(a);
  }
  for (let b = 0; b < sizeB; b++) {
    if (visitedB[b]) neighborsS.push(b);
  }

  const deficiency = Math.max(0, witnessS.length - neighborsS.length);

  return {
    matchA,
    matchB,
    matchingSize,
    witnessS,
    neighborsS,
    deficiency,
    augmentingPath: [],
  };
}

export function findAugmentingPath(
  sizeA: number,
  sizeB: number,
  adj: number[][],
  matchA: Array<number | null>,
  matchB: Array<number | null>,
): Array<{side: 'A' | 'B'; index: number}> {
  const parentB: Array<number | null> = Array(sizeB).fill(null);
  const visitedA: boolean[] = Array(sizeA).fill(false);
  const visitedB: boolean[] = Array(sizeB).fill(false);
  const queue: number[] = [];

  for (let a = 0; a < sizeA; a++) {
    if (matchA[a] === null) {
      visitedA[a] = true;
      queue.push(a);
    }
  }

  while (queue.length > 0) {
    const a = queue.shift()!;
    for (const b of adj[a] ?? []) {
      if (b < 0 || b >= sizeB || visitedB[b]) continue;
      visitedB[b] = true;
      parentB[b] = a;
      if (matchB[b] === null) {
        const path: Array<{side: 'A' | 'B'; index: number}> = [];
        let curB: number | null = b;
        while (curB !== null) {
          path.push({side: 'B', index: curB});
          const curA: number | null = parentB[curB];
          if (curA === null) break;
          path.push({side: 'A', index: curA});
          curB = matchA[curA];
        }
        return path.reverse();
      }
      const nextA = matchB[b]!;
      if (!visitedA[nextA]) {
        visitedA[nextA] = true;
        queue.push(nextA);
      }
    }
  }

  return [];
}

export interface KonigGallaiStats {
  n: number;
  nu: number;
  tau: number;
  alpha: number;
  beta: number;
  matchingEdges: EdgePair[];
  minVertexCover: number[];
  isBipartite: boolean;
  hasIsolated: boolean;
}

export function checkBipartite(n: number, edges: EdgePair[]): boolean {
  const adj: number[][] = Array.from({length: n}, () => []);
  for (const [u, v] of edges) {
    if (u === v) return false;
    adj[u]?.push(v);
    adj[v]?.push(u);
  }
  const color: number[] = Array(n).fill(-1);
  for (let start = 0; start < n; start++) {
    if (color[start] !== -1) continue;
    color[start] = 0;
    const queue = [start];
    while (queue.length > 0) {
      const u = queue.shift()!;
      for (const v of adj[u]) {
        if (color[v] === -1) {
          color[v] = 1 - color[u];
          queue.push(v);
        } else if (color[v] === color[u]) {
          return false;
        }
      }
    }
  }
  return true;
}

export function computeKonigGallai(n: number, edges: EdgePair[]): KonigGallaiStats {
  const degree = Array(n).fill(0);
  for (const [u, v] of edges) {
    if (u >= 0 && u < n && v >= 0 && v < n && u !== v) {
      degree[u]++;
      degree[v]++;
    }
  }
  const hasIsolated = degree.some((d) => d === 0);

  // Exact maximum matching for small graphs (n <= 10)
  let bestMatching: EdgePair[] = [];
  function searchMatching(edgeIdx: number, usedMask: number, current: EdgePair[]) {
    if (current.length > bestMatching.length) {
      bestMatching = [...current];
    }
    if (edgeIdx >= edges.length) return;
    if (current.length + (edges.length - edgeIdx) <= bestMatching.length) return;

    const [u, v] = edges[edgeIdx];
    const bitU = 1 << u;
    const bitV = 1 << v;
    if (u !== v && (usedMask & bitU) === 0 && (usedMask & bitV) === 0) {
      current.push([u, v]);
      searchMatching(edgeIdx + 1, usedMask | bitU | bitV, current);
      current.pop();
    }
    searchMatching(edgeIdx + 1, usedMask, current);
  }
  searchMatching(0, 0, []);

  // Exact minimum vertex cover for small graphs (n <= 12)
  let bestCoverMask = (1 << n) - 1;
  let bestCoverSize = n;
  const totalMasks = 1 << n;
  for (let mask = 0; mask < totalMasks; mask++) {
    let size = 0;
    let m = mask;
    while (m > 0) {
      size += m & 1;
      m >>= 1;
    }
    if (size >= bestCoverSize) continue;
    let coversAll = true;
    for (const [u, v] of edges) {
      if (((mask >> u) & 1) === 0 && ((mask >> v) & 1) === 0) {
        coversAll = false;
        break;
      }
    }
    if (coversAll) {
      bestCoverSize = size;
      bestCoverMask = mask;
    }
  }

  const minVertexCover: number[] = [];
  for (let i = 0; i < n; i++) {
    if ((bestCoverMask >> i) & 1) minVertexCover.push(i);
  }

  const nu = bestMatching.length;
  const tau = bestCoverSize;
  const alpha = n - tau;
  const beta = hasIsolated ? Number.NaN : n - nu;

  return {
    n,
    nu,
    tau,
    alpha,
    beta,
    matchingEdges: bestMatching,
    minVertexCover,
    isBipartite: checkBipartite(n, edges),
    hasIsolated,
  };
}
