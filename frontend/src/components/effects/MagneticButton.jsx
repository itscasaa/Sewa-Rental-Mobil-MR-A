import React, { useRef } from "react";
import gsap from "gsap";

/**
 * A button that subtly follows the cursor within its bounds, then
 * eases back to rest on mouse leave — the "magnetic hover" effect
 * used on primary CTAs throughout the site.
 *
 * Usage: <MagneticButton onClick={...}>Book a Test Drive</MagneticButton>
 */
export default function MagneticButton({
  children,
  className = "",
  strength = 0.35,
  ...props
}) {
  const ref = useRef(null);

  function handleMouseMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;

    gsap.to(el, {
      x: relX * strength,
      y: relY * strength,
      duration: 0.4,
      ease: "power3.out",
    });
  }

  function handleMouseLeave() {
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.4)",
    });
  }

  return (
    <button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex items-center justify-center transition-colors ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
