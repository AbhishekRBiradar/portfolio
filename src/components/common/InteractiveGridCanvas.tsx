import { useEffect, useRef } from 'react';
import { useEnvironmentPreferences } from '../../hooks/usePointerFine';

interface InteractiveGridCanvasProps {
  className?: string;
}

/**
 * Sparse architectural coordinate field that subtly reacts to pointer proximity
 * without cluttering or tinting the deep #0D0D0D void surface.
 */
export function InteractiveGridCanvas({ className = '' }: InteractiveGridCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isFinePointer, prefersReducedMotion } = useEnvironmentPreferences();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const spacing = width < 768 ? 52 : 64;
      const influenceRadius = 170;

      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          let dx = 0;
          let dy = 0;
          let highlight = 0;

          if (pointer.active && isFinePointer && !prefersReducedMotion) {
            const distX = pointer.x - x;
            const distY = pointer.y - y;
            const dist = Math.hypot(distX, distY);
            if (dist < influenceRadius && dist > 0.001) {
              const force = 1 - dist / influenceRadius;
              highlight = force;
              dx = -(distX / dist) * force * 5;
              dy = -(distY / dist) * force * 5;
            }
          }

          if (highlight > 0.15) {
            ctx.fillStyle = `rgba(255, 254, 0, ${(0.12 + highlight * 0.45).toFixed(3)})`;
            ctx.fillRect(x + dx - 1, y + dy - 1, 2, 2);
          } else {
            ctx.fillStyle = 'rgba(242, 242, 237, 0.075)';
            ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
          }
        }
      }
    };

    const renderLoop = () => {
      draw();
      if (!prefersReducedMotion && isFinePointer) {
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    draw();

    window.addEventListener('resize', resize);
    if (isFinePointer && !prefersReducedMotion) {
      window.addEventListener('mousemove', onPointerMove, { passive: true });
      document.addEventListener('mouseleave', onPointerLeave);
      rafId = window.requestAnimationFrame(renderLoop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [isFinePointer, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
