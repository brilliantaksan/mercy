import {
  createFallbackLiveCaseBundle,
  type EntityEnrichment,
  type LiveCaseBundle,
  type LiveCaseMeta,
} from '@/lib/liveCases';

type LiveCaseStore = Map<string, LiveCaseBundle>;
type EnrichmentStore = Map<string, EntityEnrichment>;

declare global {
  var __mercyLiveCaseStore: LiveCaseStore | undefined;
  var __mercyEnrichmentStore: EnrichmentStore | undefined;
}

function getLiveCaseStore(): LiveCaseStore {
  if (!globalThis.__mercyLiveCaseStore) {
    globalThis.__mercyLiveCaseStore = new Map<string, LiveCaseBundle>();
  }

  return globalThis.__mercyLiveCaseStore;
}

function getEnrichmentStore(): EnrichmentStore {
  if (!globalThis.__mercyEnrichmentStore) {
    globalThis.__mercyEnrichmentStore = new Map<string, EntityEnrichment>();
  }

  return globalThis.__mercyEnrichmentStore;
}

export function readLiveCaseBundle(caseId: string): LiveCaseBundle | null {
  return getLiveCaseStore().get(caseId) ?? createFallbackLiveCaseBundle(caseId);
}

export function writeLiveCaseBundle(bundle: LiveCaseBundle): LiveCaseBundle {
  getLiveCaseStore().set(bundle.caseData.id, bundle);
  return bundle;
}

export function patchLiveCaseMeta(caseId: string, patch: Partial<LiveCaseMeta>): LiveCaseBundle | null {
  const existing = readLiveCaseBundle(caseId);
  if (!existing) {
    return null;
  }

  const nextBundle: LiveCaseBundle = {
    ...existing,
    liveMeta: {
      ...existing.liveMeta,
      ...patch,
      updatedAt: patch.updatedAt ?? new Date().toISOString(),
    },
  };

  return writeLiveCaseBundle(nextBundle);
}

function enrichmentKey(caseId: string, entityId: string): string {
  return `${caseId}:${entityId}`;
}

export function readEntityEnrichment(caseId: string, entityId: string): EntityEnrichment | null {
  return getEnrichmentStore().get(enrichmentKey(caseId, entityId)) ?? null;
}

export function writeEntityEnrichment(caseId: string, enrichment: EntityEnrichment): EntityEnrichment {
  getEnrichmentStore().set(enrichmentKey(caseId, enrichment.entityId), enrichment);
  return enrichment;
}
