'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight, ChevronRight, FolderOpenDot, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { featuredCaseId, mockCases, pickText, type MockCase } from '@/data/mockCases';
import { cn } from '@/lib/utils';

type Filter = 'all' | 'ready' | 'review' | 'draft';

function statusTone(status: MockCase['status']) {
  switch (status) {
    case 'ready':
      return 'border-[hsl(var(--status-ready-border))] bg-[hsl(var(--status-ready-bg))] text-[hsl(var(--status-ready-fg))]';
    case 'review':
      return 'border-[hsl(var(--status-review-border))] bg-[hsl(var(--status-review-bg))] text-[hsl(var(--status-review-fg))]';
    case 'draft':
      return 'border-[hsl(var(--status-draft-border))] bg-[hsl(var(--status-draft-bg))] text-[hsl(var(--status-draft-fg))]';
    default:
      return 'border-[hsl(var(--status-intake-border))] bg-[hsl(var(--status-intake-bg))] text-[hsl(var(--status-intake-fg))]';
  }
}

export function Dashboard() {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === 'ja' ? 'ja' : 'en';
  const [filter, setFilter] = useState<Filter>('all');

  const featuredCase = mockCases.find((item) => item.id === featuredCaseId) ?? mockCases[0];
  const filteredCases = useMemo(() => {
    if (filter === 'all') {
      return mockCases;
    }
    return mockCases.filter((item) => item.status === filter);
  }, [filter]);

  const filters: Array<{ key: Filter; label: string }> = [
    { key: 'all', label: t('dashboard.filtersAll') },
    { key: 'ready', label: t('dashboard.filtersReady') },
    { key: 'review', label: t('dashboard.filtersReview') },
    { key: 'draft', label: t('dashboard.filtersDraft') },
  ];

  return (
    <div className="px-5 py-6 sm:px-8 lg:px-10">
      <div className="rounded-[32px] border border-[hsl(var(--border))] bg-[hsl(var(--panel-2))] p-6 shadow-[0_30px_120px_hsl(var(--shadow))]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.28em] text-[hsl(var(--muted-foreground))]">
              Mercy
            </div>
            <h1 className="mt-3 font-serif text-4xl tracking-tight text-[hsl(var(--foreground))]">{t('dashboard.title')}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-[hsl(var(--muted-foreground))]">
              {t('dashboard.subtitle')}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href={`/cases/${featuredCase.id}`}
              className="rounded-full bg-[hsl(var(--primary))] px-5 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
            >
              {t('dashboard.openCase')}
            </Link>
            <Link
              href="/demo/narrative"
              className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-5 py-3 text-sm font-medium text-[hsl(var(--foreground))] transition-colors hover:border-[hsl(var(--primary))]"
            >
              {t('dashboard.openDemo')}
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[28px] border border-[hsl(var(--border))] bg-[linear-gradient(180deg,hsl(var(--card)),hsl(var(--card-2)))] p-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
              <Sparkles className="h-4 w-4" />
              {t('dashboard.featured')}
            </div>
            <h2 className="mt-4 font-serif text-3xl text-[hsl(var(--foreground))]">{t('dashboard.featuredTitle')}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[hsl(var(--muted-foreground))]">
              {t('dashboard.featuredBody')}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-4">
              <StatCard label={t('workspace.evidenceCount')} value={String(featuredCase.metrics.evidenceCount)} />
              <StatCard label={t('workspace.entityCount')} value={String(featuredCase.metrics.entityCount)} />
              <StatCard label={t('workspace.flagCount')} value={String(featuredCase.metrics.flagCount)} />
              <StatCard label={t('workspace.timelineCount')} value={String(featuredCase.metrics.timelineCount)} />
            </div>
          </div>

          <div className="rounded-[28px] border border-[hsl(var(--border))] bg-[linear-gradient(180deg,hsl(var(--primary)/0.2),transparent)] p-6">
            <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
              Prototype
            </div>
            <h3 className="mt-4 font-serif text-2xl text-[hsl(var(--foreground))]">{pickText(featuredCase.title, locale)}</h3>
            <p className="mt-3 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
              {pickText(featuredCase.oneLiner, locale)}
            </p>
            <div className="mt-6 space-y-3">
              <ActionLink href={`/cases/${featuredCase.id}`} label={t('dashboard.openCase')} />
              <ActionLink href="/demo/narrative" label={t('dashboard.openDemo')} />
              <ActionLink href="/cases/intake-template" label={t('dashboard.intakeTemplate')} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-[32px] border border-[hsl(var(--border))] bg-[hsl(var(--panel))] p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="font-serif text-3xl text-[hsl(var(--foreground))]">{t('dashboard.cardsTitle')}</h2>
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm transition-colors',
                  filter === item.key
                    ? 'border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.16)] text-[hsl(var(--foreground))]'
                    : 'border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]'
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {filteredCases.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-[hsl(var(--border))] px-6 py-16 text-center text-sm text-[hsl(var(--muted-foreground))]">
            {t('dashboard.empty')}
          </div>
        ) : (
          <div className="mt-8 grid gap-4 xl:grid-cols-2">
            {filteredCases.map((item) => (
              <Link
                key={item.id}
                href={`/cases/${item.id}`}
                className="group rounded-[28px] border border-[hsl(var(--border))] bg-[linear-gradient(180deg,hsl(var(--card)),hsl(var(--card-2)))] p-5 transition-transform hover:-translate-y-1"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
                      {pickText(item.category, locale)}
                    </div>
                    <h3 className="mt-2 font-serif text-2xl text-[hsl(var(--foreground))]">{pickText(item.title, locale)}</h3>
                  </div>
                  <div className={cn('rounded-full border px-3 py-1 text-xs', statusTone(item.status))}>
                    {t(`status.${item.status}`)}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
                  {pickText(item.summary, locale)}
                </p>

                <div className="mt-5 grid grid-cols-4 gap-3">
                  <StatCard label={t('workspace.evidenceCount')} value={String(item.metrics.evidenceCount)} compact />
                  <StatCard label={t('workspace.entityCount')} value={String(item.metrics.entityCount)} compact />
                  <StatCard label={t('workspace.flagCount')} value={String(item.metrics.flagCount)} compact />
                  <StatCard label={t('workspace.timelineCount')} value={String(item.metrics.timelineCount)} compact />
                </div>

                <div className="mt-5 flex items-center justify-between text-sm text-[hsl(var(--foreground))]">
                  <span className="inline-flex items-center gap-2">
                    <FolderOpenDot className="h-4 w-4" />
                    {pickText(item.phaseLabel, locale)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[hsl(var(--accent))]">
                    {t('dashboard.openCase')}
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, compact = false }: { label: string; value: string; compact?: boolean }) {
  return (
    <div className={cn('rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card-2))]', compact ? 'px-3 py-3' : 'px-4 py-4')}>
      <div className="text-[10px] uppercase tracking-[0.2em] text-[hsl(var(--muted-foreground))]">{label}</div>
      <div className={cn('mt-2 font-semibold text-[hsl(var(--foreground))]', compact ? 'text-lg' : 'text-2xl')}>{value}</div>
    </div>
  );
}

function ActionLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-3 text-sm text-[hsl(var(--foreground))] transition-colors hover:border-[hsl(var(--primary))]"
    >
      <span>{label}</span>
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}
