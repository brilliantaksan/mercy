'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  FileStack,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Waypoints,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { TrustArtifactsPanel } from '@/components/trust/TrustArtifactsPanel';
import { featuredCaseId, getMockCase, pickText, type Locale } from '@/data/mockCases';
import { buildTrustArtifacts, getTrustPanelCopy } from '@/lib/trustArtifacts';
import { cn } from '@/lib/utils';

const stepKeys = ['step1', 'step2', 'step3', 'step4'] as const;

export default function DemoIndex() {
  const { t, i18n } = useTranslation();
  const locale: Locale = i18n.language === 'ja' ? 'ja' : 'en';
  const [activeStep, setActiveStep] = useState(0);
  const caseData = getMockCase(featuredCaseId);

  const stepBodies = useMemo(
    () => [
      t('demo.step1Body'),
      t('demo.step2Body'),
      t('demo.step3Body'),
      t('demo.step4Body'),
    ],
    [t]
  );
  const trustCopy = useMemo(() => getTrustPanelCopy('demo'), []);

  if (!caseData) {
    return null;
  }

  const trustArtifacts = buildTrustArtifacts(caseData);
  const recommendedArtifactId = activeStep >= 3 ? 'key-release' : 'attestation';
  const activePacket = caseData.packet[Math.min(activeStep, Math.max(caseData.packet.length - 1, 0))];
  const activeTimeline = caseData.timeline[Math.min(activeStep, Math.max(caseData.timeline.length - 1, 0))];
  const stepThemes = [
    {
      icon: FileStack,
      eyebrow: { en: 'Evidence intake', ja: '証拠受付' },
      title: { en: 'A tip lands with noisy evidence attached.', ja: '通報と雑多な証拠が一緒に届く。' },
      body: {
        en: 'Mercy turns the first chaotic upload into a bounded case workspace with source references, sensitivity labels, and a visible chain of custody from minute one.',
        ja: 'Mercy は最初の混沌としたアップロードを、出所参照、機密区分、最初の時点から見えるチェーンオブカストディ付きの案件ワークスペースに変換します。',
      },
      accent: 'from-[hsl(var(--primary)/0.22)] via-[hsl(var(--accent)/0.14)] to-transparent',
      stats: [
        { label: { en: 'Files mounted', ja: '取込ファイル数' }, value: String(caseData.metrics.evidenceCount) },
        { label: { en: 'Sensitive rows', ja: '機微行数' }, value: '14' },
        { label: { en: 'Case scope', ja: '案件スコープ' }, value: 'Q2 2024' },
      ],
      cards: [
        {
          title: caseData.evidence[0]?.title ?? { en: 'Tip memo', ja: '通報メモ' },
          body: caseData.evidence[0]?.summary ?? { en: 'First report enters Mercy.', ja: '最初の通報が Mercy に入る。' },
        },
        {
          title: caseData.evidence[1]?.title ?? { en: 'Claims export', ja: '請求データ' },
          body: caseData.evidence[1]?.summary ?? { en: 'Claims data is structured.', ja: '請求データを構造化。' },
        },
      ],
    },
    {
      icon: Waypoints,
      eyebrow: { en: 'Relationship graph', ja: '関係グラフ' },
      title: { en: 'Entities and patterns snap into focus.', ja: 'エンティティとパターンが輪郭を持つ。' },
      body: {
        en: 'Mercy extracts people, vendors, patterns, and outputs into one working graph so the case theory is no longer buried inside folders and spreadsheets.',
        ja: 'Mercy は人物、業者、パターン、出力先を一つの作業グラフに抽出し、案件仮説をフォルダや表計算の中から引きずり出します。',
      },
      accent: 'from-[hsl(var(--accent)/0.18)] via-[hsl(var(--primary)/0.12)] to-transparent',
      stats: [
        { label: { en: 'Entities', ja: 'エンティティ' }, value: String(caseData.metrics.entityCount) },
        { label: { en: 'Graph links', ja: 'グラフ接続' }, value: String(caseData.graphEdges.length) },
        { label: { en: 'Working theory', ja: '作業仮説' }, value: 'Upcoding' },
      ],
      cards: [
        {
          title: caseData.graphNodes[2]?.label ?? { en: 'Vendor node', ja: '業者ノード' },
          body: caseData.graphNodes[2]?.excerpt ?? { en: 'Vendor relationship extracted.', ja: '業者関係を抽出。' },
        },
        {
          title: caseData.graphNodes[3]?.label ?? { en: 'Claims spike', ja: '請求急増' },
          body: caseData.graphNodes[3]?.excerpt ?? { en: 'Pattern identified across files.', ja: '複数資料を横断するパターンを特定。' },
        },
      ],
    },
    {
      icon: ShieldCheck,
      eyebrow: { en: 'Trust boundary', ja: '信頼境界' },
      title: { en: 'Analysis pauses until trust is proven.', ja: '信頼が証明されるまで分析を止める。' },
      body: {
        en: 'This is the security beat: Mercy checks the workload identity, validates attestation, and only then allows sensitive context and keys into the run.',
        ja: 'ここがセキュリティの山場です。Mercy はワークロードの身元を確認し、アテステーションを検証し、その後でのみ機密文脈と鍵を実行環境に渡します。',
      },
      accent: 'from-[hsl(var(--status-review-fg)/0.16)] via-[hsl(var(--primary)/0.1)] to-transparent',
      stats: [
        { label: { en: 'Review flags', ja: 'レビューフラグ' }, value: String(caseData.metrics.flagCount) },
        { label: { en: 'Attestation', ja: 'アテステーション' }, value: 'Verified' },
        { label: { en: 'Key release', ja: '鍵解放' }, value: 'Policy gated' },
      ],
      cards: [
        {
          title: caseData.reviewItems[0]?.title ?? { en: 'PHI review', ja: 'PHI レビュー' },
          body: caseData.reviewItems[0]?.decision ?? { en: 'Sensitive content held for review.', ja: '機密内容はレビュー待ち。' },
        },
        {
          title: caseData.redactions[0]?.file
            ? { en: caseData.redactions[0].file, ja: caseData.redactions[0].file }
            : { en: 'Redaction log', ja: '伏字ログ' },
          body: caseData.redactions[0]?.reason ?? { en: 'Sanitization rules applied.', ja: '伏字ルールを適用。' },
        },
      ],
    },
    {
      icon: Sparkles,
      eyebrow: { en: 'Complaint-ready output', ja: '申立て可能な出力' },
      title: { en: 'The case leaves Mercy as a packet, not a prompt.', ja: '案件はプロンプトではなくパケットとして出ていく。' },
      body: {
        en: 'The final handoff is a structured memo, timeline, exhibit set, and redaction log that a reviewer can inspect without redoing the entire investigation.',
        ja: '最終引き渡しは、レビュアーが調査をやり直さずに確認できる構造化メモ、タイムライン、証拠一式、伏字ログです。',
      },
      accent: 'from-[hsl(var(--status-ready-fg)/0.18)] via-[hsl(var(--primary)/0.14)] to-transparent',
      stats: [
        { label: { en: 'Timeline events', ja: 'タイムライン件数' }, value: String(caseData.metrics.timelineCount) },
        { label: { en: 'Packet items', ja: 'パケット項目' }, value: String(caseData.packet.length) },
        { label: { en: 'Status', ja: '状態' }, value: pickText(caseData.packetStatus, locale) },
      ],
      cards: [
        {
          title: activePacket?.title ?? { en: 'Packet memo', ja: '案件メモ' },
          body: activePacket?.summary ?? { en: 'Export packet generated.', ja: 'パケットを生成。' },
        },
        {
          title: activeTimeline?.title ?? { en: 'Timeline', ja: 'タイムライン' },
          body: activeTimeline?.detail ?? { en: 'Chronology assembled.', ja: '時系列を構築。' },
        },
      ],
    },
  ] as const;
  const activeTheme = stepThemes[activeStep];
  const ActiveIcon = activeTheme.icon;

  return (
    <div className="px-5 py-6 sm:px-8 lg:px-10">
      <div className="relative overflow-hidden rounded-[36px] border border-[hsl(var(--border))] bg-[hsl(var(--panel-2))] shadow-[0_30px_120px_hsl(var(--shadow))]">
        <div
          aria-hidden
          className={cn(
            'pointer-events-none absolute inset-x-0 top-0 h-[460px] bg-gradient-to-br opacity-90 blur-3xl',
            activeTheme.accent
          )}
        />

        <Link
          href="/dashboard"
          className="relative inline-flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))]"
        >
          <div className="px-6 pt-6 sm:px-8 lg:px-10">
            <span className="inline-flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              {t('dashboard.title')}
            </span>
          </div>
        </Link>

        <section className="relative overflow-hidden px-6 pb-8 pt-5 sm:px-8 lg:px-10 lg:pb-10">
          <div className="relative">
            <div className="text-xs uppercase tracking-[0.28em] text-[hsl(var(--muted-foreground))]">{t('demo.title')}</div>
            <div className="mt-5 grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
              <div>
                <h1 className="max-w-4xl font-serif text-5xl leading-[0.95] tracking-[-0.04em] text-[hsl(var(--foreground))] sm:text-6xl">
                  {t('demo.subtitle')}
                </h1>
                <p className="mt-5 max-w-3xl text-base leading-8 text-[hsl(var(--foreground-soft))]">
                  {pickText(caseData.summary, locale)}
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-4">
                  {stepKeys.map((stepKey, index) => {
                    const active = index === activeStep;
                    const complete = index < activeStep;
                    return (
                      <button
                        key={stepKey}
                        type="button"
                        onClick={() => setActiveStep(index)}
                        className={cn(
                          'rounded-[22px] border px-4 py-4 text-left transition-all',
                          active
                            ? 'border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.16)] shadow-[0_18px_50px_hsl(var(--shadow))]'
                            : 'border-[hsl(var(--border))] bg-[hsl(var(--card)/0.9)] hover:border-[hsl(var(--primary)/0.55)]'
                        )}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="text-[10px] uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
                            {complete ? 'Done' : `0${index + 1}`}
                          </div>
                          <div
                            className={cn(
                              'h-2.5 w-2.5 rounded-full',
                              active && 'bg-[hsl(var(--primary))]',
                              complete && 'bg-[hsl(var(--status-ready-fg))]',
                              !active && !complete && 'bg-[hsl(var(--border))]'
                            )}
                          />
                        </div>
                        <div className="mt-3 text-sm font-medium text-[hsl(var(--foreground))]">{t(`demo.${stepKey}`)}</div>
                        <div className="mt-2 text-sm leading-6 text-[hsl(var(--foreground-soft))]">{stepBodies[index]}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[30px] border border-[hsl(var(--border))] bg-[linear-gradient(180deg,hsl(var(--card)),hsl(var(--panel)))] p-6 shadow-[0_24px_70px_hsl(var(--shadow))]">
                <div className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card-2))] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[hsl(var(--muted-foreground))]">
                  <ActiveIcon className="h-4 w-4" />
                  {pickText(activeTheme.eyebrow, locale)}
                </div>
                <div className="mt-5 font-serif text-4xl leading-tight text-[hsl(var(--foreground))]">
                  {pickText(activeTheme.title, locale)}
                </div>
                <p className="mt-4 text-sm leading-7 text-[hsl(var(--foreground-soft))]">
                  {pickText(activeTheme.body, locale)}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {activeTheme.stats.map((item) => (
                    <div key={`${pickText(item.label, locale)}-${item.value}`} className="rounded-[20px] border border-[hsl(var(--border))] bg-[hsl(var(--card-2))] px-4 py-4">
                      <div className="text-[10px] uppercase tracking-[0.22em] text-[hsl(var(--muted-foreground))]">
                        {pickText(item.label, locale)}
                      </div>
                      <div className="mt-2 text-lg font-semibold text-[hsl(var(--foreground))]">{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[hsl(var(--border))] bg-[linear-gradient(180deg,hsl(var(--panel)),hsl(var(--panel-2)))] px-6 py-8 sm:px-8 lg:px-10">
          <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
            <div className="rounded-[30px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-[0_20px_60px_hsl(var(--shadow))]">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card-2))] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[hsl(var(--muted-foreground))]">
                  <PlayCircle className="h-4 w-4" />
                  {t(`demo.${stepKeys[activeStep]}`)}
                </div>
                <div className="text-[11px] uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
                  Project Nightingale
                </div>
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="rounded-[24px] border border-[hsl(var(--border))] bg-[linear-gradient(180deg,hsl(var(--panel)),hsl(var(--card)))] p-6">
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[hsl(var(--muted-foreground))]">
                    Narrative spotlight
                  </div>
                  <div className="mt-3 font-serif text-4xl leading-tight text-[hsl(var(--foreground))]">
                    {pickText(caseData.title, locale)}
                  </div>
                  <p className="mt-4 text-sm leading-7 text-[hsl(var(--foreground-soft))]">{stepBodies[activeStep]}</p>

                  <div className="mt-6 grid gap-3 md:grid-cols-2">
                    {activeTheme.cards.map((card) => (
                      <PreviewPanel
                        key={pickText(card.title, locale)}
                        title={pickText(card.title, locale)}
                        body={pickText(card.body, locale)}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <SignalCard
                    label="Packet artifact"
                    title={pickText(activePacket?.title ?? { en: 'Packet item', ja: 'パケット項目' }, locale)}
                    body={pickText(activePacket?.summary ?? { en: 'Structured output ready.', ja: '構造化出力の準備完了。' }, locale)}
                  />
                  <SignalCard
                    label="Timeline pulse"
                    title={pickText(activeTimeline?.title ?? { en: 'Timeline event', ja: 'タイムライン項目' }, locale)}
                    body={pickText(activeTimeline?.detail ?? { en: 'Chronology available.', ja: '時系列を確認可能。' }, locale)}
                  />
                  <SignalCard
                    label="Case thesis"
                    title={pickText(caseData.oneLiner, locale)}
                    body={pickText(caseData.tip, locale)}
                  />
                </div>
              </div>
            </div>

            <TrustArtifactsPanel
              key={recommendedArtifactId}
              artifacts={trustArtifacts}
              copy={trustCopy}
              locale={locale}
              defaultArtifactId={recommendedArtifactId}
              className="rounded-[30px] bg-[linear-gradient(180deg,hsl(var(--card)),hsl(var(--panel)))] shadow-[0_20px_60px_hsl(var(--shadow))]"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveStep((value) => Math.max(0, value - 1))}
              className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-5 py-3 text-sm text-[hsl(var(--foreground))]"
            >
              {t('demo.previous')}
            </button>
            <button
              type="button"
              onClick={() => setActiveStep((value) => Math.min(stepKeys.length - 1, value + 1))}
              className="inline-flex items-center gap-2 rounded-full bg-[hsl(var(--primary))] px-5 py-3 text-sm font-medium text-white"
            >
              {t('demo.next')}
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link href={`/cases/${featuredCaseId}`} className="rounded-full border border-[hsl(var(--border))] px-5 py-3 text-sm text-[hsl(var(--foreground))]">
              {t('demo.openWorkspace')}
            </Link>
            <Link href="/dashboard" className="rounded-full border border-[hsl(var(--border))] px-5 py-3 text-sm text-[hsl(var(--foreground))]">
              {t('demo.openDashboard')}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

function PreviewPanel({ title, body }: { title: string; body: string }) {
  return (
    <div className="min-w-0 rounded-[22px] border border-[hsl(var(--border))] bg-[hsl(var(--card-2))] p-5">
      <div className="text-[10px] uppercase tracking-[0.22em] text-[hsl(var(--muted-foreground))]">Highlighted artifact</div>
      <div className="mt-3 text-lg font-medium text-[hsl(var(--foreground))] [overflow-wrap:anywhere]">{title}</div>
      <div className="mt-3 text-sm leading-7 text-[hsl(var(--muted-foreground))] [overflow-wrap:anywhere]">{body}</div>
    </div>
  );
}

function SignalCard({ label, title, body }: { label: string; title: string; body: string }) {
  return (
    <div className="min-w-0 rounded-[22px] border border-[hsl(var(--border))] bg-[hsl(var(--panel))] p-5">
      <div className="text-[10px] uppercase tracking-[0.22em] text-[hsl(var(--muted-foreground))] [overflow-wrap:anywhere]">{label}</div>
      <div className="mt-3 text-lg font-medium leading-7 text-[hsl(var(--foreground))] [overflow-wrap:anywhere]">{title}</div>
      <div className="mt-3 text-sm leading-7 text-[hsl(var(--foreground-soft))] [overflow-wrap:anywhere]">{body}</div>
    </div>
  );
}
