import Link from 'next/link';
import { projects } from '@/data/projects';

const statusStyle: Record<string, string> = {
  Live: 'text-live border-live/40',
  Building: 'text-build border-build/40',
  Paused: 'text-ink-mute border-line-strong',
};

export default function ProjectsOverview() {
  return (
    <section id="work" className="border-b border-line">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-display text-3xl text-ink md:text-4xl">Work</h2>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute">
            {projects.length} projects · {projects.filter((p) => p.status === 'Live').length} live
          </p>
        </div>

        <ol className="mt-10 border-t border-line">
          {projects.map((project, i) => (
            <li key={project.id} className="border-b border-line">
              <Link
                href={`/projects/${project.slug}`}
                className="group grid gap-4 py-6 transition-colors hover:bg-raised/40 md:grid-cols-12 md:items-start md:gap-6 md:px-2"
              >
                <div className="flex items-baseline gap-3 md:col-span-7">
                  <span className="font-mono text-[11px] tabular-nums text-ink-mute">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl text-ink group-hover:text-accent transition-colors md:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 max-w-[52ch] text-sm leading-relaxed text-ink-soft">
                      {project.tagline}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-5 md:text-right">
                  <div className="flex flex-wrap items-center gap-2 md:justify-end">
                    <span
                      className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${statusStyle[project.status]}`}
                    >
                      {project.status}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-mute">
                      {project.category}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-[11px] text-ink-mute">
                    {project.stack.slice(0, 3).join(' / ')}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}