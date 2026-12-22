import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Instrument_Serif } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ui/theme-provider';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';
import CommandPalette from '@/components/ui/command-palette';
import HoverSound from '@/components/ui/hover-sound';
import { SITE_URL } from '@/data/site';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-instrument',
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // color-scheme: Dark Reader leaves pages that declare both schemes alone
  other: {
    'color-scheme': 'light dark',
  },
  title: 'And-Dev — Andri A.W (Domoiki)',
  description:
    'Small, working tools: a Telegram ⇄ AI gateway, an attendance system, a focused workspace. Built and still in daily use.',
  keywords: ['Andri A.W', 'Domoiki', 'portfolio', 'developer', 'AI', 'Next.js', 'React'],
  openGraph: {
    title: 'And-Dev — Andri A.W',
    description: 'Small, working tools — built and still in daily use.',
    type: 'website',
    url: 'https://and-dev.local',
  },
};

/** runs before first paint: sets the theme class so there is no flash */
const themeBoot = `(function(){try{var s=localStorage.getItem('and-dev-theme')||'dark';var d=s==='system'?matchMedia('(prefers-color-scheme: dark)').matches:s==='dark';var r=document.documentElement;r.classList.add(d?'dark':'light');r.dataset.theme=d?'dark':'light';}catch(e){document.documentElement.classList.add('dark');document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* darkreader-lock: this site owns its theme; keep browser extensions
            from rewriting SVG strokes inline before React hydrates */}
        <meta name="darkreader-lock" />
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body className={`${inter.variable} ${jetbrains.variable} ${instrumentSerif.variable}`}>
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:bg-accent focus:text-accent-ink focus:text-sm"
          >
            Skip to content
          </a>
          <Navigation />
          <main id="main">{children}</main>
          <Footer />
          <CommandPalette />
          <HoverSound />
        </ThemeProvider>
      </body>
    </html>
  );
}