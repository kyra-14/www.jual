import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal(containerRef: RefObject<HTMLElement | null>, triggerKey?: string) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || navigator.userAgent.includes('jsdom')) {
      return;
    }

    try {
      const ctx = gsap.context(() => {
        const items = gsap.utils.toArray<HTMLElement>('[data-reveal]');
        items.forEach((item, index) => {
          gsap.from(item, {
            y: 22,
            opacity: 0,
            duration: 0.55,
            delay: Math.min(index * 0.04, 0.2),
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: item,
              start: 'top 88%',
              once: true,
            },
          });
        });
      }, container);

      return () => {
        ctx.revert();
      };
    } catch {
      return undefined;
    }
  }, [containerRef, triggerKey]);
}
