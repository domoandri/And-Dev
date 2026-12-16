import { profile } from '@/data/profile';

export default function About() {
  return (
    <section id="about" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-mute">
              About
            </h2>
          </div>

          <div className="md:col-span-8">
            <p className="max-w-[46ch] font-display text-2xl leading-snug text-ink md:text-[1.75rem]">
              {profile.summary}
            </p>

            <div className="mt-8 grid gap-5">
              {profile.bio.map((line, i) => (
                <p key={i} className="max-w-[62ch] text-[15px] leading-relaxed text-ink-soft">
                  {line}
                </p>
              ))}
            </div>

            <dl className="mt-9 grid gap-x-8 gap-y-4 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute">
                  Working on
                </dt>
                <dd className="mt-1 text-sm text-ink">Messaging gateways, small-team tools</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute">
                  Based in
                </dt>
                <dd className="mt-1 text-sm text-ink">Indonesia · remote</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute">
                  Cares about
                </dt>
                <dd className="mt-1 text-sm text-ink">
                  {profile.interests.join(' · ')}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}