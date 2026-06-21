import { useEffect, useRef } from "react";
import Lenis from "lenis";

/**
 * Initializes a Lenis smooth-scroll instance and drives it with
 * requestAnimationFrame. Returns the Lenis instance ref so other
 * effects (e.g. GSAP ScrollTrigger) can sync with it.
 *
 * See docs/LENIS_SMOOTH_SCROLL_GUIDE.md for the GSAP integration pattern.
 */
export function useLenis() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    let rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}
