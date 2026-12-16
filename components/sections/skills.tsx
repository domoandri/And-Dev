import Reveal from '@/components/ui/reveal';
import { skills } from '@/data/skills';

export default function Skills() {
  return (
    <section id="stack">
      <div className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-3xl text-ink md:text-4xl">Stack</h2>
              <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-ink-soft">
                What I reach for, in the order I reach for it. No percentages — nothing
                here is measured.
              </p>
            </div>

            <div className="md:col-span-8">
              <dl className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {skills.map((cat) => (
                  <div key={cat.title} className="pt-1">
                    <dt className="text-[13px] font-medium tracking-wide text-ink">
                      {cat.title}
                    </dt>
                    <dd className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 text-sm text-ink-soft">
                      {cat.items.map((item, i) => (
                        <span key={item} className="whitespace-nowrap">
                          {item}
                          {i < cat.items.length - 1 && (
                            <span className="ml-3 select-none text-ink-mute">·</span>
                          )}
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
