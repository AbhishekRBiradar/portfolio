import { useEffect, useRef, useState } from 'react';
import { useEnvironmentPreferences } from '../../hooks/usePointerFine';

export function CustomCursor() {
  const { isFinePointer, prefersReducedMotion } = useEnvironmentPreferences();
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');

  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion) {
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    document.body.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let activeInteractive: HTMLElement | null = null;
    let rafId = 0;

    const resetHover = () => {
      activeInteractive = null;
      setExpanded(false);
      setCursorLabel('');
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest<HTMLElement>(
        'a, button, [role="button"], [data-cursor="expand"], [data-cursor-label]'
      ) ?? null;

      activeInteractive = interactive;
      if (interactive) {
        setExpanded(true);
        setCursorLabel(interactive.dataset.cursorLabel ?? '');
      } else {
        setExpanded(false);
        setCursorLabel('');
      }
    };

    const onMouseLeave = () => {
      setVisible(false);
      resetHover();
    };

    const tick = () => {
      // Clear stale hover badges immediately when a clicked element unmounts on route navigation.
      if (activeInteractive && !activeInteractive.isConnected) {
        resetHover();
      }

      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${currentX + 18}px, ${currentY + 18}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('blur', onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('blur', onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [isFinePointer, prefersReducedMotion]);

  if (!isFinePointer || prefersReducedMotion) {
    return null;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 rounded-full border transition-[width,height,margin,border-color,background-color,opacity] duration-200 ease-out ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${
          expanded
            ? 'h-10 w-10 -ml-5 -mt-5 border-[#FFFE00] bg-[#FFFE00]/10'
            : 'h-7 w-7 -ml-3.5 -mt-3.5 border-[#FFFE00]/75 bg-transparent'
        }`}
      />
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 -ml-[2px] -mt-[2px] h-1 w-1 rounded-full bg-[#FFFE00] transition-opacity duration-150 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <span
        ref={labelRef}
        className={`fixed left-0 top-0 whitespace-nowrap border border-[#FFFE00]/60 bg-[#0D0D0D]/95 px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] text-[#FFFE00] transition-opacity duration-150 ${
          visible && cursorLabel ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {cursorLabel}
      </span>
    </div>
  );
}
