'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Building2, Download, FileText, PlayCircle, ShieldCheck, Sparkles, Waypoints } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { TrustArtifactsPanel } from '@/components/trust/TrustArtifactsPanel';
import { getAdjacentCase, getMockCase, pickText, type Locale, type MockCase, type PacketItem } from '@/data/mockCases';
import { isEnrichableNode, type EntityEnrichment, type LiveCaseBundle, type LiveCaseMeta, type LiveCaseStatus } from '@/lib/liveCases';
import { buildTrustArtifacts, getTrustPanelCopy } from '@/lib/trustArtifacts';
import { cn } from '@/lib/utils';

type WorkspaceTab = 'overview' | 'evidence' | 'graph' | 'timeline' | 'packet';

export function ClientDetail({ clientId }: { clientId: string }) {
  const { t, i18n } = useTranslation();
  const locale: Locale = i18n.language === 'ja' ? 'ja' : 'en';
  const baseCase = getMockCase(clientId);
  const [liveBundle, setLiveBundle] = useState<LiveCaseBundle | null>(null);
  const [bundleError, setBundleError] = useState<string | null>(null);
  const [isBundleLoading, setIsBundleLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('overview');
  const [selectedNodeId, setSelectedNodeId] = useState(baseCase?.graphNodes[0]?.id ?? null);

  useEffect(() => {
    let isMounted = true;

    const loadBundle = async () => {
      try {
        const response = await fetch(`/api/live-cases/${clientId}`, { cache: 'no-store' });
        if (!response.ok) {
          throw new Error(`Unable to load live case state (${response.status}).`);
        }

        const payload = (await response.json()) as { bundle?: LiveCaseBundle };
        if (isMounted) {
          setLiveBundle(payload.bundle ?? null);
          setBundleError(null);
        }
      } catch (error) {
        if (isMounted) {
          const message = error instanceof Error ? error.message : t('live.loadError');
          setBundleError(message);
        }
      } finally {
        if (isMounted) {
          setIsBundleLoading(false);
        }
      }
    };

    void loadBundle();

    return () => {
      isMounted = false;
    };
  }, [clientId, t]);

  const caseData = liveBundle?.caseData ?? baseCase;
  const liveMeta = liveBundle?.liveMeta ?? {
    caseId: clientId,
    status: 'idle' as LiveCaseStatus,
    source: 'mock' as const,
    providerBadges: [],
    updatedAt: new Date(0).toISOString(),
    note: t('live.previewNote'),
  };
  const activeSelectedNodeId =
    caseData?.graphNodes.some((item) => item.id === selectedNodeId)
      ? selectedNodeId
      : caseData?.graphNodes[0]?.id ?? null;

  const selectedNode = useMemo(
    () => caseData?.graphNodes.find((item) => item.id === activeSelectedNodeId) ?? caseData?.graphNodes[0] ?? null,
    [activeSelectedNodeId, caseData]
  );

  if (!caseData) {
    return (
      <div className="px-6 py-10 sm:px-8">
        <div className="rounded-[28px] border border-[hsl(var(--border))] bg-[hsl(var(--panel))] p-8 text-sm text-[hsl(var(--muted-foreground))]">
          {t('workspace.noCase')}
        </div>
      </div>
    );
  }

  const nextCase = getAdjacentCase(caseData.id, 1);
  const previousCase = getAdjacentCase(caseData.id, -1);
  const statusLabel = t(`live.status.${liveMeta.status}`);

  const handleRunAnalysis = async () => {
    setIsProcessing(true);
    setBundleError(null);

    try {
      const response = await fetch(`/api/live-cases/${clientId}/process`, {
        method: 'POST',
      });
      const payload = (await response.json()) as { bundle?: LiveCaseBundle; error?: string };
      if (!response.ok || !payload.bundle) {
        throw new Error(payload.error ?? t('live.processError'));
      }

      setLiveBundle(payload.bundle);
    } catch (error) {
      const message = error instanceof Error ? error.message : t('live.processError');
      setBundleError(message);
    } finally {
      setIsProcessing(false);
    }
  };

  const tabs: Array<{ key: WorkspaceTab; label: string }> = [
    { key: 'overview', label: t('workspace.overview') },
    { key: 'evidence', label: t('workspace.evidence') },
    { key: 'graph', label: t('workspace.graph') },
    { key: 'timeline', label: t('workspace.timeline') },
    { key: 'packet', label: t('workspace.packet') },
  ];

  return (
    <div className="px-5 py-6 sm:px-8 lg:px-10">
      <div className="rounded-[32px] border border-[hsl(var(--border))] bg-[hsl(var(--panel-2))] p-6 shadow-[0_30px_120px_hsl(var(--shadow))]">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))]"
            >
              <ArrowLeft className="h-4 w-4" />
              {t('workspace.back')}
            </Link>
            <div className="mt-4 text-xs uppercase tracking-[0.28em] text-[hsl(var(--muted-foreground))]">
              {pickText(caseData.category, locale)}
            </div>
            <h1 className="mt-3 font-serif text-4xl tracking-tight text-[hsl(var(--foreground))]">{pickText(caseData.title, locale)}</h1>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-[hsl(var(--muted-foreground))]">
              {pickText(caseData.oneLiner, locale)}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <StatusBadge label={statusLabel} status={liveMeta.status} />
              {liveMeta.providerBadges.map((provider) => (
                <ProviderBadge key={provider} provider={provider} />
              ))}
              <div className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-1 text-xs text-[hsl(var(--muted-foreground))]">
                {liveMeta.source === 'blaxel' ? t('live.sourceBlaxel') : t('live.sourceMock')}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void handleRunAnalysis()}
              disabled={isProcessing}
              className="inline-flex items-center gap-2 rounded-full bg-[hsl(var(--primary))] px-5 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <PlayCircle className="h-4 w-4" />
              {isProcessing ? t('live.runningAction') : t('live.runAction')}
            </button>
            <Link
              href="/demo/narrative"
              className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-5 py-3 text-sm font-medium text-[hsl(var(--foreground))] transition-colors hover:border-[hsl(var(--primary))]"
            >
              {t('workspace.openDemo')}
            </Link>
            {previousCase && (
              <Link
                href={`/cases/${previousCase.id}`}
                className="rounded-full border border-[hsl(var(--border))] px-4 py-3 text-sm text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))]"
              >
                {previousCase.title.en}
              </Link>
            )}
            {nextCase && (
              <Link
                href={`/cases/${nextCase.id}`}
                className="rounded-full bg-[hsl(var(--primary))] px-4 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
              >
                {nextCase.title.en}
              </Link>
            )}
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-4">
          <MetricCard label={t('workspace.evidenceCount')} value={String(caseData.metrics.evidenceCount)} />
          <MetricCard label={t('workspace.entityCount')} value={String(caseData.metrics.entityCount)} />
          <MetricCard label={t('workspace.flagCount')} value={String(caseData.metrics.flagCount)} />
          <MetricCard label={t('workspace.timelineCount')} value={String(caseData.metrics.timelineCount)} />
        </div>

        <div className="mt-6 rounded-[24px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">{t('live.title')}</div>
              <div className="mt-2 text-sm leading-6 text-[hsl(var(--foreground))]">{t('live.description')}</div>
              <div className="mt-2 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
                {isBundleLoading ? t('live.loading') : liveMeta.note ?? t('live.previewNote')}
              </div>
              {bundleError ? (
                <div className="mt-2 text-sm text-[hsl(var(--status-failed-fg))]">{bundleError}</div>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-2">
              <ProviderBadge provider="blaxel" />
              <ProviderBadge provider="crustdata" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              'rounded-full border px-4 py-2 text-sm transition-colors',
              activeTab === tab.key
                ? 'border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.16)] text-[hsl(var(--foreground))]'
                : 'border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && <OverviewTab caseData={caseData} locale={locale} liveMeta={liveMeta} />}
      {activeTab === 'evidence' && <EvidenceTab caseData={caseData} locale={locale} />}
      {activeTab === 'graph' && (
        <GraphTab
          caseId={clientId}
          caseData={caseData}
          locale={locale}
          selectedNodeId={activeSelectedNodeId}
          onSelectNode={setSelectedNodeId}
          selectedNode={selectedNode}
        />
      )}
      {activeTab === 'timeline' && <TimelineTab caseData={caseData} locale={locale} />}
      {activeTab === 'packet' && <PacketTab caseData={caseData} locale={locale} />}
    </div>
  );
}

