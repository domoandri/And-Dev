# And-Dev — Andri A.W (Domoiki)

Personal developer portfolio. One accent, sharp edges, real project notes —
built to read like an engineer's workbench, not a template.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (semantic colour tokens, no per-component hex values)
- lucide-react (icons)
- No animation library — one CSS entrance animation, `prefers-reduced-motion` aware

## Design system

All colour goes through CSS variables defined in `app/globals.css`:

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| `--canvas` | `#f8fafc` | `#0b0b10` | page background |
| `--surface` | `#ffffff` | `#121218` | panels, cards |
| `--raised` | `#f1f5f9` | `#1a1a22` | hover fill |
| `--ink` / `--ink-soft` / `--ink-mute` | `#0f172a` / `#475569` / `#64748b` | `#f8fafc` / `#94a3b8` / `#7c8aa0` | text hierarchy |
| `--line` / `--line-strong` | `#e2e8f0` / `#cbd5e1` | `#1e293b` / `#334155` | hairline borders |
| `--accent` | `#2563eb` | `#3b82f6` | links, branding, focus ring |
| `--cta` | `#f97316` | `#f97316` | primary CTA button |
| `--live` / `--build` | — | — | project status only |

Utilities are exposed through `@theme inline`, so `bg-canvas`, `text-ink`,
`border-line`, `bg-accent`, `text-live` etc. follow the active theme
automatically. **Never hard-code a hex value in a component.**

Theme switching (`dark` / `light` / `system`) is set before first paint by an
inline script in `app/layout.tsx` — no flash of the wrong theme. Persisted in
`localStorage` under `and-dev-theme`.

## Project structure

```
app/                 - routes, layout, generated robots.ts + sitemap.ts, icon.svg
components/layout/   - navigation, footer
components/sections/ - hero, about, projects-overview, skills, current-focus, contact
components/ui/       - theme provider, command palette (Ctrl+K)
data/                - typed content: site.ts, profile.ts, projects.ts, skills.ts, current-focus.ts
```

## Editing content

Everything on the page comes from the typed files in `data/`. Project copy uses
three fields, in this spirit:

- `tagline` — one line, what it is
- `summary` — what it actually does, in plain terms
- `note` — one concrete fact (a user, a fix, a number you can defend)

`SITE_URL` in `data/site.ts` feeds metadata, `robots.ts` and `sitemap.ts`;
update it when the site gets a real domain.

## Commands

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static output (output: 'standalone')
npm run type-check   # tsc --noEmit
npm run lint
```

## Notes

- Fonts are loaded via `next/font` (Inter, JetBrains Mono, Instrument Serif).
  They are fetched at build time; without network access the build falls back
  to system fonts and still compiles.
- All routes are statically prerendered; `first load JS` ≈ 106 kB.
