# Frontend Guide

## React Architecture

The frontend is a single-page application built with React 18 and Vite.
`src/main.jsx` mounts `<App />` inside a `<BrowserRouter>`. `App.jsx` is
the composition root: it wraps everything in `<SmoothScroll>` (Lenis),
renders the public `<Navbar>`/`<Footer>` conditionally (hidden on
`/admin/*` routes), and defines all routes via React Router.

## Component Structure

Components are organized by *where they're used*, not by type:

- `components/common/` — used on every page (Navbar, Footer, Button…)
- `components/home/` — only composed into `pages/Home.jsx`
- `components/cars/` — used by `pages/Cars.jsx` and `pages/CarDetail.jsx`
- `components/admin/` — used only inside `pages/admin/*`
- `components/effects/` — animation primitives, imported anywhere

This keeps page-specific components from leaking into unrelated parts
of the app, while `effects/` and `common/` stay genuinely reusable.

## Routing

Defined in `src/App.jsx` using React Router v6:

```jsx
<Routes location={location} key={location.pathname}>
  <Route path="/" element={<Home />} />
  <Route path="/cars" element={<Cars />} />
  <Route path="/cars/:slug" element={<CarDetail />} />
  ...
  <Route path="/admin/login" element={<Login />} />
  <Route path="/admin/dashboard" element={<Dashboard />} />
  ...
</Routes>
```

Admin routes are NOT nested under a layout route — instead, each admin
page wraps itself in `<AdminLayout>`, which redirects to `/admin/login`
if `isAuthenticated()` returns false. This keeps the routing table flat
and easy to scan.

Page transitions are handled by wrapping each page's return value in
`<PageTransition>` (Framer Motion fade + y-shift) and wrapping the
`<Routes>` block in `<AnimatePresence mode="wait">`.

## Services (API Layer)

All HTTP calls go through `src/services/`:

- `api.js` — a thin wrapper around `fetch` that sets headers, includes
  cookies (`credentials: 'include'`), and normalizes errors.
- `carService.js` — car CRUD. Currently backed by `dummyCars.js`
  (`USE_DUMMY_DATA = true`); flip that flag and uncomment the `api.*`
  calls once your backend is running (see `SETUP_GUIDE.md`).
- `bookingService.js` — test drive + contact form submission. Already
  wired to the live API.
- `authService.js` — admin login/logout, session-token bookkeeping in
  `sessionStorage`.

This separation means components never call `fetch` directly — they
call a service function, which makes swapping dummy data for a real API
a one-file change.

## Hooks

- `useCars(filters)` — wraps `carService.getAllCars()` with
  loading/error state, re-fetching whenever `filters` changes.
- `useScrollAnimation(options)` — returns a ref that GSAP
  ScrollTrigger animates into view; powers `<ScrollReveal>`.
- `useLenis()` — initializes and drives the Lenis smooth-scroll
  instance; powers `<SmoothScroll>`.

## Styling

Tailwind CSS is configured with a custom luxury palette (see
`tailwind.config.js`): `midnight`, `charcoal`, `graphite`, `steel` for
dark surfaces, `gold`/`gold-light`/`gold-dark` for the primary accent,
`platinum`/`ivory` for text, and `electric` as a secondary accent.

Global styles live in `src/assets/styles/`:
- `variables.css` — CSS custom properties mirroring the Tailwind theme,
  for use in plain CSS or inline styles
- `globals.css` — resets, `.glass-card`, `.container-premium`, and
  other reusable utility classes
- `animations.css` — small ambient `@keyframes` (marquee, shimmer, glow)

Components should prefer Tailwind utility classes; reach for the
`.glass-card` / `.container-premium` helper classes for consistency,
and only add new CSS when a Tailwind utility genuinely can't express
the design.

## Dummy Data

`src/data/dummyCars.js` mirrors the shape of the `cars` + `car_images`
backend tables, so swapping it for live API data later requires no
component changes — only updating `carService.js`. `brands.js` and
`navigation.js` similarly back the brand marquee/filter and the
nav/footer links respectively. `animationPresets.js` centralizes
Framer Motion variants and easing so every component shares the same
"motion language" (see `ANIMATION_SYSTEM.md`).
