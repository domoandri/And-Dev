import Reveal from '@/components/ui/reveal';
import StatusPill from '@/components/ui/status-pill';
import { currentFocus } from '@/data/current-focus';

export default function CurrentFocus() {
  return (
    <section className="border-t border-line/70">
      <div className="mx-auto max-w-5xl px-6 py-13 md:py-19">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                04 — Now
              </span>
              <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">Now</h2>
              <p className="mt-3 max-w-[30ch] font-display text-[15px] italic leading-snug text-ink-mute">
                what is actually being worked on this month — not a wish list.
              </p>
            </div>

            <div className="md:col-span-8">
              <ol className="grid gap-4">
                {currentFocus.map((item, i) => (
                  <Reveal key={item.title} delay={i * 70} as="li">
                    <div className="glass glass-lift rounded-panel px-5 py-4 transition duration-300 hover:-translate-y-px md:px-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-[15px] font-medium text-ink">{item.title}</h3>
                        <StatusPill status={item.stage} />
                      </div>
                      <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-ink-soft">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
