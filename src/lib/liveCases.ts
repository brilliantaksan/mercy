import { getMockCase, type EntityMapNode, type LocalizedText, type MockCase } from '@/data/mockCases';

export type LiveCaseStatus = 'idle' | 'running' | 'ready' | 'failed';
export type LiveCaseSource = 'mock' | 'blaxel';
export type SponsorProvider = 'blaxel' | 'crustdata';
export type EnrichmentMode = 'live' | 'mock' | 'unavailable';

export interface LiveCaseMeta {
  caseId: string;
  status: LiveCaseStatus;
  source: LiveCaseSource;
  providerBadges: SponsorProvider[];
  lastRunId?: string;
  updatedAt: string;
  note?: string;
}

export interface LiveCaseBundle {
  caseData: MockCase;
  liveMeta: LiveCaseMeta;
}

export interface EntityEnrichment {
  provider: 'crustdata';
  entityId: string;
  query: string;
  mode: EnrichmentMode;
  companyName: string;
  companyDomain?: string;
  website?: string;
  description?: string;
  headcount?: string;
  location?: string;
  sourceUrl?: string;
  note?: string;
  updatedAt: string;
}

export function localizeText(en: string, ja: string): LocalizedText {
  return { en, ja };
}

export function createFallbackLiveCaseBundle(caseId: string): LiveCaseBundle | null {
  const caseData = getMockCase(caseId);
  if (!caseData) {
    return null;
  }

  return {
    caseData,
    liveMeta: {
      caseId,
      status: 'idle',
      source: 'mock',
      providerBadges: [],
      updatedAt: new Date(0).toISOString(),
      note: 'Prototype case loaded from local seeded data.',
    },
  };
}

export function isEnrichableNode(node: EntityMapNode | null | undefined): boolean {
  if (!node) {
    return false;
  }

  const typeValue = `${node.type.en} ${node.type.ja}`.toLowerCase();
  return /(vendor|provider|company|organization|業者|医療提供者|会社|組織)/.test(typeValue);
}
