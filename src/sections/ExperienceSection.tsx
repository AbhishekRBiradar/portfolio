import { MaskReveal } from '../components/common/MaskReveal';
import { ACHIEVEMENTS, TIMELINE_ENTRIES } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[#242424] bg-[#101010] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-[#242424] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A0A09A]">
              <span className="text-[#FFFE00]">05</span> / EXPERIENCE &amp; EDUCATION
            </p>
            <MaskReveal>
              <h2
                id="experience-heading"
                className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-[#F2F2ED] sm:text-5xl"
              >
                BACKGROUND &amp; OPERATIONS
              </h2>
            </MaskReveal>
          </div>
          <p className="font-sans text-sm leading-relaxed text-[#A0A09A] lg:col-span-5">
            Academic engineering track, department event leadership, and real-world logistics
            operations exposure.
          </p>
        </div>

        {/* Minimal Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Background & GSAP animated vertical spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-2 w-px bg-[#242424] sm:left-[11px]"
          />
          <div
            data-gsap="timeline-spine"
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-2 w-px bg-[#FFFE00] sm:left-[11px]"
          />

          <div className="space-y-8 sm:space-y-10">
            {TIMELINE_ENTRIES.map((entry) => (
              <article
                key={entry.id}
                className="relative border border-[#242424] bg-[#161616] p-6 transition-colors duration-200 hover:border-[#2E2E2E] sm:p-8"
              >
                {/* Node marker on vertical spine */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[23px] top-8 h-2.5 w-2.5 border border-[#FFFE00] bg-[#0D0D0D] sm:-left-[35px]"
                />

                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242424] pb-4">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFFE00]">
                    {entry.type}
                  </span>
                  <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#707070]">
                    <span>{entry.period}</span>
                    <span>·</span>
                    <span>{entry.location}</span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h3 className="font-display text-xl font-bold uppercase tracking-tight text-[#F2F2ED] sm:text-2xl">
                      {entry.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#A0A09A]">
                      {entry.organization}
                    </p>
                  </div>

                  <div className="lg:col-span-7">
                    <p className="font-sans text-sm leading-relaxed text-[#F2F2ED]/90">
                      {entry.description}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {entry.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 font-sans text-xs leading-relaxed text-[#A0A09A] sm:text-sm"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 bg-[#FFFE00]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Verified Achievements Index */}
        <div className="mt-16 border-t border-[#242424] pt-12">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FFFE00]">
                ACHIEVEMENTS
              </p>
              <MaskReveal>
                <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-[-0.025em] text-[#F2F2ED] sm:text-3xl">
                  RECOGNITION &amp; SUMMITS
                </h3>
              </MaskReveal>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#707070]">
              COMPETITIONS &amp; CONFERENCES
            </span>
          </div>

          <div className="border-t border-[#242424]">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.id}
                className="group grid grid-cols-1 gap-3 border-b border-[#242424] py-5 transition-colors duration-200 hover:bg-[#161616] sm:px-4 md:grid-cols-12 md:items-center"
              >
                <div className="flex items-center gap-4 md:col-span-5">
                  <span className="font-mono text-xs font-semibold text-[#FFFE00]">
                    {item.index}
                  </span>
                  <span className="h-px w-4 bg-[#2E2E2E] transition-all duration-300 group-hover:w-7 group-hover:bg-[#FFFE00]" />
                  <span className="font-display text-base font-bold uppercase tracking-tight text-[#F2F2ED] sm:text-lg">
                    {item.event}
                  </span>
                </div>

                <div className="md:col-span-3">
                  <span className="inline-block border border-[#242424] bg-[#0D0D0D] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFFE00]">
                    {item.distinction}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-start gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[#A0A09A] md:col-span-4 md:justify-end">
                  <span>{item.location}</span>
                  <span className="text-[#707070]">·</span>
                  <span className="text-[#F2F2ED]">{item.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
