import { profile } from '@/data/profile';

export default function Contact() {
  return (
    <section id="contact" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-display text-3xl text-ink md:text-4xl">Contact</h2>
          </div>

          <div className="md:col-span-8">
            <p className="max-w-[46ch] text-lg leading-snug text-ink">
              Have something that needs to actually run, not just demo well?
              Send a paragraph about what it does. No deck required.
            </p>

            <div className="mt-8 flex flex-col gap-px border border-line bg-line sm:flex-row">
              <a
                href={`mailto:${profile.email}`}
                className="group flex-1 bg-surface px-5 py-4 transition-colors hover:bg-raised"
              >
                <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute">
                  Email
                </span>
                <span className="mt-1 block text-sm text-ink group-hover:text-accent transition-colors">
                  {profile.email}
                </span>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex-1 bg-surface px-5 py-4 transition-colors hover:bg-raised"
              >
                <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute">
                  GitHub
                </span>
                <span className="mt-1 block text-sm text-ink group-hover:text-accent transition-colors">
                  @{profile.githubProfileName}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}