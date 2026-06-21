import React from "react";
import MagneticButton from "../effects/MagneticButton";

const VARIANTS = {
  primary:
    "bg-gold text-midnight hover:bg-gold-light shadow-gold-glow",
  outline:
    "border border-gold/60 text-ivory hover:bg-gold/10",
  ghost: "text-ivory/80 hover:text-gold",
};

/**
 * Premium CTA button with built-in magnetic hover.
 *
 * @param {"primary"|"outline"|"ghost"} variant
 */
export default function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}) {
  return (
    <MagneticButton
      type={type}
      className={`rounded-full px-7 py-3 text-sm font-medium tracking-wide transition-all duration-300 ease-premium ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </MagneticButton>
  );
}
