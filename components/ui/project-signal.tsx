interface ProjectSignalProps {
  slug: string;
  className?: string;
}

/**
 * Abstract signal motif per project — drawn in ink + the single accent.
 * Represents what each tool does (routing, clocking, panes, saving),
 * not decoration copied from a template gallery.
 */
export default function ProjectSignal({ slug, className }: ProjectSignalProps) {
  const common = 'h-full w-full';

  if (slug === 'telegram-ai-gateway') {
    // three inbound lines converging into one route, then fanning out
    return (
      <svg viewBox="0 0 320 180" className={className ?? common} role="img" aria-label="Messages routing to models">
        <g stroke="var(--line-strong)" strokeWidth="1.5" fill="none">
          <path d="M24 34 H150" />
          <path d="M24 90 H150" />
          <path d="M24 146 H150" />
          <path d="M196 34 H296" />
          <path d="M196 90 H296" />
          <path d="M196 146 H296" />
        </g>
        <g stroke="var(--accent)" strokeWidth="1.5" fill="none" opacity="0.9">
          <path d="M24 90 H150 L196 90" />
        </g>
        <rect x="150" y="58" width="46" height="64" rx="6" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
        <circle cx="173" cy="90" r="5" fill="var(--accent)" />
        <g fill="var(--ink-soft)">
          <circle cx="24" cy="34" r="4" /><circle cx="24" cy="90" r="4" /><circle cx="24" cy="146" r="4" />
          <circle cx="296" cy="34" r="4" /><circle cx="296" cy="90" r="4" /><circle cx="296" cy="146" r="4" />
        </g>
      </svg>
    );
  }

  if (slug === 'synx-absensi') {
    // a day arc: clock in, hours bar, clock out
    return (
      <svg viewBox="0 0 320 180" className={className ?? common} role="img" aria-label="A workday, clocked in and out">
        <path d="M40 140 A120 120 0 0 1 280 140" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
        <path d="M40 140 A120 120 0 0 1 200 52" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="160" cy="140" r="5" fill="var(--ink)" />
        <g fill="var(--ink-mute)" fontFamily="var(--font-mono)" fontSize="11">
          <text x="34" y="162">in 08:00</text>
          <text x="252" y="162">out 17:00</text>
        </g>
        <g stroke="var(--line-strong)" strokeWidth="1">
          <line x1="160" y1="140" x2="160" y2="22" />
          <line x1="160" y1="140" x2="252" y2="72" />
        </g>
      </svg>
    );
  }

  if (slug === 'synx-joyo') {
    // three quiet panes
    return (
      <svg viewBox="0 0 320 180" className={className ?? common} role="img" aria-label="Three panes in a workspace">
        <g fill="none" stroke="var(--line-strong)" strokeWidth="1.5">
          <rect x="28" y="30" width="84" height="120" rx="6" />
          <rect x="118" y="30" width="84" height="120" rx="6" />
          <rect x="208" y="30" width="84" height="120" rx="6" />
        </g>
        <g stroke="var(--ink-mute)" strokeWidth="2" strokeLinecap="round">
          <line x1="42" y1="52" x2="86" y2="52" />
          <line x1="42" y1="66" x2="98" y2="66" />
          <line x1="42" y1="80" x2="76" y2="80" />
          <line x1="132" y1="52" x2="188" y2="52" />
          <line x1="132" y1="66" x2="168" y2="66" />
          <line x1="222" y1="52" x2="276" y2="52" />
        </g>
        <line x1="42" y1="116" x2="98" y2="116" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  // savelink: a saved link, tagged
  return (
    <svg viewBox="0 0 320 180" className={className ?? common} role="img" aria-label="A saved, tagged link">
      <g fill="none" stroke="var(--line-strong)" strokeWidth="1.5">
        <rect x="52" y="36" width="216" height="108" rx="8" />
        <line x1="52" y1="66" x2="268" y2="66" />
      </g>
      <circle cx="72" cy="51" r="4" fill="var(--ink-mute)" />
      <circle cx="88" cy="51" r="4" fill="var(--ink-mute)" />
      <circle cx="104" cy="51" r="4" fill="var(--accent)" />
      <g stroke="var(--ink-mute)" strokeWidth="2" strokeLinecap="round">
        <line x1="70" y1="88" x2="214" y2="88" />
        <line x1="70" y1="102" x2="188" y2="102" />
      </g>
      <g fontFamily="var(--font-mono)" fontSize="11" fill="var(--ink-soft)">
        <rect x="70" y="118" width="52" height="18" rx="9" fill="none" stroke="var(--line-strong)" />
        <text x="82" y="131">#read</text>
        <rect x="130" y="118" width="58" height="18" rx="9" fill="none" stroke="var(--accent)" />
        <text x="142" y="131" fill="var(--accent)">#later</text>
      </g>
    </svg>
  );
}
