export interface BasicTermItem {
  symbol: string;
  term: string;
  explanation: string;
}

export interface TrackTermGroup {
  id: 'graphs' | 'lattices';
  title: string;
  subtitle: string;
  terms: BasicTermItem[];
}

export const BASIC_TERMS_BY_TRACK: TrackTermGroup[] = [
  {
    id: 'graphs',
    title: 'Track 01 · Graphs & Matching Basics',
    subtitle: 'Words and symbols you will see in the first 5 concepts.',
    terms: [
      {
        symbol: 'V,\\; E,\\; F',
        term: 'Vertex, edge, and face',
        explanation:
          'A graph is just dots (vertices, count $V$) joined by lines (edges, count $E$). When drawn flat without crossings, the regions trapped between lines—including the outside region—are faces (count $F$).',
      },
      {
        symbol: '\\deg(v)',
        term: 'Degree & simple graph',
        explanation:
          'A graph is simple if there are no self-loops and no doubled edges between the same two dots. The degree $\\deg(v)$ counts how many edges touch vertex $v$.',
      },
      {
        symbol: 'r \\ge 3',
        term: 'Cycle & girth',
        explanation:
          'A cycle is a closed loop that walks back to its start without repeating vertices. The girth $r$ is simply the length of the shortest cycle in the graph (a triangle has $r = 3$; a square has $r = 4$).',
      },
      {
        symbol: 'g \\ge 0',
        term: 'Planar graph & genus',
        explanation:
          'A graph is planar if you can draw it on a flat sheet (or sphere, $g = 0$) with zero crossing edges. The genus $g$ counts how many doughnut-like handles you must add so all crossings disappear.',
      },
      {
        symbol: 'A,\\; B',
        term: 'Bipartite graph',
        explanation:
          'A graph whose dots split into two teams $A$ and $B$ so every edge goes between the two teams—never inside the same team. Bipartite graphs have no odd-length cycles.',
      },
      {
        symbol: '\\nu,\\; \\tau,\\; \\alpha,\\; \\beta',
        term: 'Matching & cover numbers',
        explanation:
          '$\\nu(G)$ is the largest number of non-touching edges (matching). $\\tau(G)$ is the size of the smallest set of vertices touching every edge (vertex cover). $\\alpha(G)$ is the size of the largest set of non-adjacent vertices, and $\\beta(G)$ is the size of the smallest set of edges touching every vertex.',
      },
    ],
  },
  {
    id: 'lattices',
    title: 'Track 02 · Lattice Geometry Basics',
    subtitle: 'Words and symbols you will see in the 9 grid concepts.',
    terms: [
      {
        symbol: '\\mathbb{Z}^n,\\; \\Lambda',
        term: 'Lattice',
        explanation:
          'An evenly spaced, repeating grid of points stretching forever. $\\mathbb{Z}^2$ is the ordinary square integer dot grid $(x, y)$ where $x, y$ are whole numbers; $\\Lambda$ stands for any tilted or stretched grid.',
      },
      {
        symbol: 'B = [v_1, v_2]',
        term: 'Basis & unimodular',
        explanation:
          'A basis is a pair of starter arrows $(v_1, v_2)$ whose whole-number steps $a v_1 + b v_2$ reach every dot in the grid. A change of basis is unimodular if its integer matrix has determinant $\\pm 1$—meaning no dots are lost.',
      },
      {
        symbol: 'F,\\; \\det(\\Lambda)',
        term: 'Fundamental cell & covolume',
        explanation:
          'The parallelogram spanned by one basis is a fundamental domain $F$—copying it side by side tiles the whole plane with no gaps. Its area (or volume in 3D) is the covolume $\\det(\\Lambda)$.',
      },
      {
        symbol: '\\gcd(a, b) = 1',
        term: 'Coprime & visible point',
        explanation:
          'Two integers are coprime if their only positive shared divisor is $1$ (so the fraction $a/b$ is fully reduced). From $(0, 0)$, you can see a grid dot $(b, a)$ clearly only when $\\gcd(b, a) = 1$.',
      },
      {
        symbol: 'K = -K',
        term: 'Convex & centrally symmetric',
        explanation:
          'A shape $K$ is convex if the straight segment between any two points inside $K$ stays inside $K$ (no dents). It is centrally symmetric if every point $x \\in K$ has its mirror point $-x$ across $(0, 0)$ also inside $K$.',
      },
      {
        symbol: '\\langle v_1, v_2 \\rangle',
        term: 'Length & dot product',
        explanation:
          '$\\|v\\| = \\sqrt{x^2 + y^2}$ is a vector’s ordinary length. The dot product $\\langle v_1, v_2 \\rangle = x_1 x_2 + y_1 y_2$ measures how much two arrows point in the same direction (it equals $0$ when they meet at $90^\\circ$).',
      },
    ],
  },
];

