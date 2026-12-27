export interface CompetitionProblem {
  id: string;
  conceptId: string;
  /** Strictly formatted as "<Competition> <Year>, <Problem Number>" with no links. */
  label: string;
  difficultyOrder: 1 | 2 | 3;
  statement: string;
  hints: [string, string, string];
  solutionSteps: string[];
  answer?: string;
}

/**
 * Verified past competition problems whose published solutions are complete,
 * use the target concept directly, and contain no flagged gaps or discrepancies.
 */
export const COMPETITION_PROBLEMS: readonly CompetitionProblem[] = [
  {
    id: 'putnam_2012_b3',
    conceptId: 'hall_deficiency_duality',
    label: 'Putnam 2012, B3',
    difficultyOrder: 1,
    statement:
      'A round-robin tournament of $2n$ teams lasted for $2n - 1$ days. On each day, every team played one game against another team, with one team winning and one team losing in each of the $n$ games. Over the course of the tournament, each team played every other team exactly once. Can one necessarily choose one winning team from each day without choosing any team more than once?',
    hints: [
      'Think of a bipartite graph with the $2n - 1$ days on one side and the $2n$ teams on the other. Connect a day to a team whenever that team won its game on that day. We want a matching that covers every day.',
      'By Hall’s Marriage Theorem, suppose for contradiction that some set $D$ of $m$ days ($1 \\le m \\le 2n - 1$) has a set $W$ of winning teams with $|W| < m$. Since there are $2n > m > |W|$ teams in total, pick a team $L$ that is not in $W$.',
      'Team $L$ plays one game on every day in $D$ and never wins during those $m$ days, so it loses all $m$ of those games. How many distinct opponents must have beaten $L$ on those days, and where do those opponents live?',
    ],
    solutionSteps: [
      'Build a bipartite graph whose left side is the set of $2n - 1$ days and whose right side is the set of $2n$ teams. Draw an edge between a day and a team if that team won its game on that day. Choosing one distinct winning team per day is the same as finding a matching that covers all $2n - 1$ days.',
      'We verify Hall’s condition. Suppose for contradiction that there exists a subset $D$ of $m$ days ($1 \\le m \\le 2n - 1$) such that the set $W$ of teams that won on at least one day in $D$ satisfies $|W| < m$.',
      'Because there are $2n$ teams and $|W| < m \\le 2n - 1 < 2n$, there is at least one team $L$ outside $W$.',
      'On each of the $m$ days in $D$, team $L$ plays a game and does not win (since $L \\notin W$), so $L$ loses all $m$ of those games. Since every pair of teams plays only once in the tournament, $L$ loses to $m$ distinct opponents during $D$.',
      'Every one of those $m$ opponents won a game on a day in $D$, so all $m$ of them must belong to $W$. Thus $|W| \\ge m$, contradicting $|W| < m$.',
      'Therefore Hall’s condition holds for every subset of days, and by Hall’s Marriage Theorem, we can always choose a distinct winning team from each day.',
    ],
    answer: 'Yes, it is always possible.',
  },
  {
    id: 'komal_2023_a848',
    conceptId: 'hall_deficiency_duality',
    label: 'KöMaL 2023, A.848',
    difficultyOrder: 2,
    statement:
      'Let $G$ be a finite simple planar bipartite graph (more generally, any finite simple planar graph with no triangles). Is it always possible to assign a distinct vertex to each face of the drawing so that each face is assigned a vertex on its boundary?',
    hints: [
      'Form a bipartite incidence graph between the faces of $G$ and the vertices of $G$: connect a face to a vertex if the vertex lies on the boundary of that face. We want a matching that covers every face.',
      'To check Hall’s condition, pick any nonempty subset of $f$ faces and let $G\'$ be the subgraph formed by the vertices and edges on their boundaries, with $v$ vertices, $e$ edges, and $F$ faces in total (not just the $f$ chosen faces). Note that $F \\ge f$, and Euler’s formula gives $v - e + F \\ge 2$.',
      'First check $e = 0$ and $e = 1$ directly. When $e \\ge 2$, because $G$ is simple and triangle-free, every face of $G\'$ has boundary walk length at least $4$, giving $2e \\ge 4F$ (i.e. $e \\ge 2F$). Substitute into $v - e + F \\ge 2$ and compare with $f$.',
    ],
    solutionSteps: [
      'Model the problem as a bipartite graph whose left side is the set of faces of $G$ and whose right side is the set of vertices of $G$. Join a face to a vertex whenever that vertex lies on the boundary of the face. Assigning a distinct boundary vertex to each face is equivalent to finding a matching that covers all faces.',
      'By Hall’s Marriage Theorem, such a matching exists if and only if for every collection of $f$ faces, at least $f$ distinct vertices lie on their boundaries.',
      'Take any subset of $f$ faces (if $f = 0$, the condition is trivial). Let $G\'$ be the subgraph consisting of the vertices and edges on the boundaries of these $f$ faces, with $v$ vertices, $e$ edges, and $F$ faces in total (in the same plane drawing). Because every chosen face of $G$ remains a face of $G\'$, we have $F \\ge f$.',
      'Handle the tiny cases first: if $e = 0$, there is only $1$ face ($f = 1$) and $v \\ge 1 = f$; if $e = 1$, $G\'$ has a single edge (possibly with isolated vertices), so $f = 1$ and $v \\ge 2 > 1$.',
      'Now suppose $e \\ge 2$. Since $G\'$ is a finite planar graph with $c \\ge 1$ connected components, Euler’s formula gives $v - e + F = 1 + c \\ge 2$.',
      'Because $G$ is simple and triangle-free, every face of $G\'$ has boundary walk length at least $4$ (if $F = 1$, all $e \\ge 2$ edges are counted twice so $2e \\ge 4$; if $F \\ge 2$, every face boundary contains a cycle of length at least $4$). Double-counting edge–face incidences yields $4F \\le 2e$, so $e \\ge 2F$.',
      'Substituting $e \\ge 2F$ into $v - e + F \\ge 2$ gives $v \\ge e - F + 2 \\ge F + 2 > f$. Thus Hall’s condition holds for every subset of faces, and the desired assignment is always possible.',
    ],
    answer: 'Yes, it is always possible.',
  },
  {
    id: 'komal_2001_a274',
    conceptId: 'minkowski_convex_body',
    label: 'KöMaL 2001, A.274',
    difficultyOrder: 1,
    statement:
      'Let $a, b, c$ be positive integers such that $ac = b^2 + b + 1$. Prove that the equation $ax^2 - (2b + 1)xy + cy^2 = 1$ has an integer solution $(x, y)$.',
    hints: [
      'Consider the region $E = \\{(x, y) \\in \\mathbb{R}^2 : ax^2 - (2b + 1)xy + cy^2 < 2\\}$. Use $ac = b^2 + b + 1$ to check the discriminant and identify the shape of $E$.',
      'Since $4ac - (2b + 1)^2 = 3 > 0$, $E$ is an open ellipse centered at the origin (hence convex and centrally symmetric). Compute its area: $\\operatorname{Area}(E) = \\dfrac{2\\pi \\cdot 2}{\\sqrt{4ac - (2b+1)^2}} = \\dfrac{4\\pi}{\\sqrt{3}}$.',
      'Compare $\\dfrac{4\\pi}{\\sqrt{3}}$ with $4$ and apply Minkowski’s Convex Body Theorem to $\\mathbb{Z}^2$. What integer values can $ax^2 - (2b+1)xy + cy^2$ take at a nonzero lattice point inside $E$?',
    ],
    solutionSteps: [
      'Consider the set $E = \\{(x, y) \\in \\mathbb{R}^2 : ax^2 - (2b + 1)xy + cy^2 < 2\\}$.',
      'Using $ac = b^2 + b + 1$, compute the quadratic form discriminant: $4ac - (2b + 1)^2 = 4(b^2 + b + 1) - (4b^2 + 4b + 1) = 3 > 0$. Since $a > 0$, the quadratic form is strictly positive for all $(x, y) \\neq (0, 0)$, and $E$ is the interior of an ellipse centered at the origin.',
      'As an open ellipse centered at $(0, 0)$, $E$ is both convex and centrally symmetric about the origin.',
      'The area of the ellipse $Ax^2 + Bxy + Cy^2 < R$ is $\\dfrac{2\\pi R}{\\sqrt{4AC - B^2}}$. Here $R = 2$ and $4ac - (2b+1)^2 = 3$, so $\\operatorname{Area}(E) = \\dfrac{4\\pi}{\\sqrt{3}} \\approx 7.255 > 4$.',
      'Since $\\operatorname{Area}(E) > 2^2 = 4$, Minkowski’s Convex Body Theorem guarantees that $E$ contains at least one nonzero integer lattice point $(x, y) \\in \\mathbb{Z}^2 \\setminus \\{(0, 0)\\}$.',
      'At this point $(x, y)$, the expression $ax^2 - (2b + 1)xy + cy^2$ is an integer strictly greater than $0$ (by positive definiteness) and strictly less than $2$ (since $(x, y) \\in E$). The only such integer is $1$, so $(x, y)$ solves the equation.',
    ],
  },
];

export function getProblemsForConcept(conceptId: string): CompetitionProblem[] {
  return COMPETITION_PROBLEMS.filter((problem) => problem.conceptId === conceptId).sort(
    (a, b) => a.difficultyOrder - b.difficultyOrder,
  );
}
