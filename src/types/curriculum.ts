export type NavGroupId = 'topology' | 'matching' | 'packing' | 'convexity' | 'geometry';

export interface TermExplanation {
  term: string;
  latex?: string;
  explanation: string;
}

export interface ProofStep {
  title: string;
  body: string;
}

export interface BoundaryLimit {
  label: string;
  detail: string;
}

export interface TheoremGuide {
  id: string;
  shortTitle: string;
  navGroup: NavGroupId;
  statementLatex: string;
  plainSummary: string;
  conceptBreakdown: TermExplanation[];
  proofSteps: ProofStep[];
  invariantsLatex: string[];
  limitsLatex: BoundaryLimit[];
  useCasesLatex: string[];
  pitfallsLatex: string[];
}

export interface RawTheoremRecord {
  id: string;
  name: string;
  statement: string;
  key_invariants: string[];
  imo_inmo_use_cases: string[];
  common_pitfalls: string[];
}

export interface RawSectionRecord {
  id: string;
  title: string;
  olympiad_role?: string;
  theorems: RawTheoremRecord[];
}

export interface TheoremItem {
  id: string;
  index: number;
  track: 'graphs' | 'lattices';
  stageNumber: number;
  stageTitle: string;
  buildsOnId?: string;
  buildsOnLabel?: string;
  name: string;
  shortTitle: string;
  sectionId: string;
  sectionTitle: string;
  sourceFile: string;
  navGroup: NavGroupId;
  rawStatement: string;
  guide: TheoremGuide;
}

export interface SectionGroup {
  id: string;
  title: string;
  navGroup: NavGroupId;
  sourceLabel: string;
  theorems: TheoremItem[];
}

export interface LoadedCurriculum {
  sections: SectionGroup[];
  theorems: TheoremItem[];
  recoveredWarnings: string[];
}
