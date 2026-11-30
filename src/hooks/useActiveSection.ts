import { useEffect, useState } from 'react';

export type SectionId = 'hero' | 'work' | 'about' | 'experience' | 'contact';

const TRACKED_DOM_SECTIONS: { domId: string; navId: SectionId }[] = [
  { domId: 'hero', navId: 'hero' },
  { domId: 'work', navId: 'work' },
  { domId: 'about', navId: 'about' },
  { domId: 'expertise', navId: 'about' },
  { domId: 'experience', navId: 'experience' },
  { domId: 'contact', navId: 'contact' },
];

/**
 * Tracks the currently active homepage section reliably using viewport anchor
 * measurements instead of partial IntersectionObserver thresholds.
 */
export function useActiveSection(enabled: boolean): [SectionId, (id: SectionId) => void] {
  const [active, setActive] = useState<SectionId>('hero');

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let rafId = 0;

    const evaluateActiveSection = () => {
      rafId = 0;

      const docEl = document.documentElement;
      const atBottom =
        window.innerHeight + window.scrollY >= docEl.scrollHeight - 40 && docEl.scrollHeight > window.innerHeight;
      if (atBottom && document.getElementById('contact')) {
        setActive('contact');
        return;
      }

      // Anchor line 34% down the viewport cleanly clears the 64px sticky navbar
      const anchorY = Math.max(96, window.innerHeight * 0.34);
      let current: SectionId = 'hero';

      for (const item of TRACKED_DOM_SECTIONS) {
        const el = document.getElementById(item.domId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          current = item.navId;
        }
      }

      setActive(current);
    };

    const scheduleCheck = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(evaluateActiveSection);
    };

    evaluateActiveSection();
    // Re-check after Framer Motion AnimatePresence route transition settles (~360ms)
    const settleTimer = window.setTimeout(evaluateActiveSection, 380);

    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });

    return () => {
      window.clearTimeout(settleTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, [enabled]);

  return [active, setActive];
}
