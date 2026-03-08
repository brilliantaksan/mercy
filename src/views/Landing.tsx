'use client';

import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Compass,
  Cpu,
  FileSearch,
  Fingerprint,
  KeyRound,
  ShieldCheck,
  Sparkles,
  Waypoints,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { ThemeToggle } from '@/components/ThemeToggle';
import LandingGraph from '@/components/landing/LandingGraph';
import { SORTED_NODES } from '@/data/landingGraphData';
import { mockCases } from '@/data/mockCases';
import { cn } from '@/lib/utils';

interface LandingProps {
  onOpenPrototype: () => void;
  onOpenDemo: () => void;
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const sections = [
  { icon: Cpu, titleKey: 'landing.section1Title', bodyKey: 'landing.section1Body' },
  { icon: Fingerprint, titleKey: 'landing.section2Title', bodyKey: 'landing.section2Body' },
  { icon: KeyRound, titleKey: 'landing.section3Title', bodyKey: 'landing.section3Body' },
  { icon: ShieldCheck, titleKey: 'landing.section4Title', bodyKey: 'landing.section4Body' },
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isInView };
}

function useCountUp(target: number, duration = 2000, enabled = true) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let start: number | null = null;
    let raf = 0;

    const step = (timestamp: number) => {
      if (start === null) {
        start = timestamp;
        setCount(0);
      }
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * target));

      if (progress < 1) {
        raf = window.requestAnimationFrame(step);
      }
    };

    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [target, duration, enabled]);

  return enabled ? count : 0;
}

