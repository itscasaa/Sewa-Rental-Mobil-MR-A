# Animation System

This document defines the global motion language for Premium Car
Dealer — the rules every animated component should follow so the site
feels cohesive rather than like a grab-bag of effects.

## Premium Motion Language

The site should feel **confident and unhurried** — luxury automotive
brands move slowly and deliberately, never bouncy or cartoonish.
Concretely:

- Prefer **fades + subtle position shifts** (8–40px) over large
  movements, scale jumps, or rotation.
- Avoid spring/bounce easing for entrances (reserve `elastic`/`back`
  easing for small interactive feedback only, like the magnetic button
  release — see `MagneticButton.jsx`).
- Stagger related elements (card grids, spec lists, nav items) so they
  arrive as a sequence, not all at once.
- Let whitespace and timing do the work — when in doubt, animate less,
  not more.

## Duration Rules

| Animation type | Duration |
|---|---|
| Micro-interactions (button hover, icon hover) | 0.2–0.3s |
| Standard reveal (card, section element) | 0.6–1s |
| Hero / cinematic sequences | 1–1.6s per phase |
| Page transitions | 0.35–0.5s |
| Counters (AnimatedCounter) | 1.2–1.8s |

Never exceed ~1.6s for any single tween — longer than that reads as
sluggish, not premium.

## Easing Rules

- **Standard easing:** `cubic-bezier(0.22, 1, 0.36, 1)` — exported as
  `EASE` in `src/data/animationPresets.js` and as `power3.out` for
  GSAP. Use this for nearly everything: reveals, transitions, hovers.
- **Elastic/bounce easing** (`elastic.out(1, 0.4)`): reserved for the
  magnetic button's release animation only — a small moment of
  personality, not a default.
- **Scroll-scrubbed animations** (parallax): use `ease: "none"` since
  GSAP's `scrub: true` ties progress directly to scroll position.

## Scroll Reveal System

Powered by GSAP + ScrollTrigger, abstracted behind two reusable pieces:

1. `useScrollAnimation()` hook (`src/hooks/useScrollAnimation.js`) —
   returns a ref; fades + slides the element up by default (40px,
   1s, `power3.out`), triggered when the element is 85% up the
   viewport, with `toggleActions: "play none none reverse"` so it
   re-plays if scrolled back into view.
2. `<ScrollReveal>` component (`src/components/effects/ScrollReveal.jsx`)
   — wraps the hook for declarative use: `<ScrollReveal><h2>...</h2></ScrollReveal>`.

For staggered groups (card grids, spec lists), prefer Framer Motion's
`whileInView` + `staggerContainer()`/`fadeUp` variants from
`animationPresets.js` instead of manually staggering GSAP — see
`CarGrid.jsx` and `CarSpecs.jsx` for the pattern.

## Page Transition System

`<PageTransition>` (Framer Motion) wraps every page's root element:
fade + 16px y-shift in/out, 0.35–0.5s, using the shared `EASE` curve.
`App.jsx` wraps the `<Routes>` block in `<AnimatePresence mode="wait">`
so the outgoing page finishes its exit animation before the incoming
page enters.

## Hover Animation System

- **Buttons:** `<MagneticButton>` — cursor-following translate within
  the button's bounds (GSAP, `power3.out`, 0.4s), elastic release on
  mouse leave.
- **Cards:** Framer Motion `cardHover` variant (`animationPresets.js`)
  — lift `-8px` + `scale(1.015)`, 0.4s, shared `EASE`. Combined with a
  CSS `group-hover:scale-110` on the inner image for a parallax-like
  zoom (see `CarCard.jsx`).
- **Links/nav items:** simple color transition, no movement (`transition-colors`).

## Performance Rules

1. **Always clean up.** Every GSAP effect that uses `useEffect` must
   return a cleanup function — prefer `gsap.context()` + `ctx.revert()`
   (see `useScrollAnimation.js`, `ParallaxImage.jsx`) so tweens and
   ScrollTriggers don't leak across route changes or re-renders.
2. **Respect `prefers-reduced-motion`.** `globals.css` includes a
   global media query that collapses animation/transition durations to
   near-zero. `CursorGlow` additionally disables itself entirely under
   reduced motion or on touch devices.
3. **Avoid animating layout properties.** Stick to `transform` and
   `opacity` wherever possible (already the case across all effect
   components) — never animate `width`/`height`/`top`/`left` directly.
4. **Don't stack too many ScrollTriggers on one page.** Prefer the
   shared `<ScrollReveal>` wrapper over ad-hoc `useScrollAnimation`
   calls so triggers stay predictable and easy to audit.
5. **Lazy-trigger expensive effects.** `AnimatedCounter` and scroll
   reveals only fire once elements approach the viewport
   (`start: "top 85%"` / `"top 90%"`), not on initial page load.

## See Also

- `GSAP_ANIMATION_GUIDE.md` — GSAP/ScrollTrigger setup and code examples
- `FRAMER_MOTION_GUIDE.md` — Framer Motion variants and patterns
- `LENIS_SMOOTH_SCROLL_GUIDE.md` — Lenis + GSAP ScrollTrigger integration
- `COMPONENT_ANIMATION_MAP.md` — which animation powers which component
