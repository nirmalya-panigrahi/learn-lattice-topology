import {getPathMeta, LEARNING_PATH} from '../data/learningPath';
import {theoremGuides} from '../data/theoremGuides';
import type {
  LoadedCurriculum,
  NavGroupId,
  RawSectionRecord,
  SectionGroup,
  TheoremItem,
} from '../types/curriculum';

export const TOPO_JSON_PATH = 'assets/aistudio/inmo_-_gemini-code-1797943029077_cccc26cc.json';
export const LATTICE_JSON_PATH = 'assets/aistudio/inmo-lattice-gemini-code-1797942954992_f4c994e3.json';

interface ParsedSpecResult {
  sections: RawSectionRecord[];
  repaired: boolean;
  warning?: string;
}

function sectionIdToNavGroup(sectionId: string): NavGroupId {
  switch (sectionId) {
    case 'topological_embeddings':
      return 'topology';
    case 'matchings_and_orders':
      return 'matching';
    case 'measure_and_packing':
      return 'packing';
    case 'convexity_and_symmetry':
      return 'convexity';
    default:
      return 'geometry';
  }
}

function resolveAssetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath.replace(/^\//, '')}`;
}

export function repairTruncatedCurriculumJson(rawText: string): ParsedSpecResult {
  const trimmed = rawText.trim();
  if (!trimmed) {
    throw new Error('Curriculum JSON file is empty.');
  }

  try {
    const parsed = JSON.parse(trimmed) as {sections?: RawSectionRecord[]};
    if (!parsed || !Array.isArray(parsed.sections)) {
      throw new Error('Curriculum JSON is missing a valid sections array.');
    }
    return {sections: parsed.sections, repaired: false};
  } catch (originalError) {
    if (trimmed.includes('"Mixing up Gall')) {
      const completed = `${trimmed}ai's identities (alpha + tau = n, nu + beta = n) with Konig's bipartite equality nu = tau."]}]}}`;
      const fixed = completed.replace(
        '"Mixing up Gallai\'s identities (alpha + tau = n, nu + beta = n) with Konig\'s bipartite equality nu = tau."]}]}}',
        '"Mixing up Gallai\'s identities (alpha + tau = n, nu + beta = n) with Konig\'s bipartite equality nu = tau."]}]}]}',
      );
      try {
        const parsed = JSON.parse(fixed) as {sections?: RawSectionRecord[]};
        if (parsed && Array.isArray(parsed.sections)) {
          return {
            sections: parsed.sections,
            repaired: true,
            warning:
              'Recovered the final truncated line in the topology specification JSON (König–Gallai pitfall).',
          };
        }
      } catch {
        // Fall through to original error
      }
    }
    const message = originalError instanceof Error ? originalError.message : 'Invalid JSON syntax.';
    throw new Error(`Unable to parse curriculum specification: ${message}`);
  }
}

const PATH_ORDER_INDEX = new Map<string, number>(
  LEARNING_PATH.map((entry, idx) => [entry.id, idx]),
);

export async function loadCurriculum(
  fetchFn: typeof fetch = fetch,
): Promise<LoadedCurriculum> {
  const [topoRes, latticeRes] = await Promise.all([
    fetchFn(resolveAssetUrl(TOPO_JSON_PATH)),
    fetchFn(resolveAssetUrl(LATTICE_JSON_PATH)),
  ]);

  if (!topoRes.ok) {
    throw new Error(`Failed to load topology curriculum (HTTP ${topoRes.status}).`);
  }
  if (!latticeRes.ok) {
    throw new Error(`Failed to load lattice curriculum (HTTP ${latticeRes.status}).`);
  }

  const [topoText, latticeText] = await Promise.all([topoRes.text(), latticeRes.text()]);
  const topoParsed = repairTruncatedCurriculumJson(topoText);
  const latticeParsed = repairTruncatedCurriculumJson(latticeText);

  const recoveredWarnings: string[] = [];
  if (topoParsed.warning) recoveredWarnings.push(topoParsed.warning);
  if (latticeParsed.warning) recoveredWarnings.push(latticeParsed.warning);

  const allRawSections: Array<{section: RawSectionRecord; sourceFile: string; sourceLabel: string}> = [
    ...topoParsed.sections.map((section) => ({
      section,
      sourceFile: TOPO_JSON_PATH,
      sourceLabel: 'Topology & Matching',
    })),
    ...latticeParsed.sections.map((section) => ({
      section,
      sourceFile: LATTICE_JSON_PATH,
      sourceLabel: 'Lattice Geometry',
    })),
  ];

  const unsortedTheorems: TheoremItem[] = [];

  for (const entry of allRawSections) {
    const navGroup = sectionIdToNavGroup(entry.section.id);

    for (const raw of entry.section.theorems) {
      const guide = theoremGuides[raw.id];
      if (!guide) continue;
      const meta = getPathMeta(raw.id);
      const track: 'graphs' | 'lattices' =
        meta?.track ?? (navGroup === 'topology' || navGroup === 'matching' ? 'graphs' : 'lattices');

      unsortedTheorems.push({
        id: raw.id,
        index: 0,
        track,
        stageNumber: meta?.stageNumber ?? 1,
        stageTitle: meta?.stageTitle ?? guide.shortTitle,
        buildsOnId: meta?.buildsOnId,
        buildsOnLabel: meta?.buildsOnLabel,
        name: raw.name,
        shortTitle: guide.shortTitle,
        sectionId: entry.section.id,
        sectionTitle: entry.section.title,
        sourceFile: entry.sourceFile,
        navGroup,
        rawStatement: raw.statement,
        guide,
      });
    }
  }

  if (unsortedTheorems.length === 0) {
    throw new Error('No theorems matched the curriculum specifications.');
  }

  // Sort strictly by canonical progressive learning path
  const theorems = unsortedTheorems
    .sort((a, b) => (PATH_ORDER_INDEX.get(a.id) ?? 999) - (PATH_ORDER_INDEX.get(b.id) ?? 999))
    .map((item, idx) => ({...item, index: idx + 1}));

  // Group cleanly into the 2 progressive tracks for the side nav and index
  const graphTheorems = theorems.filter((t) => t.track === 'graphs');
  const latticeTheorems = theorems.filter((t) => t.track === 'lattices');

  const sections: SectionGroup[] = [];
  if (graphTheorems.length > 0) {
    sections.push({
      id: 'track_graphs_matching',
      title: 'Topology & Matching',
      navGroup: 'topology',
      sourceLabel: 'Track 01',
      theorems: graphTheorems,
    });
  }
  if (latticeTheorems.length > 0) {
    sections.push({
      id: 'track_lattice_geometry',
      title: 'Lattice Geometry',
      navGroup: 'geometry',
      sourceLabel: 'Track 02',
      theorems: latticeTheorems,
    });
  }

  return {sections, theorems, recoveredWarnings};
}
