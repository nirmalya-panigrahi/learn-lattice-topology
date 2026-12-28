import type {ReactNode} from 'react';
import type {DiagramHotspot} from '../components/InteractiveConceptDiagram';
import type {TheoremGuide} from '../types/curriculum';

export interface AnatomyBlueprint {
  ariaLabel: string;
  backdrop: ReactNode;
  hotspots: DiagramHotspot[];
}

const GENERIC_CHIP_SYMBOLS: Record<string, [string, string, string]> = {
  crossing_lemma_reductions: [
    '\\operatorname{cr}(G) \\ge E - 3V + 6',
    '\\mathbb{E}[\\operatorname{cr}(G_p)]',
    'p = \\tfrac{4V}{E}',
  ],
  kuratowski_obstructions: [
    '\\deg(w) = 2',
    'G / e',
    '\\deg \\ge 3',
  ],
  hall_deficiency_duality: [
    'N(S) \\subseteq B',
    '\\operatorname{def}(S)',
    'a_0 - b_1 = \\dots - b_k',
  ],
  konig_gallai_duality: [
    '\\nu(G) \\le \\tau(G)',
    '\\alpha + \\tau = n',
    'C_3:\\; \\nu < \\tau',
  ],
  blichfeldt_translation: [
    '\\det(\\Lambda) = \\operatorname{vol}(F)',
    'S_v \\subseteq F',
    'x - y \\in \\Lambda',
  ],
  thue_lattice_packing: [
    '\\delta = \\tfrac{\\pi r^2}{\\det(\\Lambda)}',
    'A_2:\\; 6\\text{ neighbors}',
    '\\delta \\le \\tfrac{\\pi}{2\\sqrt{3}}',
  ],
  minkowski_linear_forms: [
    'L_i(x)',
    '\\operatorname{area}(K) = \\tfrac{4c_1 c_2}{|\\det(L)|}',
    '\\prod c_i \\ge |\\det(L)|',
  ],
  ford_circles_tangency: [
    'r = \\tfrac{1}{2q^2}',
    'd^2 - (r_1 + r_2)^2',
    '|\\alpha - p/q| < \\tfrac{1}{\\sqrt{5}\\,q^2}',
  ],
  pick_boundary_obstruction: [
    'b = \\sum \\gcd',
    '\\text{Simple polygon}',
    '\\operatorname{Vol}(T_k) = \\tfrac{k}{6}',
  ],
  sl_n_z_equivalence: [
    '\\det(U) = \\pm 1',
    '\\mathrm{SL}_n(\\mathbb{Z})',
    '[\\Lambda : \\Lambda(BU)]',
  ],
};

function buildGenericHotspots(theoremId: string, guide: TheoremGuide): DiagramHotspot[] {
  const positions: Array<{x: number; y: number; tone: DiagramHotspot['tone']}> = [
    {x: 105, y: 95, tone: 'blue'},
    {x: 230, y: 145, tone: 'amber'},
    {x: 355, y: 95, tone: 'emerald'},
  ];
  const chips = GENERIC_CHIP_SYMBOLS[theoremId];

  return guide.conceptBreakdown.slice(0, 3).map((item, idx) => {
    const pos = positions[idx % positions.length];
    const proofStep = guide.proofSteps[idx];
    return {
      id: `part-${idx + 1}`,
      x: pos.x,
      y: pos.y,
      label: item.term,
      symbolLatex: chips?.[idx] ?? (item.latex || `\\text{Part } ${idx + 1}`),
      tone: pos.tone,
      summaryLatex: item.explanation,
      steps: proofStep
        ? [
            {title: 'Core meaning', bodyLatex: item.explanation},
            {title: proofStep.title, bodyLatex: proofStep.body},
          ]
        : [{title: 'Core meaning', bodyLatex: item.explanation}],
    };
  });
}

