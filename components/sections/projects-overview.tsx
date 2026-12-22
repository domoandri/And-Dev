import Link from 'next/link';
import Reveal from '@/components/ui/reveal';
import ProjectSignal from '@/components/ui/project-signal';
import StatusPill from '@/components/ui/status-pill';
import { projects } from '@/data/projects';

export default function ProjectsOverview() {
  return (
    <section id="work" className="border-t border-line/70">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-22">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                02 — Work
              </span>
              <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">Work</h2>
              <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-ink-soft">
                Four tools. Each one has a diagram, because each one{' '}
                <span className="display-italic font-display">does</span> something specific.
              </p>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mute">
              {projects.length} projects · {projects.filter((p) => p.status === 'Live').length} live
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5">
          {projects.map((project, i) => (
            <Reveal key={project.id} as="article">
              <Link
                href={`/projects/${project.slug}`}
                className="glass glass-lift group flex h-full flex-col overflow-hidden rounded-panel transition duration-300 hover:-translate-y-1 sm:flex-row"
              >
                <div className="relative flex items-center justify-center overflow-hidden border-b border-glass-line px-4 py-3 sm:w-1/2 sm:border-b-0 sm:border-r">
                  {/* orbit + scan only animate while the card is hovered/focused */}
                  <span className="hc-orbit" aria-hidden="true" />
                  <span className="hc-scanline" aria-hidden="true" />
                  <ProjectSignal
                    slug={project.slug}
                    className="relative mx-auto h-36 w-full max-w-[320px]"
                  />
                  <div className="absolute right-4 top-4">
                    <StatusPill status={project.status} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col px-5 py-5 sm:justify-center sm:px-7 sm:py-7">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-[1.35rem] leading-tight text-ink transition-colors group-hover:text-accent">
                      {project.title}
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-mute">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{project.tagline}</p>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                    <p className="font-mono text-[11px] text-ink-mute">
                      {project.stack.slice(0, 3).join(' / ')}
                    </p>
                    <span className="flex items-center gap-1 text-sm font-medium text-ink transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent">
                      Open
                      <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
