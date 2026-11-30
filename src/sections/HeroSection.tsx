import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { HeroOrbitBackdrop } from '../components/hero/HeroOrbitBackdrop';
import { HeroPortrait } from '../components/hero/HeroPortrait';
import { SITE_META } from '../data/portfolio';
import { useEnvironmentPreferences } from '../hooks/usePointerFine';

export function HeroSection() {
  const { isFinePointer, prefersReducedMotion } = useEnvironmentPreferences();
  const headlineRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion) {
      return;
    }

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetX = nx;
      targetY = ny;
    };

    const update = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (headlineRef.current) {
        headlineRef.current.style.transform = `translate3d(${(-currentX * 10).toFixed(2)}px, ${(-currentY * 6).toFixed(2)}px, 0)`;
      }
      if (portraitWrapRef.current) {
        portraitWrapRef.current.style.transform = `translate3d(${(currentX * 10).toFixed(2)}px, ${(currentY * 6).toFixed(2)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = window.requestAnimationFrame(update);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [isFinePointer, prefersReducedMotion]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden border-b border-[#242424] bg-[#0D0D0D]"
    >
      <HeroOrbitBackdrop />

      {/* Top section index badge matching reference */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-center px-5 pt-6 sm:px-8 lg:px-12 lg:pt-7">
        <div className="flex items-center gap-3">
          <span
            className="h-px w-8 bg-gradient-to-r from-transparent to-[#404016]"
            aria-hidden="true"
          />
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#A0A09A]">
            <span className="text-[#FFFE00]">01</span> / INTRODUCTION
          </p>
          <span
            className="h-px w-8 bg-gradient-to-l from-transparent to-[#404016]"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Main Centered Editorial Stage */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1520px] flex-1 flex-col items-center justify-center px-4 pb-6 pt-4 sm:px-8 lg:px-10">
        {/*
          Mobile (<md): Full-width readable headline stacked cleanly above portrait.
          Desktop (md+): Full-screen split-row headline spans left & right around the centered portrait
          so every single word of "I BUILD THINGS THAT MATTER TO THE WORLD." stays legible.
        */}
        <div className="relative flex w-full flex-col items-center justify-center md:grid md:grid-cols-1 md:place-items-center">
          {/* Background Headline Layer */}
          <div
            ref={headlineRef}
            className="pointer-events-none relative z-10 w-full select-none will-change-transform md:col-start-1 md:row-start-1 md:-translate-y-[4%]"
          >
            {/* Mobile Stacked Headline */}
            <h1 className="text-center font-display font-bold uppercase tracking-[-0.035em] md:hidden">
              <span className="block overflow-hidden">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-[clamp(2.1rem,9.5vw,3.4rem)] leading-[0.94] text-[#F2F2ED]"
                >
                  {SITE_META.heroHeadline.line1}
                </motion.span>
              </span>
              <span className="mt-1 block overflow-hidden">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.76, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-[clamp(2.4rem,10.8vw,3.9rem)] leading-[0.9] text-[#FFFE00]"
                >
                  {SITE_META.heroHeadline.line2Left} {SITE_META.heroHeadline.line2Highlight}
                </motion.span>
              </span>
              <span className="mt-1 block overflow-hidden">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-[clamp(2.1rem,9.5vw,3.4rem)] leading-[0.94]"
                >
                  <span className="text-[#F2F2ED]">{SITE_META.heroHeadline.line3Left} WORLD</span>
                  <span className="text-[#FFFE00]">.</span>
                </motion.span>
              </span>
            </h1>

            {/* Desktop Wide Full-Screen Split Composition Around Portrait */}
            <div
              aria-hidden="true"
              className="hidden w-full flex-col gap-2 font-display font-bold uppercase md:flex lg:gap-3"
            >
              {/* Row 1: I BUILD [portrait head] THINGS */}
              <div className="grid w-full grid-cols-[1fr_clamp(130px,14vw,210px)_1fr] items-center">
                <div className="overflow-hidden pr-1 text-right">
                  <motion.span
                    initial={prefersReducedMotion ? false : { y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block whitespace-nowrap text-[clamp(2.45rem,6.4vw,6.25rem)] leading-[0.92] tracking-[-0.035em] text-[#F2F2ED]"
                  >
                    I BUILD
                  </motion.span>
                </div>
                <span />
                <div className="overflow-hidden pl-1 text-left">
                  <motion.span
                    initial={prefersReducedMotion ? false : { y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block whitespace-nowrap text-[clamp(2.45rem,6.4vw,6.25rem)] leading-[0.92] tracking-[-0.035em] text-[#F2F2ED]"
                  >
                    THINGS
                  </motion.span>
                </div>
              </div>

              {/* Row 2: THAT [portrait face/shoulders] MATTER */}
              <div className="grid w-full grid-cols-[1fr_clamp(170px,18.5vw,275px)_1fr] items-center">
                <div className="overflow-hidden pr-1 text-right">
                  <motion.span
                    initial={prefersReducedMotion ? false : { y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.76, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block whitespace-nowrap text-[clamp(2.65rem,7.1vw,7.15rem)] leading-[0.88] tracking-[-0.04em] text-[#FFFE00]"
                  >
                    {SITE_META.heroHeadline.line2Left}
                  </motion.span>
                </div>
                <span />
                <div className="overflow-hidden pl-1 text-left">
                  <motion.span
                    initial={prefersReducedMotion ? false : { y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.76, delay: 0.17, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block whitespace-nowrap text-[clamp(2.65rem,7.1vw,7.15rem)] leading-[0.88] tracking-[-0.04em] text-[#FFFE00]"
                  >
                    {SITE_META.heroHeadline.line2Highlight}
                  </motion.span>
                </div>
              </div>

              {/* Row 3: TO THE [portrait torso/sleeves] WORLD. */}
              <div className="grid w-full grid-cols-[1fr_clamp(245px,28.5vw,420px)_1fr] items-center">
                <div className="overflow-hidden pr-1 text-right">
                  <motion.span
                    initial={prefersReducedMotion ? false : { y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.82, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block whitespace-nowrap text-[clamp(2.15rem,5.7vw,5.75rem)] leading-[0.92] tracking-[-0.035em] text-[#F2F2ED]"
                  >
                    {SITE_META.heroHeadline.line3Left}
                  </motion.span>
                </div>
                <span />
                <div className="overflow-hidden pl-1 text-left">
                  <motion.span
                    initial={prefersReducedMotion ? false : { y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.82, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block whitespace-nowrap text-[clamp(2.15rem,5.7vw,5.75rem)] leading-[0.92] tracking-[-0.035em]"
                  >
                    <span className="text-[#F2F2ED]">WORLD</span>
                    <span className="text-[#FFFE00]">.</span>
                  </motion.span>
                </div>
              </div>
            </div>

            {/* Accessible screen-reader h1 on desktop */}
            <h1 className="sr-only hidden md:block">
              I BUILD THINGS THAT MATTER TO THE WORLD.
            </h1>
          </div>

          {/* Foreground Portrait Cutout — Positioned in front of headline center */}
          <motion.div
            ref={portraitWrapRef}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 mt-4 w-[86%] max-w-[330px] will-change-transform sm:max-w-[380px] md:col-start-1 md:row-start-1 md:mt-0 md:w-[375px] md:max-w-none md:translate-y-[6%] lg:w-[445px] xl:w-[500px]"
          >
            <HeroPortrait />
          </motion.div>
        </div>

        {/* Centered Introduction & CTA Cluster directly below portrait fade */}
        <div className="relative z-30 mt-2 flex flex-col items-center text-center md:mt-5">
          <p className="max-w-xl font-sans text-sm leading-relaxed text-[#A0A09A] sm:text-[15px]">
            {SITE_META.heroDescription}
          </p>

          <div className="mt-6 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('work')}
              data-cursor-label="VIEW WORK"
              className="group inline-flex w-full items-center justify-center gap-2.5 bg-[#FFFE00] px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#000000] transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
            >
              <span>Explore Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              data-cursor-label="CONNECT"
              className="group inline-flex w-full items-center justify-center gap-2.5 border border-[#2E2E2E] bg-[#0D0D0D]/90 px-7 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.12em] text-[#F2F2ED] transition-colors duration-200 hover:border-[#FFFE00] hover:text-[#FFFE00] sm:w-auto"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Hero Metadata Bar */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] border-t border-[#242424]/80 px-5 py-4 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFFE00]" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A0A09A]">
              {SITE_META.location}
            </span>
          </div>

          {/* Mobile compact discipline strip */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 lg:hidden">
            {SITE_META.heroDisciplines.map((item) => (
              <span
                key={item}
                className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#707070]"
              >
                {item}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('work')}
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#A0A09A] transition-colors hover:text-[#FFFE00]"
          >
            <span>{SITE_META.scrollCue}</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
