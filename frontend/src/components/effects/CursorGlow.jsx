import React, { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * A soft gold radial glow that follows the cursor — an ambient
 * premium touch layered over hero/dark sections. Mount once per
 * section that should have the effect (it's absolutely positioned
 * relative to its parent, so the parent needs `relative`).
 *
 * Automatically disabled on touch devices and respects
 * prefers-reduced-motion.
 */
export default function CursorGlow({ size = 400, color = "rgba(201,166,86,0.18)" }) {
  const glowRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || isTouchDevice) return;

    const glow = glowRef.current;
    const parent = glow?.parentElement;
    if (!glow || !parent) return;

    function handleMouseMove(e) {
      const rect = parent.getBoundingClientRect();
      gsap.to(glow, {
        x: e.clientX - rect.left - size / 2,
        y: e.clientY - rect.top - size / 2,
        duration: 0.6,
        ease: "power3.out",
      });
    }

    parent.addEventListener("mousemove", handleMouseMove);
    return () => parent.removeEventListener("mousemove", handleMouseMove);
  }, [size]);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 -z-10 rounded-full blur-3xl"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
      }}
    />
  );
}
