import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { MaskReveal } from '../components/common/MaskReveal';
import { ProjectVisual } from '../components/projects/ProjectVisual';
import { PROJECTS, getProjectBySlug } from '../data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [viewMode, setViewMode] = useState<'primary' | 'architecture'>('primary');

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <main id="main-content" className="min-h-screen bg-[#0D0D0D] pb-24 pt-10 sm:pt-14">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Back Breadcrumb */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#242424] pb-5">
          <Link
            to="/#work"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#A0A09A] transition-colors hover:text-[#FFFE00]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to Selected Work</span>
          </Link>

          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#707070]">
            CASE STUDY <span className="text-[#FFFE00]">{project.number}</span> / 0{PROJECTS.length}
          </span>
        </div>

        {/* Hero Title & Metadata Header */}
        <header className="grid grid-cols-1 gap-8 border-b border-[#242424] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FFFE00]">
              {project.number} — {project.category}
            </p>
            <MaskReveal>
              <h1 className="mt-3 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-[#F2F2ED] sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>
            </MaskReveal>
            <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-[#A0A09A] sm:text-lg">
              {project.subtitle}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 border border-[#242424] bg-[#101010] p-5 lg:col-span-4">
            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between border-b border-[#242424] pb-2">
                <span className="text-[#707070]">REPOSITORY</span>
                <span className="text-[#F2F2ED]">{project.repoName}</span>
              </div>
              <div className="flex justify-between border-b border-[#242424] pb-2">
                <span className="text-[#707070]">CATEGORY</span>
                <span className="text-[#F2F2ED]">{project.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#707070]">YEAR</span>
                <span className="text-[#F2F2ED]">{project.year}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 bg-[#FFFE00] px-4 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#000000] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub Repo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#2E2E2E] bg-[#161616] px-4 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.12em] text-[#F2F2ED] transition-colors hover:border-[#FFFE00] hover:text-[#FFFE00]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </header>

        {/* Visual & Architecture Interactive Stage */}
        <section aria-label="System visuals" className="mt-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A0A09A]">
              SYSTEM VISUALIZATION &amp; SCHEMATICS
            </span>
            <div className="inline-flex border border-[#242424] bg-[#101010] p-1">
              <button
                type="button"
                onClick={() => setViewMode('primary')}
                className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                  viewMode === 'primary'
                    ? 'bg-[#FFFE00] font-semibold text-[#000000]'
                    : 'text-[#A0A09A] hover:text-[#F2F2ED]'
                }`}
              >
                Interface View
              </button>
              <button
                type="button"
                onClick={() => setViewMode('architecture')}
                className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                  viewMode === 'architecture'
                    ? 'bg-[#FFFE00] font-semibold text-[#000000]'
                    : 'text-[#A0A09A] hover:text-[#F2F2ED]'
                }`}
              >
                Architecture View
              </button>
            </div>
          </div>

          <div className="min-h-[340px]">
            <ProjectVisual
              project={project}
              forceAlternate={viewMode === 'architecture'}
            />
          </div>
        </section>

        {/* Overview */}
        <section className="mt-14 grid grid-cols-1 gap-8 border-b border-[#242424] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFFE00]">
              01 / PROJECT OVERVIEW
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="font-sans text-base leading-relaxed text-[#F2F2ED]/95">
              {project.overview}
            </p>
          </div>
        </section>

        {/* Problem Statement & Proposed Solution */}
        <section className="mt-12 grid grid-cols-1 gap-6 border-b border-[#242424] pb-12 md:grid-cols-2">
          <div className="border border-[#242424] bg-[#101010] p-6 sm:p-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#A0A09A]">
              02 / PROBLEM STATEMENT
            </h2>
            <p className="mt-4 font-sans text-sm leading-relaxed text-[#A0A09A] sm:text-base">
              {project.problemStatement}
            </p>
          </div>

          <div className="border border-[#242424] bg-[#161616] p-6 sm:p-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFFE00]">
              03 / PROPOSED SOLUTION
            </h2>
            <p className="mt-4 font-sans text-sm leading-relaxed text-[#F2F2ED]/90 sm:text-base">
              {project.proposedSolution}
            </p>
          </div>
        </section>

        {/* System Architecture */}
        <section className="mt-12 border-b border-[#242424] pb-12">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFFE00]">
                04 / ARCHITECTURE
              </h2>
              <p className="mt-3 max-w-3xl font-sans text-sm leading-relaxed text-[#A0A09A] sm:text-base">
                {project.architectureSummary}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.architectureLayers.map((layer) => (
              <div
                key={layer.step}
                className="flex flex-col justify-between border border-[#242424] bg-[#101010] p-5 transition-colors hover:border-[#2E2E2E]"
              >
                <span className="font-mono text-xs text-[#FFFE00]">{layer.step}</span>
                <div className="mt-4">
                  <h3 className="font-display text-base font-semibold uppercase tracking-tight text-[#F2F2ED]">
                    {layer.title}
                  </h3>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#A0A09A]">
                    {layer.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {project.architectureImageUrl && (
            <div className="mt-6 border border-[#242424] bg-[#101010] p-5">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#707070]">
                REPOSITORY DIAGRAM — DOCS/ARCHITECTURE.PNG
              </p>
              <img
                src={project.architectureImageUrl}
                alt={project.architectureImageAlt ?? `${project.title} diagram`}
                className="mx-auto max-h-[420px] w-auto object-contain"
                loading="lazy"
              />
            </div>
          )}
        </section>

        {/* Technologies Used */}
        <section className="mt-12 grid grid-cols-1 gap-8 border-b border-[#242424] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFFE00]">
              05 / TECHNOLOGIES USED
            </h2>
          </div>
          <div className="lg:col-span-8">
            <ul className="flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="border border-[#2E2E2E] bg-[#161616] px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F2F2ED]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Implementation Details & Challenges */}
        <section className="mt-12 grid grid-cols-1 gap-8 border-b border-[#242424] pb-14 lg:grid-cols-2">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFFE00]">
              06 / IMPLEMENTATION DETAILS
            </h2>
            <ul className="mt-5 space-y-3.5">
              {project.implementationDetails.map((detail) => (
                <li
                  key={detail}
                  className="flex gap-3 border-l border-[#242424] pl-4 font-sans text-sm leading-relaxed text-[#A0A09A]"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[#FFFE00]" aria-hidden="true" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#A0A09A]">
              07 / CHALLENGES &amp; LEARNINGS
            </h2>
            <ul className="mt-5 space-y-3.5">
              {project.challengesAndLearnings.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-l border-[#242424] pl-4 font-sans text-sm leading-relaxed text-[#A0A09A]"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[#707070]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Previous / Next Case Study Switcher */}
        <nav
          aria-label="Case study pagination"
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <Link
            to={`/work/${prevProject.slug}`}
            className="group flex items-center justify-between border border-[#242424] bg-[#101010] p-5 transition-colors hover:border-[#2E2E2E] hover:bg-[#161616]"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#707070]">
                PREVIOUS PROJECT
              </span>
              <p className="mt-1 font-display text-lg font-bold uppercase text-[#F2F2ED] group-hover:text-[#FFFE00]">
                {prevProject.number} — {prevProject.title}
              </p>
            </div>
            <ArrowLeft className="h-4 w-4 text-[#A0A09A] transition-transform group-hover:-translate-x-1 group-hover:text-[#FFFE00]" />
          </Link>

          <Link
            to={`/work/${nextProject.slug}`}
            className="group flex items-center justify-between border border-[#242424] bg-[#101010] p-5 text-right transition-colors hover:border-[#2E2E2E] hover:bg-[#161616]"
          >
            <ArrowRight className="h-4 w-4 text-[#A0A09A] transition-transform group-hover:translate-x-1 group-hover:text-[#FFFE00]" />
            <div className="ml-auto">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#707070]">
                NEXT PROJECT
              </span>
              <p className="mt-1 font-display text-lg font-bold uppercase text-[#F2F2ED] group-hover:text-[#FFFE00]">
                {nextProject.number} — {nextProject.title}
              </p>
            </div>
          </Link>
        </nav>
      </div>
    </main>
  );
}
