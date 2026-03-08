'use client';

import '@/i18n';
import { ThemeProvider } from '@/components/app/ThemeProvider';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
