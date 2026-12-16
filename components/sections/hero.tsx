import Link from 'next/link';

const routes = [
  { chat: '#ops-telegram', model: 'gpt-4.1-mini', ms: 412, ok: true },
  { chat: '#support-id', model: 'gpt-4.1', ms: 1180, ok: true },
  { chat: '#build-log', model: 'claude-sonnet', ms: 736, ok: true },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="mx-auto grid max-w-5xl gap-12 px-6 py-20 md:grid-cols-12 md:items-end md:py-28">
        {/* left: the claim */}
        <div className="md:col-span-7">
          <p className="rise rise-1 mb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-mute">
            Full-stack developer · Bandung, ID
          </p>

          <h1 className="rise rise-2 font-display text-[3.25rem] leading-[0.92] tracking-tight text-ink md:text-[4.5rem]">
            Andri A.W
          </h1>

          <p className="rise rise-3 mt-6 max-w-[34ch] text-lg leading-snug text-ink-soft md:text-xl">
            I build small tools that keep running after the demo.
          </p>

          <p className="rise rise-3 mt-5 max-w-[52ch] text-[15px] leading-relaxed text-ink-soft">
            A Telegram gateway that routes to whichever model you point it at, an
            attendance system a real team clocks into every morning, a workspace
            with three panes. Four projects, all of them in use.
          </p>

          <div className="rise rise-4 mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="#work"
              className="bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink hover:opacity-90 transition-opacity"
            >
              See the work
            </Link>
            <a
              href="https://github.com/domoiki"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-line px-5 py-2.5 text-sm font-medium text-ink hover:border-line-strong transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* right: the actual thing being built — a route table, not a fake shell */}
        <div className="md:col-span-5">
          <div className="rise rise-3 border border-line bg-surface">
            <div className="flex items-baseline justify-between border-b border-line px-4 py-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute">
                gateway / routes
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-live">
                <span className="h-1.5 w-1.5 rounded-full bg-live" />
                live
              </span>
            </div>

            <ul className="divide-y divide-line">
              {routes.map((r) => (
                <li
                  key={r.chat}
                  className="grid grid-cols-[1fr_auto] items-baseline gap-x-3 px-4 py-3"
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

            <div className="border-t border-line px-4 py-2.5 font-mono text-[11px] text-ink-mute">
              3 models · 1 endpoint · 0 duplicate replies
            </div>
          </div>

          <p className="mt-3 font-mono text-[11px] leading-relaxed text-ink-mute">
            Sample of what the gateway does all day.
          </p>
        </div>
      </div>
    </section>
  );
}