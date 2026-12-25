import {render, screen, waitFor, within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {afterEach, describe, expect, it, vi} from 'vitest';
import App from '../App';

const MOCK_TOPO = JSON.stringify({
  sections: [
    {
      id: 'topological_embeddings',
      title: 'Topological Graph Bounds & Embeddings',
      theorems: [
        {
          id: 'euler_genus_defect',
          name: 'Euler Characteristic & Genus Defect on Cellular Complexes',
          statement: 'V - E + F = 2 - 2g',
          key_invariants: [],
          imo_inmo_use_cases: [],
          common_pitfalls: [],
        },
      ],
    },
  ],
});

const MOCK_LATTICE = JSON.stringify({
  sections: [
    {
      id: 'visibility_farey_and_obstructions',
      title: 'Visibility, Farey Geometry, and Boundary Obstructions',
      theorems: [
        {
          id: 'pick_boundary_obstruction',
          name: 'Pick Boundary Obstruction & Reeve Counterexamples',
          statement: 'A = i + b/2 - 1',
          key_invariants: [],
          imo_inmo_use_cases: [],
          common_pitfalls: [],
        },
      ],
    },
  ],
});

describe('Lemma & Lattice Integration Flows', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    window.location.hash = '';
  });

  it('shows hero page with collapsible side nav, navigates concepts, collapses/reopens nav, and explores diagram steps', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => ({
        ok: true,
        status: 200,
        text: async () => (url.includes('lattice') ? MOCK_LATTICE : MOCK_TOPO),
      })),
    );
    window.scrollTo = vi.fn();

    render(<App />);

    // Hero landing shows the 2 areas and the basic terms glossary
    expect(await screen.findByRole('heading', {name: /^Topology & Matching$/i})).toBeInTheDocument();
    expect(screen.getByRole('heading', {name: /^Lattice Geometry$/i})).toBeInTheDocument();
    expect(screen.getByRole('heading', {name: /Before you start: basic terms/i})).toBeInTheDocument();
    expect(screen.getByText(/Vertex, edge, and face/i)).toBeInTheDocument();
    expect(document.querySelector('header > div')).toBeNull();

    // Collapse and reopen side nav
    await userEvent.click(screen.getByRole('button', {name: /Collapse navigation/i}));
    expect(screen.queryByRole('complementary', {name: /Side navigation/i})).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', {name: /Open navigation/i}));

    // Enter Track 01 from hero button
    await userEvent.click(screen.getByRole('button', {name: /Begin Track 01/i}));
    expect(await screen.findByText(/Euler Characteristic & Genus Defect/i)).toBeInTheDocument();
    expect(screen.getByText(/The idea in plain words/i)).toBeInTheDocument();
    expect(screen.getByText(/Reading the formula/i)).toBeInTheDocument();
    expect(screen.getByText(/Quick check: why/i)).toBeInTheDocument();

    // Interact with clickable diagram hotspot & step forward
    await userEvent.click(screen.getByRole('button', {name: /Inspect Orientable handle/i}));
    expect(screen.getByText(/Sphere baseline/i)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', {name: /^Next$/i}));
    expect(screen.getByText(/Cost of a handle/i)).toBeInTheDocument();

    // Switch explanation tab
    await userEvent.click(screen.getByRole('tab', {name: /Limits & Counterexamples/i}));
    expect(screen.getByText(/Minimal false alarm/i)).toBeInTheDocument();

    // Open Problems tab (shows explicit empty state for concepts without verified problems)
    await userEvent.click(screen.getByRole('tab', {name: /^Problems$/i}));
    expect(screen.getByRole('heading', {name: /No verified problems yet/i})).toBeInTheDocument();

    // Jump to Pick & Reeve via collapsible side nav
    const sideNav = screen.getByRole('complementary', {name: /Side navigation/i});
    await userEvent.click(within(sideNav).getByRole('button', {name: /Pick & Reeve/i}));
    expect(
      await screen.findByText(/Pick Boundary Obstruction & Reeve Counterexamples/i),
    ).toBeInTheDocument();

    // Toggle to 3D Reeve mode
    await userEvent.click(screen.getByRole('button', {name: /3D Reeve/i}));
    expect(screen.getByText(/No interior or extra face lattice points exist/i)).toBeInTheDocument();

    // Return to Hero landing via Overview button in side nav
    await userEvent.click(within(sideNav).getByRole('button', {name: /Overview/i}));
    expect(await screen.findByRole('heading', {name: /^Topology & Matching$/i})).toBeInTheDocument();
  });

  it('renders an explicit error state and allows retrying when curriculum loading fails', async () => {
    let calls = 0;
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        calls++;
        if (calls <= 2) {
          return {ok: false, status: 500, text: async () => ''};
        }
        return {
          ok: true,
          status: 200,
          text: async () => (url.includes('lattice') ? MOCK_LATTICE : MOCK_TOPO),
        };
      }),
    );

    render(<App />);

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', {name: /Retry loading/i}));
    await waitFor(() => {
      expect(screen.getByRole('heading', {name: /^Topology & Matching$/i})).toBeInTheDocument();
    });
  });
});