export interface PathStepMeta {
  id: string;
  track: 'graphs' | 'lattices';
  stageNumber: number;
  stageTitle: string;
  buildsOnId?: string;
  buildsOnLabel?: string;
}

/**
 * Canonical pedagogical ordering from foundational concepts to deeper results.
 */
export const LEARNING_PATH: PathStepMeta[] = [
  // Track 01: Graphs, Topology & Matching (5 concepts)
  {
    id: 'euler_genus_defect',
    track: 'graphs',
    stageNumber: 1,
    stageTitle: 'The flat-drawing rule',
  },
  {
    id: 'kuratowski_obstructions',
    track: 'graphs',
    stageNumber: 2,
    stageTitle: 'Why some graphs never fit flat',
    buildsOnId: 'euler_genus_defect',
    buildsOnLabel: 'Euler & Genus',
  },
  {
    id: 'crossing_lemma_reductions',
    track: 'graphs',
    stageNumber: 3,
    stageTitle: 'How fast crossings explode',
    buildsOnId: 'euler_genus_defect',
    buildsOnLabel: 'Euler & Genus',
  },
  {
    id: 'hall_deficiency_duality',
    track: 'graphs',
    stageNumber: 4,
    stageTitle: 'Pairing two groups fairly',
  },
  {
    id: 'konig_gallai_duality',
    track: 'graphs',
    stageNumber: 5,
    stageTitle: 'Dual covers & odd cycles',
    buildsOnId: 'hall_deficiency_duality',
    buildsOnLabel: 'Hall’s Theorem',
  },

  // Track 02: Lattice Geometry (9 concepts)
  {
    id: 'sl_n_z_equivalence',
    track: 'lattices',
    stageNumber: 1,
    stageTitle: 'Valid moves on a grid',
  },
  {
    id: 'lagrange_gauss_reduction',
    track: 'lattices',
    stageNumber: 2,
    stageTitle: 'Shortening a messy basis',
    buildsOnId: 'sl_n_z_equivalence',
    buildsOnLabel: 'SLₙ(ℤ) Bases',
  },
  {
    id: 'farey_primitive_cone',
    track: 'lattices',
    stageNumber: 3,
    stageTitle: 'Visible rays & reduced fractions',
    buildsOnId: 'sl_n_z_equivalence',
    buildsOnLabel: 'SLₙ(ℤ) Bases',
  },
  {
    id: 'ford_circles_tangency',
    track: 'lattices',
    stageNumber: 4,
    stageTitle: 'Tangent circles for fractions',
    buildsOnId: 'farey_primitive_cone',
    buildsOnLabel: 'Farey Cones',
  },
  {
    id: 'pick_boundary_obstruction',
    track: 'lattices',
    stageNumber: 5,
    stageTitle: 'Counting dots & where 3D fails',
    buildsOnId: 'farey_primitive_cone',
    buildsOnLabel: 'Farey Cones',
  },
  {
    id: 'blichfeldt_translation',
    track: 'lattices',
    stageNumber: 6,
    stageTitle: 'Continuous pigeonhole on a grid',
    buildsOnId: 'sl_n_z_equivalence',
    buildsOnLabel: 'SLₙ(ℤ) Bases',
  },
  {
    id: 'minkowski_convex_body',
    track: 'lattices',
    stageNumber: 7,
    stageTitle: 'Trapping a nonzero grid point',
    buildsOnId: 'blichfeldt_translation',
    buildsOnLabel: 'Blichfeldt’s Theorem',
  },
  {
    id: 'minkowski_linear_forms',
    track: 'lattices',
    stageNumber: 8,
    stageTitle: 'Making linear forms small at once',
    buildsOnId: 'minkowski_convex_body',
    buildsOnLabel: 'Minkowski Body',
  },
  {
    id: 'thue_lattice_packing',
    track: 'lattices',
    stageNumber: 9,
    stageTitle: 'Optimal disk packing density',
    buildsOnId: 'lagrange_gauss_reduction',
    buildsOnLabel: 'Gauss Reduction',
  },
];

const PATH_MAP = new Map<string, PathStepMeta>(LEARNING_PATH.map((step) => [step.id, step]));

export function getPathMeta(theoremId: string): PathStepMeta | undefined {
  return PATH_MAP.get(theoremId);
}
