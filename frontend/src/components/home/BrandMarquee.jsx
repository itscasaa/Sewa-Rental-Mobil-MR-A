import React from "react";
import brands from "../../data/brands";

/**
 * Infinite horizontal marquee of automotive brand logos.
 * Pauses on hover via the .marquee-track:hover CSS rule (animations.css).
 */
export default function BrandMarquee() {
  // Duplicate the list so the looping animation has no visible seam.
  const loopBrands = [...brands, ...brands];

  return (
    <section id="brands" className="border-y border-steel/60 bg-charcoal py-10">
      <div className="overflow-hidden">
        <div className="marquee-track flex w-max items-center gap-16">
          {loopBrands.map((brand, i) => (
            <div
              key={`${brand.id}-${i}`}
              className="flex h-10 items-center opacity-50 grayscale transition-opacity duration-300 hover:opacity-100 hover:grayscale-0"
            >
              <span className="font-display text-lg tracking-wide text-platinum">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
