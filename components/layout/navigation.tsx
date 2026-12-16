'use client';
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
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
  const { theme, resolved, setTheme } = useTheme();

  const next = resolved === 'dark' ? 'light' : 'dark';

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-display text-xl tracking-tight text-ink hover:text-accent transition-colors"
        >
          Agentfolio
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm text-ink-soft">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-ink transition-colors">
              {l.label}
            </a>
          ))}
          <a
            href="https://github.com/domoiki"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors"
          >
            GitHub
          </a>

          <button
            onClick={() => setTheme(next)}
            className="ml-1 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs text-ink-soft shadow-soft transition hover:-translate-y-px hover:border-line-strong hover:text-ink"
            aria-label={`Switch to ${next} theme`}
            title={`Switch to ${next} theme (currently ${theme})`}
          >
            {resolved === 'dark' ? 'Light' : 'Dark'}
          </button>
        </nav>

        <button
          className="md:hidden text-ink"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-line bg-canvas px-6 py-4">
          <div className="flex flex-col gap-3 text-sm text-ink-soft">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 hover:text-ink transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://github.com/domoiki"
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 hover:text-ink transition-colors"
            >
              GitHub
            </a>
            <button
              onClick={() => {
                setTheme(next);
                setMobileOpen(false);
              }}
              className="mt-1 w-fit rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs shadow-soft transition hover:-translate-y-px hover:border-line-strong hover:text-ink"
            >
              Switch to {next} theme
            </button>
          </div>
        </div>
      )}
    </header>
  );
}