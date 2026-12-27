import type {TheoremGuide} from '../types/curriculum';

export const theoremGuides: Record<string, TheoremGuide> = {
  euler_genus_defect: {
    id: 'euler_genus_defect',
    shortTitle: 'Euler & Genus',
    navGroup: 'topology',
    statementLatex:
      '\\begin{gathered} V - E + F = 2 - 2g \\quad\\Longrightarrow\\quad E \\le \\frac{r}{r - 2}\\bigl(V - 2 + 2g\\bigr) \\\\[0.35em] \\text{\\small(connected, simple, with cycle of girth } r \\ge 3\\text{)} \\end{gathered}',
    plainSummary:
      'For a connected cellular embedding on a closed orientable surface with $g$ handles, the alternating count $V - E + F$ is fixed at $2 - 2g$. If the graph is also simple and contains at least one cycle (so finite girth $r \\ge 3$ exists, forcing $V \\ge 3$), combining that identity with minimum face length gives a sharp ceiling on $E$.',
    conceptBreakdown: [
      {
        term: 'Cellular embedding',
        latex: 'F \\text{ faces} \\cong \\text{open disks}',
        explanation:
          'Edges never cross, and cutting the surface along the drawn graph splits every remaining piece into a simple topological disk (no tunnels or loops hidden inside a face).',
      },
      {
        term: 'Orientable genus $g$',
        latex: 'g = 0 \\text{ (sphere)},\\; g = 1 \\text{ (torus)}',
        explanation:
          'The number of handles attached to a sphere. Each extra handle lets non-planar edges pass over one another without crossing, reducing $\\chi = V - E + F$ by $2$.',
      },
      {
        term: 'Girth $r \\ge 3$ (requires a cycle)',
        latex: '\\sum_{f \\in F} \\deg(f) = 2E \\ge rF',
        explanation:
          'The length of the shortest cycle in the graph. Because the graph is simple, connected, and contains a cycle, every face boundary walk contains a cycle of length at least $r$ (trees have no cycle and satisfy $F = 1, E = V - 1$ directly). Since every edge borders two face sides, $F \\le \\frac{2E}{r}$.',
      },
    ],
    proofSteps: [
      {
        title: 'Start with the Euler relation',
        body: 'For a connected cellular embedding on a closed orientable surface of genus $g \\ge 0$, we have $V - E + F = 2 - 2g$.',
      },
      {
        title: 'Double-count edge–face incidences',
        body: 'Assuming $G$ is simple and contains at least one cycle of finite girth $r \\ge 3$, every face boundary has length $\\deg(f) \\ge r$. Every edge contributes $2$ to the sum of face boundary lengths, so $2E = \\sum_f \\deg(f) \\ge rF$, i.e., $F \\le \\frac{2E}{r}$.',
      },
      {
        title: 'Eliminate $F$',
        body: 'Substitute $F \\le \\frac{2E}{r}$ into Euler’s formula: $V - E + \\frac{2E}{r} \\ge 2 - 2g$. Solving for $E$ yields $E \\le \\frac{r}{r-2}(V - 2 + 2g)$.',
      },
    ],
    invariantsLatex: [
      'Euler characteristic $\\chi = V - E + F = 2 - 2g$',
      'Handle count (genus) $g \\ge 0$',
      'Face-edge double count $\\sum_{f \\in F} \\deg(f) = 2E$',
    ],
    limitsLatex: [
      {
        label: 'Tight equality',
        detail:
          'Platonic solids ($K_4$, cube, octahedron, dodecahedron, icosahedron) hit equality at $g = 0$; the Heawood embedding of $K_7$ hits equality on the torus ($g = 1$): $7 - 21 + 14 = 0$.',
      },
      {
        label: 'Disconnected graphs',
        detail:
          'If a graph has $c$ connected components, the formula becomes $\\sum (V_i - E_i + F_i) = 2c - 2g$. Forgetting $c$ artificially inflates the apparent genus.',
      },
      {
        label: 'Minimal false alarm',
        detail:
          'Testing $E \\le 3V - 6$ on $K_{3,3}$ gives $9 \\le 12$, which looks harmless! Because $K_{3,3}$ is bipartite ($r = 4$), the sharp bound is $E \\le 2V - 4 = 8$, which $9 > 8$ cleanly violates.',
      },
    ],
    useCasesLatex: [
      'Upper-bounding edges in geometric graphs with forbidden $C_4$ cycles or $C_6$ subdivisions.',
      'Counting regions formed by chords or arcs inside a disk using dual-tree Euler reduction.',
    ],
    pitfallsLatex: [
      'Treating a plane drawing with crossings as a valid cellular embedding and counting visual regions as $F$.',
      'Applying $E \\le \\frac{r}{r-2}(V - 2 + 2g)$ to disconnected graphs, multigraphs, or acyclic graphs (trees) that have no cycle.',
      'Using $V - E + F = 2$ on non-orientable surfaces (like the projective plane $\\mathbb{R}P^2$, where $\\chi = 1$).',
    ],
  },

  crossing_lemma_reductions: {
    id: 'crossing_lemma_reductions',
    shortTitle: 'Crossing Lemma',
    navGroup: 'topology',
    statementLatex:
      'E \\ge 4V \\quad\\Longrightarrow\\quad \\operatorname{cr}(G) \\ge \\frac{E^3}{64\\,V^2}',
    plainSummary:
      'Once a simple graph has at least four times as many edges as vertices, the number of unavoidable crossings explodes cubically in $E$. A four-line random subsampling trick turns the weak Euler bound into this massive lower bound.',
    conceptBreakdown: [
      {
        term: 'Crossing number $\\operatorname{cr}(G)$',
        latex: '\\operatorname{cr}(G) \\ge E - (3V - 6)',
        explanation:
          'The smallest number of edge crossings over all drawings of $G$ in the plane. Removing one edge per crossing leaves a planar graph, giving the basic Euler bound $\\operatorname{cr}(G) \\ge E - 3V + 6$.',
      },
      {
        term: 'Random induced subgraph $G_p$',
        latex: '\\mathbb{E}[V_p] = pV,\\; \\mathbb{E}[E_p] = p^2 E,\\; \\mathbb{E}[\\operatorname{cr}(G_p)] \\le p^4 \\operatorname{cr}(G)',
        explanation:
          'Keep each vertex independently with probability $p$. An edge survives only if both endpoints stay ($p^2$), and a crossing survives only if all four endpoints stay ($p^4$).',
      },
      {
        term: 'Optimal sampling probability',
        latex: 'p = \\frac{4V}{E} \\le 1',
        explanation:
          'The condition $E \\ge 4V$ ensures $p = 4V/E$ is a valid probability in $(0, 1]$, balancing the linear vertex term $3pV$ against the quadratic edge term $p^2 E$.',
      },
    ],
    proofSteps: [
      {
        title: 'Start with a minimum-crossing drawing',
        body: 'Fix a drawing of $G$ with $\\operatorname{cr}(G)$ crossings. Delete each vertex independently with probability $1 - p$ to obtain $G_p$.',
      },
      {
        title: 'Apply Euler’s inequality to $G_p$ and take expectations',
        body: 'For $V_p \\ge 3$, Euler gives $\\operatorname{cr}(G_p) \\ge E_p - 3V_p + 6 > E_p - 3V_p$; and for $V_p \\in \\{0, 1, 2\\}$, the weaker inequality $\\operatorname{cr}(G_p) \\ge E_p - 3V_p$ still holds trivially ($0 \\ge 0$, $0 \\ge -3$, and $E_p - 6 \\le -5 < 0$). Taking expectations gives $p^4 \\operatorname{cr}(G) \\ge p^2 E - 3pV$.',
      },
      {
        title: 'Plug in $p = 4V/E$',
        body: 'Divide by $p^4$: $\\operatorname{cr}(G) \\ge \\frac{E}{p^2} - \\frac{3V}{p^3} = \\frac{E^3}{16V^2} - \\frac{3E^3}{64V^2} = \\frac{E^3}{64V^2}$.',
      },
    ],
    invariantsLatex: [
      'Subsampled inequality $\\mathbb{E}[\\operatorname{cr}(G_p)] \\ge \\mathbb{E}[E_p - 3V_p]$',
      'Linear Euler lower bound $\\operatorname{cr}(G) \\ge E - 3V + 6$',
      'Density threshold $\\frac{E}{V} \\ge 4$',
    ],
    limitsLatex: [
      {
        label: 'Sparse regime ($E < 4V$)',
        detail:
          'Below $E = 4V$, the choice $p = 4V/E > 1$ is invalid. Graphs can even be planar ($\\operatorname{cr}(G) = 0$) when $E \\le 3V - 6$.',
      },
      {
        label: 'Where Euler still wins ($K_{12}$ vs. $K_{20}$)',
        detail:
          'Even when $E \\ge 4V$, the constant $\\frac{1}{64}$ means the lemma lags Euler on small dense graphs: on $K_{12}$ ($V=12, E=66$), $\\frac{66^3}{64\\cdot 144} \\approx 31.2 < 36$ (Euler). For $K_V$ with $V \\ge 14$, the lemma wins — on $K_{14}$ ($V=14, E=91$), it yields $60.1$ vs. Euler’s $55$; on $K_{20}$ ($V=20, E=190$), it yields $267.9$ vs. Euler’s $136$.',
      },
      {
        label: 'Minimal counterexample ($K_5$) & isolated vertices',
        detail:
          'On $K_5$ ($V=5, E=10, E/V=2 < 4$), blind plug-in gives $0.625 < 1$, while Euler gives $\\operatorname{cr}(K_5) \\ge 1$. Always strip isolated vertices first, because they inflate $V$ without changing $\\operatorname{cr}(G)$.',
      },
    ],
    useCasesLatex: [
      'Proving the Szemerédi–Trotter bound $I(P, L) = O(|P|^{2/3}|L|^{2/3} + |P| + |L|)$ for point–line incidences.',
      'Lower-bounding distinct distances or unit-distance pairs in finite planar point sets.',
    ],
    pitfallsLatex: [
      'Applying $\\frac{E^3}{64V^2}$ directly to multigraphs with parallel edges (parallel edges can be drawn side-by-side without new crossings).',
      'Forgetting to fix an optimal drawing of $G$ before subsampling to ensure $\\mathbb{E}[\\operatorname{cr}(G_p)] \\le p^4 \\operatorname{cr}(G)$.',
    ],
  },

  kuratowski_obstructions: {
    id: 'kuratowski_obstructions',
    shortTitle: 'Kuratowski Minors',
    navGroup: 'topology',
    statementLatex:
      'G \\text{ is planar} \\iff G \\text{ contains no subdivision (or minor) of } K_5 \\text{ or } K_{3,3}',
    plainSummary:
      'Non-planarity is never mysterious: every single non-planar graph secretly hides either a stretched $K_5$ or a stretched $K_{3,3}$ inside it (Kuratowski), or collapses to one by merging edges (Wagner).',
    conceptBreakdown: [
      {
        term: 'Subdivision (topological minor)',
        latex: '\\deg(w) = 2 \\text{ along subdivided paths}',
        explanation:
          'Replacing any edge of $K_5$ or $K_{3,3}$ with a path of degree-$2$ vertices does not change whether the graph can be drawn without crossings. Smoothing removes those middle vertices.',
      },
      {
        term: 'Graph minor (edge contraction)',
        latex: 'G / e \\text{ merges } u, v \\text{ of } e = uv',
        explanation:
          'A more flexible operation than smoothing: you may delete vertices, delete edges, and contract ANY edge (even when both endpoints have degree $\\ge 3$) to reveal $K_5$ or $K_{3,3}$.',
      },
      {
        term: 'Branch vertices',
        latex: '\\deg \\ge 3',
        explanation:
          'The $5$ vertices of $K_5$ or the $3 + 3$ vertices of $K_{3,3}$ that remain after undoing subdivisions or shrinking branch sets.',
      },
    ],
    proofSteps: [
      {
        title: 'Proved direction: why $K_5$ and $K_{3,3}$ force non-planarity',
        body: 'Euler’s bounds prove neither core fits in the plane: $K_5$ violates $E \\le 3V - 6$ ($10 > 9$) and bipartite $K_{3,3}$ violates $E \\le 2V - 4$ ($9 > 8$).',
      },
      {
        title: 'Proved direction: subdivisions and minors preserve planarity',
        body: 'Adding degree-$2$ vertices along edges leaves the drawn curves unchanged, and deleting/contracting edges in a planar drawing keeps it planar. Contrapositively, any graph containing a $K_5$ or $K_{3,3}$ subdivision or minor MUST be non-planar.',
      },
      {
        title: 'Converse (cited theorem — not proved here)',
        body: 'The deep converse — that every non-planar finite graph contains a $K_5$ or $K_{3,3}$ subdivision (Kuratowski, 1930), or equivalently a $K_5$ or $K_{3,3}$ minor (Wagner, 1937) — is cited without proof.',
      },
    ],
    invariantsLatex: [
      'Branch-vertex requirement: $\\deg(v) \\ge 3$ in $K_5$ ($\\deg = 4$) and $K_{3,3}$ ($\\deg = 3$)',
      'Minors preserve planarity: $H$ minor of $G$ and $G$ planar $\\implies H$ planar (so $H$ non-planar $\\implies G$ non-planar)',
      'Jordan Curve Theorem separates inside/outside of every embedded cycle',
    ],
    limitsLatex: [
      {
        label: 'Edge-minimal obstructions',
        detail:
          '$K_5$ and $K_{3,3}$ are edge-minimal non-planar graphs: deleting any single edge from $K_5$ or from $K_{3,3}$ leaves a planar graph.',
      },
      {
        label: 'Disconnected graphs',
        detail:
          'Planarity is checked component by component; a Kuratowski obstruction must live completely inside one connected component.',
      },
      {
        label: 'Petersen graph distinction',
        detail:
          'Petersen is non-planar with girth $5$: it has NO $K_5$ subgraph and NO $K_5$ subdivision (max degree is $3 < 4$), yet it has BOTH a $K_5$ minor (contract $5$ spokes) and a $K_{3,3}$ subdivision.',
      },
    ],
    useCasesLatex: [
      'Certifying that an incidence or communication graph cannot be drawn without crossings.',
      'Carefully separating subgraph-freeness from minor-freeness in extremal graph proofs.',
    ],
    pitfallsLatex: [
      'Confusing topological minors (only degree-$2$ smoothing) with general minors (arbitrary edge contractions).',
      'Thinking a graph with maximum degree $3$ cannot be non-planar — $K_{3,3}$ and Petersen both have maximum degree $3$!',
    ],
  },

  hall_deficiency_duality: {
    id: 'hall_deficiency_duality',
    shortTitle: 'Hall’s Theorem',
    navGroup: 'matching',
    statementLatex:
      '\\nu(G) = |A| - \\max_{S \\subseteq A}\\bigl(|S| - |N(S)|\\bigr)',
    plainSummary:
      'A bipartite graph matches every vertex of $A$ into $B$ if and only if no subset $S \\subseteq A$ competes for too few neighbors in $B$. Even when a full matching fails, the worst bottleneck $S$ measures the exact shortfall.',
    conceptBreakdown: [
      {
        term: 'Neighborhood $N(S)$',
        latex: 'N(S) = \\{b \\in B : \\exists\\, a \\in S,\\; ab \\in E\\}',
        explanation:
          'The union of all vertices in $B$ connected to at least one vertex in $S$. If $5$ students together only qualify for $3$ jobs, at most $3$ of them can be hired.',
      },
      {
        term: 'Deficiency $\\operatorname{def}(S)$',
        latex: '\\operatorname{def}(S) = |S| - |N(S)|',
        explanation:
          'How many vertices of $S$ are mathematically forced to stay unmatched. Taking $S = \\emptyset$ always gives $\\operatorname{def}(\\emptyset) = 0$.',
      },
      {
        term: 'Alternating / augmenting path',
        latex: 'a_0 - b_1 = a_1 - b_2 = \\dots - b_k',
        explanation:
          'A path starting at an unmatched $a_0 \\in A$ and ending at an unmatched $b_k \\in B$ that alternates between unused ($-$) and matched ($=$) edges. Flipping them grows the matching by $+1$.',
      },
    ],
    proofSteps: [
      {
        title: 'Build an alternating tree from unmatched vertices in $A$',
        body: 'Start a breadth-first search at all currently unmatched vertices of $A$. Follow unused edges to $B$, and follow matched edges back into $A$.',
      },
      {
        title: 'Case 1: We hit an unmatched vertex in $B$',
        body: 'That gives an augmenting path. Swap matched and unmatched edges along the path to increase $|M|$ by $1$, and repeat.',
      },
      {
        title: 'Case 2: The search gets stuck',
        body: 'Let $S$ be the reached vertices in $A$ and $T = N(S)$ the reached vertices in $B$. Every vertex in $T$ is matched to a vertex in $S$, so every unmatched vertex in $A$ contributes $+1$ to $|S| - |N(S)|$. Thus $|M| = |A| - \\operatorname{def}(S)$.',
      },
    ],
    invariantsLatex: [
      'Deficiency formula $\\operatorname{def}(S) = |S| - |N(S)|$',
      'Alternating frontier pairs every $b \\in N(S)$ with a unique partner in $S$',
      'Tight Hall sets satisfy $|N(S)| = |S|$',
    ],
    limitsLatex: [
      {
        label: 'Regular bipartite graphs',
        detail:
          'Every $k$-regular bipartite graph ($k \\ge 1$) satisfies $k|S| \\le k|N(S)|$, so $|N(S)| \\ge |S|$ holds for every $S$ and $\\operatorname{def} = 0$.',
      },
      {
        label: 'Disconnected components',
        detail:
          'Each connected component carries its own independent matching size and deficiency witness; total deficiency sums across components.',
      },
      {
        label: 'Minimal counterexample',
        detail:
          'With $A = \\{a_1, a_2\\}$ and $B = \\{b_1\\}$ both connected to $b_1$, singletons satisfy $|N(\\{a_i\\})| = 1 \\ge 1$, yet $S = A$ fails with $\\operatorname{def}(A) = 2 - 1 = 1$.',
      },
    ],
    useCasesLatex: [
      'Latin rectangle extensions and matrix transversal problems in IMO/INMO combinatorics.',
      'Constructing systems of distinct representatives under modular or parity constraints.',
    ],
    pitfallsLatex: [
      'Checking $|N(S)| \\ge |S|$ only for singletons ($|S| = 1$) or only for the whole set $S = A$.',
      'Assuming Hall’s condition with $|A| = |B|$ guarantees a unique perfect matching.',
    ],
  },

  konig_gallai_duality: {
    id: 'konig_gallai_duality',
    shortTitle: 'König & Gallai',
    navGroup: 'matching',
    statementLatex:
      '\\begin{gathered} \\underbrace{\\nu(G) = \\tau(G)}_{\\text{bipartite (König)}} \\\\[0.55em] \\underbrace{\\alpha(G) + \\tau(G) = n,\\qquad \\nu(G) + \\beta(G) = n}_{\\text{Gallai (no isolated vertices)}} \\end{gathered}',
    plainSummary:
      'In bipartite graphs, the maximum number of disjoint edges ($\\nu$) equals the minimum number of vertices touching every edge ($\\tau$). In ALL finite graphs, $\\alpha(G) + \\tau(G) = n$; if there are no isolated vertices, $\\nu(G) + \\beta(G) = n$ also holds.',
    conceptBreakdown: [
      {
        term: 'Matching $\\nu(G)$ vs. Vertex Cover $\\tau(G)$',
        latex: '\\nu(G) \\le \\tau(G)',
        explanation:
          'A matching picks edges with no shared endpoints; a vertex cover picks vertices that touch every edge. Since each matched edge needs its own covering vertex, $\\nu(G) \\le \\tau(G)$ is always true.',
      },
      {
        term: 'Independence $\\alpha(G)$ & Edge Cover $\\beta(G)$',
        latex: '\\alpha(G) + \\tau(G) = n,\\quad \\nu(G) + \\beta(G) = n',
        explanation:
          'The complement of a minimum vertex cover is a maximum independent set ($\\alpha + \\tau = n$ for all graphs). When no vertex is isolated, taking a maximum matching plus one edge per unmatched vertex gives $\\nu + \\beta = n$.',
      },
      {
        term: 'Odd-cycle obstruction',
        latex: 'C_3:\\; \\nu = 1,\\; \\tau = 2 \\;\\;(\\text{gap} = 1)',
        explanation:
          'Odd cycles break König’s equality ($\\nu < \\tau$), while Gallai’s identities $\\alpha + \\tau = n$ and $\\nu + \\beta = n$ continue to hold. Note that $\\alpha + \\beta = n$ holds for bipartite graphs without isolated vertices (since $\\nu = \\tau$), NOT for general graphs — e.g., $K_4$ has $\\alpha = 1, \\beta = 2$ ($1 + 2 = 3 \\ne 4$).',
      },
    ],
    proofSteps: [
      {
        title: 'Prove the easy inequality $\\nu(G) \\le \\tau(G)$',
        body: 'No single vertex can touch two edges of a matching. Therefore every vertex cover must contain at least one endpoint from each matched edge.',
      },
      {
        title: 'Use Hall’s alternating set to get equality in bipartite graphs',
        body: 'From a maximum matching $M$ with alternating reachable sets $S \\subseteq A$ and $T = N(S) \\subseteq B$, define $C = (A \\setminus S) \\cup T$. Every edge hits $C$, and every vertex in $C$ sits on a unique edge of $M$, so $|C| = |M|$.',
      },
      {
        title: 'Watch odd cycles break $\\nu = \\tau$',
        body: 'On any odd cycle $C_{2k+1}$, you can match at most $k$ disjoint edges ($\\nu = k$), yet you need $k + 1$ vertices to cover every edge ($\\tau = k + 1$).',
      },
    ],
    invariantsLatex: [
      'Matching number $\\nu(G)$ and minimum vertex cover $\\tau(G)$',
      'Exact complement identity $\\alpha(G) + \\tau(G) = n$ (all graphs)',
      'Gallai matching–edge-cover identity $\\nu(G) + \\beta(G) = n$ (no isolated vertices)',
    ],
    limitsLatex: [
      {
        label: 'Bipartite equality',
        detail:
          'On $C_4$, trees, and grid graphs, $\\nu(G) = \\tau(G)$ exactly — and therefore $\\alpha(G) + \\beta(G) = n$ holds simultaneously.',
      },
      {
        label: 'Odd cycle gap',
        detail:
          'On $C_5$ ($n = 5$): $\\nu = 2, \\tau = 3, \\alpha = 2, \\beta = 3$. Here $\\nu + \\beta = 5$ and $\\alpha + \\tau = 5$, yet König’s $\\nu = \\tau$ fails by $1$. (The coincidence $\\alpha + \\beta = 5$ does not generalize: on $K_4$, $\\alpha + \\beta = 1 + 2 = 3 \\ne 4$.)',
      },
      {
        label: 'Triangle $K_3$ counterexample',
        detail:
          'For $K_3$ ($n = 3$): $\\nu = 1, \\tau = 2, \\alpha = 1, \\beta = 2$. Both Gallai identities hold ($\\alpha + \\tau = 3$, $\\nu + \\beta = 3$), while König’s $\\nu = \\tau$ fails ($1 < 2$).',
      },
    ],
    useCasesLatex: [
      'Minimax rook/line-covering problems on chessboards and binary matrices in INMO.',
      'Dualizing maximum packing problems into minimum hitting-set bounds.',
    ],
    pitfallsLatex: [
      'Applying $\\nu(G) = \\tau(G)$ to a non-bipartite graph that looks “almost bipartite”.',
      'Mixing up Gallai’s identities ($\\alpha + \\tau = n$ and $\\nu + \\beta = n$) with König’s bipartite equality ($\\nu = \\tau$).',
    ],
  },

  blichfeldt_translation: {
    id: 'blichfeldt_translation',
    shortTitle: 'Blichfeldt’s Theorem',
    navGroup: 'packing',
    statementLatex:
      '\\operatorname{vol}(S) > \\det(\\Lambda) \\quad\\Longrightarrow\\quad \\exists\\, x \\ne y \\in S \\text{ with } x - y \\in \\Lambda \\setminus \\{0\\}',
    plainSummary:
      'It is the continuous Pigeonhole Principle! If you slice a shape $S$ along the lattice grid and stack every tile into one fundamental box $F$, total area strictly larger than $\\operatorname{vol}(F)$ forces two points to land right on top of each other.',
    conceptBreakdown: [
      {
        term: 'Lattice covolume $\\det(\\Lambda)$',
        latex: '\\det(\\Lambda) = \\operatorname{vol}(F) = |\\det(v_1, \\dots, v_n)|',
        explanation:
          'The area (or volume) of one fundamental parallelepiped $F$ spanned by a basis of the lattice $\\Lambda$. Shearing the basis bends $F$ without changing its area.',
      },
      {
        term: 'Coset folding (mod $\\Lambda$)',
        latex: 'S_v = (S \\cap (v + F)) - v \\subseteq F',
        explanation:
          'Every lattice cell $v + F$ holds a piece of $S$. Slide each piece back by $-v$ into the origin cell $F$. Because translations preserve area, $\\sum_{v \\in \\Lambda} \\operatorname{vol}(S_v) = \\operatorname{vol}(S)$.',
      },
      {
        term: 'Collision pair $x - y \\in \\Lambda$',
        latex: 'x - v_1 = y - v_2 \\implies x - y = v_1 - v_2 \\in \\Lambda',
        explanation:
          'Two distinct original points $x \\in S$ and $y \\in S$ that fold to the exact same spot inside $F$ differ by a nonzero lattice vector!',
      },
    ],
    proofSteps: [
      {
        title: 'Tile space by translates of $F$',
        body: 'The translates $v + F$ ($v \\in \\Lambda$) partition $\\mathbb{R}^n$ cleanly with no overlap and common volume $\\det(\\Lambda)$.',
      },
      {
        title: 'Translate every piece of $S$ back into $F$',
        body: 'Define $S_v = (S - v) \\cap F$. The sum of measures is $\\sum_{v \\in \\Lambda} \\operatorname{vol}(S_v) = \\operatorname{vol}(S) > \\operatorname{vol}(F)$.',
      },
      {
        title: 'Conclude an overlap exists',
        body: 'If all $S_v$ were pairwise disjoint, their total volume could not exceed $\\operatorname{vol}(F)$. Hence some point lies in $S_{v_1} \\cap S_{v_2}$ with $v_1 \\ne v_2$, giving $x = z + v_1$ and $y = z + v_2$ in $S$ with $x - y \\in \\Lambda$.',
      },
    ],
    invariantsLatex: [
      'Covolume $\\det(\\Lambda)$ is unchanged by any unimodular shear',
      'Conservation of measure: $\\sum_{v \\in \\Lambda} \\operatorname{vol}(S_v) = \\operatorname{vol}(S)$',
      'Difference vector $x - y \\in \\Lambda \\setminus \\{0\\}$',
    ],
    limitsLatex: [
      {
        label: 'Exact equality $\\operatorname{vol}(S) = \\det(\\Lambda)$',
        detail:
          'Strict inequality matters! A single half-open fundamental cell $F = [0, 1)^2$ has area exactly $1 = \\det(\\mathbb{Z}^2)$ yet contains NO two distinct points differing by a nonzero integer vector.',
      },
      {
        label: 'Thin or disconnected sets',
        detail:
          'Blichfeldt does not require $S$ to be connected, convex, or symmetric — even scattered dust with total measure $> \\det(\\Lambda)$ forces a lattice difference.',
      },
      {
        label: '3D slab example',
        detail:
          'In $\\mathbb{R}^3$, a paper-thin slab spanning many periods can still have volume $> 1$ and trigger a collision despite having tiny inradius.',
      },
    ],
    useCasesLatex: [
      'Proving the existence of nonzero integer solutions to fractional-part and modular systems.',
      'Upper-bounding the density of subsets of $\\mathbb{R}^n$ that avoid a forbidden difference set.',
    ],
    pitfallsLatex: [
      'Assuming the nonzero lattice vector $x - y$ itself must lie inside $S$ (you need Minkowski’s extra symmetry step for that!).',
      'Dropping the strict inequality $>$ when applying the standard statement.',
    ],
  },

  thue_lattice_packing: {
    id: 'thue_lattice_packing',
    shortTitle: 'Thue Packing',
    navGroup: 'packing',
    statementLatex:
      '\\begin{gathered} \\delta_{\\text{lattice}}(\\text{disks in } \\mathbb{R}^2) \\le \\frac{\\pi}{2\\sqrt{3}} \\approx 0.9069 \\\\[0.35em] \\text{\\small(general packings: cited theorem)} \\end{gathered}',
    plainSummary:
      'Among all lattice packings of congruent disks in $\\mathbb{R}^2$, the hexagonal honeycomb lattice achieves the exact maximum density $\\frac{\\pi}{2\\sqrt{3}} \\approx 90.69\\%$ — proved completely below via Gauss reduction. The stronger theorem that no non-lattice packing beats $\\frac{\\pi}{2\\sqrt{3}}$ (Thue, 1892/1910; first complete proof by Fejes Tóth, 1940) is cited, not proved here.',
    conceptBreakdown: [
      {
        term: 'Packing density $\\delta$',
        latex: '\\delta = \\frac{\\operatorname{area}(\\text{disk})}{\\det(\\Lambda)} = \\frac{\\pi r^2}{\\|v_1\\|\\,\\|v_2\\|\\sin\\varphi}',
        explanation:
          'Each fundamental parallelogram of the lattice holds the equivalent of one complete disk of area $\\pi r^2$. For equal shortest vectors of length $2r$, this simplifies to $\\delta = \\frac{\\pi}{4\\sin\\varphi}$.',
      },
      {
        term: 'Kissing number',
        latex: '\\mathbb{Z}^2: 4 \\text{ neighbors} \\qquad A_2\\text{ (hex)}: 6 \\text{ neighbors}',
        explanation:
          'The number of congruent disks that can touch a single central disk simultaneously without overlapping.',
      },
      {
        term: 'General vs. lattice packings',
        latex: '\\delta_{\\text{general}} \\le \\frac{\\pi}{2\\sqrt{3}} \\text{ (Thue / Fejes Tóth)}',
        explanation:
          'The proof steps below bound ONLY lattice packings. Proving that irregular (non-lattice) arrangements cannot beat the hexagonal lattice requires extra geometric machinery (e.g., Delaunay triangulations or Voronoi cells) and is cited rather than proved here.',
      },
    ],
    proofSteps: [
      {
        title: 'Take a Gauss-reduced basis of the packing lattice $\\Lambda$',
        body: 'Non-overlapping requires every nonzero lattice vector to have length at least $2r$. Choose a Lagrange–Gauss reduced basis $(v_1, v_2)$ so $\\|v_2\\| \\ge \\|v_1\\| \\ge 2r$ and the angle $\\varphi$ lies in $[60^\\circ, 120^\\circ]$.',
      },
      {
        title: 'Lower-bound the covolume $\\det(\\Lambda)$',
        body: 'On $[60^\\circ, 120^\\circ]$, $\\sin\\varphi \\ge \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$. Therefore $\\det(\\Lambda) = \\|v_1\\|\\,\\|v_2\\|\\,\\sin\\varphi \\ge (2r)(2r)\\frac{\\sqrt{3}}{2} = 2\\sqrt{3}\\,r^2$, with equality iff $\\|v_1\\| = \\|v_2\\| = 2r$ and $\\varphi \\in \\{60^\\circ, 120^\\circ\\}$.',
      },
      {
        title: 'Compute the optimal lattice ratio (and cite the general case)',
        body: 'Thus $\\delta_{\\text{lattice}} = \\frac{\\pi r^2}{\\det(\\Lambda)} \\le \\frac{\\pi}{2\\sqrt{3}} \\approx 0.9069$. That the same upper bound holds for all (possibly non-lattice) packings of congruent disks in $\\mathbb{R}^2$ is Thue’s theorem (completed by Fejes Tóth, 1940), cited here without proof.',
      },
    ],
    invariantsLatex: [
      'Minimum center distance $d_{\\min} = 2r$',
      '2D lattice density formula $\\delta(\\theta) = \\frac{\\pi}{4\\sin\\theta}$ for $\\theta \\in [60^\\circ, 120^\\circ]$',
      '3D comparison: cubic $\\mathbb{Z}^3$ gives $\\frac{\\pi}{6} \\approx 0.5236$; FCC/HCP gives $\\frac{\\pi}{3\\sqrt{2}} \\approx 0.7405$',
    ],
    limitsLatex: [
      {
        label: 'Square lattice $\\mathbb{Z}^2$',
        detail:
          'At $\\theta = 90^\\circ$, density drops to $\\frac{\\pi}{4} \\approx 0.7854$ — leaving over $21\\%$ empty space.',
      },
      {
        label: 'Overlapping boundary',
        detail:
          'If $\\theta < 60^\\circ$, the diagonal $v_1 - v_2$ becomes shorter than $2r$, forcing non-adjacent disks to collide unless $r$ is reduced.',
      },
      {
        label: 'Collinear degeneration',
        detail:
          'As $\\theta \\to 0^\\circ$ with safe radius, centers collapse onto a line and the 2D density drops to $0$.',
      },
    ],
    useCasesLatex: [
      'Maximal non-overlapping disk and point-separation problems in Olympiad geometry.',
      'Lower-bounding shortest nonzero lattice vectors via volume-packing arguments.',
    ],
    pitfallsLatex: [
      'Assuming the square grid $\\mathbb{Z}^2$ achieves the densest disk packing.',
      'Confusing local kissing-number optimality with global packing density (especially in higher dimensions).',
    ],
  },

  minkowski_convex_body: {
    id: 'minkowski_convex_body',
    shortTitle: 'Minkowski Body',
    navGroup: 'convexity',
    statementLatex:
      '\\begin{gathered} K \\text{ compact, convex, } (-K = K),\\; \\operatorname{vol}(K) \\ge 2^n \\det(\\Lambda) \\\\[0.35em] \\Longrightarrow\\; K \\cap (\\Lambda \\setminus \\{0\\}) \\ne \\emptyset \\end{gathered}',
    plainSummary:
      'Shrink a symmetric convex body $K$ by half so its volume beats $\\det(\\Lambda)$. Blichfeldt gives two distinct points $x, y \\in \\frac{1}{2}K$ differing by a nonzero lattice vector; symmetry and convexity snap $x - y$ straight into $K$! A compactness limit handles exact equality.',
    conceptBreakdown: [
      {
        term: 'Central symmetry ($-K = K$)',
        latex: 'x \\in K \\implies -x \\in K',
        explanation:
          'Centered at the origin: whenever a point is inside $K$, its mirror reflection through $(0, 0)$ is also inside $K$. Shifting $K$ off the origin breaks this completely.',
      },
      {
        term: 'Midpoint convexity',
        latex: 'x, y \\in \\tfrac{1}{2}K \\implies 2x, -2y \\in K \\implies x - y = \\tfrac{(2x) + (-2y)}{2} \\in K',
        explanation:
          'The whole magic trick of Minkowski’s theorem! Rescaling $K$ by $\\frac{1}{2}$ shrinks its volume by $\\frac{1}{2^n}$, which is exactly where the factor $2^n$ comes from.',
      },
      {
        term: 'Compactness (closed boundary)',
        latex: '(-1, 1)^2 \\text{ has area } 4 \\text{ but misses } \\mathbb{Z}^2 \\setminus \\{0\\}',
        explanation:
          'If you allow equality $\\operatorname{vol}(K) = 2^n \\det(\\Lambda)$, the boundary must be included (closed). An open square $(-1, 1)^2$ has area $4$ yet contains only $(0, 0)$.',
      },
    ],
    proofSteps: [
      {
        title: 'Strict case: shrink $K$ by half',
        body: 'Assume first that $\\operatorname{vol}(K) > 2^n \\det(\\Lambda)$ and set $S = \\frac{1}{2}K$. By the scaling law, $\\operatorname{vol}(S) = \\frac{1}{2^n}\\operatorname{vol}(K) > \\det(\\Lambda)$.',
      },
      {
        title: 'Apply Blichfeldt’s theorem and midpoint convexity',
        body: 'Blichfeldt yields distinct $x, y \\in \\frac{1}{2}K$ with $v = x - y \\in \\Lambda \\setminus \\{0\\}$. Since $2x, 2y \\in K$, central symmetry gives $-2y \\in K$, and convexity puts their midpoint $\\frac{2x + (-2y)}{2} = x - y = v$ inside $K$.',
      },
      {
        title: 'Equality case for compact $K$',
        body: 'Now suppose $\\operatorname{vol}(K) = 2^n \\det(\\Lambda)$ with $K$ compact. For each integer $m \\ge 1$, the dilated body $K_m = (1 + \\frac{1}{m})K$ is convex, symmetric, and has $\\operatorname{vol}(K_m) > 2^n \\det(\\Lambda)$, so the strict case gives a nonzero lattice point $v_m \\in K_m \\cap (\\Lambda \\setminus \\{0\\})$. Every $v_m$ lies in the bounded set $2K$; since $\\Lambda$ is discrete, $2K \\cap (\\Lambda \\setminus \\{0\\})$ is finite. By pigeonhole, one fixed $v \\in \\Lambda \\setminus \\{0\\}$ satisfies $v \\in (1 + \\frac{1}{m})K$ for infinitely many $m$, i.e., $\\frac{m}{m+1}v \\in K$. Because $K$ is closed and $\\frac{m}{m+1}v \\to v$, we conclude $v \\in K$.',
      },
    ],
    invariantsLatex: [
      'Midpoint trick: $x, y \\in \\frac{1}{2}K \\implies x - y \\in K$',
      'Scaling law: $\\operatorname{vol}(tK) = t^n \\operatorname{vol}(K)$',
      'Critical threshold in $\\mathbb{R}^2$: $\\operatorname{vol}(K) = 4\\det(\\Lambda)$',
    ],
    limitsLatex: [
      {
        label: 'Open boundary counterexample',
        detail:
          'Toggle to Open at $t = 1$ with the square shape: $K = (-1, 1)^2$ has area $4 = 2^2 \\det(\\mathbb{Z}^2)$, yet contains ZERO nonzero lattice points.',
      },
      {
        label: 'Missing central symmetry',
        detail:
          'Shift the center to $(0.5, 0)$ — the vertical strip $[0.1, 0.9] \\times [-625, 625]$ has area $1000$ and is convex, yet sits strictly between vertical lattice lines $x = 0$ and $x = 1$ and avoids every point of $\\mathbb{Z}^2$!',
      },
      {
        label: 'Higher dimensions ($2^n$ growth)',
        detail:
          'In 3D, the critical volume doubles from $4\\det(\\Lambda)$ to $8\\det(\\Lambda)$ because $\\operatorname{vol}(\\frac{1}{2}K) = \\frac{1}{8}\\operatorname{vol}(K)$.',
      },
    ],
    useCasesLatex: [
      'Proving Fermat’s two-square theorem $p = a^2 + b^2$ for primes $p \\equiv 1 \\pmod 4$.',
      'Constructing small nonzero integer solutions to homogeneous linear congruences.',
    ],
    pitfallsLatex: [
      'Forgetting central symmetry around the origin $(0, 0)$.',
      'Using factor $2$ instead of $2^n$ in $n$-dimensional proofs.',
    ],
  },

  minkowski_linear_forms: {
    id: 'minkowski_linear_forms',
    shortTitle: 'Linear Forms',
    navGroup: 'convexity',
    statementLatex:
      '\\prod_{i=1}^{n} c_i \\ge |\\det(L)| \\quad\\Longrightarrow\\quad \\exists\\, x \\in \\mathbb{Z}^n \\setminus \\{0\\} :\\; |L_i(x)| \\le c_i \\;\\forall i',
    plainSummary:
      'Instead of asking for a lattice point inside a circle or square, you can ask for an integer vector that makes several linear expressions small simultaneously. Only the product $c_1 c_2 \\cdots c_n$ matters — not the individual sizes!',
    conceptBreakdown: [
      {
        term: 'Linear form $L_i(x)$',
        latex: 'L_1(x,y) = ax + by,\\quad L_2(x,y) = cx + dy',
        explanation:
          'Each row of the matrix $L$ defines a linear measurement of an integer vector $(x, y)$. The region $\\{|L_1| \\le c_1,\\; |L_2| \\le c_2\\}$ is a tilted, origin-centered parallelogram.',
      },
      {
        term: 'Area via inverse determinant',
        latex: '\\operatorname{area}(K) = \\frac{(2c_1)(2c_2)}{|\\det(L)|} = \\frac{4 c_1 c_2}{|\\det(L)|}',
        explanation:
          'In the $(L_1, L_2)$ coordinates, the box has sides $2c_1$ and $2c_2$ (area $4c_1 c_2$). Pulling back by $L^{-1}$ divides the area by $|\\det(L)|$.',
      },
      {
        term: 'Why $2^n$ cancels cleanly',
        latex: '\\frac{2^n \\prod c_i}{|\\det(L)|} \\ge 2^n \\iff \\prod c_i \\ge |\\det(L)|',
        explanation:
          'Plugging the parallelogram’s volume straight into Minkowski’s Convex Body Theorem cancels $2^n$ from both sides!',
      },
    ],
    proofSteps: [
      {
        title: 'Define the symmetric parallelepiped $K$',
        body: 'Let $K = \\{x \\in \\mathbb{R}^n : |L_i(x)| \\le c_i \\text{ for all } i\\}$. It is compact, convex, and centrally symmetric.',
      },
      {
        title: 'Compute its volume via the Jacobian',
        body: 'The linear map $x \\mapsto Lx$ sends $K$ onto the axis-aligned box $\\prod [-c_i, c_i]$ of volume $2^n \\prod c_i$. Hence $\\operatorname{vol}(K) = \\frac{2^n \\prod c_i}{|\\det(L)|}$.',
      },
      {
        title: 'Apply Minkowski’s theorem',
        body: 'When $\\prod c_i \\ge |\\det(L)|$, we get $\\operatorname{vol}(K) \\ge 2^n = 2^n \\det(\\mathbb{Z}^n)$, guaranteeing a nonzero $x \\in \\mathbb{Z}^n \\cap K$.',
      },
    ],
    invariantsLatex: [
      'Pullback area on $\\mathbb{Z}^n$: $\\operatorname{vol}(K) = \\frac{2^n \\prod c_i}{|\\det(L)|}$ (on a general lattice $\\Lambda$, require $\\prod c_i \\ge |\\det(L)|\\det(\\Lambda)$)',
      'Trade-off rule: making $c_1$ tiny forces $c_2$ larger, keeping $c_1 c_2$ constant',
      'Strict inequality $\\prod c_i > |\\det(L)|$ gives $|L_i(x)| < c_i$ (shrink every $c_i$ slightly so the product still satisfies $\\ge |\\det(L)|$)',
    ],
    limitsLatex: [
      {
        label: 'Singular matrix ($\\det(L) = 0$)',
        detail:
          'When rows of $L$ are linearly dependent, the region stretches into an unbounded slab of infinite volume containing infinitely many integer points (though its kernel line contains nonzero integer points only if its slope is rational).',
      },
      {
        label: 'Dirichlet’s approximation theorem (strict + $x \\ne 0$)',
        detail:
          'For integer $N \\ge 1$, pick any $0 < \\varepsilon < 1$ and apply Minkowski to $L_1 = \\alpha x - y$, $L_2 = x$ ($|\\det(L)| = 1$) with $c_1 = \\frac{1}{N+\\varepsilon}$ and $c_2 = N + \\varepsilon$ (so $c_1 c_2 = 1$). We get $(x, y) \\in \\mathbb{Z}^2 \\setminus \\{(0,0)\\}$ with $|x| \\le N + \\varepsilon \\implies |x| \\le N$ (since $x \\in \\mathbb{Z}$), and $|\\alpha x - y| \\le \\frac{1}{N+\\varepsilon} < \\frac{1}{N}$. If $x = 0$, then $|y| < 1/N \\le 1$ forces $y = 0$, contradiction! Negating $(x, y)$ if needed gives $1 \\le x \\le N$ with $|\\alpha x - y| < 1/N$.',
      },
      {
        label: 'Boundary hits',
        detail:
          'At exact equality $c_1 c_2 = |\\det(L)|$, the shortest witness often lands squarely on the boundary edge of the parallelogram.',
      },
    ],
    useCasesLatex: [
      'Simultaneous Diophantine approximation and Pell-type inequalities.',
      'Bounding linear combinations of integer variables in Olympiad number theory.',
    ],
    pitfallsLatex: [
      'Treating the constraint region as axis-aligned in $\\mathbb{Z}^n$ instead of skewed by $L^{-1}$.',
      'Confusing strict ($< c_i$) and non-strict ($\\le c_i$) inequalities at $\\prod c_i = |\\det(L)|$.',
    ],
  },

  farey_primitive_cone: {
    id: 'farey_primitive_cone',
    shortTitle: 'Farey Cones',
    navGroup: 'geometry',
    statementLatex:
      '\\frac{a}{b} < \\frac{c}{d} \\text{ adjacent in } F_N \\;\\Longrightarrow\\; bc - ad = 1 \\iff \\left|\\det\\begin{pmatrix}b & d\\\\ a & c\\end{pmatrix}\\right| = 1',
    plainSummary:
      'Every reduced fraction $a/b$ corresponds to a lattice point $(b, a)$ directly visible from the origin. Two neighbors in a Farey sequence always span a lattice triangle of exact area $\\frac{1}{2}$ — with zero points hiding inside!',
    conceptBreakdown: [
      {
        term: 'Primitive / visible vector',
        latex: '\\gcd(b, a) = 1',
        explanation:
          'A lattice point $(b, a)$ is visible from $(0, 0)$ if no other lattice point lies strictly between $(0, 0)$ and $(b, a)$. That happens precisely when $\\gcd(b, a) = 1$.',
      },
      {
        term: 'Farey sequence $F_N$',
        latex: 'F_4 = \\left\\{\\tfrac{0}{1}, \\tfrac{1}{4}, \\tfrac{1}{3}, \\tfrac{1}{2}, \\tfrac{2}{3}, \\tfrac{3}{4}, \\tfrac{1}{1}\\right\\}',
        explanation:
          'All reduced fractions in $[0, 1]$ with denominator at most $N$, sorted by slope. Higher $N$ inserts new rays strictly between old neighbors.',
      },
      {
        term: 'Mediant = vector sum',
        latex: '\\frac{a}{b} \\oplus \\frac{c}{d} = \\frac{a + c}{b + d} \\;\\longleftrightarrow\\; v_1 + v_2',
        explanation:
          'The very first new fraction to appear between $\\frac{a}{b}$ and $\\frac{c}{d}$ sits at the far corner $v_1 + v_2$ of their fundamental parallelogram!',
      },
    ],
    proofSteps: [
      {
        title: 'Show triangle $\\triangle(O, v_1, v_2)$ contains no extra lattice points',
        body: 'Map $a/b \\mapsto v_1 = (b, a)$ and $c/d \\mapsto v_2 = (d, c)$. Edges $Ov_1$ and $Ov_2$ have no interior lattice points because $\\gcd(b, a) = \\gcd(d, c) = 1$. Any other lattice point $p = sv_1 + tv_2$ in the closed triangle (with $s, t \\ge 0, s + t \\le 1$, not a corner) has slope strictly between $a/b$ and $c/d$ and $x$-coordinate $0 < sb + td \\le (s + t)\\max(b, d) \\le \\max(b, d) \\le N$. Dividing $p$ by $\\gcd$ yields a reduced fraction strictly between $a/b$ and $c/d$ with denominator $\\le N$, contradicting adjacency in $F_N$.',
      },
      {
        title: 'Reflect the triangle to prove the whole parallelogram is empty',
        body: 'Consider the central reflection $p \\mapsto v_1 + v_2 - p$ across the midpoint $\\frac{v_1 + v_2}{2}$. This bijection sends lattice points to lattice points and maps the upper triangle $\\triangle(v_1, v_2, v_1 + v_2)$ onto $\\triangle(O, v_1, v_2)$. Because the first triangle holds no lattice points other than its corners, the closed parallelogram $P = \\{sv_1 + tv_2 : 0 \\le s, t \\le 1\\}$ holds no lattice points other than its four corners!',
      },
      {
        title: 'Conclude $\\{v_1, v_2\\}$ is a $\\mathbb{Z}$-basis so $bc - ad = 1$',
        body: 'Take any $q \\in \\mathbb{Z}^2$, write $q = \\alpha v_1 + \\beta v_2$ with $\\alpha, \\beta \\in \\mathbb{R}$, and subtract $\\lfloor \\alpha \\rfloor v_1 + \\lfloor \\beta \\rfloor v_2 \\in \\mathbb{Z}^2$. The remainder lies in the half-open parallelogram $\\{sv_1 + tv_2 : 0 \\le s, t < 1\\} \\cap \\mathbb{Z}^2 = \\{O\\}$, so $\\alpha, \\beta \\in \\mathbb{Z}$! Thus $\\{v_1, v_2\\}$ generates $\\mathbb{Z}^2$, giving $bc - ad = |\\det([v_1, v_2])| = 1$ (without needing Pick’s theorem).',
      },
    ],
    invariantsLatex: [
      'Unimodular neighbor condition: $bc - ad = 1$',
      'Fundamental triangle area $= \\frac{1}{2}$ (no interior points)',
      'Mediant vector rule: $(b, a) + (d, c) = (b + d,\\, a + c)$',
    ],
    limitsLatex: [
      {
        label: 'Farey order $N = 1$',
        detail:
          'Starts with just two boundary rays: $(1, 0)$ for $0/1$ and $(1, 1)$ for $1/1$, spanning the right triangle of area $\\frac{1}{2}$.',
      },
      {
        label: 'Shadow rays ($\\gcd > 1$)',
        detail:
          'Unreduced fractions like $2/4$ sit directly behind $1/2$ on the same ray and are blocked from the origin’s line of sight.',
      },
      {
        label: 'Coprime does NOT mean basis',
        detail:
          'Both $(2, 1)$ and $(1, 2)$ are individually primitive ($\\gcd = 1$), yet $|\\det| = |4 - 1| = 3 \\ne 1$, so they only generate a sublattice of index $3$!',
      },
    ],
    useCasesLatex: [
      'Counting visible lattice points inside triangles, sectors, and grids.',
      'Proving uniqueness and minimality of rational approximations via Farey intervals.',
    ],
    pitfallsLatex: [
      'Thinking any two coprime vectors automatically form a $\\mathbb{Z}$-basis of $\\mathbb{Z}^2$ (their determinant must be $\\pm 1$).',
      'Counting the origin $(0, 0)$ as a visible direction.',
    ],
  },

  ford_circles_tangency: {
    id: 'ford_circles_tangency',
    shortTitle: 'Ford Circles',
    navGroup: 'geometry',
    statementLatex:
      '\\begin{gathered} C\\!\\left(\\frac{p}{q}\\right):\\; \\text{center} = \\left(\\frac{p}{q},\\, \\frac{1}{2q^2}\\right),\\; r = \\frac{1}{2q^2} \\\\[0.4em] \\text{tangent} \\iff |p_1 q_2 - p_2 q_1| = 1 \\end{gathered}',
    plainSummary:
      'Rest a tiny circle above every reduced fraction $p/q$ with radius $\\frac{1}{2q^2}$. Miraculously, no two Ford circles ever overlap — and they kiss each other at a single point precisely when their fractions are Farey neighbors!',
    conceptBreakdown: [
      {
        term: 'Center & radius scaling',
        latex: 'r = \\frac{1}{2q^2} \\implies \\text{tangent to } y = 0 \\text{ at } x = \\frac{p}{q}',
        explanation:
          'Because the height $cy$ equals the radius $r$, every Ford circle rests smoothly on the real number line at $p/q$ while shrinking rapidly as $q$ grows.',
      },
      {
        term: 'Distance test for tangency',
        latex: 'd^2 - (r_1 + r_2)^2 = \\frac{(p_1 q_2 - p_2 q_1)^2 - 1}{q_1^2 q_2^2} \\ge 0',
        explanation:
          'Algebraically, the gap between two reduced fractions’ circles simplifies to $(p_1 q_2 - p_2 q_1)^2 - 1$. Since $p_1 q_2 - p_2 q_1$ is a nonzero integer, the gap is NEVER negative and equals $0$ iff $|p_1 q_2 - p_2 q_1| = 1$!',
      },
      {
        term: 'Approximating an irrational $\\alpha$',
        latex: '\\left|\\alpha - \\frac{p}{q}\\right| < \\frac{1}{\\sqrt{5}\\,q^2}',
        explanation:
          'A vertical line at any irrational $\\alpha$ threads infinitely often through tangent Ford circles, giving a crisp visual picture of Hurwitz’s theorem.',
      },
    ],
    proofSteps: [
      {
        title: 'Compute squared distance between centers',
        body: '$d^2 = \\left(\\frac{p_1}{q_1} - \\frac{p_2}{q_2}\\right)^2 + \\left(\\frac{1}{2q_1^2} - \\frac{1}{2q_2^2}\\right)^2$.',
      },
      {
        title: 'Subtract the squared sum of radii',
        body: '$(r_1 + r_2)^2 = \\left(\\frac{1}{2q_1^2} + \\frac{1}{2q_2^2}\\right)^2$. Subtracting cancels the $q^{-4}$ terms and leaves $\\frac{(p_1 q_2 - p_2 q_1)^2 - 1}{q_1^2 q_2^2}$.',
      },
      {
        title: 'Check the integer numerator',
        body: 'Because the fractions are distinct and reduced, $p_1 q_2 - p_2 q_1$ is a nonzero integer, so $(p_1 q_2 - p_2 q_1)^2 \\ge 1$, proving interior disjointness with tangency iff $|p_1 q_2 - p_2 q_1| = 1$.',
      },
    ],
    invariantsLatex: [
      'Radius law: $r(p/q) = \\frac{1}{2q^2}$',
      'Disjointness identity: $d^2 - (r_1 + r_2)^2 = \\frac{(p_1 q_2 - p_2 q_1)^2 - 1}{q_1^2 q_2^2}$',
      'Tangency chain maps directly to Stern–Brocot / Farey mediants',
    ],
    limitsLatex: [
      {
        label: 'Baseline $y = 0$',
        detail:
          'Acts as the limiting “Ford circle” as $q \\to \\infty$. Every rational circle is tangent to $y = 0$.',
      },
      {
        label: 'Unreduced fractions break it',
        detail:
          'If you mistakenly draw a circle for $2/4$ with $r = \\frac{1}{32}$, it sits straight inside $C(1/2)$ ($r = \\frac{1}{8}$), breaking disjointness.',
      },
      {
        label: 'Golden ratio bottleneck',
        detail:
          'Zoom near $\\alpha = \\frac{\\sqrt{5} - 1}{2} \\approx 0.6180$: its vertical line passes through the worst-case gap controlled by Hurwitz’s constant $\\sqrt{5}$.',
      },
    ],
    useCasesLatex: [
      'Visualizing Hurwitz and Dirichlet Diophantine approximation gaps.',
      'Bounding denominators of close rational approximations in Olympiad number theory.',
    ],
    pitfallsLatex: [
      'Forgetting the factor of $\\frac{1}{2}$ in the radius (using $1/q^2$ instead of $1/(2q^2)$ causes circles to overlap!).',
      'Testing tangency $|p_1 q_2 - p_2 q_1| = 1$ without first reducing both fractions.',
    ],
  },

  pick_boundary_obstruction: {
    id: 'pick_boundary_obstruction',
    shortTitle: 'Pick & Reeve',
    navGroup: 'geometry',
    statementLatex:
      '\\begin{gathered} A = i + \\frac{b}{2} - 1 \\quad(\\text{simple polygons in } \\mathbb{R}^2) \\\\[0.4em] \\operatorname{Vol}(T_k) = \\frac{k}{6} \\quad (k \\in \\mathbb{Z}_{\\ge 1}) \\end{gathered}',
    plainSummary:
      'In 2D, Pick’s formula computes area from just interior ($i$) and boundary ($b$) lattice points — but ONLY for simple polygons without holes. In 3D, the Reeve tetrahedron $T_k$ destroys any similar formula completely!',
    conceptBreakdown: [
      {
        term: 'Boundary count $b$ via $\\gcd$',
        latex: 'b = \\sum_{\\text{edges } uv} \\gcd(|u_x - v_x|,\\, |u_y - v_y|)',
        explanation:
          'A slanted edge with vector $(\\Delta x, \\Delta y)$ crosses exactly $\\gcd(|\\Delta x|, |\\Delta y|) + 1$ lattice points including both endpoints; summing $\\gcd$ around the loop counts each vertex once.',
      },
      {
        term: 'Simple polygon requirement',
        latex: '\\text{No self-intersections, no holes}',
        explanation:
          'Pick’s proof triangulates the polygon into empty area-$\\frac{1}{2}$ triangles and applies Euler’s formula $V - E + F = 2$. Crossings or holes break that topology.',
      },
      {
        term: 'Reeve tetrahedron $T_k$ in $\\mathbb{R}^3$',
        latex: 'T_k = \\operatorname{conv}\\{(0,0,0), (1,0,0), (0,1,0), (1,1,k)\\}',
        explanation:
          'For every integer $k \\ge 1$, the height grows to $k$ so $\\operatorname{Vol}(T_k) = \\frac{1}{6} \\cdot 1 \\cdot 1 \\cdot k = \\frac{k}{6} \\to \\infty$, yet its ONLY lattice points are still the $4$ corners ($i = 0, b = 4$)!',
      },
    ],
    proofSteps: [
      {
        title: 'Triangulate a simple 2D lattice polygon',
        body: 'Keep slicing into primitive lattice triangles until none contain any extra interior or boundary points. Every such triangle has exact area $\\frac{1}{2}$.',
      },
      {
        title: 'Count triangles via Euler’s formula',
        body: 'With $T$ triangles, $b$ boundary edges, and $V = i + b$, double-counting gives $3T + b = 2E$. Substituting into $V - E + (T + 1) = 2$ gives $T = 2i + b - 2$, so $A = \\frac{T}{2} = i + \\frac{b}{2} - 1$.',
      },
      {
        title: 'Why 3D fails catastrophically',
        body: 'In $T_k$, every point has $0 \\le x, y \\le 1$ and $x + y \\le 1 + z/k$. Testing all four integer corners $(x, y) \\in \\{0, 1\\}^2$ shows NO interior or face lattice points ever appear, even at $k = 1000$!',
      },
    ],
    invariantsLatex: [
      '2D Pick formula: $A = i + \\frac{b}{2} - 1$',
      'Slanted edge lattice steps: $\\gcd(\\Delta x, \\Delta y)$',
      'Reeve tetrahedron: $i = 0,\\; b = 4$ for ALL $k \\ge 1$, while $\\operatorname{Vol}(T_k) = \\frac{k}{6}$',
    ],
    limitsLatex: [
      {
        label: 'Self-intersecting bowtie',
        detail:
          'When two edges cross (e.g. a bowtie), signed area cancels, interior points miscount, and $i + \\frac{b}{2} - 1$ disagrees with the geometric area.',
      },
      {
        label: 'Collinear vertices',
        detail:
          'Placing an extra vertex in the middle of a straight edge does not change $A$ or total $b$ (it was already counted on that edge).',
      },
      {
        label: 'Unbounded 3D counterexample',
        detail:
          'No function of $(i, b)$ alone can recover the volume of a 3D lattice polyhedron because $T_1, T_2, \\dots, T_{100}$ all have $(i, b) = (0, 4)$.',
      },
    ],
    useCasesLatex: [
      'Spotting invalid “3D Pick’s theorem” shortcuts in Olympiad solid-geometry conjectures.',
      'Fast exact area calculations for lattice polygons on grid-based combinatorics problems.',
    ],
    pitfallsLatex: [
      'Applying $A = i + b/2 - 1$ to self-intersecting polygons, polygons with holes, or 3D tetrahedra.',
      'Forgetting that a slanted edge from $(0, 0)$ to $(4, 2)$ hits a midpoint $(2, 1)$ because $\\gcd(4, 2) = 2$.',
    ],
  },

  sl_n_z_equivalence: {
    id: 'sl_n_z_equivalence',
    shortTitle: 'SLₙ(ℤ) Bases',
    navGroup: 'geometry',
    statementLatex:
      '\\Lambda(B\\,U) = \\Lambda(B) \\iff U \\in \\mathrm{GL}_n(\\mathbb{Z}) \\iff |\\det(U)| = 1',
    plainSummary:
      'A lattice has infinitely many bases, all linked by integer matrices with determinant $\\pm 1$. Elementary integer shears bend the grid cell wildly while keeping its exact area and every single lattice point unchanged!',
    conceptBreakdown: [
      {
        term: 'Unimodular matrix $U \\in \\mathrm{GL}_n(\\mathbb{Z})$',
        latex: 'U \\in \\mathbb{Z}^{n \\times n},\\quad \\det(U) = \\pm 1',
        explanation:
          'If $\\det(U) = \\pm 1$, then $U^{-1} = \\frac{\\operatorname{adj}(U)}{\\det(U)}$ also has pure integer entries! That means every old basis vector is still an integer combination of the new ones.',
      },
      {
        term: 'Orientation: $\\mathrm{SL}_n(\\mathbb{Z})$ vs $\\mathrm{GL}_n(\\mathbb{Z})$',
        latex: '\\det(U) = +1 \\text{ (preserves)},\\quad \\det(U) = -1 \\text{ (flips)}',
        explanation:
          'Swapping $v_1$ and $v_2$ reflects orientation ($\\det = -1$) while still generating the exact same set of dots.',
      },
      {
        term: 'Sublattice index $|\\det(U)|$',
        latex: '[\\Lambda : \\Lambda(BU)] = |\\det(U)|',
        explanation:
          'When $|\\det(U)| = 2$, the new vectors only hit HALF of the dots in $\\mathbb{Z}^2$ (a coarser sublattice of index $2$).',
      },
    ],
    proofSteps: [
      {
        title: 'Forward direction: same lattice $\\implies |\\det(U)| = 1$',
        body: 'If $B\' = BU$ and $B = B\'W$ for integer matrices $U, W$, then $UW = I_n$. Taking determinants gives $\\det(U)\\det(W) = 1$ in $\\mathbb{Z}$, forcing $\\det(U) = \\pm 1$.',
      },
      {
        title: 'Backward direction: $|\\det(U)| = 1 \\implies$ same lattice',
        body: 'By Cramer’s rule, $U^{-1}$ has entries divided only by $\\det(U) = \\pm 1$, so $U^{-1}$ is integer-valued and generates $B$ back from $B\'$.',
      },
      {
        title: 'Elementary shears generate $\\mathrm{SL}_2(\\mathbb{Z})$',
        body: 'Every change of basis is just a sequence of shears $v_i \\leftarrow v_i \\pm v_j$ (which slide one tip parallel to the other vector, preserving area!).',
      },
    ],
    invariantsLatex: [
      'Covolume invariance: $|\\det(BU)| = |\\det(B)|$ when $|\\det(U)| = 1$',
      'Integer inverse: $U^{-1} = \\frac{1}{\\det(U)}\\begin{pmatrix}d & -b\\\\ -c & a\\end{pmatrix} \\in \\mathbb{Z}^{2\\times 2}$',
      'Sublattice index equals $|\\det(U)|$ (missing dots appear when $|\\det(U)| \\ge 2$)',
    ],
    limitsLatex: [
      {
        label: 'Index-2 sublattice ($\\det = 2$)',
        detail:
          'Basis $(2, 0)$ and $(0, 1)$ skips every odd $x$-coordinate — its fundamental cell has area $2$, so it only covers half of $\\mathbb{Z}^2$.',
      },
      {
        label: 'Rank collapse ($\\det = 0$)',
        detail:
          'When $v_2$ is a multiple of $v_1$, the matrix is singular and the generated set collapses to a 1D line.',
      },
      {
        label: 'Shear ≠ rotation',
        detail:
          'A unimodular basis does NOT need to be perpendicular! Skewed bases like $(1, 0)$ and $(4, 1)$ still span all of $\\mathbb{Z}^2$.',
      },
    ],
    useCasesLatex: [
      'Reducing binary quadratic forms and analyzing Pell/Markoff-type Diophantine equations.',
      'Testing cleanly whether two integer vectors span all of $\\mathbb{Z}^2$.',
    ],
    pitfallsLatex: [
      'Thinking an integer basis with $\\det(U) = 2$ still generates the entire lattice $\\mathbb{Z}^2$.',
      'Confusing unimodularity over $\\mathbb{Z}$ with orthogonality over $\\mathbb{R}$.',
    ],
  },

  lagrange_gauss_reduction: {
    id: 'lagrange_gauss_reduction',
    shortTitle: 'Gauss Reduction',
    navGroup: 'geometry',
    statementLatex:
      '\\begin{gathered} \\|v_1\\| \\le \\|v_2\\| \\quad\\text{and}\\quad |\\langle v_1, v_2 \\rangle| \\le \\frac{\\|v_1\\|^2}{2} \\\\[0.35em] \\bigl(60^\\circ \\le \\varphi \\le 120^\\circ\\bigr) \\end{gathered}',
    plainSummary:
      'The 2D Euclidean algorithm for vectors! Repeatedly swap so $v_1$ is shorter, then subtract the nearest integer multiple of $v_1$ from $v_2$. When you stop, the angle between them sits inside $[60^\\circ, 120^\\circ]$ and $v_1$ is GUARANTEED to be the shortest nonzero vector in the entire lattice.',
    conceptBreakdown: [
      {
        term: 'Projection multiplier $\\mu$',
        latex: '\\mu = \\operatorname{round}\\!\\left(\\frac{\\langle v_1, v_2 \\rangle}{\\|v_1\\|^2}\\right)',
        explanation:
          'The integer number of copies of $v_1$ to subtract from $v_2$ so the tip of $v_2 - \\mu v_1$ lands inside the vertical shadow band $[-\\frac{1}{2}\\|v_1\\|, +\\frac{1}{2}\\|v_1\\|]$ over $v_1$.',
      },
      {
        term: 'The $[60^\\circ, 120^\\circ]$ cone',
        latex: '|\\cos\\varphi| = \\frac{|\\langle v_1, v_2 \\rangle|}{\\|v_1\\|\\,\\|v_2\\|} \\le \\frac{\\|v_1\\|}{2\\|v_2\\|} \\le \\frac{1}{2}',
        explanation:
          'Once $\\|v_1\\| \\le \\|v_2\\|$ and the shadow of $v_2$ onto $v_1$ is at most half of $v_1$, trigonometry forces $\\varphi$ between $60^\\circ$ and $120^\\circ$!',
      },
      {
        term: 'Exact unimodular steps',
        latex: 'v_2 \\leftarrow v_2 - \\mu v_1 \\;\\;(\\det = +1),\\qquad v_1 \\leftrightarrow v_2 \\;\\;(\\det = -1)',
        explanation:
          'Every single step keeps the lattice and its covolume $\\|v_1\\|\\,\\|v_2\\|\\sin\\varphi = \\det(\\Lambda)$ completely unchanged.',
      },
    ],
    proofSteps: [
      {
        title: 'Ensure $v_1$ is the shorter vector',
        body: 'If $\\|v_1\\| > \\|v_2\\|$, swap $v_1$ and $v_2$. This keeps the lattice identical.',
      },
      {
        title: 'Shorten $v_2$ along $v_1$',
        body: 'Compute $\\mu = \\operatorname{round}(\\langle v_1, v_2 \\rangle / \\|v_1\\|^2)$ and replace $v_2 \\leftarrow v_2 - \\mu v_1$.',
      },
      {
        title: 'Check termination',
        body: 'If $\\|v_2\\| < \\|v_1\\|$, loop back to Step 1. Because lengths are discrete positive numbers (square roots of integers for $\\mathbb{Z}^2$), this MUST stop — and at termination, $v_1$ is a shortest nonzero lattice vector!',
      },
    ],
    invariantsLatex: [
      'Shortest vector guarantee: $\\|v_1\\| = \\lambda_1(\\Lambda)$ upon termination',
      'Constant covolume: $\\|v_1\\|\\,\\|v_2\\|\\,\\sin\\varphi = \\det(\\Lambda)$',
      'Reduction window: $60^\\circ \\le \\varphi \\le 120^\\circ$',
    ],
    limitsLatex: [
      {
        label: 'Hexagonal kissing boundary',
        detail:
          'At $\\varphi = 60^\\circ$ or $120^\\circ$ with $\\|v_1\\| = \\|v_2\\|$, there are $6$ equally short nonzero vectors in the lattice.',
      },
      {
        label: 'Orthogonal special case',
        detail:
          'When $\\varphi = 90^\\circ$ ($\\langle v_1, v_2 \\rangle = 0$), the basis is already perfectly rectangular and terminates immediately.',
      },
      {
        label: 'Discrete termination',
        detail:
          'Each subtraction either strictly shrinks $\\|v_2\\|$ or produces $\\mu = 0$ (stopping), mirroring the Euclidean algorithm for $\\gcd$.',
      },
    ],
    useCasesLatex: [
      'Finding shortest nonzero vectors in Olympiad inequality and geometry proofs.',
      'Classifying positive-definite binary quadratic forms up to $\\mathrm{SL}_2(\\mathbb{Z})$ equivalence.',
    ],
    pitfallsLatex: [
      'Stopping after one subtraction when the shortened $v_2$ becomes shorter than $v_1$ (you must swap and keep reducing!).',
      'Assuming a Gauss-reduced basis must be orthogonal at $90^\\circ$ (angles like $60^\\circ$ or $75^\\circ$ are completely reduced).',
    ],
  },
};
