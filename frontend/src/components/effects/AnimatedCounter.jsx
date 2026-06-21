import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates a number counting up from 0 to `value` when it scrolls
 * into view. Used for dashboard stats and price reveals.
 *
 * @param {number} value - target number
 * @param {string} prefix - e.g. "$"
 * @param {string} suffix - e.g. "+"
 * @param {number} duration - seconds (default 1.6)
 */
export default function AnimatedCounter({
  value = 0,
  prefix = "",
  suffix = "",
  duration = 1.6,
  className = "",
}) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const counter = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        val: value,
        duration,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          toggleActions: "play none none none",
        },
        onUpdate: () => setDisplay(Math.round(counter.val)),
      });
    }, el);

    return () => ctx.revert();
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}
