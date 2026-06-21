import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Applies a subtle vertical parallax to an image as the user scrolls
 * past its container. Used in the Hero and Car Detail gallery.
 *
 * @param {string} src
 * @param {string} alt
 * @param {number} strength - parallax travel distance in px (default 80)
 * @param {string} className - classes for the OUTER wrapper (sets overflow/height)
 * @param {string} imgClassName - classes for the inner <img>
 */
export default function ParallaxImage({
  src,
  alt = "",
  strength = 80,
  className = "",
  imgClassName = "",
}) {
  const wrapperRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const img = imgRef.current;
    if (!wrapper || !img) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -strength / 10 },
        {
          yPercent: strength / 10,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, wrapper);

    return () => ctx.revert();
  }, [strength]);

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`h-[120%] w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
