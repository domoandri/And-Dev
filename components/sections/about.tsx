import Reveal from '@/components/ui/reveal';
import { profile } from '@/data/profile';

export default function About() {
  return (
    <section id="about" className="border-t border-line/70">
      <div className="mx-auto max-w-5xl px-6 py-10 md:py-13">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                01 — About
              </span>
              <p className="mt-4 hidden max-w-[18ch] font-display text-sm italic leading-snug text-ink-mute md:block">
                the short version, honestly
              </p>
            </div>

            <div className="md:col-span-9">
              <p className="max-w-[38ch] font-display text-[1.9rem] leading-[1.15] text-ink md:text-4xl">
                {profile.summary}
              </p>

              <div className="mt-7 grid max-w-[62ch] gap-4">
                {profile.bio.map((line, i) => (
                  <p key={i} className="text-[15px] leading-relaxed text-ink-soft">
                    {line}
                  </p>
                ))}
              </div>

              <dl className="mt-9 grid gap-x-8 gap-y-4 border-t border-line/70 pt-6 sm:grid-cols-2">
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
                  <dd className="mt-1 text-sm text-ink">{profile.interests.join(' · ')}</dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
