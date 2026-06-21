// Centralized animation presets so every component shares the same
// premium "motion language". See docs/ANIMATION_SYSTEM.md for the
// rules these presets encode (durations, easing, choreography).

export const EASE = [0.22, 1, 0.36, 1]; // matches --ease-premium

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: EASE } },
};

export const staggerContainer = (staggerChildren = 0.12, delayChildren = 0) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren },
  },
});

export const cardHover = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -8,
    scale: 1.015,
    transition: { duration: 0.4, ease: EASE },
  },
};

export const buttonHover = {
  rest: { scale: 1 },
  hover: { scale: 1.04, transition: { duration: 0.25, ease: EASE } },
  tap: { scale: 0.97 },
};

export const pageTransition = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.35, ease: EASE } },
};

// GSAP defaults (used via gsap.defaults() or per-tween)
export const gsapDefaults = {
  duration: 1,
  ease: "power3.out",
};
