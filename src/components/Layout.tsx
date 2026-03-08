'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FolderKanban, Home, PanelLeftClose, PanelLeftOpen, PlayCircle } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { mockCases } from '@/data/mockCases';
import { cn } from '@/lib/utils';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { ThemeToggle } from '@/components/ThemeToggle';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const pathname = usePathname();
  const { t } = useTranslation();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const links = [
    { href: '/', label: t('nav.home'), icon: Home },
    { href: '/dashboard', label: t('nav.cases'), icon: FolderKanban },
    { href: '/demo/narrative', label: t('nav.demo'), icon: PlayCircle },
  ];

  return (
    <div className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      <ThemeToggle className="theme-fab lg:hidden" showLabel={false} />
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside
          className={cn(
            'hidden shrink-0 border-r border-[hsl(var(--border))] bg-[hsl(var(--panel))] py-6 transition-[width,padding] duration-200 lg:flex lg:flex-col',
            isSidebarCollapsed ? 'w-24 px-3' : 'w-72 px-5'
          )}
        >
          <div className={cn('flex items-start', isSidebarCollapsed ? 'justify-center' : 'justify-between gap-3')}>
            <Link
              href="/"
              className={cn(
                'min-w-0',
                isSidebarCollapsed ? 'flex h-12 w-12 items-center justify-center rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]' : 'block'
              )}
              aria-label="Mercy home"
            >
              {isSidebarCollapsed ? (
                <div className="font-serif text-2xl leading-none tracking-tight">m</div>
              ) : (
                <div>
                  <div className="font-serif text-3xl leading-none tracking-tight">mercy</div>
                  <div className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">{t('nav.prototype')}</div>
                </div>
              )}
            </Link>

            {!isSidebarCollapsed ? (
              <button
                type="button"
                onClick={() => setIsSidebarCollapsed(true)}
                className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-2 text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))]"
                aria-label="Collapse sidebar"
              >
                <PanelLeftClose className="h-4 w-4" />
              </button>
            ) : null}
          </div>

          {isSidebarCollapsed ? (
            <button
              type="button"
              onClick={() => setIsSidebarCollapsed(false)}
              className="mt-6 inline-flex items-center justify-center rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-3 text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))]"
              aria-label="Expand sidebar"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          ) : null}

          <nav className={cn('space-y-2', isSidebarCollapsed ? 'mt-6' : 'mt-8')}>
            {links.map(({ href, label, icon: Icon }) => {
              const active = pathname === href || (href !== '/' && pathname.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'flex rounded-2xl px-4 py-3 text-sm transition-colors',
                    isSidebarCollapsed ? 'justify-center' : 'items-center gap-3',
                    active
                      ? 'bg-[hsl(var(--primary)/0.16)] text-[hsl(var(--foreground))]'
                      : 'text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--primary)/0.08)] hover:text-[hsl(var(--foreground))]'
                  )}
                  aria-label={label}
                  title={isSidebarCollapsed ? label : undefined}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!isSidebarCollapsed ? label : null}
                </Link>
              );
            })}
          </nav>

          {!isSidebarCollapsed ? (
            <div className="mt-8 rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4">
              <div className="text-xs uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
                {t('dashboard.cardsTitle')}
              </div>
              <div className="mt-4 space-y-2">
                {mockCases.map((item) => (
                  <Link
                    key={item.id}
                    href={`/cases/${item.id}`}
                    className={cn(
                      'block rounded-2xl border px-3 py-3 transition-colors',
                      pathname === `/cases/${item.id}`
                        ? 'border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.12)]'
                        : 'border-[hsl(var(--border))] bg-[hsl(var(--card-2))] hover:border-[hsl(var(--primary)/0.55)]'
                    )}
                  >
                    <div className="text-sm font-medium text-[hsl(var(--foreground))]">{item.title.en}</div>
                    <div className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">{item.category.en}</div>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          <div className={cn('mt-auto', isSidebarCollapsed ? 'space-y-2' : 'space-y-3')}>
            {!isSidebarCollapsed ? (
              <>
                <div className="flex items-center justify-between rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-3">
                  <div>
                    <div className="text-xs text-[hsl(var(--muted-foreground))]">{t('nav.language')}</div>
                    <div className="text-sm text-[hsl(var(--foreground))]">EN / JP</div>
                  </div>
                  <LanguageSwitcher className="rounded-full border border-[hsl(var(--border))] px-3 py-1.5 text-xs font-medium text-[hsl(var(--foreground))]" />
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-3">
                  <div>
                    <div className="text-xs text-[hsl(var(--muted-foreground))]">{t('theme.label')}</div>
                    <div className="text-sm text-[hsl(var(--foreground-soft))]">{t('theme.caption')}</div>
                  </div>
                  <ThemeToggle className="rounded-full border border-[hsl(var(--border))] px-3 py-1.5 text-xs font-medium text-[hsl(var(--foreground))]" />
                </div>
              </>
            ) : (
              <>
                <div className="flex justify-center rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-2 py-3">
                  <LanguageSwitcher className="rounded-full border border-[hsl(var(--border))] px-3 py-1.5 text-xs font-medium text-[hsl(var(--foreground))]" />
                </div>
                <div className="flex justify-center rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-2 py-3">
                  <ThemeToggle className="rounded-full border border-[hsl(var(--border))] px-3 py-1.5 text-xs font-medium text-[hsl(var(--foreground))]" showLabel={false} />
                </div>
              </>
            )}
          </div>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
