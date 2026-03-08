'use client';

import { useState } from 'react';
import { Download } from 'lucide-react';
import { pickText, type Locale } from '@/data/mockCases';
import { cn } from '@/lib/utils';
import {
  type TrustArtifact,
  type TrustArtifactTone,
  type TrustPanelCopy,
} from '@/lib/trustArtifacts';

interface TrustArtifactsPanelProps {
  artifacts: TrustArtifact[];
  copy: TrustPanelCopy;
  locale: Locale;
  className?: string;
  defaultArtifactId?: TrustArtifact['id'];
}

export function TrustArtifactsPanel({
  artifacts,
  copy,
  locale,
  className,
  defaultArtifactId,
}: TrustArtifactsPanelProps) {
  const [activeArtifactId, setActiveArtifactId] = useState<TrustArtifact['id']>(
    defaultArtifactId ?? artifacts[0]?.id ?? 'attestation'
  );

  const activeArtifact = artifacts.find((artifact) => artifact.id === activeArtifactId) ?? artifacts[0];

  if (!activeArtifact) {
    return null;
  }

  return (
    <section className={cn('rounded-[24px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5', className)}>
      <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
        {pickText(copy.eyebrow, locale)}
      </div>
      <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h3 className="font-serif text-2xl text-[hsl(var(--foreground))]">{pickText(copy.title, locale)}</h3>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-[hsl(var(--foreground-soft))]">
            {pickText(copy.body, locale)}
          </p>
        </div>
        <StatusPill tone={activeArtifact.tone} label={pickText(activeArtifact.status, locale)} />
      </div>

      <div className="mt-5 grid gap-3 lg:grid-cols-2">
        {artifacts.map((artifact) => {
          const active = artifact.id === activeArtifact.id;
          return (
            <button
              key={artifact.id}
              type="button"
              onClick={() => setActiveArtifactId(artifact.id)}
              className={cn(
                'rounded-[20px] border px-4 py-4 text-left transition-colors',
                active
                  ? 'border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.12)]'
                  : 'border-[hsl(var(--border))] bg-[hsl(var(--card-2))] hover:border-[hsl(var(--primary)/0.55)]'
              )}
            >
              <div className="text-[10px] uppercase tracking-[0.22em] text-[hsl(var(--muted-foreground))]">
                {pickText(artifact.eyebrow, locale)}
              </div>
              <div className="mt-2 text-base font-medium text-[hsl(var(--foreground))]">
                {pickText(artifact.tabLabel, locale)}
              </div>
              <div className="mt-2 text-sm leading-6 text-[hsl(var(--foreground-soft))]">
                {pickText(artifact.summary, locale)}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 rounded-[22px] border border-[hsl(var(--border))] bg-[hsl(var(--panel))] p-5">
        <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
          {pickText(copy.detailLabel, locale)}
        </div>
        <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-[hsl(var(--accent))]">
              {pickText(activeArtifact.eyebrow, locale)}
            </div>
            <div className="mt-2 font-serif text-2xl text-[hsl(var(--foreground))]">
              {pickText(activeArtifact.title, locale)}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => downloadArtifact(activeArtifact, locale)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-2 text-sm text-[hsl(var(--foreground))] transition-all duration-200 hover:-translate-y-0.5 hover:border-[hsl(var(--primary))] hover:bg-[hsl(var(--card-2))] hover:shadow-[0_12px_30px_hsl(var(--shadow))]"
            >
              <Download className="h-4 w-4" />
              {activeArtifact.id === 'attestation'
                ? locale === 'ja'
                  ? '証明書をダウンロード'
                  : 'Download certificate'
                : locale === 'ja'
                  ? '鍵解放ログをダウンロード'
                  : 'Download key release log'}
            </button>
            <StatusPill tone={activeArtifact.tone} label={pickText(activeArtifact.status, locale)} />
          </div>
        </div>
        <p className="mt-3 text-sm leading-7 text-[hsl(var(--foreground-soft))]">
          {pickText(activeArtifact.detail, locale)}
        </p>

        {activeArtifact.id === 'attestation' ? (
          <div className="mt-5 rounded-[22px] border border-[hsl(var(--status-ready-border))] bg-[linear-gradient(135deg,hsl(var(--status-ready-bg)),hsl(var(--card)))] p-5 shadow-[0_18px_44px_hsl(var(--shadow))]">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.24em] text-[hsl(var(--status-ready-fg))]">
                  {locale === 'ja' ? '結果' : 'Results'}
                </div>
                <div className="mt-2 font-serif text-3xl text-[hsl(var(--foreground))]">
                  {locale === 'ja' ? '暗号学的に安全' : 'Cryptographically secure'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => downloadArtifact(activeArtifact, locale)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[hsl(var(--status-ready-border))] bg-[hsl(var(--card)/0.84)] px-4 py-2 text-sm text-[hsl(var(--foreground))] transition-all duration-200 hover:-translate-y-0.5 hover:border-[hsl(var(--primary))] hover:bg-[hsl(var(--card))] hover:shadow-[0_12px_30px_hsl(var(--shadow))]"
              >
                <Download className="h-4 w-4" />
                {locale === 'ja' ? '証明書をダウンロード' : 'Download certificate'}
              </button>
            </div>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {activeArtifact.fields.slice(0, 3).map((field) => (
                <div
                  key={`${artifactKey(activeArtifact.id, pickText(field.label, locale))}-result`}
                  className="rounded-[18px] border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.78)] px-4 py-3"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[hsl(var(--muted-foreground))]">
                    {pickText(field.label, locale)}
                  </div>
                  <div className="mt-2 break-all font-mono text-[13px] text-[hsl(var(--foreground))]">
                    {pickText(field.value, locale)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {activeArtifact.fields.map((field) => (
            <div key={`${artifactKey(activeArtifact.id, pickText(field.label, locale))}`} className="rounded-[18px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-3">
              <div className="text-[10px] uppercase tracking-[0.2em] text-[hsl(var(--muted-foreground))]">
                {pickText(field.label, locale)}
              </div>
              <div
                className={cn(
                  'mt-2 text-sm text-[hsl(var(--foreground))]',
                  field.monospace && 'break-all font-mono text-[13px]'
                )}
              >
                {pickText(field.value, locale)}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-[20px] border border-[hsl(var(--border))] bg-[hsl(var(--card-2))] p-4">
          <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
            {pickText(copy.checksLabel, locale)}
          </div>
          <div className="mt-3 space-y-3">
            {activeArtifact.checks.map((item) => (
              <div key={artifactKey(activeArtifact.id, pickText(item, locale))} className="flex items-start gap-3">
                <div className="mt-1.5 h-2 w-2 rounded-full bg-[hsl(var(--primary))]" />
                <div className="text-sm leading-6 text-[hsl(var(--foreground-soft))]">
                  {pickText(item, locale)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function artifactKey(prefix: string, value: string) {
  return `${prefix}:${value}`;
}

function downloadArtifact(artifact: TrustArtifact, locale: Locale) {
  const body = [
    artifact.id === 'attestation'
      ? locale === 'ja'
        ? 'Mercy アテステーション証明書'
        : 'Mercy Attestation Certificate'
      : locale === 'ja'
        ? 'Mercy 鍵解放ログ'
        : 'Mercy Key Release Log',
    '',
    `${locale === 'ja' ? '結果' : 'Results'}: ${
      artifact.id === 'attestation'
        ? locale === 'ja'
          ? '暗号学的に安全'
          : 'Cryptographically secure'
        : pickText(artifact.status, locale)
    }`,
    '',
    ...artifact.fields.map((field) => `${pickText(field.label, locale)}: ${pickText(field.value, locale)}`),
    '',
    `${locale === 'ja' ? '詳細' : 'Detail'}: ${pickText(artifact.detail, locale)}`,
  ].join('\n');

  const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download =
    artifact.id === 'attestation'
      ? 'mercy-attestation-certificate.txt'
      : 'mercy-key-release-log.txt';
  link.click();
  URL.revokeObjectURL(url);
}

function StatusPill({ tone, label }: { tone: TrustArtifactTone; label: string }) {
  return (
    <div
      className={cn(
        'inline-flex rounded-full border px-3 py-1 text-xs font-medium',
        tone === 'success' && 'border-[hsl(var(--status-ready-border))] bg-[hsl(var(--status-ready-bg))] text-[hsl(var(--status-ready-fg))]',
        tone === 'warning' && 'border-[hsl(var(--status-review-border))] bg-[hsl(var(--status-review-bg))] text-[hsl(var(--status-review-fg))]',
        tone === 'danger' && 'border-[hsl(var(--status-failed-border))] bg-[hsl(var(--status-failed-bg))] text-[hsl(var(--status-failed-fg))]',
        tone === 'muted' && 'border-[hsl(var(--border))] bg-[hsl(var(--card-2))] text-[hsl(var(--muted-foreground))]'
      )}
    >
      {label}
    </div>
  );
}
