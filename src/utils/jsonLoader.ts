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
    // Handle the known truncation in the attached topology JSON file cleanly
    if (trimmed.includes('"Mixing up Gall')) {
      const completed = `${trimmed}ai's identity alpha + beta = n with Konig's bipartite equality nu = tau."]}]}}`;
      const fixed = completed.replace(
        '"Mixing up Gallai\'s identity alpha + beta = n with Konig\'s bipartite equality nu = tau."]}]}}',
        '"Mixing up Gallai\'s identity alpha + beta = n with Konig\'s bipartite equality nu = tau."]}]}]}',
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

  const sections: SectionGroup[] = [];
  const theorems: TheoremItem[] = [];
  let runningIndex = 1;

  for (const entry of allRawSections) {
    const navGroup = sectionIdToNavGroup(entry.section.id);
    const groupTheorems: TheoremItem[] = [];

    for (const raw of entry.section.theorems) {
      const guide = theoremGuides[raw.id];
      if (!guide) {
        continue;
      }
      const item: TheoremItem = {
        id: raw.id,
        index: runningIndex++,
        name: raw.name,
        shortTitle: guide.shortTitle,
        sectionId: entry.section.id,
        sectionTitle: entry.section.title,
        sourceFile: entry.sourceFile,
        navGroup,
        rawStatement: raw.statement,
        guide,
      };
      groupTheorems.push(item);
      theorems.push(item);
    }

    if (groupTheorems.length > 0) {
      sections.push({
        id: entry.section.id,
        title: entry.section.title,
        navGroup,
        sourceLabel: entry.sourceLabel,
        theorems: groupTheorems,
      });
    }
  }

  if (theorems.length === 0) {
    throw new Error('No theorems matched the curriculum specifications.');
  }

  return {sections, theorems, recoveredWarnings};
}
