import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Registers clean ScrollTrigger mask reveals inside a scoped container. */
export function initScrollChoreography(container: HTMLElement | null, reducedMotion: boolean) {
  if (!container || reducedMotion) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    const lineReveals = gsap.utils.toArray<HTMLElement>('[data-gsap="mask-line"]');
    lineReveals.forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: 108, opacity: 0.001 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });

    const ruleLines = gsap.utils.toArray<HTMLElement>('[data-gsap="rule-expand"]');
    ruleLines.forEach((line) => {
      gsap.fromTo(
        line,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.85,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: line,
            start: 'top 90%',
            once: true,
          },
        }
      );
    });

    const timelineTrack = container.querySelector<HTMLElement>('[data-gsap="timeline-spine"]');
    if (timelineTrack) {
      gsap.fromTo(
        timelineTrack,
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineTrack,
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: 0.4,
          },
        }
      );
    }
  }, container);

  return () => ctx.revert();
}
