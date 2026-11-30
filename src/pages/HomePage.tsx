import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { initScrollChoreography } from '../animations/scrollChoreography';
import { useEnvironmentPreferences } from '../hooks/usePointerFine';
import { AboutSection } from '../sections/AboutSection';
import { ContactSection } from '../sections/ContactSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { ExpertiseSection } from '../sections/ExpertiseSection';
import { HeroSection } from '../sections/HeroSection';
import { ProjectShowcaseSection } from '../sections/ProjectShowcaseSection';

export function HomePage() {
  const containerRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const { prefersReducedMotion } = useEnvironmentPreferences();

  useEffect(() => {
    const cleanup = initScrollChoreography(containerRef.current, prefersReducedMotion);
    return cleanup;
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, [location.hash, prefersReducedMotion]);

  return (
    <main ref={containerRef} id="main-content" className="relative">
      <HeroSection />
      <ProjectShowcaseSection />
      <AboutSection />
      <ExpertiseSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  );
}
