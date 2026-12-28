export interface SymbolItem {
  symbol: string;
  meaning: string;
}

export interface WorkedExample {
  title: string;
  steps: string[];
}

export interface PedagogyNote {
  everydayIdea: string;
  symbols: SymbolItem[];
  example: WorkedExample;
}

export const PEDAGOGY_NOTES: Record<string, PedagogyNote> = {
  euler_genus_defect: {
    everydayIdea:
      'Think of a graph drawn flat like a subway map. Each new edge between two existing vertices splits one region into two, so $V - E + F$ stays fixed at $2$. Adding a handle ($g$) lets edges pass over each other, trading region splits for crossings removed.',
    symbols: [
      {symbol: 'V', meaning: 'Number of vertices'},
      {symbol: 'E', meaning: 'Number of edges'},
      {symbol: 'F', meaning: 'Number of faces, including the outer region'},
      {symbol: 'g', meaning: 'Number of handles ($0$ = sphere/plane, $1$ = torus)'},
      {symbol: 'r', meaning: 'Shortest cycle length (girth $\\ge 3$; requires a cycle)'},
    ],
    example: {
      title: 'Quick check: why $K_{3,3}$ cannot be drawn flat',
      steps: [
        'Check hypotheses first: $K_{3,3}$ is simple, connected, has $V = 6$, $E = 9$, and contains cycles.',
        'The weaker bound $E \\le 3V - 6$ gives $9 \\le 12$, which gives no contradiction.',
        'Because $K_{3,3}$ is bipartite, it has no triangles, so its shortest cycle has length $r = 4$.',
        'Plug $r = 4, g = 0$ into the formula: $E \\le \\frac{4}{4 - 2}(6 - 2) = 8$. Since $9 > 8$, a flat drawing is impossible.',
      ],
    },
  },

  kuratowski_obstructions: {
    everydayIdea:
      'If a graph cannot be drawn flat, it always contains one of two obstructions: $K_5$ or $K_{3,3}$. Proving those two are non-planar follows from Euler’s formula. The converse, that every non-planar graph contains one of them as a subdivision or minor, is a cited theorem (Kuratowski / Wagner) not proved here.',
    symbols: [
      {symbol: 'K_5', meaning: '$5$ vertices with all $10$ possible edges'},
      {symbol: 'K_{3,3}', meaning: 'Two sets of $3$ vertices with all $9$ edges between them'},
      {symbol: '\\deg(v)', meaning: 'Number of edges incident to vertex $v$'},
      {symbol: 'G / e', meaning: 'Contract edge $e$, merging its endpoints into one vertex'},
    ],
    example: {
      title: 'Spotting the hidden minor in the Petersen graph',
      steps: [
        'The Petersen graph has $10$ vertices, each of degree $3$ (too small to host a degree-$4$ vertex of $K_5$).',
        'So it contains no subdivision of $K_5$.',
        'However, contracting the $5$ inner–outer spoke pairs merges them into $5$ vertices that are pairwise adjacent.',
        'That produces a $K_5$ minor, proving the Petersen graph is non-planar.',
      ],
    },
  },

  crossing_lemma_reductions: {
    everydayIdea:
      'Euler’s bound only says each edge beyond $3V - 6$ forces one more crossing. To sharpen it, keep each vertex independently with probability $p$, apply Euler’s bound to the smaller drawing, and divide back out. A crossing needs $4$ vertices to survive while an edge needs only $2$, giving a cubic lower bound.',
    symbols: [
      {symbol: '\\operatorname{cr}(G)', meaning: 'Minimum number of crossings in any plane drawing of $G$'},
      {symbol: 'p', meaning: 'Probability ($0 < p \\le 1$) of keeping each vertex'},
      {symbol: 'G_p', meaning: 'Random subgraph left after deleting vertices with probability $1 - p$'},
      {symbol: '\\mathbb{E}[\\cdot]', meaning: 'Expected value over all random choices'},
    ],
    example: {
      title: 'Comparing Euler vs. the Crossing Lemma on $K_{12}$ and $K_{20}$',
      steps: [
        'On $K_{12}$ ($V = 12, E = 66$), $E \\ge 4V = 48$ holds, yet the lemma gives $\\frac{66^3}{64 \\cdot 12^2} \\approx 31.2$, which is weaker than Euler’s $66 - 30 = 36$.',
        'Because the lemma grows like $E^3/V^2 \\sim V^4$ while Euler grows like $V^2$, the lemma overtakes Euler on $K_V$ at $V \\ge 14$: on $K_{14}$ ($V = 14, E = 91$), it gives $\\frac{91^3}{64 \\cdot 14^2} \\approx 60.1$ vs. Euler’s $91 - 36 = 55$.',
        'Take $K_{20}$ ($V = 20, E = \\binom{20}{2} = 190$), where $E = 190 \\ge 4V = 80$.',
        'Euler gives $\\operatorname{cr}(K_{20}) \\ge 190 - 54 = 136$, while the Crossing Lemma gives $\\frac{190^3}{64 \\cdot 20^2} \\approx 267.9$.',
      ],
    },
  },

  hall_deficiency_duality: {
    everydayIdea:
      'Suppose $4$ students each list project topics they can take. If $3$ students together list only $2$ topics, someone must be left unmatched. Hall’s theorem states that this is the only obstruction: if no subset of $A$ has fewer neighbors in $B$ than its own size, every vertex of $A$ can be matched.',
    symbols: [
      {symbol: 'A,\\; B', meaning: 'The two vertex sets being paired'},
      {symbol: 'S \\subseteq A', meaning: 'Any subset of vertices from the left side $A$'},
      {symbol: 'N(S)', meaning: 'All vertices in $B$ adjacent to at least one vertex in $S$'},
      {symbol: '\\operatorname{def}(S)', meaning: 'Shortfall $|S| - |N(S)|$'},
    ],
    example: {
      title: 'Why checking one vertex at a time is not enough',
      steps: [
        'Take $A = \\{a_1, a_2\\}$ and $B = \\{b_1\\}$, where both $a_1$ and $a_2$ connect to $b_1$.',
        'Singletons pass: $|N(\\{a_1\\})| = 1 \\ge 1$ and $|N(\\{a_2\\})| = 1 \\ge 1$.',
        'Check the pair $S = \\{a_1, a_2\\}$: together they reach only $N(S) = \\{b_1\\}$.',
        'Deficiency is $|S| - |N(S)| = 2 - 1 = 1$, so the largest matching has size $|A| - 1 = 1$.',
      ],
    },
  },

  konig_gallai_duality: {
    everydayIdea:
      'Think of guards at hallway corners (vertex cover) covering every corridor (edge), versus non-touching robots along corridors (matching). Each robot needs its own guard, so $\\nu \\le \\tau$. In bipartite graphs, equality holds.',
    symbols: [
      {symbol: '\\nu(G)', meaning: 'Maximum matching size (disjoint edges)'},
      {symbol: '\\tau(G)', meaning: 'Minimum vertex cover size (vertices hitting every edge)'},
      {symbol: '\\alpha(G)', meaning: 'Maximum independent set size (pairwise non-adjacent vertices)'},
      {symbol: '\\beta(G)', meaning: 'Minimum edge cover size (edges hitting every vertex)'},
    ],
    example: {
      title: 'Square $C_4$ vs. pentagon $C_5$',
      steps: [
        'On $C_4$ (bipartite): two opposite edges form a matching ($\\nu = 2$), and two opposite corners cover all $4$ edges ($\\tau = 2$).',
        'On $C_5$ (odd cycle): at most $2$ disjoint edges fit ($\\nu = 2$).',
        'Any $2$ vertices touch at most $4$ edges of $C_5$, leaving $1$ edge uncovered, so $\\tau = 3$.',
        'Gallai’s identities still hold on $C_5$: $\\alpha + \\tau = 2 + 3 = 5$ (all graphs) and $\\nu + \\beta = 2 + 3 = 5$ (no isolated vertices).',
      ],
    },
  },

  sl_n_z_equivalence: {
    everydayIdea:
      'The same lattice admits many coordinate bases. Sliding the tip of one basis vector parallel to another (a shear) tilts the fundamental cell while keeping its area equal to $1$ and reaching the exact same set of points.',
    symbols: [
      {symbol: 'B', meaning: 'Starting basis vectors arranged as columns'},
      {symbol: 'U', meaning: 'Integer change-of-basis matrix'},
      {symbol: '\\det(U)', meaning: 'Signed area factor (negative flips orientation)'},
      {symbol: 'U^{-1}', meaning: 'Inverse matrix recovering old basis from new'},
    ],
    example: {
      title: 'A full basis vs. an index-2 sublattice',
      steps: [
        'Start with standard basis $v_1 = (1, 0)$ and $v_2 = (0, 1)$.',
        'Apply shear $v_2 \\leftarrow v_2 + 3v_1$: the new basis is $(1, 0)$ and $(3, 1)$, with $\\det(U) = 1$, so every point of $\\mathbb{Z}^2$ is still reached.',
        'Compare with $(2, 0)$ and $(0, 1)$: here $\\det(U) = 2$. No integer combination produces $x = 1$, so all odd columns are missing.',
      ],
    },
  },

  lagrange_gauss_reduction: {
    everydayIdea:
      'This is the 2D version of Euclid’s algorithm for $\\gcd(a, b)$. Repeatedly subtract the nearest integer multiple of the shorter basis vector from the longer one until neither vector can be shortened further.',
    symbols: [
      {symbol: 'v_1, v_2', meaning: 'The two basis vectors of the 2D lattice'},
      {symbol: '\\mu', meaning: 'Nearest integer multiple of $v_1$ subtracted from $v_2$'},
      {symbol: '\\varphi', meaning: 'Angle between $v_1$ and $v_2$'},
      {symbol: '\\lambda_1(\\Lambda)', meaning: 'Length of the shortest nonzero lattice vector'},
    ],
    example: {
      title: 'Reducing the basis $v_1 = (3, 1),\\; v_2 = (5, 2)$',
      steps: [
        'Squared lengths: $\\|v_1\\|^2 = 10$ and $\\|v_2\\|^2 = 29$, so $v_1$ is shorter.',
        'Compute $\\mu = \\operatorname{round}(\\frac{\\langle v_1, v_2 \\rangle}{\\|v_1\\|^2}) = \\operatorname{round}(\\frac{15 + 2}{10}) = \\operatorname{round}(1.7) = 2$.',
        'Subtract: $v_2 \\leftarrow (5, 2) - 2(3, 1) = (-1, 0)$. Since $\\|v_2\\|^2 = 1 < 10$, swap to get $v_1 = (-1, 0),\\; v_2 = (3, 1)$.',
        'With $\\mu = -3$, subtract: $v_2 \\leftarrow (3, 1) + 3(-1, 0) = (0, 1)$. Terminates on the standard square basis.',
      ],
    },
  },

  thue_lattice_packing: {
    everydayIdea:
      'In a square grid of identical coins, each coin touches $4$ neighbors. Shifting every second row by half a diameter produces the hexagonal lattice, where each coin touches $6$ neighbors and coverage rises past $90\\%$. The proof here covers lattice packings only; the stronger result for all (possibly non-lattice) packings is Thue’s theorem (completed by Fejes Tóth, 1940), cited without proof.',
    symbols: [
      {symbol: '\\delta', meaning: 'Fraction of the plane covered by disks (between $0$ and $1$)'},
      {symbol: '\\varphi', meaning: 'Angle between the Gauss-reduced basis vectors'},
      {symbol: 'd_{\\min} = 2r', meaning: 'Minimum center-to-center distance for non-overlapping disks of radius $r$'},
    ],
    example: {
      title: 'Square grid vs. hexagonal lattice',
      steps: [
        'For any Gauss-reduced lattice basis with $\\|v_2\\| \\ge \\|v_1\\| \\ge 2r$ and $\\varphi \\in [60^\\circ, 120^\\circ]$, density satisfies $\\delta = \\frac{\\pi r^2}{\\|v_1\\|\\|v_2\\|\\sin\\varphi} \\le \\frac{\\pi}{4\\sin\\varphi}$.',
        'Square grid ($\\varphi = 90^\\circ$, lengths $2r$): $\\sin 90^\\circ = 1$, so $\\delta = \\frac{\\pi}{4} \\approx 78.5\\%$.',
        'Hexagonal grid ($\\varphi = 60^\\circ$, lengths $2r$): $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$, so $\\delta = \\frac{\\pi}{2\\sqrt{3}} \\approx 90.7\\%$, the maximum for lattice packings (and, by Thue/Fejes Tóth, for all disk packings).',
      ],
    },
  },

  farey_primitive_cone: {
    everydayIdea:
      'Stand at $(0, 0)$ in the integer grid. Points like $(4, 2)$ lie behind $(2, 1)$, so only points with coprime coordinates are visible. Sorting those visible slopes in $[0, 1]$ gives the Farey sequence, and adjacent rays form an empty triangle of area $\\frac{1}{2}$.',
    symbols: [
      {symbol: 'F_N', meaning: 'Reduced fractions in $[0, 1]$ with denominator $\\le N$, sorted ascending'},
      {symbol: 'a/b < c/d', meaning: 'Two adjacent fractions in $F_N$'},
      {symbol: 'bc - ad', meaning: 'Area of the parallelogram spanned by $(b, a)$ and $(d, c)$'},
      {symbol: '\\frac{a+c}{b+d}', meaning: 'Mediant formed by adding numerators and denominators separately'},
    ],
    example: {
      title: 'Checking neighbors $\\frac{1}{3}$ and $\\frac{1}{2}$ in $F_4$',
      steps: [
        'As lattice vectors: $v_1 = (3, 1)$ and $v_2 = (2, 1)$. Both are visible ($\\gcd = 1$), and $\\triangle(O, v_1, v_2)$ contains no other lattice points.',
        'Reflecting $\\triangle(O, v_1, v_2)$ across $\\frac{v_1 + v_2}{2}$ via $p \\mapsto v_1 + v_2 - p$ shows the entire parallelogram is empty too, so $\\{v_1, v_2\\}$ spans $\\mathbb{Z}^2$ and $1 \\cdot 3 - 1 \\cdot 2 = 1$.',
        'Their sum $v_1 + v_2 = (5, 2)$ corresponds to the mediant $\\frac{1 + 1}{3 + 2} = \\frac{2}{5}$, the first fraction inserted between them in $F_5$.',
      ],
    },
  },

  ford_circles_tangency: {
    everydayIdea:
      'Place a circle tangent to the $x$-axis above each reduced fraction $p/q$ with radius $\\frac{1}{2q^2}$. No two distinct Ford circles ever overlap, and two circles are tangent exactly when their fractions are Farey neighbors.',
    symbols: [
      {symbol: 'C(p/q)', meaning: 'Ford circle resting on the $x$-axis at $x = p/q$'},
      {symbol: 'r = \\tfrac{1}{2q^2}', meaning: 'Radius (and center height) of $C(p/q)$'},
      {symbol: '|p_1 q_2 - p_2 q_1|', meaning: 'Integer test: equals $1$ iff the circles are tangent'},
    ],
    example: {
      title: 'Testing $C(1/3)$ against $C(1/2)$ and $C(2/3)$',
      steps: [
        '$C(1/2)$ has center $(0.5, 0.125)$ and radius $r = 0.125$.',
        '$C(1/3)$ has center $(\\frac{1}{3}, \\frac{1}{18})$ and radius $r = \\frac{1}{18}$.',
        'Check $|1 \\cdot 2 - 1 \\cdot 3| = 1$: $C(1/3)$ and $C(1/2)$ are tangent at one point.',
        'Compare $C(1/3)$ and $C(2/3)$: $|1 \\cdot 3 - 2 \\cdot 3| = 3 > 1$, so they are separated by a gap.',
      ],
    },
  },

  pick_boundary_obstruction: {
    everydayIdea:
      'For a simple polygon with integer vertices in 2D, area depends only on the counts of interior ($i$) and boundary ($b$) lattice points. In 3D this fails: a Reeve tetrahedron can grow arbitrarily tall and voluminous while containing only its $4$ corner lattice points.',
    symbols: [
      {symbol: 'A', meaning: 'Area of the 2D simple lattice polygon'},
      {symbol: 'i', meaning: 'Lattice points strictly inside the polygon'},
      {symbol: 'b', meaning: 'Lattice points on the boundary'},
      {symbol: 'T_k', meaning: 'Reeve tetrahedron of height $k \\ge 1$ with only $4$ lattice points'},
    ],
    example: {
      title: 'A $3 \\times 3$ square vs. a 3D Reeve tetrahedron',
      steps: [
        'For a $3 \\times 3$ grid square: $i = 4$ interior points, $b = 12$ boundary points.',
        'Pick’s formula gives $A = 4 + \\frac{12}{2} - 1 = 9$.',
        'In 3D, consider $T_k$ with corners $(0,0,0), (1,0,0), (0,1,0), (1,1,k)$.',
        'At $k = 60$, $\\operatorname{Vol}(T_{60}) = \\frac{60}{6} = 10$, yet $i = 0$ and $b = 4$, ruling out any 3D Pick formula.',
      ],
    },
  },

  blichfeldt_translation: {
    everydayIdea:
      'Think of this as a continuous Pigeonhole Principle. Slice a region $S$ along lattice cells and translate every piece into one fundamental cell $F$. If total area exceeds $\\operatorname{vol}(F)$, some point in $F$ must be covered twice, giving two points of $S$ that differ by a nonzero lattice vector.',
    symbols: [
      {symbol: 'S', meaning: 'Any measurable set (need not be connected or convex)'},
      {symbol: '\\operatorname{vol}(S)', meaning: 'Area (2D) or volume (3D) of $S$'},
      {symbol: 'S_v', meaning: 'The piece of $S$ in cell $v + F$, shifted back to $F$'},
      {symbol: 'x - y \\in \\Lambda \\setminus \\{0\\}', meaning: 'Difference of two distinct points of $S$ is a nonzero lattice vector'},
    ],
    example: {
      title: 'A disk on the square grid $\\mathbb{Z}^2$',
      steps: [
        'Each unit square has covolume $\\det(\\mathbb{Z}^2) = 1$.',
        'Take a disk of radius $r = 0.6$, with area $\\pi(0.6)^2 \\approx 1.13 > 1$.',
        'Translate every lattice-cell slice back into $[0, 1)^2$. Since $1.13 > 1$, some spot is covered at least twice.',
        'The two original points $x, y$ in the disk landing on that spot differ by a nonzero integer vector $(a, b) \\ne (0, 0)$.',
      ],
    },
  },

  minkowski_convex_body: {
    everydayIdea:
      'Blichfeldt gives two points $x, y$ whose difference lies in the lattice, not a lattice point inside the set itself. Minkowski fixes this by shrinking a symmetric convex body $K$ by half, applying Blichfeldt to $\\frac{1}{2}K$, and using symmetry and convexity to place $x - y$ inside $K$.',
    symbols: [
      {symbol: 'K', meaning: 'Compact, convex set symmetric about the origin $(0, 0)$'},
      {symbol: '2^n', meaning: 'Volume factor from scaling by $\\frac{1}{2}$ in $n$ dimensions ($4$ in 2D, $8$ in 3D)'},
      {symbol: '\\tfrac{1}{2}K', meaning: 'Half-scale copy of $K$ where Blichfeldt is applied'},
    ],
    example: {
      title: 'Closed vs. open square of area $4$',
      steps: [
        'On $\\mathbb{Z}^2$, the threshold is $2^2 \\cdot 1 = 4$.',
        'The closed square $[-1, 1]^2$ has area $4$ and contains $8$ nonzero integer points on its boundary.',
        'The open square $(-1, 1)^2$ still has area $4$, yet contains no nonzero integer points.',
        'That is why compactness (closed and bounded) is needed at equality, where a limit argument produces a nonzero lattice point in $K$.',
      ],
    },
  },

  minkowski_linear_forms: {
    everydayIdea:
      'When a problem asks for integers $(x, y)$ making several linear expressions small at once, the inequalities carve out a tilted symmetric box around $(0, 0)$. Minkowski guarantees a nonzero integer solution whenever the product of the bounds is at least $|\\det(L)|$.',
    symbols: [
      {symbol: 'L_i(x)', meaning: 'A linear form, such as $ax + by$'},
      {symbol: 'c_i', meaning: 'Upper bound on $|L_i(x)|$'},
      {symbol: '|\\det(L)|', meaning: 'Area/volume scaling factor of the matrix $L$'},
      {symbol: '\\prod c_i', meaning: 'Product $c_1 c_2 \\cdots c_n$ of the bounds'},
    ],
    example: {
      title: 'Approximating $\\sqrt{2}$ with strict $|\\sqrt{2}\\,x - y| < \\frac{1}{10}$ and $x \\ne 0$',
      steps: [
        'Set $L_1(x, y) = \\sqrt{2}\\,x - y$ and $L_2(x, y) = x$, so $|\\det(L)| = 1$.',
        'Choose $c_1 = \\frac{1}{10.5}$ and $c_2 = 10.5$, giving $c_1 c_2 = 1 = |\\det(L)|$.',
        'Minkowski yields $(x, y) \\in \\mathbb{Z}^2 \\setminus \\{(0,0)\\}$ with $|x| \\le 10.5$ (so $|x| \\le 10$ since $x \\in \\mathbb{Z}$) and $|\\sqrt{2}\\,x - y| \\le \\frac{1}{10.5} < \\frac{1}{10}$.',
        'If $x = 0$, then $|y| < \\frac{1}{10}$ forces $y = 0$, contradicting $(x, y) \\ne (0, 0)$. For example, $(x, y) = (5, 7)$ gives $|5\\sqrt{2} - 7| \\approx 0.071 < 0.1$.',
      ],
    },
  },
};
