'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';

export type Theme = 'dark' | 'light' | 'system';

interface ThemeContextType {
  theme: Theme;
  resolved: 'dark' | 'light';
  setTheme: (t: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/** applied on the <html> before paint, so there is never a flash of the wrong theme */
export function applyTheme(theme: Theme): 'dark' | 'light' {
  const resolved: 'dark' | 'light' =
    theme === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : theme;

  const root = document.documentElement;
  root.classList.remove('dark', 'light');
  root.classList.add(resolved);
  root.dataset.theme = resolved;
  return resolved;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark');
  const [resolved, setResolved] = useState<'dark' | 'light'>('dark');
  const [mounted, setMounted] = useState(false);

  // read whatever the boot script already decided
  useEffect(() => {
    const root = document.documentElement;
    const saved = (localStorage.getItem('agentfolio-theme') as Theme | null) ?? 'dark';
    const active = (root.dataset.theme as 'dark' | 'light') ?? (saved === 'light' ? 'light' : 'dark');
    setThemeState(saved);
    setResolved(active);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const next = applyTheme(theme);
    setResolved(next);
    localStorage.setItem('agentfolio-theme', theme);
  }, [theme, mounted]);

  // follow the OS only while the setting is "system"
  useEffect(() => {
    if (!mounted) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (theme === 'system') {
        setResolved(applyTheme('system'));
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [theme, mounted]);

  if (!mounted) {
    return <div className="min-h-screen bg-canvas text-ink" />;
  }

  return (
    <ThemeContext.Provider value={{ theme, resolved, setTheme: setThemeState }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme requires ThemeProvider');
  return ctx;
}