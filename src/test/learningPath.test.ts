import {describe, expect, it} from 'vitest';
import {BASIC_TERMS_BY_TRACK, LEARNING_PATH} from '../data/learningPath';
import {PEDAGOGY_NOTES} from '../data/pedagogyNotes';

describe('Curriculum Progression & Pedagogy Completeness', () => {
  it('defines 14 unique theorems ordered progressively across both tracks', () => {
    const ids = LEARNING_PATH.map((s) => s.id);
    expect(ids).toHaveLength(14);
    expect(new Set(ids).size).toBe(14);

    const graphs = LEARNING_PATH.filter((s) => s.track === 'graphs');
    const lattices = LEARNING_PATH.filter((s) => s.track === 'lattices');
    expect(graphs.map((s) => s.stageNumber)).toEqual([1, 2, 3, 4, 5]);
    expect(lattices.map((s) => s.stageNumber)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);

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
});
