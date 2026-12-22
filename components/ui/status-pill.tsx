const tone: Record<string, string> = {
  Live: 'bg-live/10 text-live ring-live/25',
  Active: 'bg-live/10 text-live ring-live/25',
  Building: 'bg-build/10 text-build ring-build/25',
  Exploring: 'bg-build/10 text-build ring-build/25',
  Paused: 'bg-raised text-ink-mute ring-line',
};

/** one pill for project status and current-focus stage — color + dot + label */
export default function StatusPill({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ring-1 ring-inset ${
        tone[status] ?? tone.Paused
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  );
}
