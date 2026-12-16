import { currentFocus } from '@/data/current-focus';

const stageStyle: Record<string, string> = {
  Active: 'text-live',
  Exploring: 'text-build',
  Paused: 'text-ink-mute',
};

export default function CurrentFocus() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-display text-3xl text-ink md:text-4xl">Now</h2>
            <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-ink-soft">
              What is actually being worked on this month, not a wish list.
            </p>
          </div>

          <div className="md:col-span-8">
            <ol className="border-t border-line">
              {currentFocus.map((item) => (
                <li
                  key={item.title}
                  className="grid gap-2 border-b border-line py-5 md:grid-cols-12 md:items-baseline md:gap-6"
                >
                  <div className="md:col-span-4">
                    <h3 className="text-[15px] font-medium text-ink">{item.title}</h3>
                    <p className={`mt-0.5 font-mono text-[11px] uppercase tracking-wider ${stageStyle[item.stage]}`}>
                      {item.stage}
                    </p>
                  </div>
                  <p className="max-w-[52ch] text-sm leading-relaxed text-ink-soft md:col-span-8">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}