# GSAP Animation Guide

## GSAP Setup

GSAP and the ScrollTrigger plugin are installed via npm (`gsap`) and
imported where needed:

```js
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
```

`registerPlugin` must run once per module before any ScrollTrigger is
created — every file that uses ScrollTrigger in this project
(`useScrollAnimation.js`, `ParallaxImage.jsx`, `AnimatedCounter.jsx`)
calls it at the top of the file. Calling it multiple times is safe
(GSAP no-ops on duplicate registration).

## ScrollTrigger Setup

Standard pattern used throughout the project:

```js
gsap.fromTo(
  element,
  { opacity: 0, y: 40 },
  {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: element,
      start: "top 85%",          // when element's top hits 85% down the viewport
      toggleActions: "play none none reverse",
    },
  }
);
```

For scroll-scrubbed effects (parallax), tie progress directly to
scroll position instead of playing once:

```js
gsap.fromTo(
  img,
  { yPercent: -10 },
  {
    yPercent: 10,
    ease: "none",
    scrollTrigger: {
      trigger: wrapper,
      start: "top bottom",
      end: "bottom top",
      scrub: true,               // ties tween progress to scroll position
    },
  }
);
```

## How to Animate Sections

Use the `useScrollAnimation()` hook for simple single-element reveals:

```jsx
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

function MySection() {
  const ref = useScrollAnimation({ y: 40, duration: 1 });
  return <div ref={ref}>...</div>;
}
```

Or the declarative wrapper for the same effect without writing a hook
call yourself:

```jsx
<ScrollReveal y={40} duration={1}>
  <h2>Section Title</h2>
</ScrollReveal>
```

## How to Create a Stagger Reveal

For multiple elements revealing in sequence, collect refs into an array
and pass the array to a single `gsap.fromTo` with a `stagger` option:

```jsx
const itemRefs = useRef([]);

useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.fromTo(
      itemRefs.current,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: itemRefs.current[0], start: "top 85%" },
      }
    );
  });
  return () => ctx.revert();
}, []);

// in JSX:
{items.map((item, i) => (
  <div key={item.id} ref={(el) => (itemRefs.current[i] = el)}>...</div>
))}
```

For card grids specifically, this project prefers Framer Motion's
`whileInView` + `staggerContainer()` instead (see `CarGrid.jsx`) —
reach for the GSAP pattern above only when you need scroll-scrubbed or
timeline-based choreography that Framer Motion can't express cleanly.

## How to Clean Up Animations in React

**Always** wrap GSAP code in `gsap.context()` inside `useEffect`, and
revert it in the cleanup function. This kills all tweens and
ScrollTriggers scoped to that context, preventing leaks when a
component unmounts or re-renders:

```jsx
useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.to(ref.current, { opacity: 1 /* ... */ });
  }, ref); // scope: only kill tweens targeting elements within ref.current
  return () => ctx.revert();
}, []);
```

See `useScrollAnimation.js` and `ParallaxImage.jsx` for the canonical
implementation used throughout this project.

## Example: Hero Animation

From `src/components/home/Hero.jsx` — a GSAP timeline sequencing the
glow, headline lines, and CTA buttons:

```js
const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

tl.fromTo(glowRef.current, { opacity: 0 }, { opacity: 1, duration: 1.6 })
  .fromTo(
    lineRefs.current,
    { yPercent: 120, opacity: 0 },
    { yPercent: 0, opacity: 1, duration: 1, stagger: 0.15 },
    "-=1.2" // overlap with the previous tween
  )
  .fromTo(
    ctaRef.current,
    { y: 40, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8 },
    "-=0.5"
  );

return () => tl.kill();
```

Each headline line is wrapped in an `overflow-hidden` span so the
`yPercent: 120 → 0` tween reads as a clean "reveal from below the
mask" effect rather than a simple slide.

## Example: Car Cards Animation

Card grids in this project use Framer Motion rather than GSAP for
staggered entrance (see `FRAMER_MOTION_GUIDE.md`), but the hover "lift"
on individual cards could equally be done with GSAP if you prefer:

```js
function handleMouseEnter() {
  gsap.to(cardRef.current, { y: -8, scale: 1.015, duration: 0.4, ease: "power3.out" });
}
function handleMouseLeave() {
  gsap.to(cardRef.current, { y: 0, scale: 1, duration: 0.4, ease: "power3.out" });
}
```

The image zoom-on-hover inside each card is done with a plain Tailwind
transition (`group-hover:scale-110`) rather than GSAP, since it's a
simple two-state CSS transform with no scroll/timeline coordination
needed — reach for GSAP when you need sequencing, scroll-linking, or
fine-grained easing control; reach for CSS/Tailwind for simple
two-state hovers.
