import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {describe, expect, it} from 'vitest';
import {
  InteractiveConceptDiagram,
  type DiagramHotspot,
} from '../components/InteractiveConceptDiagram';

const HOTSPOTS: DiagramHotspot[] = [
  {
    id: 'alpha',
    x: 100,
    y: 100,
    label: 'First part $a$',
    symbolLatex: 'a',
    tone: 'blue',
    summaryLatex: 'Summary for $a$.',
    steps: [
      {title: 'Step A1', bodyLatex: 'Explanation $a = 1$.'},
      {title: 'Step A2', bodyLatex: 'Explanation $a = 2$.'},
    ],
  },
  {
    id: 'beta',
    x: 240,
    y: 100,
    label: 'Second part $b$',
    symbolLatex: 'b',
    tone: 'emerald',
    summaryLatex: 'Summary for $b$.',
    steps: [{title: 'Step B1', bodyLatex: 'Explanation $b = 3$.'}],
  },
];

describe('InteractiveConceptDiagram', () => {
  it('switches sub-topics via SVG hotspot click, keyboard Enter, and steps cleanly', async () => {
    render(
      <InteractiveConceptDiagram
        ariaLabel="Sample math diagram"
        backdrop={<line x1="100" y1="100" x2="240" y2="100" stroke="#ccc" />}
        hotspots={HOTSPOTS}
      />,
    );

    expect(screen.getByText('Step A1')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', {name: /^Next$/i}));
    expect(screen.getByText('Step A2')).toBeInTheDocument();

    const betaHotspot = screen.getByRole('button', {name: /Inspect Second part/i});
    betaHotspot.focus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByText('Step B1')).toBeInTheDocument();
  });

  it('renders nothing safely when given an empty hotspots array', () => {
    const {container} = render(
      <InteractiveConceptDiagram ariaLabel="Empty diagram" backdrop={null} hotspots={[]} />,
    );
    expect(container.firstChild).toBeNull();
  });
});
