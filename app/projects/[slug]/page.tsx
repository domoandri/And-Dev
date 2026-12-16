import { notFound } from 'next/navigation';
import Link from 'next/link';
import { projects } from '@/data/projects';

/** only the slugs below exist — anything else is a hard 404, not a soft one */
export const dynamicParams = false;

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
        className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute hover:text-ink transition-colors"
      >
        ← Work
      </Link>

      <header className="mt-8 border-b border-line pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-mute">
            {project.category}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-mute">
            {project.status}
          </span>
        </div>

        <h1 className="mt-4 font-display text-4xl leading-tight text-ink md:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-[52ch] text-lg leading-snug text-ink-soft">
          {project.tagline}
        </p>

        {(project.demoUrl || project.repoUrl) && (
          <div className="mt-7 flex flex-wrap gap-2">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent px-4 py-2 text-sm font-medium text-accent-ink hover:opacity-90 transition-opacity"
              >
                Open live site
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-line px-4 py-2 text-sm font-medium text-ink hover:border-line-strong transition-colors"
              >
                Source
              </a>
            )}
          </div>
        )}
      </header>

      <section className="py-8">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-mute">
          What it does
        </h2>
        <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-ink-soft">
          {project.summary}
        </p>
      </section>

      {project.note && (
        <section className="border-t border-line py-8">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-mute">
            Worth noting
          </h2>
          <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-ink-soft">
            {project.note}
          </p>
        </section>
      )}

      <section className="border-t border-line py-8">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-mute">
          Built with
        </h2>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-ink">
          {project.stack.map((s, i) => (
            <span key={s} className="whitespace-nowrap">
              {s}
              {i < project.stack.length - 1 && <span className="ml-4 text-ink-mute select-none">/</span>}
            </span>
          ))}
        </div>
      </section>

      <section className="border-t border-line pt-8">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-mute">
          Other work
        </h2>
        <ul className="mt-3">
          {others.map((p) => (
            <li key={p.id} className="border-b border-line">
              <Link
                href={`/projects/${p.slug}`}
                className="group flex items-baseline justify-between gap-4 py-3.5 hover:text-accent transition-colors"
              >
                <span className="text-[15px] text-ink group-hover:text-accent transition-colors">
                  {p.title}
                </span>
                <span className="font-mono text-[11px] text-ink-mute">{p.status}</span>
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