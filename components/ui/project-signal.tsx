interface ProjectSignalProps {
  slug: string;
  className?: string;
}

/**
 * Living signal motif per project — drawn in ink + the single accent.
 * Represents what each tool does (routing, clocking, panes, saving).
 * Motion is CSS-only (see .signal-* in globals.css) and stops entirely
 * under prefers-reduced-motion.
 *
 * Each glyph also carries a whole-diagram loop adapted from the
 * And-Dev Cockpit project glyphs (float / breathe / sway / rise-pulse),
 * chosen per project: gateway floats, attendance breathes, workspace
 * sways, saved-link rises and pulses. The loops live on the root <svg>
 * so the diagram moves as one; inner SVG parts keep their own motion.
 */
const glyphMotion: Record<string, string> = {
  'telegram-ai-gateway': 'hc-float',
  'synx-absensi': 'hc-breathe',
  'synx-joyo': 'hc-sway',
  savelink: 'hc-rise-pulse',
};

export default function ProjectSignal({ slug, className }: ProjectSignalProps) {
  const motion = glyphMotion[slug] ?? 'signal-drift';
  const drift = (extra?: string) => `${motion} ${extra ?? 'h-full w-full'}`;

  if (slug === 'telegram-ai-gateway') {
    // three inbound lines converging into one route, then fanning out;
    // packets travel the centre route, dashes flow on the side routes
    return (
      <svg viewBox="0 0 320 180" className={drift(className)} role="img" aria-label="Messages routing to models">
        <g stroke="var(--line-strong)" strokeWidth="1.5" fill="none">
          <path d="M24 34 H150" className="signal-flow-slow" />
          <path d="M24 146 H150" className="signal-flow-slow" />
          <path d="M196 34 H296" className="signal-flow-slow" />
          <path d="M196 146 H296" className="signal-flow-slow" />
          <path d="M24 90 H150" />
          <path d="M196 90 H296" />
        </g>
        <path d="M24 90 H296" stroke="var(--neon)" strokeWidth="1.5" fill="none" opacity="0.55" className="signal-flow" />
        {/* travelling packets */}
        <circle cx="24" cy="90" r="4" fill="var(--neon)" className="signal-travel" />
        <circle cx="24" cy="90" r="4" fill="var(--neon)" className="signal-travel signal-travel-late" />
        <rect x="150" y="58" width="46" height="64" rx="6" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
        <circle cx="173" cy="90" r="5" fill="var(--neon)" className="signal-pulse" />
        <g fill="var(--ink-soft)">
          <circle cx="24" cy="34" r="4" /><circle cx="24" cy="146" r="4" />
          <circle cx="296" cy="34" r="4" /><circle cx="296" cy="146" r="4" />
          <circle cx="24" cy="90" r="4" /><circle cx="296" cy="90" r="4" />
        </g>
      </svg>
    );
  }

  if (slug === 'synx-absensi') {
    // a day arc: clock in, the hands sweep the day, clock out
    return (
      <svg viewBox="0 0 320 180" className={drift(className)} role="img" aria-label="A workday, clocked in and out">
        <path d="M40 140 A120 120 0 0 1 200 52" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
        <path d="M40 140 A120 120 0 0 1 280 140" fill="none" stroke="var(--neon)" strokeWidth="2.5" strokeLinecap="round" className="signal-flow-slow" />
        <g className="signal-spin">
          <line x1="160" y1="140" x2="160" y2="34" stroke="var(--line-strong)" strokeWidth="1.5" />
          <circle cx="160" cy="34" r="3.5" fill="var(--neon)" />
          <line x1="160" y1="140" x2="228" y2="99" stroke="var(--line-strong)" strokeWidth="1.5" />
        </g>
        <circle cx="160" cy="140" r="5" fill="var(--ink)" />
        <g fill="var(--ink-mute)" fontFamily="var(--font-mono)" fontSize="11">
          <text x="34" y="162">in 08:00</text>
          <text x="252" y="162">out 17:00</text>
        </g>
      </svg>
    );
  }

  if (slug === 'synx-joyo') {
    // three quiet panes; one is being written in, the progress line breathes
    return (
      <svg viewBox="0 0 320 180" className={drift(className)} role="img" aria-label="Three panes in a workspace">
        <g fill="none" stroke="var(--line-strong)" strokeWidth="1.5">
          <rect x="28" y="30" width="84" height="120" rx="6" />
          <rect x="118" y="30" width="84" height="120" rx="6" />
          <rect x="208" y="30" width="84" height="120" rx="6" />
        </g>
        <g stroke="var(--ink-mute)" strokeWidth="2" strokeLinecap="round">
          <line x1="42" y1="52" x2="86" y2="52" />
          <line x1="42" y1="66" x2="98" y2="66" />
          <line x1="42" y1="80" x2="76" y2="80" className="signal-grow signal-grow-80" />
          <line x1="132" y1="52" x2="188" y2="52" />
          <line x1="132" y1="66" x2="168" y2="66" />
          <line x1="222" y1="52" x2="276" y2="52" />
        </g>
        {/* caret blinking in the middle pane */}
        <rect x="171" y="60" width="3" height="11" fill="var(--neon)" className="signal-blink" />
        {/* progress line breathes */}
        <line x1="42" y1="116" x2="98" y2="116" stroke="var(--neon)" strokeWidth="3" strokeLinecap="round" className="signal-grow signal-grow-116" />
      </svg>
    );
  }

  // savelink: a saved link, tagged — the tag you just added pulses
  return (
    <svg viewBox="0 0 320 180" className={drift(className)} role="img" aria-label="A saved, tagged link">
      <g fill="none" stroke="var(--line-strong)" strokeWidth="1.5">
        <rect x="52" y="36" width="216" height="108" rx="8" />
        <line x1="52" y1="66" x2="268" y2="66" />
      </g>
      <circle cx="72" cy="51" r="4" fill="var(--ink-mute)" />
      <circle cx="88" cy="51" r="4" fill="var(--ink-mute)" />
      <circle cx="104" cy="51" r="4" fill="var(--neon)" className="signal-blink" />
      <g stroke="var(--ink-mute)" strokeWidth="2" strokeLinecap="round">
        <line x1="70" y1="88" x2="214" y2="88" className="signal-flow-slow" />
        <line x1="70" y1="102" x2="188" y2="102" />
      </g>
      <g fontFamily="var(--font-mono)" fontSize="11" fill="var(--ink-soft)">
        <rect x="70" y="118" width="52" height="18" rx="9" fill="none" stroke="var(--line-strong)" />
        <text x="82" y="131">#read</text>
        <g className="signal-pulse">
          <rect x="130" y="118" width="58" height="18" rx="9" fill="none" stroke="var(--neon)" />
          <text x="142" y="131" fill="var(--neon)">#later</text>
        </g>
      </g>
    </svg>
  );
}
