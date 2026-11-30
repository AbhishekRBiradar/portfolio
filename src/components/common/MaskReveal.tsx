import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import { useEnvironmentPreferences } from '../../hooks/usePointerFine';

interface MaskRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'span';
}

export function MaskReveal({ children, delay = 0, className = '', as = 'div' }: MaskRevealProps) {
  const { prefersReducedMotion } = useEnvironmentPreferences();
  const divRef = useRef<HTMLDivElement>(null);
  const spanRef = useRef<HTMLSpanElement>(null);
  // Observe the static outer container so the translated child cannot clip itself out of intersection.
  const isInView = useInView(as === 'span' ? spanRef : divRef, { once: true, amount: 'some' });
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (isInView) {
      setRevealed(true);
    }
  }, [isInView]);

  useEffect(() => {
    if (prefersReducedMotion || revealed) {
      return;
    }

    const checkVisible = () => {
      const node = as === 'span' ? spanRef.current : divRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0 && rect.top <= window.innerHeight * 1.1) {
        setRevealed(true);
      }
    };

    const rafId = window.requestAnimationFrame(checkVisible);
    const shortTimer = window.setTimeout(checkVisible, 80);
    const settleTimer = window.setTimeout(checkVisible, 260);
    window.addEventListener('scroll', checkVisible, { passive: true });
    window.addEventListener('resize', checkVisible, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(shortTimer);
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll', checkVisible);
      window.removeEventListener('resize', checkVisible);
    };
  }, [as, prefersReducedMotion, revealed]);

  const revealMotion = {
    initial: { y: '100%', opacity: 0.01 },
    animate: revealed ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0.01 },
    transition: {
      duration: 0.58,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  };

  if (as === 'span') {
    if (prefersReducedMotion) {
      return <span className={`block ${className}`}>{children}</span>;
    }

    return (
      <span ref={spanRef} className={`block overflow-hidden ${className}`}>
        <motion.span className="block" {...revealMotion}>
          {children}
        </motion.span>
      </span>
    );
  }

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={divRef} className={`overflow-hidden ${className}`}>
      <motion.div {...revealMotion}>{children}</motion.div>
    </div>
  );
}
