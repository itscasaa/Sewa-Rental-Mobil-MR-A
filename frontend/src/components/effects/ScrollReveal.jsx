import React from "react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

/**
 * Generic scroll-reveal wrapper — fades + slides any children into
 * view using GSAP ScrollTrigger. Use this instead of repeating the
 * hook everywhere a simple reveal is needed.
 *
 * Usage: <ScrollReveal><h2>Title</h2></ScrollReveal>
 */
export default function ScrollReveal({
  children,
  as: Tag = "div",
  className = "",
  y = 40,
  duration = 1,
  delay = 0,
  start = "top 85%",
}) {
  const ref = useScrollAnimation({ y, duration, delay, start });

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
