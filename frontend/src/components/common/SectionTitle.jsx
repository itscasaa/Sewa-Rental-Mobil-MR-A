import React from "react";
import ScrollReveal from "../effects/ScrollReveal";

/**
 * Standardized section heading used across all home/page sections.
 *
 * @param {string} eyebrow - small label above the title, e.g. "OUR COLLECTION"
 * @param {string} title - main heading
 * @param {string} description - optional supporting copy
 * @param {"left"|"center"} align
 */
export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <ScrollReveal
      className={`max-w-2xl ${alignment} ${className}`}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-4xl font-semibold text-ivory sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-platinum/80">
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