function GenericBackdrop() {
  return (
    <g>
      <path d="M 105 95 Q 168 150 230 145" fill="none" stroke="#CBD5E1" strokeWidth="2.2" strokeDasharray="5 4" />
      <path d="M 230 145 Q 292 150 355 95" fill="none" stroke="#CBD5E1" strokeWidth="2.2" strokeDasharray="5 4" />
      <line x1="105" y1="95" x2="355" y2="95" stroke="#E2E8F0" strokeWidth="1.5" />
      <rect x="44" y="205" width="372" height="44" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="230" y="232" textAnchor="middle" className="fill-slate-500 text-[11px] font-medium">
        Select nodes 1 → 3 to trace the proof structure
      </text>
    </g>
  );
}

const SPECIFIC_ANATOMIES: Record<string, AnatomyBlueprint> = {
  euler_genus_defect: {
    ariaLabel: 'Clickable Euler characteristic diagram showing vertices, genus handle, and face boundary',
    backdrop: (
      <g>
        <ellipse cx="230" cy="145" rx="165" ry="96" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.8" />
        <path d="M 165 142 C 195 110, 265 110, 295 142" fill="none" stroke="#93C5FD" strokeWidth="3.5" />
        <path d="M 178 148 C 202 168, 258 168, 282 148" fill="none" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="4 4" />
        <polygon points="105,112 168,78 190,152 125,180" fill="#FEF3C7" fillOpacity="0.65" stroke="#B45309" strokeWidth="2" />
        <line x1="190" y1="152" x2="338" y2="112" stroke="#334155" strokeWidth="1.8" />
        <line x1="168" y1="78" x2="338" y2="112" stroke="#334155" strokeWidth="1.8" />
        <line x1="338" y1="112" x2="305" y2="195" stroke="#334155" strokeWidth="1.8" />
      </g>
    ),
    hotspots: [
      {
        id: 'face-girth',
        x: 145,
        y: 132,
        label: 'Cellular face & girth $r$',
        symbolLatex: 'F \\le \\tfrac{2E}{r}',
        tone: 'amber',
        summaryLatex: 'Assuming $G$ is connected, simple, and has a cycle (girth $r \\ge 3$), every face boundary uses at least $r$ edges.',
        steps: [
          {title: 'What cellular means', bodyLatex: 'No crossings exist, and cutting along edges splits the surface into simple open disks.'},
          {title: 'Double-counting edges', bodyLatex: 'Each edge borders two face sides, so $\\sum_{f \\in F} \\deg(f) = 2E$.'},
          {title: 'Girth ceiling (needs a cycle)', bodyLatex: 'Because $G$ contains a cycle of girth $r \\ge 3$ (trees are excluded), every face has $\\deg(f) \\ge r$, so $F \\le \\frac{2E}{r}$.'},
        ],
      },
      {
        id: 'genus-handle',
        x: 230,
        y: 118,
        label: 'Orientable handle $g$',
        symbolLatex: '\\chi = 2 - 2g',
        tone: 'blue',
        summaryLatex: 'Adding one handle lets conflicting edges tunnel across without crossing.',
        steps: [
          {title: 'Sphere baseline', bodyLatex: 'At $g = 0$, every connected planar graph obeys $V - E + F = 2$.'},
          {title: 'Cost of a handle', bodyLatex: 'Each attached handle decreases the Euler characteristic $\\chi = V - E + F$ by exactly $2$.'},
        ],
      },
      {
        id: 'edge-bound',
        x: 338,
        y: 112,
        label: 'Final edge ceiling',
        symbolLatex: 'E \\le \\tfrac{r}{r-2}(V-2+2g)',
        tone: 'emerald',
        summaryLatex: 'Substitute $F \\le \\frac{2E}{r}$ straight into $V - E + F = 2 - 2g$.',
        steps: [
          {title: 'Eliminate $F$', bodyLatex: '$V - E + \\frac{2E}{r} \\ge 2 - 2g$.'},
          {title: 'Solve for $E$', bodyLatex: 'Rearranging gives $\\frac{r-2}{r}E \\le V - 2 + 2g$, which yields the sharp bound.'},
          {title: 'Check $K_{3,3}$', bodyLatex: 'Since $K_{3,3}$ is bipartite ($r = 4$), $E \\le 2V - 4 = 8$, exposing $9 > 8$ cleanly.'},
        ],
      },
    ],
  },

  minkowski_convex_body: {
    ariaLabel: 'Clickable Minkowski convex body diagram highlighting central symmetry, half-scaling, and midpoint vector',
    backdrop: (
      <g>
        {[80, 130, 180, 230, 280, 330, 380].map((x) => (
          <line key={`x-${x}`} x1={x} y1={28} x2={x} y2={252} stroke="#F1F5F9" strokeWidth="1" />
        ))}
        {[50, 95, 140, 185, 230].map((y) => (
          <line key={`y-${y}`} x1={40} y1={y} x2={420} y2={y} stroke="#F1F5F9" strokeWidth="1" />
        ))}
        {/* Outer K */}
        <rect x="115" y="65" width="230" height="150" rx="4" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.2" />
        {/* Inner 1/2 K */}
        <rect x="172" y="102" width="116" height="76" rx="3" fill="#FEF3C7" fillOpacity="0.65" stroke="#B45309" strokeWidth="1.8" strokeDasharray="5 4" />
        {/* Vector x and -y midpoint */}
        <line x1="230" y1="140" x2="275" y2="115" stroke="#047857" strokeWidth="2" />
        <line x1="230" y1="140" x2="185" y2="165" stroke="#047857" strokeWidth="2" strokeDasharray="3 3" />
        <circle cx="230" cy="140" r="4" fill="#0F172A" />
      </g>
    ),
    hotspots: [
      {
        id: 'outer-k',
        x: 132,
        y: 80,
        label: 'Compact symmetric body $K$',
        symbolLatex: '-K = K',
        tone: 'blue',
        summaryLatex: '$K$ must be centered at $(0, 0)$, convex, and closed at the boundary.',
        steps: [
          {title: 'Why central symmetry matters', bodyLatex: 'If $x \\in K$, then $-x \\in K$. Shifting $K$ off $(0, 0)$ can miss all lattice points.'},
          {title: 'Why compactness matters', bodyLatex: 'The open square $(-1, 1)^2$ has area $4$ yet misses every nonzero integer point.'},
        ],
      },
      {
        id: 'half-k',
        x: 230,
        y: 140,
        label: 'Shrunk copy $\\frac{1}{2}K$',
        symbolLatex: '\\tfrac{1}{2}K',
        tone: 'amber',
        summaryLatex: 'Scaling by $\\frac{1}{2}$ cuts volume by $2^n$, which explains the $2^n \\det(\\Lambda)$ factor.',
        steps: [
          {title: 'Scaling law', bodyLatex: '$\\operatorname{vol}(\\frac{1}{2}K) = \\frac{1}{2^n}\\operatorname{vol}(K) > \\det(\\Lambda)$.'},
          {title: 'Trigger Blichfeldt', bodyLatex: 'Two distinct points $x, y \\in \\frac{1}{2}K$ satisfy $v = x - y \\in \\Lambda \\setminus \\{0\\}$.'},
        ],
      },
      {
        id: 'midpoint',
        x: 332,
        y: 140,
        label: 'Midpoint witness $x - y$',
        symbolLatex: 'x - y \\in K',
        tone: 'emerald',
        summaryLatex: 'Convexity + symmetry pull the nonzero lattice difference straight inside $K$.',
        steps: [
          {title: 'Double both points', bodyLatex: 'Since $x, y \\in \\frac{1}{2}K$, we have $2x \\in K$ and $2y \\in K$.'},
          {title: 'Reflect & average', bodyLatex: 'By symmetry $-2y \\in K$, so the midpoint $\\frac{2x + (-2y)}{2} = x - y$ lies inside $K$.'},
          {title: 'Equality case (compact $K$)', bodyLatex: 'Apply the strict case to $(1 + \\frac{1}{m})K$; since $2K$ holds only finitely many lattice points, one fixed $v \\in \\Lambda \\setminus \\{0\\}$ appears infinitely often and lies in closed $K$.'},
        ],
      },
    ],
  },

  farey_primitive_cone: {
    ariaLabel: 'Clickable Farey cone diagram showing primitive vectors, determinant-1 parallelogram, and mediant',
    backdrop: (
      <g>
        <line x1="70" y1="225" x2="395" y2="225" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="70" y1="225" x2="70" y2="35" stroke="#CBD5E1" strokeWidth="1.5" />
        <polygon points="70,225 225,185 360,85 205,125" fill="#FEF3C7" fillOpacity="0.65" stroke="#B45309" strokeWidth="2" />
        <line x1="70" y1="225" x2="225" y2="185" stroke="#1D4ED8" strokeWidth="2.8" />
        <line x1="70" y1="225" x2="205" y2="125" stroke="#1D4ED8" strokeWidth="2.8" />
        <line x1="70" y1="225" x2="360" y2="85" stroke="#047857" strokeWidth="2.2" strokeDasharray="5 4" />
        <circle cx="70" cy="225" r="4.5" fill="#0F172A" />
      </g>
    ),
    hotspots: [
      {
        id: 'v1-ray',
        x: 225,
        y: 185,
        label: 'Primitive ray $v_1 = (b, a)$',
        symbolLatex: '\\gcd(b, a) = 1',
        tone: 'blue',
        summaryLatex: 'A point $(b, a)$ is visible from $(0, 0)$ iff $\\gcd(b, a) = 1$.',
        steps: [
          {title: 'Fraction-to-vector map', bodyLatex: 'Slope of $v_1 = (b, a)$ equals the reduced fraction $a/b$.'},
          {title: 'Shadow points', bodyLatex: 'Multiples $k v_1$ ($k \\ge 2$) sit hidden behind $v_1$.'},
        ],
      },
      {
        id: 'cone-area',
        x: 215,
        y: 155,
        label: 'Unimodular cell',
        symbolLatex: 'bc - ad = 1',
        tone: 'amber',
        summaryLatex: 'Adjacent Farey fractions leave no extra lattice points in their triangle, and by central reflection, none in the whole parallelogram.',
        steps: [
          {title: 'Reflect across the midpoint', bodyLatex: 'The map $p \\mapsto v_1 + v_2 - p$ swaps the lower triangle $\\triangle(O, v_1, v_2)$ and upper triangle $\\triangle(v_1, v_2, v_1+v_2)$, so the closed parallelogram holds only its $4$ corners.'},
          {title: 'Basis property (no Pick needed)', bodyLatex: 'Every $q \\in \\mathbb{Z}^2$ reduces mod $\\mathbb{Z}v_1 + \\mathbb{Z}v_2$ into the half-open parallelogram, which holds only $O$. So $\\{v_1, v_2\\}$ spans $\\mathbb{Z}^2$ and $bc - ad = 1$.'},
        ],
      },
      {
        id: 'mediant',
        x: 360,
        y: 85,
        label: 'Mediant corner $v_1 + v_2$',
        symbolLatex: '\\tfrac{a+c}{b+d}',
        tone: 'emerald',
        summaryLatex: 'The vector sum produces the very first new Farey fraction inside the cone.',
        steps: [
          {title: 'Add components', bodyLatex: '$(b, a) + (d, c) = (b+d, a+c)$ corresponds to $\\frac{a+c}{b+d}$.'},
          {title: 'Smallest denominator', bodyLatex: 'No fraction strictly between $a/b$ and $c/d$ has denominator smaller than $b + d$.'},
        ],
      },
    ],
  },

  lagrange_gauss_reduction: {
    ariaLabel: 'Clickable Lagrange-Gauss reduction diagram showing v1, target 60 to 120 degree cone, and projection shadow',
    backdrop: (
      <g>
        <path d="M 110 215 L 250 135 A 160 160 0 0 0 110 55 Z" fill="#D1FAE5" fillOpacity="0.55" stroke="#047857" strokeWidth="1.4" strokeDasharray="4 4" />
        <line x1="110" y1="215" x2="290" y2="215" stroke="#1D4ED8" strokeWidth="3.2" />
        <line x1="110" y1="215" x2="210" y2="95" stroke="#B45309" strokeWidth="3" />
        <line x1="210" y1="95" x2="210" y2="215" stroke="#64748B" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="110" cy="215" r="4.5" fill="#0F172A" />
      </g>
    ),
    hotspots: [
      {
        id: 'short-v1',
        x: 290,
        y: 215,
        label: 'Shorter basis vector $v_1$',
        symbolLatex: '\\|v_1\\| \\le \\|v_2\\|',
        tone: 'blue',
        summaryLatex: 'Always swap so $v_1$ stays the shorter vector before subtracting.',
        steps: [
          {title: 'Swap invariant', bodyLatex: 'Swapping $v_1 \\leftrightarrow v_2$ multiplies the basis determinant by $-1$ without changing $\\Lambda$.'},
          {title: 'Shortest guarantee', bodyLatex: 'At termination, $\\|v_1\\|$ equals the shortest nonzero vector length $\\lambda_1(\\Lambda)$.'},
        ],
      },
      {
        id: 'mu-proj',
        x: 210,
        y: 155,
        label: 'Projection multiplier $\\mu$',
        symbolLatex: '\\mu = \\operatorname{round}(\\tfrac{\\langle v_1,v_2\\rangle}{\\|v_1\\|^2})',
        tone: 'amber',
        summaryLatex: 'Subtracts the nearest integer multiple of $v_1$ from $v_2$.',
        steps: [
          {title: 'Band condition', bodyLatex: 'After $v_2 \\leftarrow v_2 - \\mu v_1$, the projection satisfies $|\\langle v_1, v_2 \\rangle| \\le \\frac{1}{2}\\|v_1\\|^2$.'},
          {title: 'Keep looping if shorter', bodyLatex: 'If the new $v_2$ becomes shorter than $v_1$, swap and repeat.'},
        ],
      },
      {
        id: 'cone-60-120',
        x: 170,
        y: 95,
        label: 'Target angle window',
        symbolLatex: '60^\\circ \\le \\varphi \\le 120^\\circ',
        tone: 'emerald',
        summaryLatex: 'Once reduced, the angle $\\varphi$ between $v_1$ and $v_2$ sits in the closed interval $[60^\\circ, 120^\\circ]$.',
        steps: [
          {title: 'Cosine bound', bodyLatex: '$|\\cos\\varphi| = \\frac{|\\langle v_1, v_2 \\rangle|}{\\|v_1\\|\\,\\|v_2\\|} \\le \\frac{\\|v_1\\|}{2\\|v_2\\|} \\le \\frac{1}{2}$.'},
          {title: 'Hexagonal limit', bodyLatex: '$\\varphi = 60^\\circ$ or $120^\\circ$ with equal norms gives the hexagonal kissing boundary.'},
        ],
      },
    ],
  },
};

export function getAnatomyBlueprint(theoremId: string, guide: TheoremGuide): AnatomyBlueprint {
  const custom = SPECIFIC_ANATOMIES[theoremId];
  if (custom) {
    return custom;
  }
  return {
    ariaLabel: `Interactive diagram breaking down ${guide.shortTitle}`,
    backdrop: <GenericBackdrop />,
    hotspots: buildGenericHotspots(theoremId, guide),
  };
}
