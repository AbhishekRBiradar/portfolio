import { useEffect, useRef, useState } from 'react';

interface HeroPortraitProps {
  className?: string;
}

const PNG_SRC = '/portrait-cutout.png';
const CHROMA_SRC = '/portrait-chroma.jpg';

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Renders the foreground editorial portrait over the headline.
 * Supports pre-keyed PNG (`/portrait-cutout.png`) or automatic client-side
 * blue-screen chroma removal + edge despill + chest fade from `/portrait-chroma.jpg`.
 */
export function HeroPortrait({ className = '' }: HeroPortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [resolvedPngUrl, setResolvedPngUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<'loading' | 'png' | 'chroma' | 'missing'>('loading');

  useEffect(() => {
    let cancelled = false;

    const tryLoadChroma = () => {
      const chromaImg = new Image();
      chromaImg.crossOrigin = 'anonymous';
      chromaImg.onload = () => {
        if (cancelled) return;
        const canvas = canvasRef.current;
        if (!canvas) return;

        const w = chromaImg.naturalWidth;
        const h = chromaImg.naturalHeight;
        canvas.width = w;
        canvas.height = h;

        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;

        ctx.drawImage(chromaImg, 0, 0, w, h);
        const frame = ctx.getImageData(0, 0, w, h);
        const data = frame.data;

        for (let y = 0; y < h; y++) {
          // Smooth bottom chest fade into #0D0D0D void surface
          const verticalRatio = y / h;
          const bottomFade =
            verticalRatio > 0.8 ? 1 - smoothstep(0.8, 0.99, verticalRatio) : 1;

          for (let x = 0; x < w; x++) {
            const idx = (y * w + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            let b = data[idx + 2];

            const maxRG = Math.max(r, g);
            const blueness = b - maxRG;

            let keyAlpha = 1;
            if (blueness > 18) {
              keyAlpha = 1 - smoothstep(18, 86, blueness);
              // Suppress blue fringe spill on anti-aliased hair and sleeve boundaries
              if (blueness > 18) {
                b = Math.min(b, maxRG + 6);
                data[idx + 2] = b;
              }
            }

            const finalAlpha = Math.round(255 * keyAlpha * bottomFade);
            data[idx + 3] = finalAlpha;
          }
        }

        ctx.putImageData(frame, 0, 0);
        setStatus('chroma');
      };

      chromaImg.onerror = () => {
        if (!cancelled) {
          setStatus('missing');
        }
      };

      chromaImg.src = CHROMA_SRC;
    };

    const pngProbe = new Image();
    pngProbe.onload = () => {
      if (cancelled) return;
      setResolvedPngUrl(PNG_SRC);
      setStatus('png');
    };
    pngProbe.onerror = () => {
      if (!cancelled) {
        tryLoadChroma();
      }
    };
    pngProbe.src = PNG_SRC;

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className={`relative flex items-end justify-center select-none ${className}`}>
      {/* Subtle Volt Yellow rim atmosphere behind portrait silhouette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[34%] h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 254, 0, 0.16) 0%, rgba(255, 254, 0, 0.04) 48%, transparent 72%)',
        }}
      />

      {status === 'png' && resolvedPngUrl && (
        <img
          src={resolvedPngUrl}
          alt="Abhishek R Biradar — AI/ML engineering student and software developer"
          className="relative z-10 h-auto w-full object-contain drop-shadow-[0_18px_40px_rgba(0,0,0,0.85)]"
          style={{
            maskImage: 'linear-gradient(to bottom, black 82%, transparent 99%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 99%)',
          }}
          loading="eager"
          decoding="async"
        />
      )}

      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Abhishek R Biradar — AI/ML engineering student and software developer"
        className={`relative z-10 h-auto w-full object-contain drop-shadow-[0_18px_40px_rgba(0,0,0,0.85)] ${
          status === 'chroma' ? 'block' : 'hidden'
        }`}
      />

      {status === 'missing' && (
        <div className="relative z-10 flex aspect-[4/3] w-full flex-col items-center justify-center border border-[#242424] bg-[#101010]/90 px-6 text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FFFE00]">
            PORTRAIT ASSET READY TO SYNC
          </span>
          <p className="mt-2 max-w-xs font-sans text-xs leading-relaxed text-[#A0A09A]">
            Run <code className="text-[#F2F2ED]">npm run setup:portrait</code> or place{' '}
            <code className="text-[#F2F2ED]">public/portrait-chroma.jpg</code> to render the
            foreground cutout.
          </p>
        </div>
      )}
    </div>
  );
}
