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
      'Think of a graph drawn flat like a subway map. Every time you add a new wire that connects two existing stations, you slice one existing region into two—so $V - E + F$ stays frozen at $2$. Once you add a bridge or tunnel (a handle $g$), wires can pass over each other, trading region splits for freedom.',
    symbols: [
      {symbol: 'V', meaning: 'Number of dots (vertices)'},
      {symbol: 'E', meaning: 'Number of lines (edges)'},
      {symbol: 'F', meaning: 'Number of flat regions, including the outside'},
      {symbol: 'g', meaning: 'Number of doughnut handles ($0$ = flat plane, $1$ = torus)'},
      {symbol: 'r', meaning: 'Length of the shortest closed loop (girth, always $\\ge 3$)'},
    ],
    example: {
      title: 'Quick check: why $K_{3,3}$ cannot be drawn flat',
      steps: [
        'Count vertices and edges: $K_{3,3}$ has $V = 6$ dots and $E = 9$ edges.',
        'If you carelessly plug into $E \\le 3V - 6$, you get $9 \\le 12$, which gives no warning.',
        'Notice $K_{3,3}$ is bipartite, so it has no triangles! Its shortest loop has length $r = 4$.',
        'Plug $r = 4, g = 0$ into the formula: $E \\le \\frac{4}{4 - 2}(6 - 2) = 2 \\times 4 = 8$. Since $9 > 8$, a flat drawing is impossible.',
      ],
    },
  },

  kuratowski_obstructions: {
    everydayIdea:
      'Imagine trying to untangle a knot of strings on a table without cutting them. Remarkably, if a graph truly cannot lie flat, it is never because of some huge new shape—buried inside it is always one of just two stubborn skeletons: $K_5$ (every pair of $5$ dots connected) or $K_{3,3}$ (three houses each wired to three utilities).',
    symbols: [
      {symbol: 'K_5', meaning: '$5$ dots with all $10$ possible edges between them'},
      {symbol: 'K_{3,3}', meaning: 'Two groups of $3$ dots with all $9$ edges crossing between groups'},
      {symbol: '\\deg(v)', meaning: 'How many edges touch dot $v$'},
      {symbol: 'G / e', meaning: 'Shrink edge $e$ so its two endpoints merge into one dot'},
    ],
    example: {
      title: 'Spotting the hidden minor in the Petersen graph',
      steps: [
        'The Petersen graph has $10$ dots, and every dot has degree $3$ (too small to hold a $K_5$ dot of degree $4$).',
        'So it cannot contain a stretched copy (subdivision) of $K_5$.',
        'However, if you merge each of the $5$ inner–outer spoke pairs into a single dot, the $5$ merged dots are all connected to each other!',
        'That reveals a $K_5$ minor—proving immediately that the Petersen graph cannot be drawn flat.',
      ],
    },
  },

  crossing_lemma_reductions: {
    everydayIdea:
      'Euler’s rule only says each extra edge beyond $3V - 6$ forces $1$ more crossing. That sounds tiny! The trick here is surprisingly clever: randomly erase most of the dots, apply Euler’s weak rule to the tiny leftover drawing, and scale the answer back up. Because crossings involve $4$ dots while edges only involve $2$, crossings survive much more rarely—forcing the original graph to have hugely many of them.',
    symbols: [
      {symbol: '\\operatorname{cr}(G)', meaning: 'Smallest possible number of crossings in any flat drawing of $G$'},
      {symbol: 'p', meaning: 'Coin-flip chance ($0 < p \\le 1$) of keeping each vertex'},
      {symbol: 'G_p', meaning: 'Random smaller graph left after deleting vertices with chance $1 - p$'},
      {symbol: '\\mathbb{E}[\\cdot]', meaning: 'Average (expected) value over all random coin flips'},
    ],
    example: {
      title: 'Comparing Euler vs. the Crossing Lemma on $K_{12}$',
      steps: [
        'For $K_{12}$, we have $V = 12$ and $E = \\binom{12}{2} = 66$.',
        'Check the threshold: $4V = 48$. Since $66 \\ge 48$, the Crossing Lemma safely applies!',
        'Weak Euler bound: $\\operatorname{cr}(K_{12}) \\ge 66 - (36 - 6) = 36$.',
        'Crossing Lemma bound: $\\operatorname{cr}(K_{12}) \\ge \\frac{66^3}{64 \\times 12^2} = \\frac{287496}{9216} \\approx 31.2$ (and grows like $V^4$ for larger $K_V$, beating Euler’s $V^2$ dramatically!).',
      ],
    },
  },

  hall_deficiency_duality: {
    everydayIdea:
      'Suppose $4$ students each list which project topics they like. Obviously, if $3$ students together only like $2$ topics, someone must be left out. Hall’s theorem says that is the ONLY thing that can ever go wrong—if no group of students shares too few options, everyone can be matched cleanly!',
    symbols: [
      {symbol: 'A,\\; B', meaning: 'The two sides being paired (e.g. students $A$ and topics $B$)'},
      {symbol: 'S \\subseteq A', meaning: 'Any chosen subgroup of vertices from the left side $A$'},
      {symbol: 'N(S)', meaning: 'All vertices in $B$ connected to at least one member of $S$'},
      {symbol: '\\operatorname{def}(S)', meaning: 'Shortfall $|S| - |N(S)|$ (how many people in $S$ cannot fit)'},
    ],
    example: {
      title: 'Why checking one vertex at a time is never enough',
      steps: [
        'Take $A = \\{a_1, a_2\\}$ and $B = \\{b_1\\}$, where both $a_1$ and $a_2$ connect to $b_1$.',
        'Each single person looks fine: $|N(\\{a_1\\})| = 1 \\ge 1$ and $|N(\\{a_2\\})| = 1 \\ge 1$.',
        'Now check the pair $S = \\{a_1, a_2\\}$: together they still only reach $N(S) = \\{b_1\\}$.',
        'Deficiency is $|S| - |N(S)| = 2 - 1 = 1$, so the largest possible matching has size $|A| - 1 = 1$.',
      ],
    },
  },

  konig_gallai_duality: {
    everydayIdea:
      'Imagine guards standing at hallway corners (vertex cover) trying to watch every corridor (edge), versus placing non-overlapping robots along corridors (matching). Each robot needs its own guard, so $\\text{robots} \\le \\text{guards}$. In two-team (bipartite) buildings, you never waste a single guard: the exact minimum equals the maximum robots!',
    symbols: [
      {symbol: '\\nu(G)', meaning: 'Largest matching (most edges with no shared dots)'},
      {symbol: '\\tau(G)', meaning: 'Smallest vertex cover (fewest dots touching every edge)'},
      {symbol: '\\alpha(G)', meaning: 'Largest independent set (most dots with no edge between them)'},
      {symbol: '\\beta(G)', meaning: 'Smallest edge cover (fewest edges touching every dot)'},
    ],
    example: {
      title: 'Watching a square $C_4$ vs. a pentagon $C_5$',
      steps: [
        'On $C_4$ ($4$ corners, bipartite): take $2$ opposite edges as a matching ($\\nu = 2$). Take $2$ opposite corners to touch all $4$ edges ($\\tau = 2$). Exact tie!',
        'On $C_5$ ($5$ corners, odd cycle): at most $2$ edges fit without sharing a corner ($\\nu = 2$).',
        'Any $2$ corners touch at most $4$ edges of $C_5$, leaving $1$ edge unwatched—so you need $\\tau = 3$ corners.',
        'Meanwhile Gallai’s rules still hold on $C_5$: $\\alpha + \\tau = 2 + 3 = 5$ and $\\nu + \\beta = 2 + 3 = 5$.',
      ],
    },
  },

  sl_n_z_equivalence: {
    everydayIdea:
      'There are many ways to draw coordinate axes over the exact same field of orchard trees. You can slide the tip of one starter arrow parallel to the other (a shear), and the cell bends into a slanted parallelogram—yet its area stays $1$ and it still reaches every single tree.',
    symbols: [
      {symbol: 'B', meaning: 'Your starting basis arrows packed into a matrix'},
      {symbol: 'U', meaning: 'Whole-number matrix telling how to mix old arrows into new ones'},
      {symbol: '\\det(U)', meaning: 'Area scaling factor (negative means orientation flipped)'},
      {symbol: 'U^{-1}', meaning: 'Reverse recipe getting the old arrows back from the new ones'},
    ],
    example: {
      title: 'Testing a good basis vs. one that skips half the grid',
      steps: [
        'Start with standard arrows $v_1 = (1, 0)$ and $v_2 = (0, 1)$.',
        'Apply shear $v_2 \\leftarrow v_2 + 3v_1$: new arrows are $(1, 0)$ and $(3, 1)$. Here $\\det(U) = 1 \\cdot 1 - 3 \\cdot 0 = 1$, so every dot of $\\mathbb{Z}^2$ is still reachable.',
        'Compare with $(2, 0)$ and $(0, 1)$: here $\\det(U) = 2$. You can never make $x = 1$ using whole multiples of $2$, so every odd column is missing!',
      ],
    },
  },

  lagrange_gauss_reduction: {
    everydayIdea:
      'Remember Euclid’s algorithm for finding $\\gcd(a, b)$ by repeatedly subtracting multiples of the smaller number from the larger? This is the exact same idea in 2D! You repeatedly subtract whole copies of the shorter arrow from the longer arrow until no subtraction can make either arrow shorter.',
    symbols: [
      {symbol: 'v_1, v_2', meaning: 'The two basis arrows defining your 2D grid'},
      {symbol: '\\mu', meaning: 'Nearest whole number of copies of $v_1$ to subtract from $v_2$'},
      {symbol: '\\varphi', meaning: 'Angle between $v_1$ and $v_2$'},
      {symbol: '\\lambda_1(\\Lambda)', meaning: 'Length of the shortest nonzero vector in the entire grid'},
    ],
    example: {
      title: 'Shrinking the skewed basis $v_1 = (3, 1),\\; v_2 = (5, 2)$',
      steps: [
        'Compute lengths squared: $\\|v_1\\|^2 = 10$ and $\\|v_2\\|^2 = 29$. So $v_1$ is shorter.',
        'Compute $\\mu = \\operatorname{round}(\\frac{\\langle v_1, v_2 \\rangle}{\\|v_1\\|^2}) = \\operatorname{round}(\\frac{15 + 2}{10}) = \\operatorname{round}(1.7) = 2$.',
        'Subtract: $v_2 \\leftarrow (5, 2) - 2(3, 1) = (-1, 0)$. Now $\\|v_2\\|^2 = 1 < 10$, so swap! New $v_1 = (-1, 0),\\; v_2 = (3, 1)$.',
        'Subtract $3$ copies of $v_1$ (actually $\\mu = -3$): $v_2 \\leftarrow (3, 1) + 3(-1, 0) = (0, 1)$. Done! The messy basis was just the standard square grid in disguise.',
      ],
    },
  },

  farey_primitive_cone: {
    everydayIdea:
      'Stand at $(0, 0)$ in an infinite orchard of grid dots. Any dot like $(4, 2)$ hides straight behind $(2, 1)$—you can only see dots whose coordinates share no common factor. Listing those visible slopes in order gives the Farey fractions, and any two side-by-side rays trap a triangle with zero dots inside.',
    symbols: [
      {symbol: 'F_N', meaning: 'All reduced fractions in $[0, 1]$ with bottom $\\le N$, sorted smallest to largest'},
      {symbol: 'a/b < c/d', meaning: 'Two neighboring fractions side-by-side in $F_N$'},
      {symbol: 'bc - ad', meaning: 'Area of the parallelogram made by vectors $(b, a)$ and $(d, c)$'},
      {symbol: '\\frac{a+c}{b+d}', meaning: 'The mediant—formed by adding tops together and bottoms together'},
    ],
    example: {
      title: 'Checking neighbors $\\frac{1}{3}$ and $\\frac{1}{2}$ in $F_4$',
      steps: [
        'Write them as lattice vectors: $v_1 = (3, 1)$ and $v_2 = (2, 1)$. Both are visible since $\\gcd = 1$.',
        'Check the determinant: $1 \\cdot 3 - 1 \\cdot 2 = 1$. The parallelogram between them has exact area $1$!',
        'Add the vectors: $v_1 + v_2 = (5, 2)$, which matches the mediant $\\frac{1 + 1}{3 + 2} = \\frac{2}{5}$—the first fraction to appear between them when you go up to $F_5$.',
      ],
    },
  },

  ford_circles_tangency: {
    everydayIdea:
      'Imagine resting a tiny marble on the number line above every reduced fraction $p/q$, with bigger denominators getting much smaller marbles (radius $\\frac{1}{2q^2}$). Against all intuition, not a single pair of marbles ever overlaps—and two marbles kiss precisely when their fractions are Farey neighbors!',
    symbols: [
      {symbol: 'C(p/q)', meaning: 'The circle resting on the number line at $x = p/q$'},
      {symbol: 'r = \\tfrac{1}{2q^2}', meaning: 'Radius (and also center height) of circle $C(p/q)$'},
      {symbol: '|p_1 q_2 - p_2 q_1|', meaning: 'The integer gap test: equals $1$ iff the circles kiss'},
    ],
    example: {
      title: 'Testing $C(1/3)$ against $C(1/2)$ and $C(2/3)$',
      steps: [
        '$C(1/2)$ has center $(0.5, 0.125)$ and radius $r = 0.125$.',
        '$C(1/3)$ has center $(\\frac{1}{3}, \\frac{1}{18})$ and radius $r = \\frac{1}{18}$.',
        'Check the test: $|1 \\cdot 2 - 1 \\cdot 3| = |-1| = 1$, so $C(1/3)$ and $C(1/2)$ kiss at a single tangent point!',
        'Compare $C(1/3)$ and $C(2/3)$: $|1 \\cdot 3 - 2 \\cdot 3| = 3 > 1$, so a clear gap separates them.',
      ],
    },
  },

  pick_boundary_obstruction: {
    everydayIdea:
      'If you stretch a rubber band around pegs on a square pegboard, you don’t need geometry formulas to find its area—just count inside pegs ($i$) and border pegs ($b$). In 2D, every edge cuts neatly into triangles. In 3D, a thin twisted tetrahedron can stretch miles tall without catching a single extra peg!',
    symbols: [
      {symbol: 'A', meaning: 'Exact geometric area of the 2D polygon'},
      {symbol: 'i', meaning: 'Number of grid dots strictly inside the polygon'},
      {symbol: 'b', meaning: 'Number of grid dots sitting on the border edges'},
      {symbol: 'T_k', meaning: 'Reeve tetrahedron of height $k$ with only $4$ grid points total'},
    ],
    example: {
      title: 'Counting a $3 \\times 3$ square vs. a tall 3D Reeve tetrahedron',
      steps: [
        'For a $3 \\times 3$ square on the grid: $i = 4$ dots inside, $b = 12$ dots on the border.',
        'Pick gives $A = 4 + \\frac{12}{2} - 1 = 4 + 6 - 1 = 9$. Exact match!',
        'Now look at $T_k$ in 3D with corners $(0,0,0), (1,0,0), (0,1,0), (1,1,k)$.',
        'Even at $k = 60$, its volume is $\\frac{60}{6} = 10$, yet it still has $i = 0$ and $b = 4$—proving no 3D Pick formula can exist.',
      ],
    },
  },

  blichfeldt_translation: {
    everydayIdea:
      'Imagine pouring more than $1$ cup of pancake batter into a $1$-cup measuring box by cutting the batter into grid squares and stacking them all into the same box. Obviously, at least one spot inside the box must be double-covered—meaning two different original points were separated by an exact grid step!',
    symbols: [
      {symbol: 'S', meaning: 'Any shape or collection of points (does not need to be connected or round)'},
      {symbol: '\\operatorname{vol}(S)', meaning: 'Total area (in 2D) or volume (in 3D) of $S$'},
      {symbol: 'S_v', meaning: 'The piece of $S$ inside grid cell $v + F$, slid back into the origin cell $F$'},
      {symbol: 'x - y \\in \\Lambda', meaning: 'Difference between two distinct points of $S$ is a nonzero grid vector'},
    ],
    example: {
      title: 'A disk on the square grid $\\mathbb{Z}^2$',
      steps: [
        'Each grid square has covolume $\\det(\\mathbb{Z}^2) = 1$.',
        'Pick a disk of radius $r = 0.6$: its area is $\\pi(0.6)^2 \\approx 1.13 > 1$.',
        'Fold every slice back into $[0, 1)^2$. Because $1.13 > 1$, some spot must be covered twice.',
        'The two original points $x, y$ in the disk that landed on that spot differ by a nonzero integer step $(a, b) \\ne (0, 0)$.',
      ],
    },
  },

  minkowski_convex_body: {
    everydayIdea:
      'Blichfeldt only promised a grid step $x - y$ between two points of your shape—not a grid point actually INSIDE your shape. Minkowski fixes that with one slick trick: shrink your shape by half, run Blichfeldt to get $x, y \\in \\frac{1}{2}K$, then use mirror symmetry and no-dents convexity to snap their difference right inside $K$!',
    symbols: [
      {symbol: 'K', meaning: 'A closed, convex shape symmetric across the origin $(0, 0)$'},
      {symbol: '2^n', meaning: 'Factor from shrinking by $\\frac{1}{2}$ in $n$ dimensions ($4$ in 2D, $8$ in 3D)'},
      {symbol: '\\tfrac{1}{2}K', meaning: 'Half-size copy of $K$, where we apply Blichfeldt’s overlap trick'},
    ],
    example: {
      title: 'Closed vs. open square of area $4$',
      steps: [
        'On $\\mathbb{Z}^2$, the threshold is $2^2 \\cdot 1 = 4$.',
        'The closed square $[-1, 1]^2$ has area $4$ and safely catches $8$ nonzero grid dots like $(1, 0)$ and $(1, 1)$ on its border.',
        'Drop the border to get the open square $(-1, 1)^2$: area is still $4$, yet ZERO nonzero grid dots sit inside!',
        'That is why closed boundary (compactness) matters right at exact equality.',
      ],
    },
  },

  minkowski_linear_forms: {
    everydayIdea:
      'Often a number-theory problem asks: “Can we pick integers $(x, y)$ so that $L_1$ is tiny while $L_2$ stays reasonably small?” Graphically, those two inequalities draw a slanted box around $(0, 0)$. Minkowski guarantees a nonzero integer solution as soon as the product of the allowed sizes beats $|\\det(L)|$.',
    symbols: [
      {symbol: 'L_i(x)', meaning: 'A weighted sum of coordinates, like $ax + by$'},
      {symbol: 'c_i', meaning: 'Maximum allowed size of $|L_i(x)|$'},
      {symbol: '|\\det(L)|', meaning: 'How much the matrix $L$ stretches or squishes areas'},
      {symbol: '\\prod c_i', meaning: 'Product $c_1 \\cdot c_2 \\cdots c_n$ of all the bounds'},
    ],
    example: {
      title: 'Approximating $\\sqrt{2}$ with a small denominator',
      steps: [
        'Set $L_1(x, y) = \\sqrt{2}\\,x - y$ and $L_2(x, y) = x$. Check $|\\det(L)| = 1$.',
        'Demand $|L_1| \\le \\frac{1}{10}$ (very close!) and $|L_2| \\le 10$ (small denominator).',
        'Product is $c_1 c_2 = \\frac{1}{10} \\times 10 = 1 = |\\det(L)|$.',
        'Minkowski guarantees a nonzero integer pair—in fact $(x, y) = (5, 7)$ gives $|5\\sqrt{2} - 7| \\approx 0.071 \\le 0.1$!',
      ],
    },
  },

  thue_lattice_packing: {
    everydayIdea:
      'Arrange identical coins on a table in neat square rows, and each coin touches $4$ neighbors with lots of diamond-shaped gaps left over. Slide every second row halfway across to form a honeycomb (angle $60^\\circ$), and each coin touches $6$ neighbors—filling over $90\\%$ of the entire table!',
    symbols: [
      {symbol: '\\delta', meaning: 'Fraction of the plane covered by disks (between $0$ and $1$)'},
      {symbol: '\\theta', meaning: 'Angle between the two equal starter arrows of the packing grid'},
      {symbol: 'd_{\\min} = 2r', meaning: 'Closest safe spacing between two disk centers of radius $r$'},
    ],
    example: {
      title: 'Square grid vs. hexagonal honeycomb',
      steps: [
        'For any equal-length lattice with angle $\\theta \\in [60^\\circ, 120^\\circ]$, density is $\\delta = \\frac{\\pi}{4\\sin\\theta}$.',
        'Square grid ($\\theta = 90^\\circ$): $\\sin 90^\\circ = 1$, so $\\delta = \\frac{\\pi}{4} \\approx 78.5\\%$.',
        'Hexagonal grid ($\\theta = 60^\\circ$): $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$, so $\\delta = \\frac{\\pi}{2\\sqrt{3}} \\approx 90.7\\%$—about $12\\%$ more efficient!',
      ],
    },
  },
};
