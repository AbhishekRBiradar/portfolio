import { SITE_META } from '../../data/portfolio';
import { InteractiveGridCanvas } from '../common/InteractiveGridCanvas';

const DOT_ROWS = 8;
const DOT_COLS = 6;

export function HeroOrbitBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle interactive coordinate grid */}
      <InteractiveGridCanvas className="opacity-70" />

      {/* Fine background editorial grain texture */}
      <div className="editorial-grain absolute inset-0 opacity-60" />

      {/* Warm editorial radial illumination behind subject */}
      <div
        className="absolute left-1/2 top-[44%] h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full md:h-[780px] md:w-[780px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 254, 0, 0.085) 0%, rgba(255, 254, 0, 0.025) 36%, rgba(13, 13, 13, 0) 68%)',
        }}
      />

      {/* Concentric circular orbital guide lines matching reference */}
      <div className="absolute left-1/2 top-[47%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFFE00]/[0.09] sm:h-[560px] sm:w-[560px] lg:h-[670px] lg:w-[670px]" />
      <div className="absolute left-1/2 top-[47%] hidden h-[740px] w-[740px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F2F2ED]/[0.05] md:block lg:h-[900px] lg:w-[900px]" />

      {/* Fine outer dark vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 42%, rgba(10, 10, 10, 0.72) 100%)',
        }}
      />

      {/* Left technical discipline stack — positioned cleanly below wide headline band */}
      <div className="absolute bottom-[11%] left-6 hidden space-y-2 lg:left-12 lg:block">
        {SITE_META.heroDisciplines.map((item) => (
          <div key={item} className="flex items-center gap-3">
            <span className="w-16 font-mono text-[10px] uppercase tracking-[0.2em] text-[#707070]">
              {item}
            </span>
            <span className="h-px w-4 bg-[#2E2E2E]" />
          </div>
        ))}
      </div>

      {/* Right staggered dot-matrix accent — positioned cleanly below wide headline band */}
      <div className="absolute bottom-[11%] right-6 hidden grid-cols-6 gap-2.5 lg:right-12 lg:grid">
        {Array.from({ length: DOT_ROWS * DOT_COLS }).map((_, index) => {
          const row = Math.floor(index / DOT_COLS);
          const col = index % DOT_COLS;
          const intensity = (row + col) / (DOT_ROWS + DOT_COLS - 2);
          const isVolt = intensity > 0.52;

          return (
            <span
              key={index}
              className="block h-[3px] w-[3px] rounded-full"
              style={{
                backgroundColor: isVolt
                  ? `rgba(255, 254, 0, ${(0.22 + intensity * 0.55).toFixed(2)})`
                  : `rgba(112, 112, 112, ${(0.18 + intensity * 0.3).toFixed(2)})`,
              }}
            />
          );
        })}
      </div>

      {/* Geometric Volt Yellow '+' registration markers */}
      <span className="absolute right-[18%] top-[12%] hidden font-mono text-base font-light text-[#FFFE00]/80 md:block">
        +
      </span>

      <div className="absolute left-6 top-[66%] hidden items-center gap-0 md:flex lg:left-12">
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#36361A]" />
        <span className="font-mono text-base font-light leading-none text-[#FFFE00]/85">+</span>
        <span className="h-px w-16 bg-gradient-to-r from-[#36361A] to-transparent" />
      </div>

      <div className="absolute right-6 top-[66%] hidden items-center gap-0 md:flex lg:right-12">
        <span className="h-px w-16 bg-gradient-to-l from-[#36361A] to-transparent" />
        <span className="font-mono text-base font-light leading-none text-[#FFFE00]/85">+</span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#36361A]" />
      </div>
    </div>
  );
}
