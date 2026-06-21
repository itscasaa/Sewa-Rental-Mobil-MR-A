# Framer Motion Guide

Framer Motion handles component-level transitions, hover/tap feedback,
and viewport-triggered staggers — GSAP handles scroll-scrubbed and
timeline-based choreography (see `GSAP_ANIMATION_GUIDE.md`). Shared
variants live in `src/data/animationPresets.js` so every component
pulls from the same motion language.

## Page Transition Variants

```js
// src/data/animationPresets.js
export const pageTransition = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.35, ease: EASE } },
};
```

Used via `<PageTransition>` (`src/components/common/PageTransition.jsx`):

```jsx
export default function PageTransition({ children }) {
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>
      {children}
    </motion.div>
  );
}
```

Every page component (`Home`, `Cars`, `CarDetail`, etc.) wraps its
return value in `<PageTransition>`. `App.jsx` wraps the `<Routes>`
block in `<AnimatePresence mode="wait">` with `key={location.pathname}`
on `<Routes>` so exit animations complete before the next page mounts.

## Card Hover Variants

```js
export const cardHover = {
  rest: { y: 0, scale: 1 },
  hover: { y: -8, scale: 1.015, transition: { duration: 0.4, ease: EASE } },
};
```

Used in `CarCard.jsx`:

```jsx
<motion.div initial="rest" whileHover="hover" animate="rest" variants={cardHover}>
  ...
</motion.div>
```

## Button Hover Variants

```js
export const buttonHover = {
  rest: { scale: 1 },
  hover: { scale: 1.04, transition: { duration: 0.25, ease: EASE } },
  tap: { scale: 0.97 },
};
```

Most CTA buttons in this project use `<MagneticButton>` (GSAP-based
cursor-follow) instead of `buttonHover`, but this variant is available
for any simple Framer Motion button that doesn't need the magnetic
effect — e.g.:

```jsx
<motion.button variants={buttonHover} initial="rest" whileHover="hover" whileTap="tap">
  Click Me
</motion.button>
```

## Modal Animation

This starter doesn't ship a modal component, but the recommended
pattern for adding one (e.g. a car quick-view modal) is:

```jsx
<AnimatePresence>
  {isOpen && (
    <>
      <motion.div
        className="fixed inset-0 bg-black/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        className="glass-card fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl p-8"
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        {children}
      </motion.div>
    </>
  )}
</AnimatePresence>
```

## Route Animation

Handled at the `App.jsx` level (not per-route) — see "Page Transition
Variants" above. Individual route components don't need their own
`AnimatePresence`; they only need to wrap their content in
`<PageTransition>`.

## Stagger Containers (Card Grids, Spec Lists)

```js
export const staggerContainer = (staggerChildren = 0.12, delayChildren = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
```

Used in `CarGrid.jsx`:

```jsx
<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.15 }}
  variants={staggerContainer(0.1)}
>
  {cars.map((car) => (
    <motion.div key={car.id} variants={fadeUp}>
      <CarCard car={car} />
    </motion.div>
  ))}
</motion.div>
```

`viewport={{ once: true }}` ensures the stagger only plays the first
time it scrolls into view, matching the "play once" feel used
throughout the site (see `ANIMATION_SYSTEM.md`'s performance rules).