function RevealBlock({ children, className, delay = 0 }: RevealBlockProps) {
  const { ref, isInView } = useInView();

  return (
    <div
      ref={ref}
      data-visible={isInView ? 'true' : 'false'}
      className={cn('reveal-section', className)}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

export default function Landing({ onOpenPrototype, onOpenDemo }: LandingProps) {
  const { t } = useTranslation();
  const [visibleCount, setVisibleCount] = useState(0);
  const featuredCase = mockCases[0];
  const evidenceCount = useCountUp(featuredCase?.metrics.evidenceCount ?? 43, 1400);
  const entityCount = useCountUp(featuredCase?.metrics.entityCount ?? 18, 1650);
  const flagCount = useCountUp(featuredCase?.metrics.flagCount ?? 4, 1500);
  const timelineCount = useCountUp(featuredCase?.metrics.timelineCount ?? 12, 1800);

  useEffect(() => {
    let frame = 0;
    const interval = window.setInterval(() => {
      frame += 1;
      setVisibleCount((count) => (count < SORTED_NODES.length ? count + 1 : count));
      if (frame > SORTED_NODES.length) {
        window.clearInterval(interval);
      }
    }, 120);

    return () => window.clearInterval(interval);
  }, []);

  const metricCards = [
    { icon: FileSearch, label: t('workspace.evidenceCount'), value: evidenceCount, delay: 80 },
    { icon: Waypoints, label: t('workspace.entityCount'), value: entityCount, delay: 160 },
    { icon: ShieldCheck, label: t('workspace.flagCount'), value: flagCount, delay: 240 },
    { icon: Sparkles, label: t('workspace.timelineCount'), value: timelineCount, delay: 320 },
  ];

  const trustProofItems = [
    t('landing.trustProof1'),
    t('landing.trustProof2'),
    t('landing.trustProof3'),
    t('landing.trustProof4'),
  ];

  const trustBadges = [
    t('landing.trustBadge1'),
    t('landing.trustBadge2'),
    t('landing.trustBadge3'),
  ];

  const heroChips = [
    { label: t('landing.heroChip1'), className: 'hero-chip-a' },
    { label: t('landing.heroChip2'), className: 'hero-chip-b' },
    { label: t('landing.heroChip3'), className: 'hero-chip-c' },
  ];

  return (
    <div className="landing min-h-screen overflow-x-hidden">
      <div aria-hidden className="landing-ambient" />
      <div aria-hidden className="landing-grid-lines" />

      <div className="landing-shell mx-auto max-w-[1600px] px-5 py-6 sm:px-8 lg:px-10">
        <nav className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="block">
            <div>
              <div className="font-serif text-4xl tracking-tight text-[hsl(var(--foreground))]">mercy</div>
              <div className="text-xs uppercase tracking-[0.22em] text-[hsl(var(--muted-foreground))]">
                {t('landing.eyebrow')}
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="btn-organic-pill hidden border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.72)] px-4 py-2 text-sm text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))] sm:inline-flex">
              {t('nav.cases')}
            </Link>
            <Link href="/demo/narrative" className="btn-organic-pill hidden border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.72)] px-4 py-2 text-sm text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))] sm:inline-flex">
              {t('nav.demo')}
            </Link>
            <ThemeToggle className="btn-organic-pill border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.72)] px-4 py-2 text-sm text-[hsl(var(--foreground))]" showLabel={false} />
            <LanguageSwitcher className="btn-organic-pill border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.72)] px-4 py-2 text-sm text-[hsl(var(--foreground))]" />
          </div>
        </nav>

        <section className="landing-hero relative mt-10 overflow-hidden rounded-[40px] border border-[hsl(var(--border))] bg-[linear-gradient(180deg,hsl(var(--panel-2)),hsl(var(--panel)))] px-6 py-10 shadow-[0_40px_140px_hsl(var(--shadow))] sm:px-10 sm:py-14">
          <div className="hero-glow absolute inset-x-[18%] top-[-8%] h-[420px] rounded-full blur-3xl" />
          <div aria-hidden className="landing-ring landing-ring-a" />
          <div aria-hidden className="landing-ring landing-ring-b" />
          {heroChips.map(({ label, className }, index) => (
            <div
              key={label}
              className={cn('hero-chip animate-float hidden xl:flex', className)}
              style={{ animationDelay: `${index * 900}ms` }}
            >
              <span className="hero-chip-dot" />
              {label}
            </div>
          ))}

          <div className="relative grid gap-10 xl:grid-cols-[0.92fr_1.08fr] xl:items-center">
            <RevealBlock className="xl:pr-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-2 text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
                <Compass className="h-4 w-4" />
                {t('landing.eyebrow')}
              </div>
              <h1 className="mt-6 font-serif text-5xl leading-[0.95] tracking-[-0.04em] text-[hsl(var(--foreground))] sm:text-6xl lg:text-7xl">
                <span className="block">{t('landing.heroLine1')}</span>
                <span className="mt-2 block">{t('landing.heroLine2')}</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[hsl(var(--foreground-soft))] sm:text-lg">
                {t('landing.heroBody')}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenPrototype}
                  className="btn-organic inline-flex items-center gap-2 bg-[hsl(var(--primary))] px-6 py-3 text-sm font-medium text-white shadow-[0_20px_45px_hsl(var(--primary)/0.25)]"
                >
                  {t('landing.primaryCta')}
                  <ArrowRight className="h-4 w-4 animate-arrow-pulse" />
                </button>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="btn-organic-secondary border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-6 py-3 text-sm font-medium text-[hsl(var(--foreground))] transition-colors hover:border-[hsl(var(--primary))]"
                >
                  {t('landing.secondaryCta')}
                </button>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {metricCards.map(({ icon: Icon, label, value, delay }) => (
                  <div
                    key={label}
                    className="metric-card card-organic-elevated animate-float p-4"
                    style={{ animationDelay: `${delay}ms` }}
                  >
                    <div className="relative flex items-start justify-between gap-3">
                      <div>
                        <div className="text-3xl font-semibold tracking-[-0.05em] text-[hsl(var(--foreground))]">
                          {value}
                        </div>
                        <div className="mt-2 text-xs uppercase tracking-[0.2em] text-[hsl(var(--muted-foreground))]">
                          {label}
                        </div>
                      </div>
                      <div className="metric-card-icon step-icon-organic text-[hsl(var(--accent))]">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </RevealBlock>

            <RevealBlock delay={140}>
              <div className="graph-shell relative rounded-[32px] border border-[hsl(var(--border))] p-4">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,hsl(var(--accent)/0.65),transparent)]" />
                <div className="graph-hud graph-hud-a hidden xl:flex">
                  <span className="graph-hud-dot" />
                  {t('landing.heroChip1')}
                </div>
                <div className="graph-hud graph-hud-b hidden xl:flex">
                  <span className="graph-hud-dot" />
                  {t('landing.heroChip3')}
                </div>

                <div className="relative mb-3 flex items-center justify-between gap-4">
                  <div className="text-xs uppercase tracking-[0.22em] text-[hsl(var(--muted-foreground))]">Mercy Graph</div>
                  <div className="rounded-full border border-[hsl(var(--border))] px-3 py-1 text-xs text-[hsl(var(--accent))] animate-pulse-glow">
                    {t('landing.graphStatus')}
                  </div>
                </div>

                <div className="mb-4 grid gap-2 sm:grid-cols-3">
                  {trustBadges.map((item) => (
                    <div
                      key={item}
                      className="rounded-[18px] border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.84)] px-3 py-3 text-[11px] uppercase tracking-[0.18em] text-[hsl(var(--foreground-soft))] shadow-[0_14px_32px_hsl(var(--shadow))] backdrop-blur"
                    >
                      <div className="flex items-center gap-2">
                        <span className="hero-chip-dot" />
                        <span>{item}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <LandingGraph visibleCount={visibleCount} className="relative h-[360px] w-full sm:h-[460px]" />
              </div>
            </RevealBlock>
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <RevealBlock className="rounded-[32px] border border-[hsl(var(--border))] bg-[hsl(var(--panel))] p-8" delay={40}>
            <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
              {t('landing.trustEyebrow')}
            </div>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight tracking-[-0.03em] text-[hsl(var(--foreground))]">
              {t('landing.trustTitle')}
            </h2>
            <p className="mt-4 text-lg leading-8 text-[hsl(var(--foreground-soft))]">{t('landing.trustBody')}</p>

            <div className="proof-stack mt-8 space-y-4">
              {trustProofItems.map((item, index) => (
                <div key={item} className="proof-card card-organic border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-4 text-sm text-[hsl(var(--foreground))]">
                  <div className="flex items-start gap-4">
                    <div className="proof-index">{index + 1}</div>
                    <div className="pt-0.5">{item}</div>
                  </div>
                </div>
              ))}
            </div>
          </RevealBlock>

          <div>
            <RevealBlock delay={100}>
              <div className="mb-4 pl-1 text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
                {t('landing.sectionsTitle')}
              </div>
            </RevealBlock>

            <div className="grid gap-4 sm:grid-cols-2">
              {sections.map(({ icon: Icon, titleKey, bodyKey }, index) => (
                <RevealBlock
                  key={titleKey}
                  className="section-card rounded-[28px] border border-[hsl(var(--border))] bg-[linear-gradient(180deg,hsl(var(--card)),hsl(var(--card-2)))] p-6"
                  delay={140 + index * 90}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex rounded-2xl bg-[hsl(var(--primary)/0.16)] p-3 text-[hsl(var(--accent))] step-icon-organic">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="rounded-full border border-[hsl(var(--border))] px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[hsl(var(--muted-foreground))]">
                      {`0${index + 1}`}
                    </div>
                  </div>
                  <div className="mt-4 font-serif text-2xl text-[hsl(var(--foreground))]">{t(titleKey)}</div>
                  <div className="mt-3 text-sm leading-7 text-[hsl(var(--foreground-soft))]">{t(bodyKey)}</div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </section>

        <RevealBlock delay={120}>
          <section className="cta-panel mt-10 rounded-[36px] border border-[hsl(var(--border))] bg-[linear-gradient(180deg,hsl(var(--panel)),hsl(var(--card)))] px-8 py-10">
            <div className="relative max-w-4xl">
              <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">{t('landing.proofTitle')}</div>
              <h2 className="mt-4 font-serif text-4xl text-[hsl(var(--foreground))]">{t('landing.ctaTitle')}</h2>
              <p className="mt-4 max-w-3xl text-base leading-8 text-[hsl(var(--foreground-soft))]">{t('landing.ctaBody')}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {heroChips.map(({ label }, index) => (
                <div
                  key={label}
                  className="glow-pill animate-float text-[11px] uppercase tracking-[0.2em] text-[hsl(var(--foreground-soft))]"
                  style={{ animationDelay: `${index * 1100}ms` }}
                >
                  <span className="hero-chip-dot" />
                  {label}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenPrototype}
                className="btn-organic bg-[hsl(var(--primary))] px-6 py-3 text-sm font-medium text-white shadow-[0_20px_45px_hsl(var(--primary)/0.22)]"
              >
                {t('landing.ctaPrimary')}
              </button>
              <button
                type="button"
                onClick={onOpenDemo}
                className="btn-organic-secondary border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-6 py-3 text-sm font-medium text-[hsl(var(--foreground))]"
              >
                {t('landing.ctaSecondary')}
              </button>
            </div>
          </section>
        </RevealBlock>

        <footer className="pb-6 pt-8 text-center text-sm text-[hsl(var(--muted-foreground))]">
          {t('landing.footer')}
        </footer>
      </div>
    </div>
  );
}
