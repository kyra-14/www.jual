import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function useSmoothScroll(pathname: string) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof ResizeObserver === 'undefined') return;
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    try {
      lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        touchMultiplier: 1.2,
      });

      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      tick = (time: number) => {
        try {
          lenis?.raf(time * 1000);
        } catch {
          // Abaikan frame error agar tidak mematahkan loop render
        }
      };

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    } catch {
      lenisRef.current = null;
    }

    return () => {
      try {
        if (tick) gsap.ticker.remove(tick);
        lenis?.destroy();
      } catch {
        // Abaikan error saat cleanup
      } finally {
        lenisRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    try {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else if (typeof window !== 'undefined') {
        window.scrollTo(0, 0);
      }
      ScrollTrigger.refresh();
    } catch {
      if (typeof window !== 'undefined') {
        window.scrollTo(0, 0);
      }
    }
  }, [pathname]);
}
