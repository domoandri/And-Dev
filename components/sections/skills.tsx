import Reveal from '@/components/ui/reveal';
import { skills } from '@/data/skills';

export default function Skills() {
  return (
    <section id="stack">
      <div className="mx-auto max-w-5xl px-6 py-10 md:py-13">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                03 — Stack
              </span>
              <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">Stack</h2>
              <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-ink-soft">
                What I reach for, in the order I reach for it. No percentages — nothing
                here is measured.
              </p>
            </div>

            <div className="md:col-span-8">
              <dl className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {skills.map((cat) => (
                  <div key={cat.title} className="pt-1">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute">
                      {cat.title}
                    </dt>
                    <dd className="mt-3 flex flex-wrap gap-2">
                      {cat.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-line bg-surface px-2.5 py-1 text-[13px] leading-none text-ink-soft transition-colors hover:border-accent/40 hover:text-ink"
                        >
                          {item}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
