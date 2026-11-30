import { MaskReveal } from '../components/common/MaskReveal';
import { ABOUT_CONTENT } from '../data/portfolio';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#242424] bg-[#0D0D0D] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Heading Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A0A09A]">
              <span className="text-[#FFFE00]">03</span> / ABOUT
            </p>

            <h2
              id="about-heading"
              className="mt-4 font-display text-3xl font-bold uppercase leading-[1.02] tracking-[-0.03em] text-[#F2F2ED] sm:text-4xl lg:text-[2.8rem]"
            >
              <MaskReveal as="span">
                <span>{ABOUT_CONTENT.headingLine1}</span>
              </MaskReveal>
              <MaskReveal as="span" delay={0.1}>
                <span className="mt-1 block text-[#FFFE00]">{ABOUT_CONTENT.headingLine2}</span>
              </MaskReveal>
            </h2>

            <div className="mt-8 border-t border-[#242424] pt-6">
              <dl className="space-y-5">
                {ABOUT_CONTENT.focusAreas.map((item) => (
                  <div key={item.label} className="border-b border-[#242424] pb-4 last:border-b-0">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#707070]">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 font-sans text-sm text-[#F2F2ED]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Personal & Engineering Narrative Column */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:pl-6">
            <div className="border-l border-[#242424] pl-5 sm:pl-8">
              <p className="font-display text-xl font-medium leading-snug text-[#F2F2ED] sm:text-2xl">
                {ABOUT_CONTENT.lead}
              </p>

              <div className="mt-8 space-y-5 font-sans text-sm leading-relaxed text-[#A0A09A] sm:text-base">
                {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border border-[#242424] bg-[#101010] px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A09A]">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-[#FFFE00]" aria-hidden="true" />
                Vijaya Vittala Institute of Technology
              </span>
              <span className="text-[#707070]">·</span>
              <span>Bengaluru, India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
