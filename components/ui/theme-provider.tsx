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

const STORAGE_KEY = 'agentfolio-theme';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // defaults match the boot script, so SSR renders the same as the first client paint
  const [theme, setThemeState] = useState<Theme>('dark');
  const [resolved, setResolved] = useState<'dark' | 'light'>('dark');

  // sync with whatever the boot script already decided (localStorage + OS)
  useEffect(() => {
    const saved = (localStorage.getItem(STORAGE_KEY) as Theme | null) ?? 'dark';
    const fromBoot = document.documentElement.dataset.theme as 'dark' | 'light' | undefined;
    setThemeState(saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'dark');
    setResolved(fromBoot === 'light' ? 'light' : 'dark');
  }, []);

  // persist only user-driven changes, not the initial sync with the boot script
  const synced = React.useRef(false);
  useEffect(() => {
    const next = applyTheme(theme);
    setResolved(next);
    if (!synced.current) {
      synced.current = true;
    } else {
      localStorage.setItem(STORAGE_KEY, theme);
    }
  }, [theme]);

  // follow the OS only while the setting is "system"
  useEffect(() => {
    if (theme !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setResolved(applyTheme('system'));
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [theme]);

  // always render children: content must exist in SSR, not only after hydration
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
