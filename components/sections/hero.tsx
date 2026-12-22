import Link from 'next/link';

const routes = [
  { chat: '#ops-telegram', model: 'gpt-4.1-mini', ms: 412 },
  { chat: '#support-id', model: 'gpt-4.1', ms: 1180 },
  { chat: '#build-log', model: 'claude-sonnet', ms: 736 },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-5xl gap-14 px-6 pb-19 pt-13 md:grid-cols-12 md:items-end md:gap-10 md:pb-29 md:pt-19">
        {/* left: the claim */}
        <div className="md:col-span-7">
          <p className="rise rise-1 mb-7 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-display text-sm text-accent-ink" aria-hidden="true">
              A
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-mute">
              Full-stack developer · Bandung, ID
            </span>
          </p>

          <h1 className="rise rise-2 font-display text-[3.5rem] leading-[0.95] tracking-tight text-ink md:text-[5rem]">
            Andri A.W
          </h1>

          <p className="rise rise-3 mt-7 max-w-[30ch] font-display text-2xl leading-snug text-ink md:text-[1.7rem]">
            I vibe-code things that{' '}
            <span className="text-accent-gradient display-italic">actually run.</span>
          </p>

          <p className="rise rise-3 mt-5 max-w-[52ch] text-[15px] leading-relaxed text-ink-soft">
            A Telegram gateway that routes to whichever model you point it at, an
            attendance system a real team clocks into every morning, a workspace
            with three panes. Four projects, all of them in use.
          </p>

          <div className="rise rise-4 mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="#work"
              className="rounded-control bg-cta px-5 py-2.5 text-sm font-medium text-cta-ink shadow-soft transition hover:-translate-y-px hover:shadow-lift active:translate-y-0 active:scale-[0.98]"
            >
              See the work
            </Link>
            <a
              href="https://github.com/domoiki"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-control border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink shadow-soft transition hover:-translate-y-px hover:border-accent hover:text-accent active:translate-y-0 active:scale-[0.98]"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* right: the actual thing being built — a route table, not a fake shell */}
        <div className="relative md:col-span-5">
          {/* handwritten-style annotation pointing at the panel */}
          <svg
            className="pointer-events-none absolute -top-11 right-2 hidden h-10 w-28 text-accent md:block"
            viewBox="0 0 112 40"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 6 C 38 26, 72 30, 100 24 M92 16 L101 24 L93 32"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="pointer-events-none absolute -top-12 right-36 hidden rotate-[-4deg] font-display text-sm italic text-accent md:block" aria-hidden="true">
            this is the real one
          </p>

          <div className="glass rise rise-3 rounded-panel shadow-lift">
            <div className="flex items-baseline justify-between border-b border-line px-5 py-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute">
                gateway / routes
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-neon">
                <span className="neon-glow h-1.5 w-1.5 rounded-full bg-neon" />
                live
              </span>
            </div>

            <ul className="divide-y divide-line">
              {routes.map((r) => (
                <li
                  key={r.chat}
                  className="grid grid-cols-[1fr_auto] items-baseline gap-x-3 px-5 py-3.5"
                >
                  <span className="truncate font-mono text-xs text-ink">{r.chat}</span>
                  <span className="font-mono text-[11px] tabular-nums text-ink-mute">
                    {r.ms}ms
                  </span>
                  <span className="col-span-2 mt-0.5 font-mono text-[11px] text-ink-mute">
                    → {r.model}
                  </span>
                </li>
              ))}
            </ul>

            <div className="border-t border-line px-5 py-3 font-mono text-[11px] text-ink-mute">
              3 models · 1 endpoint · 0 duplicate replies
            </div>
          </div>

          <p className="mt-3.5 text-[13px] italic leading-relaxed text-ink-mute">
            Sample of what the gateway does all day — no terminal cosplay required.
          </p>
        </div>
      </div>
    </section>
  );
}
