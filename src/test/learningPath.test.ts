import katex from 'katex';
import {describe, expect, it} from 'vitest';
import {splitMathSegments} from '../components/MathTex';
import {COMPETITION_PROBLEMS} from '../data/competitionProblems';
import {getAnatomyBlueprint} from '../data/diagramAnatomy';
import {BASIC_TERMS_BY_TRACK, LEARNING_PATH} from '../data/learningPath';
import {THEOREM_TAB_LABELS} from '../data/mathTabLabels';
import {PEDAGOGY_NOTES} from '../data/pedagogyNotes';
import {theoremGuides} from '../data/theoremGuides';

function assertCleanMathText(text: string, context: string) {
  const segments = splitMathSegments(text);
  for (const seg of segments) {
    if (seg.type === 'text') {
      expect(seg.value, `unmatched $ in ${context}: ${seg.value}`).not.toContain('$');
      expect(seg.value, `raw markdown bold in ${context}: ${seg.value}`).not.toMatch(/\*\*[^*]+\*\*/);
      expect(seg.value, `raw markdown italic in ${context}: ${seg.value}`).not.toMatch(
        /(^|[\s(>'"`])\*[A-Za-z][^*]{0,30}\*([\s).,;:!?'"><]|$)/,
      );
    } else {
      expect(
        () =>
          katex.renderToString(seg.value, {
            displayMode: seg.type === 'display',
            throwOnError: true,
            strict: 'ignore',
          }),
        `invalid KaTeX in ${context}: ${seg.value}`,
      ).not.toThrow();
      expect(seg.value, `curly quote inside math in ${context}: ${seg.value}`).not.toMatch(/[‘’“”]/);
    }
  }
}

function assertValidLatex(latex: string, context: string, display = false) {
  expect(
    () =>
      katex.renderToString(latex, {
        displayMode: display,
        throwOnError: true,
        strict: 'ignore',
      }),
    `invalid KaTeX in ${context}: ${latex}`,
  ).not.toThrow();
  expect(latex, `curly quote inside math in ${context}: ${latex}`).not.toMatch(/[‘’“”]/);
}

describe('Curriculum Progression & Pedagogy Completeness', () => {
  it('defines 14 unique theorems ordered progressively across both tracks', () => {
    const ids = LEARNING_PATH.map((s) => s.id);
    expect(ids).toHaveLength(14);
    expect(new Set(ids).size).toBe(14);

    const graphs = LEARNING_PATH.filter((s) => s.track === 'graphs');
    const lattices = LEARNING_PATH.filter((s) => s.track === 'lattices');
    expect(graphs.map((s) => s.stageNumber)).toEqual([1, 2, 3, 4, 5]);
    expect(lattices.map((s) => s.stageNumber)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);

    // Natural concept-family order in Track 02: Bases & Reduction → Packing → Fractions & Area → Geometry of Numbers
    expect(lattices.map((s) => s.id)).toEqual([
      'sl_n_z_equivalence',
      'lagrange_gauss_reduction',
      'thue_lattice_packing',
      'farey_primitive_cone',
      'ford_circles_tangency',
      'pick_boundary_obstruction',
      'blichfeldt_translation',
      'minkowski_convex_body',
      'minkowski_linear_forms',
    ]);

    // Every prerequisite must appear earlier in the same track
    const seen = new Set<string>();
    for (const step of LEARNING_PATH) {
      if (step.buildsOnId) {
        expect(seen.has(step.buildsOnId)).toBe(true);
      }
      seen.add(step.id);
    }
  });

  it('provides plain-English notes, symbol guides, and worked examples for all 14 theorems', () => {
    for (const step of LEARNING_PATH) {
      const note = PEDAGOGY_NOTES[step.id];
      expect(note, `missing pedagogy note for ${step.id}`).toBeDefined();
      expect(note.everydayIdea.length).toBeGreaterThan(20);
      expect(note.symbols.length).toBeGreaterThanOrEqual(2);
      expect(note.example.steps.length).toBeGreaterThanOrEqual(2);
    }
    expect(BASIC_TERMS_BY_TRACK).toHaveLength(2);
  });

  it('renders clean KaTeX with zero parse errors and zero raw markdown across all curriculum content', () => {
    for (const group of BASIC_TERMS_BY_TRACK) {
      for (const item of group.terms) {
        assertValidLatex(item.symbol, `basicTerms.${group.id}.${item.term}.symbol`);
        assertCleanMathText(item.explanation, `basicTerms.${group.id}.${item.term}.explanation`);
      }
    }

    for (const [id, label] of Object.entries(THEOREM_TAB_LABELS)) {
      assertCleanMathText(label, `tabLabel.${id}`);
    }

    for (const [id, guide] of Object.entries(theoremGuides)) {
      assertValidLatex(guide.statementLatex, `guide.${id}.statementLatex`, true);
      assertCleanMathText(guide.plainSummary, `guide.${id}.plainSummary`);
      guide.conceptBreakdown.forEach((part, idx) => {
        assertCleanMathText(part.term, `guide.${id}.conceptBreakdown[${idx}].term`);
        if (part.latex) {
          assertValidLatex(part.latex, `guide.${id}.conceptBreakdown[${idx}].latex`);
        }
        assertCleanMathText(part.explanation, `guide.${id}.conceptBreakdown[${idx}].explanation`);
      });
      guide.proofSteps.forEach((step, idx) => {
        assertCleanMathText(step.title, `guide.${id}.proofSteps[${idx}].title`);
        assertCleanMathText(step.body, `guide.${id}.proofSteps[${idx}].body`);
      });
      guide.invariantsLatex.forEach((inv, idx) =>
        assertCleanMathText(inv, `guide.${id}.invariantsLatex[${idx}]`),
      );
      guide.limitsLatex.forEach((lim, idx) => {
        assertCleanMathText(lim.label, `guide.${id}.limitsLatex[${idx}].label`);
        assertCleanMathText(lim.detail, `guide.${id}.limitsLatex[${idx}].detail`);
      });
      guide.useCasesLatex.forEach((u, idx) =>
        assertCleanMathText(u, `guide.${id}.useCasesLatex[${idx}]`),
      );
      guide.pitfallsLatex.forEach((p, idx) =>
        assertCleanMathText(p, `guide.${id}.pitfallsLatex[${idx}]`),
      );

      const blueprint = getAnatomyBlueprint(id, guide);
      blueprint.hotspots.forEach((spot) => {
        assertCleanMathText(spot.label, `diagram.${id}.${spot.id}.label`);
        assertValidLatex(spot.symbolLatex, `diagram.${id}.${spot.id}.symbolLatex`);
        assertCleanMathText(spot.summaryLatex, `diagram.${id}.${spot.id}.summaryLatex`);
        spot.steps.forEach((s, idx) => {
          assertCleanMathText(s.title, `diagram.${id}.${spot.id}.steps[${idx}].title`);
          assertCleanMathText(s.bodyLatex, `diagram.${id}.${spot.id}.steps[${idx}].bodyLatex`);
        });
      });
    }

    for (const [id, note] of Object.entries(PEDAGOGY_NOTES)) {
      assertCleanMathText(note.everydayIdea, `pedagogy.${id}.everydayIdea`);
      note.symbols.forEach((sym, idx) => {
        assertValidLatex(sym.symbol, `pedagogy.${id}.symbols[${idx}].symbol`);
        assertCleanMathText(sym.meaning, `pedagogy.${id}.symbols[${idx}].meaning`);
      });
      assertCleanMathText(note.example.title, `pedagogy.${id}.example.title`);
      note.example.steps.forEach((step, idx) =>
        assertCleanMathText(step, `pedagogy.${id}.example.steps[${idx}]`),
      );
    }

    for (const problem of COMPETITION_PROBLEMS) {
      assertCleanMathText(problem.statement, `problem.${problem.id}.statement`);
      problem.hints.forEach((hint, idx) =>
        assertCleanMathText(hint, `problem.${problem.id}.hints[${idx}]`),
      );
      problem.solutionSteps.forEach((step, idx) =>
        assertCleanMathText(step, `problem.${problem.id}.solutionSteps[${idx}]`),
      );
      if (problem.answer) {
        assertCleanMathText(problem.answer, `problem.${problem.id}.answer`);
      }
    }
  });
});
