import type {NavGroupId} from '../types/curriculum';

export const NAV_GROUP_LABELS: Record<NavGroupId, string> = {
  topology: 'Topology',
  matching: 'Matching',
  packing: 'Packing',
  convexity: 'Convexity',
  geometry: '$\\mathbb{Z}^n$ Lab',
};

export const THEOREM_TAB_LABELS: Record<string, string> = {
  euler_genus_defect: '$\\chi = V - E + F$',
  crossing_lemma_reductions: '$\\operatorname{cr}(G)$ Lemma',
  kuratowski_obstructions: '$K_5,\\, K_{3,3}$ Minors',
  hall_deficiency_duality: 'Hall $\\operatorname{def}(S)$',
  konig_gallai_duality: '$\\nu = \\tau$ & Gallai',
  blichfeldt_translation: 'Blichfeldt $S_v$',
  thue_lattice_packing: 'Thue $\\frac{\\pi}{2\\sqrt{3}}$',
  minkowski_convex_body: 'Minkowski $K$',
  minkowski_linear_forms: 'Linear Forms $L_i$',
  farey_primitive_cone: 'Farey $F_N$',
  ford_circles_tangency: 'Ford $C(p/q)$',
  pick_boundary_obstruction: 'Pick & Reeve $T_k$',
  sl_n_z_equivalence: '$\\mathrm{SL}_n(\\mathbb{Z})$',
  lagrange_gauss_reduction: 'Gauss $[60^\\circ, 120^\\circ]$',
};

export function getTheoremTabLabel(theoremId: string, fallback: string): string {
  return THEOREM_TAB_LABELS[theoremId] ?? fallback;
}
