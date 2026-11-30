import { MaskReveal } from '../components/common/MaskReveal';
import { EXPERTISE_CATEGORIES } from '../data/portfolio';

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="border-b border-[#242424] bg-[#0D0D0D] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A0A09A]">
              <span className="text-[#FFFE00]">04</span> / TECHNICAL EXPERTISE
            </p>
            <MaskReveal>
              <h2
                id="expertise-heading"
                className="mt-3 font-display text-2xl font-bold uppercase tracking-[-0.03em] text-[#F2F2ED] sm:text-4xl"
              >
                TECHNICAL INDEX
              </h2>
            </MaskReveal>
          </div>

          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#707070]">
            PRACTICAL STACK &amp; CORE FOUNDATIONS
          </span>
        </div>

        {/* Clean Typographic Technical Index */}
        <div className="border-t border-[#242424]">
          {EXPERTISE_CATEGORIES.map((category) => (
            <div
              key={category.index}
              className="group grid grid-cols-1 gap-4 border-b border-[#242424] py-6 transition-colors duration-200 hover:bg-[#101010] sm:px-3 md:grid-cols-12 md:items-center md:py-7"
            >
              <div className="flex items-center gap-4 md:col-span-4">
                <span className="font-mono text-xs font-semibold text-[#FFFE00]">
                  {category.index}
                </span>
                <span className="h-px w-5 bg-[#2E2E2E] transition-all duration-300 group-hover:w-8 group-hover:bg-[#FFFE00]" />
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F2F2ED]">
                  {category.title}
                </h3>
              </div>

              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 md:col-span-8">
                {category.items.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center gap-6 font-display text-lg font-medium tracking-tight text-[#A0A09A] transition-colors duration-200 group-hover:text-[#F2F2ED] sm:text-xl"
                  >
                    <span>{item}</span>
                    {idx < category.items.length - 1 && (
                      <span className="font-mono text-xs text-[#2E2E2E]" aria-hidden="true">
                        /
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
