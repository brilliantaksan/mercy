'use client';

import { MoonStar, SunMedium } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/components/app/ThemeProvider';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export function ThemeToggle({ className, showLabel = true }: ThemeToggleProps) {
  const { mounted, theme, toggleTheme } = useTheme();
  const { t } = useTranslation();

  const activeTheme = mounted ? theme : 'dark';
  const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';
  const Icon = activeTheme === 'dark' ? MoonStar : SunMedium;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={t(nextTheme === 'light' ? 'theme.switchToLight' : 'theme.switchToDark')}
      aria-label={t(nextTheme === 'light' ? 'theme.switchToLight' : 'theme.switchToDark')}
      className={cn('inline-flex items-center gap-2', className)}
    >
      <Icon className="h-4 w-4" />
      {showLabel ? <span>{t(`theme.${activeTheme}`)}</span> : null}
    </button>
  );
}
