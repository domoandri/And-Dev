import { notFound } from 'next/navigation';
import Link from 'next/link';
import { projects } from '@/data/projects';
import ProjectSignal from '@/components/ui/project-signal';

/** only the slugs below exist — anything else is a hard 404, not a soft one */
export const dynamicParams = false;

const statusPill: Record<string, string> = {
  Live: 'bg-live/15 text-live',
  Building: 'bg-build/15 text-build',
  Paused: 'bg-raised text-ink-mute',
};

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return notFound();

  const others = projects.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-3xl px-6 py-14 md:py-20">
      <Link
        href="/#work"
        className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute transition-colors hover:text-ink"
      >
        ← Work
      </Link>

      <header className="mt-8">
        <div className="overflow-hidden rounded-panel border border-line bg-surface shadow-lift">
          <div className="relative border-b border-line/70 bg-raised/50 px-6 py-6">
            <ProjectSignal slug={project.slug} className="mx-auto h-44 w-full max-w-[440px]" />
            <span
              className={`absolute right-5 top-5 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${statusPill[project.status]}`}
            >
              {project.status}
            </span>
          </div>

          <div className="px-6 py-6 md:px-8 md:py-7">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-mute">
              {project.category}
            </span>
            <h1 className="mt-2 font-display text-4xl leading-tight text-ink md:text-5xl">
              {project.title}
            </h1>
            <p className="mt-3 max-w-[52ch] text-lg leading-snug text-ink-soft">
              {project.tagline}
            </p>

            {(project.demoUrl || project.repoUrl) && (
              <div className="mt-6 flex flex-wrap gap-2">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-control bg-accent px-4 py-2 text-sm font-medium text-accent-ink shadow-soft transition hover:-translate-y-px hover:shadow-lift"
                  >
                    Open live site
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-control border border-line bg-surface px-4 py-2 text-sm font-medium text-ink shadow-soft transition hover:-translate-y-px hover:border-line-strong"
                  >
                    Source
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      <section className="py-9">
        <h2 className="font-display text-xl text-ink">What it does</h2>
        <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-ink-soft">
          {project.summary}
        </p>
      </section>

      {project.note && (
        <section className="border-t border-line/70 py-9">
          <h2 className="font-display text-xl text-ink">Worth noting</h2>
          <p className="mt-3 max-w-[62ch] font-display text-lg italic leading-relaxed text-ink-soft">
            {project.note}
          </p>
        </section>
      )}

      <section className="border-t border-line/70 py-9">
        <h2 className="font-display text-xl text-ink">Built with</h2>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink">
          {project.stack.map((s, i) => (
            <span key={s} className="whitespace-nowrap">
              {s}
              {i < project.stack.length - 1 && <span className="ml-4 select-none text-ink-mute">/</span>}
            </span>
          ))}
        </div>
      </section>

      <section className="border-t border-line/70 pt-9">
        <h2 className="font-display text-xl text-ink">Other work</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {others.map((p) => (
            <li key={p.id}>
              <Link
                href={`/projects/${p.slug}`}
                className="group block rounded-panel border border-line bg-surface px-4 py-4 shadow-soft transition duration-300 hover:-translate-y-px hover:border-line-strong hover:shadow-lift"
              >
                <span className="block text-[15px] text-ink transition-colors group-hover:text-accent">
                  {p.title}
                </span>
                <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-ink-mute">
                  {p.status}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
