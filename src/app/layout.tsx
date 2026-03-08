import type { Metadata } from 'next';
import './globals.css';
import { AppProviders } from '@/components/app/AppProviders';

export const metadata: Metadata = {
  title: 'Mercy',
  description: 'Turn a tip and a folder of messy evidence into a complaint-ready fraud case file.',
};

const themeInitScript = `
(() => {
  try {
    const stored = window.localStorage.getItem('mercy-theme');
    const system = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    const theme = stored === 'light' || stored === 'dark' ? stored : system;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch {
    document.documentElement.dataset.theme = 'dark';
    document.documentElement.style.colorScheme = 'dark';
  }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
