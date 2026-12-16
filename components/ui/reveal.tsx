'use client';

import { useEffect, useRef, type ReactNode, type CSSProperties } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** stagger, ms */
  delay?: number;
  as?: 'div' | 'li' | 'article';
}

/**
 * Reveals content once when it enters the viewport.
 * Progressive: without JS (or before IO runs) the CSS leaves elements visible;
 * the hidden state is only applied after the observer attaches, and
 * prefers-reduced-motion forces visible via CSS + the motion check below.
 */
export default function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    el.classList.add('reveal');
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.classList.add('is-in');
            io.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style = { '--reveal-delay': `${delay}ms` } as CSSProperties;
  const Tag = as as 'div';

  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={className} style={style}>
      {children}
    </Tag>
  );
}
