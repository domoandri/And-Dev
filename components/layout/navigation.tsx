'use client';
import React, { useEffect, useState } from 'react';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import Link from 'next/link';
import { useTheme } from '../ui/theme-provider';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('');
  const { theme, resolved, setTheme } = useTheme();

  const next = resolved === 'dark' ? 'light' : 'dark';

  // scroll-spy: highlight the section currently crossing the viewport middle
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const openPalette = () =>
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }));

  const ThemeIcon = resolved === 'dark' ? Sun : Moon;

  return (
    <header className="glass sticky top-0 z-50 border-x-0 border-t-0 shadow-none">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-display text-xl tracking-tight text-ink hover:text-accent transition-colors"
        >
          And-Dev
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm text-ink-soft" aria-label="Main">
          {navLinks.map((l) => {
            const isActive = active === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative transition-colors hover:text-ink ${
                  isActive ? 'text-accent' : ''
                }`}
              >
                {l.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-accent transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
          <a
            href="https://github.com/domoiki"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors"
          >
            GitHub
          </a>

          <button
            type="button"
            onClick={openPalette}
            className="glass-soft flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] text-ink-soft transition hover:-translate-y-px hover:text-ink active:translate-y-0 active:scale-[0.97]"
            aria-label="Open command palette"
          >
            <Command size={12} aria-hidden="true" />
            K
          </button>

          <button
            type="button"
            onClick={() => setTheme(next)}
            className="glass-soft flex h-9 w-9 items-center justify-center rounded-full text-ink-soft transition hover:-translate-y-px hover:text-ink active:translate-y-0 active:scale-[0.95]"
            aria-label={`Switch to ${next} theme`}
            title={`Switch to ${next} theme (currently ${theme})`}
          >
            <ThemeIcon size={15} aria-hidden="true" />
          </button>
        </nav>

        <button
          type="button"
          className="-mr-3 flex h-11 w-11 items-center justify-center text-ink md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="glass-soft border-x-0 border-b-0 border-t border-glass-line px-6 py-4 md:hidden">
          <div className="flex flex-col gap-1 text-sm text-ink-soft">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                aria-current={active === l.href ? 'location' : undefined}
                className={`rounded-control px-2 py-3 transition-colors hover:bg-raised hover:text-ink ${
                  active === l.href ? 'text-accent' : ''
                }`}
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://github.com/domoiki"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-control px-2 py-3 hover:bg-raised hover:text-ink transition-colors"
            >
              GitHub
            </a>
            <div className="mt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setTheme(next);
                  setMobileOpen(false);
                }}
                className="glass-soft flex items-center gap-2 rounded-full px-3.5 py-2 text-xs transition hover:-translate-y-px hover:text-ink active:translate-y-0"
              >
                <ThemeIcon size={14} aria-hidden="true" />
                Switch to {next} theme
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openPalette();
                }}
                className="glass-soft flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-xs text-ink-soft transition hover:-translate-y-px hover:text-ink active:translate-y-0"
                aria-label="Open command palette"
              >
                <Command size={12} aria-hidden="true" />
                K
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
