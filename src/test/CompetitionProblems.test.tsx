import {render, screen, within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {describe, expect, it} from 'vitest';
import {CompetitionProblems} from '../components/CompetitionProblems';
import {COMPETITION_PROBLEMS, getProblemsForConcept} from '../data/competitionProblems';
import {LEARNING_PATH} from '../data/learningPath';

describe('competitionProblems data & helper', () => {
  it('returns rising-difficulty verified problems for hall_deficiency_duality and minkowski_convex_body', () => {
    const hallProblems = getProblemsForConcept('hall_deficiency_duality');
    expect(hallProblems.map((p) => p.label)).toEqual(['Putnam 2012, B3', 'KöMaL 2023, A.848']);
    expect(hallProblems[0].difficultyOrder).toBeLessThan(hallProblems[1].difficultyOrder);

    const minkowskiProblems = getProblemsForConcept('minkowski_convex_body');
    expect(minkowskiProblems.map((p) => p.label)).toEqual(['KöMaL 2001, A.274']);
  });

  it('returns an empty list for concepts without verified problems or unknown ids (Red Pill)', () => {
    expect(getProblemsForConcept('kuratowski_obstructions')).toEqual([]);
    expect(getProblemsForConcept('nonexistent_concept_id')).toEqual([]);
  });

  it('keeps labels link-free, unique, strictly 3 hints, and tied to valid concepts (Red Pill)', () => {
    const validIds = new Set(LEARNING_PATH.map((step) => step.id));
    const seenIds = new Set<string>();
    const seenLabels = new Set<string>();
    const urlPattern = /https?:\/\/|www\./i;

    for (const problem of COMPETITION_PROBLEMS) {
      expect(validIds.has(problem.conceptId)).toBe(true);
      expect(seenIds.has(problem.id)).toBe(false);
      expect(seenLabels.has(problem.label)).toBe(false);
      seenIds.add(problem.id);
      seenLabels.add(problem.label);

      // Label contains only competition, year, and problem number (no links or parentheticals)
      expect(problem.label).not.toMatch(urlPattern);
      expect(problem.label).not.toMatch(/[()[\]]/);
      expect(problem.hints).toHaveLength(3);
      for (const hint of problem.hints) {
        expect(hint.trim().length).toBeGreaterThan(20);
        expect(hint).not.toMatch(urlPattern);
      }
      expect(problem.solutionSteps.length).toBeGreaterThanOrEqual(4);
      for (const step of problem.solutionSteps) {
        expect(step.trim().length).toBeGreaterThan(15);
        expect(step).not.toMatch(urlPattern);
      }
      expect(problem.statement).not.toMatch(urlPattern);
    }
  });
});

describe('CompetitionProblems component', () => {
  it('shows three hints one at a time, unlocks solution after hint 3, toggles/resets, and renders no links (Blue Pill)', async () => {
    const user = userEvent.setup();
    const problems = getProblemsForConcept('minkowski_convex_body');
    const {container} = render(<CompetitionProblems problems={problems} />);

    expect(screen.getByRole('heading', {name: 'KöMaL 2001, A.274'})).toBeInTheDocument();
    expect(container.querySelectorAll('a')).toHaveLength(0);

    // Initially no hints or solution shown
    expect(screen.queryByText(/Hint 1 of 3/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', {name: /Show solution/i})).not.toBeInTheDocument();

    // Reveal hint 1
    await user.click(screen.getByRole('button', {name: /Show hint 1/i}));
    expect(screen.getByText(/Hint 1 of 3/i)).toBeInTheDocument();
    expect(screen.queryByText(/Hint 2 of 3/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', {name: /Show solution/i})).not.toBeInTheDocument();

    // Reveal hint 2
    await user.click(screen.getByRole('button', {name: /Show hint 2/i}));
    expect(screen.getByText(/Hint 2 of 3/i)).toBeInTheDocument();
    expect(screen.queryByText(/Hint 3 of 3/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', {name: /Show solution/i})).not.toBeInTheDocument();

    // Reveal hint 3 -> unlocks Show solution button
    await user.click(screen.getByRole('button', {name: /Show hint 3/i}));
    expect(screen.getByText(/Hint 3 of 3/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', {name: /Show hint/i})).not.toBeInTheDocument();

    // Reveal and hide solution
    await user.click(screen.getByRole('button', {name: /Show solution/i}));
    const solutionSection = screen.getByRole('region', {name: /Solution for KöMaL 2001, A.274/i});
    expect(within(solutionSection).getByText(/Minkowski/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', {name: /Hide solution/i}));
    expect(screen.queryByRole('region', {name: /Solution for KöMaL 2001, A.274/i})).not.toBeInTheDocument();

    // Reset restores initial state
    await user.click(screen.getByRole('button', {name: /Reset/i}));
    expect(screen.queryByText(/Hint 1 of 3/i)).not.toBeInTheDocument();
    expect(screen.getByRole('button', {name: /Show hint 1/i})).toBeInTheDocument();
  });

  it('keeps hint progression independent across multiple problem cards on the same page', async () => {
    const user = userEvent.setup();
    const problems = getProblemsForConcept('hall_deficiency_duality');
    render(<CompetitionProblems problems={problems} />);

    const firstCard = screen.getByRole('heading', {name: 'Putnam 2012, B3'}).closest('article')!;
    const secondCard = screen.getByRole('heading', {name: 'KöMaL 2023, A.848'}).closest('article')!;

    await user.click(within(firstCard).getByRole('button', {name: /Show hint 1/i}));
    expect(within(firstCard).getByText(/Hint 1 of 3/i)).toBeInTheDocument();
    expect(within(secondCard).queryByText(/Hint 1 of 3/i)).not.toBeInTheDocument();
  });

  it('renders an explicit empty state when a concept has no verified problems (Red Pill)', () => {
    render(<CompetitionProblems problems={[]} />);
    expect(screen.getByRole('heading', {name: /No verified problems yet/i})).toBeInTheDocument();
  });
});
