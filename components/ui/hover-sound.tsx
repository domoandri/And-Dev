'use client';

import { useEffect } from 'react';
import { playHover } from '@/lib/hover-sound';

/**
 * Delegated hover sound for every menu/link/button, including server-rendered
 * ones. Fires once when the mouse enters an interactive element; touch is ignored.
 */
export default function HoverSound() {
  useEffect(() => {
    let last: Element | null = null;
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const el = (e.target as Element | null)?.closest?.('a, button, [role="button"]');
      if (!el) {
        last = null;
        return;
      }
      if (el === last) return;
      last = el;
      playHover();
    };
    document.addEventListener('pointerover', onOver);
    return () => document.removeEventListener('pointerover', onOver);
  }, []);

  return null;
}