function OverviewTab({
  caseData,
  locale,
  liveMeta,
}: {
  caseData: MockCase;
  locale: Locale;
  liveMeta: LiveCaseMeta;
}) {
  const { t } = useTranslation();
  const trustArtifacts = buildTrustArtifacts(caseData, liveMeta);
  const trustCopy = getTrustPanelCopy('workspace');
  return (
    <div className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
      <section className="rounded-[28px] border border-[hsl(var(--border))] bg-[hsl(var(--panel))] p-6">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
          <Sparkles className="h-4 w-4" />
          {t('workspace.summary')}
        </div>
        <p className="mt-4 text-sm leading-7 text-[hsl(var(--foreground-soft))]">{pickText(caseData.summary, locale)}</p>

        <div className="mt-6 rounded-[24px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5">
          <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">{t('workspace.tip')}</div>
          <p className="mt-3 text-sm leading-7 text-[hsl(var(--foreground))]">{pickText(caseData.tip, locale)}</p>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <InfoList title={t('workspace.review')} items={caseData.reviewItems.map((item) => `${pickText(item.title, locale)} — ${pickText(item.decision, locale)}`)} />
          <InfoList title={t('workspace.openQuestions')} items={caseData.openQuestions.map((item) => pickText(item, locale))} />
        </div>
      </section>

      <section className="space-y-6">
        <TrustArtifactsPanel artifacts={trustArtifacts} copy={trustCopy} locale={locale} />

        <Panel title={t('workspace.activity')} icon={<FileText className="h-4 w-4" />}>
          <div className="space-y-3">
            {caseData.activity.map((item) => (
              <div key={item.id} className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-medium text-[hsl(var(--foreground))]">{pickText(item.label, locale)}</div>
                  <div className="text-xs text-[hsl(var(--muted-foreground))]">{item.time}</div>
                </div>
                <div className="mt-2 text-sm leading-6 text-[hsl(var(--muted-foreground))]">{pickText(item.detail, locale)}</div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title={t('workspace.redactions')} icon={<ShieldCheck className="h-4 w-4" />}>
          <div className="space-y-3">
            {caseData.redactions.map((item) => (
              <div key={item.id} className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4">
                <div className="text-sm font-medium text-[hsl(var(--foreground))]">{item.file}</div>
                <div className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">{pickText(item.reason, locale)}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.18em] text-[hsl(var(--accent))]">{pickText(item.status, locale)}</div>
              </div>
            ))}
          </div>
        </Panel>
      </section>
    </div>
  );
}

function EvidenceTab({ caseData, locale }: { caseData: MockCase; locale: Locale }) {
  const { t } = useTranslation();

  if (caseData.evidence.length === 0) {
    return <EmptyPanel message={pickText(caseData.phaseLabel, locale)} />;
  }

  return (
    <div className="mt-6 grid gap-4 xl:grid-cols-2">
      {caseData.evidence.map((item) => (
        <div key={item.id} className="rounded-[28px] border border-[hsl(var(--border))] bg-[hsl(var(--panel))] p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">{item.sourceRef}</div>
              <h3 className="mt-2 text-xl font-medium text-[hsl(var(--foreground))]">{pickText(item.title, locale)}</h3>
            </div>
            <div className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-1 text-xs text-[hsl(var(--accent))]">
              {pickText(item.status, locale)}
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-[hsl(var(--foreground-soft))]">{pickText(item.summary, locale)}</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <MiniMeta label={t('workspace.sourceType')} value={pickText(item.kind, locale)} />
            <MiniMeta label={t('workspace.sensitivity')} value={pickText(item.sensitivity, locale)} />
          </div>
        </div>
      ))}
    </div>
  );
}

function GraphTab({
  caseId,
  caseData,
  locale,
  selectedNodeId,
  onSelectNode,
  selectedNode,
}: {
  caseId: string;
  caseData: MockCase;
  locale: Locale;
  selectedNodeId: string | null;
  onSelectNode: (nodeId: string) => void;
  selectedNode: MockCase['graphNodes'][number] | null;
}) {
  const { t } = useTranslation();
  const [enrichment, setEnrichment] = useState<EntityEnrichment | null>(null);
  const [enrichmentError, setEnrichmentError] = useState<{ entityId: string; message: string } | null>(null);
  const [isEnriching, setIsEnriching] = useState(false);
  const canEnrich = isEnrichableNode(selectedNode);
  const activeEnrichment = enrichment?.entityId === selectedNode?.id ? enrichment : null;
  const activeEnrichmentError =
    enrichmentError && enrichmentError.entityId === selectedNode?.id
      ? enrichmentError.message
      : null;

  if (caseData.graphNodes.length === 0) {
    return <EmptyPanel message={pickText(caseData.phaseLabel, locale)} />;
  }

  const handleEnrich = async () => {
    if (!selectedNode) {
      return;
    }

    setIsEnriching(true);
    setEnrichmentError(null);

    try {
      const params = new URLSearchParams({ query: selectedNode.label.en });
      const response = await fetch(
        `/api/live-cases/${caseId}/entities/${selectedNode.id}/enrichment?${params.toString()}`,
        { cache: 'no-store' },
      );
      const payload = (await response.json()) as { enrichment?: EntityEnrichment; error?: string };
      if (!response.ok || !payload.enrichment) {
        throw new Error(payload.error ?? t('live.enrichmentError'));
      }

      setEnrichment(payload.enrichment);
    } catch (error) {
      const message = error instanceof Error ? error.message : t('live.enrichmentError');
      setEnrichmentError({ entityId: selectedNode.id, message });
    } finally {
      setIsEnriching(false);
    }
  };

  return (
    <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <section className="rounded-[28px] border border-[hsl(var(--border))] bg-[hsl(var(--panel))] p-6">
        <div className="text-sm text-[hsl(var(--muted-foreground))]">{t('workspace.graphHint')}</div>
        <svg viewBox="0 0 100 100" className="mt-6 h-[520px] w-full rounded-[24px] bg-[linear-gradient(180deg,hsl(var(--card)),hsl(var(--card-2)))]">
          {caseData.graphEdges.map((edge) => {
            const source = caseData.graphNodes.find((item) => item.id === edge.source);
            const target = caseData.graphNodes.find((item) => item.id === edge.target);

            if (!source || !target) {
              return null;
            }

            const midX = (source.x + target.x) / 2;
            const midY = (source.y + target.y) / 2;

            return (
              <g key={`${edge.source}-${edge.target}`}>
                <path
                  d={`M ${source.x} ${source.y} Q ${midX} ${Math.max(8, midY - 6)} ${target.x} ${target.y}`}
                  fill="none"
                  stroke="hsl(var(--edge))"
                  strokeWidth="0.6"
                  opacity="0.85"
                />
                <text x={midX} y={midY - 1} textAnchor="middle" fontSize="2.4" fill="hsl(var(--muted-foreground))">
                  {pickText(edge.label, locale)}
                </text>
              </g>
            );
          })}
          {caseData.graphNodes.map((node) => {
            const active = node.id === selectedNodeId;
            return (
              <g
                key={node.id}
                onClick={() => onSelectNode(node.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelectNode(node.id);
                  }
                }}
                className="cursor-pointer"
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={active ? 5.2 : 4.2}
                  fill={active ? 'hsl(var(--primary))' : 'hsl(var(--node))'}
                  stroke="hsl(var(--node-ring))"
                  strokeWidth="0.8"
                />
                <text x={node.x} y={node.y + 8} textAnchor="middle" fontSize="3.1" fill="hsl(var(--foreground))">
                  {pickText(node.label, locale)}
                </text>
              </g>
            );
          })}
        </svg>
      </section>

      <Panel title={t('workspace.selectedEntity')} icon={<Sparkles className="h-4 w-4" />}>
        {selectedNode ? (
          <>
            <div className="rounded-[24px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5">
              <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
                {pickText(selectedNode.type, locale)}
              </div>
              <h3 className="mt-3 font-serif text-2xl text-[hsl(var(--foreground))]">{pickText(selectedNode.label, locale)}</h3>
              <p className="mt-3 text-sm leading-7 text-[hsl(var(--foreground-soft))]">{pickText(selectedNode.excerpt, locale)}</p>
            </div>
            <div className="mt-4 rounded-[24px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5">
              <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
                {t('workspace.supportingEvidence')}
              </div>
              <div className="mt-3 space-y-2">
                {selectedNode.evidenceRefs.map((item) => (
                  <div key={item} className="rounded-2xl bg-[hsl(var(--card-2))] px-3 py-2 text-sm text-[hsl(var(--foreground))]">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 rounded-[24px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
                    {t('live.enrichmentTitle')}
                  </div>
                  <div className="mt-2 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
                    {canEnrich ? t('live.enrichmentHint') : t('live.enrichmentUnavailable')}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void handleEnrich()}
                  disabled={!canEnrich || isEnriching}
                  className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] px-4 py-2 text-sm text-[hsl(var(--foreground))] transition-colors hover:border-[hsl(var(--primary))] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Building2 className="h-4 w-4" />
                  {isEnriching ? t('live.enriching') : t('live.enrichAction')}
                </button>
              </div>

              {activeEnrichment ? (
                <div className="mt-4 rounded-[20px] border border-[hsl(var(--border))] bg-[hsl(var(--card-2))] p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <ProviderBadge provider="crustdata" />
                    <StatusBadge label={t(`live.enrichmentMode.${activeEnrichment.mode}`)} status="ready" />
                  </div>
                  <div className="mt-3 text-lg font-medium text-[hsl(var(--foreground))]">{activeEnrichment.companyName}</div>
                  {activeEnrichment.description ? (
                    <div className="mt-2 text-sm leading-6 text-[hsl(var(--foreground-soft))]">
                      {activeEnrichment.description}
                    </div>
                  ) : null}
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {activeEnrichment.companyDomain ? (
                      <MiniMeta label={t('live.companyDomain')} value={activeEnrichment.companyDomain} />
                    ) : null}
                    {activeEnrichment.headcount ? (
                      <MiniMeta label={t('live.headcount')} value={activeEnrichment.headcount} />
                    ) : null}
                    {activeEnrichment.location ? (
                      <MiniMeta label={t('live.location')} value={activeEnrichment.location} />
                    ) : null}
                    {activeEnrichment.website ? (
                      <MiniMeta label={t('live.website')} value={activeEnrichment.website} />
                    ) : null}
                  </div>
                  {activeEnrichment.note ? (
                    <div className="mt-4 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
                      {activeEnrichment.note}
                    </div>
                  ) : null}
                </div>
              ) : (
                <div className="mt-4 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
                  {activeEnrichmentError ?? t('live.enrichmentEmpty')}
                </div>
              )}
            </div>
          </>
        ) : null}
      </Panel>
    </div>
  );
}

function TimelineTab({ caseData, locale }: { caseData: MockCase; locale: Locale }) {
  if (caseData.timeline.length === 0) {
    return <EmptyPanel message={pickText(caseData.phaseLabel, locale)} />;
  }

  return (
    <div className="mt-6 rounded-[28px] border border-[hsl(var(--border))] bg-[hsl(var(--panel))] p-6">
      <div className="space-y-4">
        {caseData.timeline.map((item, index) => (
          <div key={item.id} className="grid gap-4 lg:grid-cols-[140px_24px_1fr]">
            <div className="text-sm text-[hsl(var(--muted-foreground))]">{item.date}</div>
            <div className="relative mx-auto h-full w-6">
              <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[hsl(var(--border))]" />
              <div className="absolute left-1/2 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-[hsl(var(--primary))]" />
            </div>
            <div className={cn('rounded-[24px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5', index === caseData.timeline.length - 1 && 'mb-2')}>
              <div className="text-lg font-medium text-[hsl(var(--foreground))]">{pickText(item.title, locale)}</div>
              <div className="mt-2 text-sm leading-7 text-[hsl(var(--foreground-soft))]">{pickText(item.detail, locale)}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.evidenceRefs.map((ref) => (
                  <span key={ref} className="rounded-full border border-[hsl(var(--border))] px-3 py-1 text-xs text-[hsl(var(--accent))]">
                    {ref}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PacketTab({ caseData, locale }: { caseData: MockCase; locale: Locale }) {
  const { t } = useTranslation();

  return (
    <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
      <section className="rounded-[28px] border border-[hsl(var(--border))] bg-[hsl(var(--panel))] p-6">
        <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">{t('workspace.packetIncludes')}</div>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {caseData.packet.map((item) => (
            <PacketCard key={item.id} item={item} locale={locale} />
          ))}
        </div>
      </section>

      <section className="rounded-[28px] border border-[hsl(var(--border))] bg-[linear-gradient(180deg,hsl(var(--primary)/0.16),transparent)] p-6">
        <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">{t('workspace.packetReady')}</div>
        <div className="mt-3 font-serif text-3xl text-[hsl(var(--foreground))]">{pickText(caseData.packetStatus, locale)}</div>
        <div className="mt-6 space-y-3">
          <DownloadButton
            label={t('workspace.downloadBrief')}
            filename={`${caseData.id}-brief.html`}
            body={renderPacketText(caseData, locale, 'brief')}
          />
          <DownloadButton
            label={t('workspace.downloadTimeline')}
            filename={`${caseData.id}-timeline.txt`}
            body={renderPacketText(caseData, locale, 'timeline')}
          />
          <DownloadButton
            label={t('workspace.downloadPacket')}
            filename={`${caseData.id}-packet.txt`}
            body={renderPacketText(caseData, locale, 'packet')}
          />
        </div>
      </section>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-5 py-4">
      <div className="text-[10px] uppercase tracking-[0.22em] text-[hsl(var(--muted-foreground))]">{label}</div>
      <div className="mt-2 text-2xl font-semibold text-[hsl(var(--foreground))]">{value}</div>
    </div>
  );
}

function StatusBadge({ label, status }: { label: string; status: LiveCaseStatus }) {
  return (
    <div
      className={cn(
        'rounded-full border px-3 py-1 text-xs font-medium',
        status === 'ready' && 'border-[hsl(var(--status-ready-border))] bg-[hsl(var(--status-ready-bg))] text-[hsl(var(--status-ready-fg))]',
        status === 'running' && 'border-[hsl(var(--status-running-border))] bg-[hsl(var(--status-running-bg))] text-[hsl(var(--status-running-fg))]',
        status === 'failed' && 'border-[hsl(var(--status-failed-border))] bg-[hsl(var(--status-failed-bg))] text-[hsl(var(--status-failed-fg))]',
        status === 'idle' && 'border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))]',
      )}
    >
      {label}
    </div>
  );
}

function ProviderBadge({ provider }: { provider: 'blaxel' | 'crustdata' }) {
  const label = provider === 'blaxel' ? 'Blaxel' : 'CrustData';
  const Icon = provider === 'blaxel' ? Waypoints : Sparkles;

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-1 text-xs text-[hsl(var(--foreground))]">
      <Icon className="h-3.5 w-3.5" />
      {label}
    </div>
  );
}

function Panel({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-[28px] border border-[hsl(var(--border))] bg-[hsl(var(--panel))] p-6">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
        {icon}
        {title}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-[24px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5">
      <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">{title}</div>
      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <div key={item} className="rounded-2xl bg-[hsl(var(--card-2))] px-4 py-3 text-sm leading-6 text-[hsl(var(--foreground))]">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function MiniMeta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-3">
      <div className="text-[10px] uppercase tracking-[0.2em] text-[hsl(var(--muted-foreground))]">{label}</div>
      <div className="mt-2 text-sm text-[hsl(var(--foreground))]">{value}</div>
    </div>
  );
}

function PacketCard({ item, locale }: { item: PacketItem; locale: Locale }) {
  return (
    <div className="rounded-[24px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5">
      <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">{item.artifact}</div>
      <div className="mt-3 text-lg font-medium text-[hsl(var(--foreground))]">{pickText(item.title, locale)}</div>
      <div className="mt-2 text-sm leading-7 text-[hsl(var(--foreground-soft))]">{pickText(item.summary, locale)}</div>
    </div>
  );
}

function DownloadButton({ label, filename, body }: { label: string; filename: string; body: string }) {
  const handleDownload = () => {
    const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="flex w-full items-center justify-between rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-3 text-left text-sm text-[hsl(var(--foreground))] transition-colors hover:border-[hsl(var(--primary))]"
    >
      <span>{label}</span>
      <Download className="h-4 w-4" />
    </button>
  );
}

function EmptyPanel({ message }: { message: string }) {
  return (
    <div className="mt-6 rounded-[28px] border border-dashed border-[hsl(var(--border))] bg-[hsl(var(--panel))] px-6 py-16 text-center text-sm text-[hsl(var(--muted-foreground))]">
      {message}
    </div>
  );
}

function renderPacketText(caseData: MockCase, locale: Locale, mode: 'brief' | 'timeline' | 'packet') {
  if (mode === 'brief') {
    return `# ${pickText(caseData.title, locale)}\n\n${pickText(caseData.summary, locale)}\n\nInitial tip:\n${pickText(caseData.tip, locale)}\n`;
  }

  if (mode === 'timeline') {
    return caseData.timeline
      .map((item) => `${item.date} — ${pickText(item.title, locale)}\n${pickText(item.detail, locale)}\nEvidence: ${item.evidenceRefs.join(', ')}`)
      .join('\n\n');
  }

  return [
    `${pickText(caseData.title, locale)}`,
    '',
    `Packet status: ${pickText(caseData.packetStatus, locale)}`,
    '',
    ...caseData.packet.map((item) => `- ${pickText(item.title, locale)} (${item.artifact})`),
  ].join('\n');
}
