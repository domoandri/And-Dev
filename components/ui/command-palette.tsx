'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Command, ArrowRight } from 'lucide-react';
import { projects } from '@/data/projects';

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  keywords: string;
  run: () => void;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: CommandItem[] = [
    { id: 'top', label: 'Back to top', hint: 'scroll', keywords: 'home top', run: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
    { id: 'about', label: 'About', hint: 'section', keywords: 'about bio', run: () => document.getElementById('about')?.scrollIntoView() },
    { id: 'work', label: 'Work', hint: 'section', keywords: 'work projects', run: () => document.getElementById('work')?.scrollIntoView() },
    { id: 'stack', label: 'Stack', hint: 'section', keywords: 'stack skills tools', run: () => document.getElementById('stack')?.scrollIntoView() },
    { id: 'now', label: 'Now', hint: 'section', keywords: 'now focus current', run: () => document.querySelector('section:nth-of-type(5)')?.scrollIntoView() },
    { id: 'contact', label: 'Contact', hint: 'section', keywords: 'contact email mail', run: () => document.getElementById('contact')?.scrollIntoView() },
    ...projects.map((p) => ({
      id: p.slug,
      label: p.title,
      hint: p.status,
      keywords: `${p.slug} ${p.category} ${p.stack.join(' ')}`,
      run: () => { window.location.href = `/projects/${p.slug}`; },
    })),
  ];

  const filtered = commands.filter((c) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return c.label.toLowerCase().includes(q) || c.keywords.includes(q);
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const item = filtered[selected];
      if (item) {
        item.run();
        setOpen(false);
      }
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2.5 font-mono text-[11px] text-ink-soft shadow-lift transition hover:-translate-y-px hover:border-line-strong hover:text-ink"
        aria-label="Open command palette (Ctrl+K)"
      >
        <Command size={13} />
        <span className="hidden sm:inline">Ctrl K</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="absolute left-1/2 top-[15vh] w-[92%] max-w-lg -translate-x-1/2 overflow-hidden rounded-panel border border-line-strong bg-surface shadow-lift"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <Search size={15} className="shrink-0 text-ink-mute" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Jump to a section or project…"
                className="w-full bg-transparent text-sm text-ink placeholder:text-ink-mute outline-none"
                aria-label="Search commands"
              />
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="text-ink-mute hover:text-ink transition-colors"
              >
                <X size={15} />
              </button>
            </div>

            <ul className="max-h-[46vh] overflow-y-auto py-1">
              {filtered.length === 0 && (
                <li className="px-4 py-8 text-center text-sm text-ink-mute">
                  Nothing matches “{query}”.
                </li>
              )}
              {filtered.map((cmd, idx) => (
                <li key={cmd.id}>
                  <button
                    onClick={() => {
                      cmd.run();
                      setOpen(false);
                    }}
                    onMouseMove={() => setSelected(idx)}
                    className={`flex w-full items-baseline justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors ${
                      idx === selected ? 'bg-raised text-ink' : 'text-ink-soft hover:bg-raised/60'
                    }`}
                  >
                    <span className="truncate">{cmd.label}</span>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-ink-mute">
                      {cmd.hint}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex gap-4 border-t border-line px-4 py-2 font-mono text-[10px] text-ink-mute">
              <span>↑↓ move</span>
              <span>↵ open</span>
              <span>esc close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}