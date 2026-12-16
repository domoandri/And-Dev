import Reveal from '@/components/ui/reveal';
import { currentFocus } from '@/data/current-focus';

const stageStyle: Record<string, string> = {
  Active: 'bg-live/15 text-live',
  Exploring: 'bg-build/15 text-build',
  Paused: 'bg-raised text-ink-mute',
};

export default function CurrentFocus() {
  return (
    <section className="border-t border-line/70">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-3xl text-ink md:text-4xl">Now</h2>
              <p className="mt-3 max-w-[30ch] font-display text-[15px] italic leading-snug text-ink-mute">
                what is actually being worked on this month — not a wish list.
              </p>
            </div>

            <div className="md:col-span-8">
              <ol className="grid gap-4">
                {currentFocus.map((item, i) => (
                  <Reveal key={item.title} delay={i * 70} as="li">
                    <div className="rounded-panel border border-line bg-surface px-5 py-4 shadow-soft transition duration-300 hover:-translate-y-px hover:shadow-lift md:px-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-[15px] font-medium text-ink">{item.title}</h3>
                        <span
                          className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${stageStyle[item.stage]}`}
                        >
                          {item.stage}
                        </span>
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
