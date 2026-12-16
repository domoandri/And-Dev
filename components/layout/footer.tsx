import { profile } from '@/data/profile';

export default function Footer() {
  return (
    <footer className="py-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 font-mono text-[11px] text-ink-mute sm:flex-row sm:items-center sm:justify-between">
        <span>
          Agentfolio — Andri A.W ({profile.brand})
        </span>
        <span className="flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">
            GitHub
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-ink transition-colors">
            Email
          </a>
          <span>Built with Next.js</span>
        </span>
      </div>
    </footer>
  );
}