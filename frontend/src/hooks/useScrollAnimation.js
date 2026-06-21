import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Reveals an element on scroll using GSAP + ScrollTrigger.
 * Returns a ref to attach to the target DOM node.
 *
 * @param {Object} options
 * @param {number} options.y - starting Y offset in px (default 40)
 * @param {number} options.duration - tween duration in seconds (default 1)
 * @param {number} options.delay - tween delay in seconds (default 0)
 * @param {string} options.start - ScrollTrigger start position (default "top 85%")
 */
export function useScrollAnimation({
  y = 40,
  duration = 1,
  delay = 0,
  start = "top 85%",
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: "play none none reverse",
          },
        }
      );
    }, el);

    return () => ctx.revert(); // cleanup: kills tweens + ScrollTriggers scoped to el
  }, [y, duration, delay, start]);

  return ref;
}
