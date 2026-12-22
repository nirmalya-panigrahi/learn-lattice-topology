# Lemma & Lattice — Interactive Math Visual Lab

![React](https://img.shields.io/badge/React-19-1D4ED8?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-0F172A?style=flat-square&logo=typescript&logoColor=white)
![KaTeX](https://img.shields.io/badge/Math-KaTeX-047857?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Tests-Vitest-729B1B?style=flat-square&logo=vitest&logoColor=white)

A calm, single-concept-per-page interactive visual companion for **IMO / INMO** Olympiad mathematics. Each theorem from the two curriculum JSON specifications lives on its own focused page with KaTeX-formatted mathematics, a live manipulable graphic, plain-English concept breakdowns, boundary counterexamples, and common proof pitfalls.

## Covered Curriculum (14 Interactive Concepts)

1. **Topological Graph Bounds & Embeddings** — Euler characteristic & genus defect, Crossing Lemma probabilistic subsampling, Kuratowski minors & Petersen graph contractions.
2. **Matching, Flows & Order Certifiers** — Hall's Marriage Theorem & deficiency witness, König–Egerváry & Gallai duality certificates.
3. **Measure, Shifts & Packing Bounds** — Blichfeldt's Translation Theorem (coset folding), 2D Lattice Packing & Thue density bound.
4. **Symmetric Convexity & Linear Forms** — Minkowski's Convex Body Theorem (symmetry & openness tests), Minkowski's Linear Forms determinant bound.
5. **Visibility, Farey Geometry & Obstructions** — Farey Neighbor & coprime cones, Ford Circles & Diophantine tangency, Pick's Theorem & 3D Reeve tetrahedra counterexamples.
6. **Unimodular Basis & Reduction** — $SL_n(\mathbb{Z})$ equivalence & elementary shears, 2D Lagrange–Gauss lattice reduction stepper.

## Architecture

```mermaid
flowchart TD
    A[Public JSON Specifications] --> B[Resilient Curriculum Loader]
    B --> C[Enriched Math Metadata + LaTeX Explanations]
    C --> D[App Shell & Topic Router]
    D --> H1[Hero Landing: 2 Core Areas]
    D --> E[Single-Concept Page View]
    E --> F[Interactive SVG Visualizer Canvas]
    E --> G[Controls & Live KaTeX Invariants]
    E --> H[InteractiveConceptDiagram + Tabbed Explanations]
    F --> I[Pure Math Solvers Library]
    G --> I
```

## Local Setup

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite dev server on port 3000 |
| `npm run build` | Builds the static production bundle into `dist/` |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |
| `npm test` | Executes Vitest + React Testing Library test suite |

## Environment & Deployment

- Client-side static application with zero API keys or backend secrets required.
- Copy `.env.example` only if configuring optional build flags such as `VITE_BASE_PATH`.
- GitHub Actions workflow `.github/workflows/deploy.yml` runs type checking, tests, builds with the repository `base` path, and deploys to GitHub Pages on push to `main`.

## Handling of Source JSON Files

Both source JSON files live directly under `public/assets/aistudio/`:
- `inmo_-_gemini-code-1797943029077_cccc26cc.json` (note: truncated at line 172 in the original attachment; the loader gracefully recovers the final König–Gallai pitfall text and validates every entry).
- `inmo-lattice-gemini-code-1797942954992_f4c994e3.json` (complete 9-theorem lattice geometry specification).
