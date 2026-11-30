import { useState, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MaskReveal } from '../components/common/MaskReveal';
import { ProjectVisual } from '../components/projects/ProjectVisual';
import { PROJECTS } from '../data/projects';
import { useEnvironmentPreferences } from '../hooks/usePointerFine';
import type { ProjectCaseStudy } from '../types/portfolio';

export function ProjectShowcaseSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-[#242424] bg-[#0D0D0D] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#242424] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A0A09A]">
              <span className="text-[#FFFE00]">02</span> / SELECTED WORK
            </p>
            <MaskReveal>
              <h2
                id="work-heading"
                className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-[#F2F2ED] sm:text-5xl"
              >
                ENGINEERED SYSTEMS
              </h2>
            </MaskReveal>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed text-[#A0A09A]">
            Five focused builds across machine learning risk analytics, computer vision,
            offline-first Android engineering, local distributed systems, and logistics
            optimization.
          </p>
        </div>

        {/* Asymmetric Editorial Showcase List */}
        <div className="space-y-8 sm:space-y-12">
          {PROJECTS.map((project, index) => (
            <ProjectEditorialRow key={project.id} project={project} reversed={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ProjectEditorialRowProps {
  project: ProjectCaseStudy;
  reversed: boolean;
}

function ProjectEditorialRow({ project, reversed }: ProjectEditorialRowProps) {
  const { isFinePointer, prefersReducedMotion } = useEnvironmentPreferences();
  const [hovered, setHovered] = useState(false);
  const [titleOffset, setTitleOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!isFinePointer || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width - 0.5;
    const ry = (e.clientY - rect.top) / rect.height - 0.5;
    setTitleOffset({ x: rx * 10, y: ry * 4 });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTitleOffset({ x: 0, y: 0 });
  };

  return (
    <article className="group">
      <Link
        to={`/work/${project.slug}`}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        data-cursor-label="CASE STUDY ↗"
        className="grid grid-cols-1 items-stretch gap-6 border border-[#242424] bg-[#101010] p-5 transition-colors duration-300 hover:border-[#2E2E2E] hover:bg-[#161616] sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-9"
      >
        {/* Editorial Content Column */}
        <div
          className={`flex flex-col justify-between lg:col-span-5 ${
            reversed ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#242424] pb-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-semibold text-[#FFFE00]">
                  {project.number}
                </span>
                <span className="h-3 w-px bg-[#242424]" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A0A09A]">
                  {project.category}
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#707070]">{project.year}</span>
            </div>

            <div className="mt-6">
              <h3
                className="font-display text-2xl font-bold uppercase tracking-[-0.025em] text-[#F2F2ED] transition-colors duration-200 group-hover:text-[#FFFE00] sm:text-3xl lg:text-[2.1rem]"
                style={{
                  transform: `translate3d(${titleOffset.x.toFixed(1)}px, ${titleOffset.y.toFixed(1)}px, 0)`,
                  transition: hovered
                    ? 'transform 120ms ease-out, color 200ms ease'
                    : 'transform 350ms ease-out, color 200ms ease',
                }}
              >
                {project.title}
              </h3>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-[#707070]">
                {project.subtitle}
              </p>
              <p className="mt-4 font-sans text-sm leading-relaxed text-[#A0A09A]">
                {project.summary}
              </p>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-[#242424]">
            <ul className="flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="border border-[#242424] bg-[#0D0D0D] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A0A09A] transition-colors group-hover:border-[#2E2E2E] group-hover:text-[#F2F2ED]"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F2F2ED] transition-colors group-hover:text-[#FFFE00]">
                Read Case Study
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center border border-[#242424] bg-[#0D0D0D] text-[#F2F2ED] transition-all duration-300 group-hover:border-[#FFFE00] group-hover:bg-[#FFFE00] group-hover:text-[#000000]">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </div>

        {/* Technical Visualization Column */}
        <div
          className={`min-h-[260px] sm:min-h-[310px] lg:col-span-7 ${
            reversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <ProjectVisual project={project} isHovered={hovered} />
        </div>
      </Link>
    </article>
  );
}
