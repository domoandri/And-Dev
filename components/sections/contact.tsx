import Reveal from '@/components/ui/reveal';
import { profile } from '@/data/profile';

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line/70">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-3xl text-ink md:text-4xl">Contact</h2>
            </div>

            <div className="md:col-span-8">
              <p className="max-w-[46ch] font-display text-xl leading-snug text-ink md:text-2xl">
                Have something that needs to{' '}
                <span className="display-italic text-accent">actually run</span>?
                Send a paragraph about what it does. No deck required.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="group rounded-panel border border-line bg-surface px-5 py-4 shadow-soft transition duration-300 hover:-translate-y-px hover:border-line-strong hover:shadow-lift"
                >
                  <span className="block text-[13px] font-medium text-ink-mute">Email</span>
                  <span className="mt-1 flex items-center justify-between gap-2 text-sm text-ink group-hover:text-accent">
                    {profile.email}
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-panel border border-line bg-surface px-5 py-4 shadow-soft transition duration-300 hover:-translate-y-px hover:border-line-strong hover:shadow-lift"
                >
                  <span className="block text-[13px] font-medium text-ink-mute">GitHub</span>
                  <span className="mt-1 flex items-center justify-between gap-2 text-sm text-ink group-hover:text-accent">
                    @{profile.githubProfileName}
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
