# Lenis Smooth Scroll Guide

## Lenis Setup

Lenis is initialized once via the `useLenis()` hook
(`src/hooks/useLenis.js`):

```js
import Lenis from "lenis";

const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 1.2,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
```

Lenis requires manual driving via `requestAnimationFrame` — it doesn't
run its own internal loop. The hook handles starting/stopping this
loop and destroying the instance on unmount.

## Smooth Scroll Provider

`<SmoothScroll>` (`src/components/effects/SmoothScroll.jsx`) wraps the
hook in a React Context so any descendant component can access the
active Lenis instance without prop-drilling:

```jsx
const LenisContext = createContext(null);

export default function SmoothScroll({ children }) {
  const lenisRef = useLenis();
  return <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>;
}

export function useLenisInstance() {
  return useContext(LenisContext);
}
```

`App.jsx` mounts `<SmoothScroll>` once at the root, wrapping the entire
app — so smooth scrolling is active site-wide without per-page setup.

### Programmatic scrolling

Anywhere in the tree, call `useLenisInstance()` to get the ref and
trigger a smooth scroll-to:

```jsx
const lenisRef = useLenisInstance();

function scrollToSection() {
  lenisRef.current?.scrollTo("#brands", { offset: -80, duration: 1.5 });
}
```

## Combining Lenis with GSAP ScrollTrigger

Lenis intercepts the native scroll event, so by default
ScrollTrigger's calculations can drift out of sync with what the user
visually sees. To keep them in lockstep, hook Lenis's scroll event into
`ScrollTrigger.update()`, and use GSAP's own ticker instead of
`requestAnimationFrame` directly:

```js
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis();

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);
```

This project's current `useLenis()` hook drives Lenis with a plain
`requestAnimationFrame` loop for simplicity, which works correctly for
all the reveal/parallax effects included here (they use
`scrollTrigger.start`/`scrub` against the document's scroll position,
which Lenis keeps in sync with by default on modern browsers). If you
add more scroll-scrubbed GSAP animations and notice any drift between
the visual scroll position and trigger points, switch to the
`gsap.ticker` integration above for tighter synchronization.

## Notes

- Lenis is disabled from interfering with native anchor link behavior
  automatically for most cases; if you add custom in-page anchor links
  beyond the existing "scroll to brands" hero arrow, prefer
  `lenis.scrollTo()` over the browser's default jump for a consistent
  smooth-scroll feel.
- Respect `prefers-reduced-motion`: consider checking
  `window.matchMedia("(prefers-reduced-motion: reduce)")` in
  `useLenis.js` and skipping Lenis initialization entirely for users
  who've requested reduced motion, falling back to native scrolling.
