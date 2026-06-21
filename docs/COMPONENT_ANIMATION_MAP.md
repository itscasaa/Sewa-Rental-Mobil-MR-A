# Component Animation Map

A quick-reference table mapping every major component to the animation
technique(s) it uses. See `ANIMATION_SYSTEM.md` for the rules behind
these choices, and `GSAP_ANIMATION_GUIDE.md` / `FRAMER_MOTION_GUIDE.md`
for implementation details.

| Component | File | Animation Technique | Behavior |
|---|---|---|---|
| Hero | `components/home/Hero.jsx` | GSAP timeline + ParallaxImage | Ambient glow fade-in → line-by-line headline reveal (masked `yPercent`) → CTA slide-up; background image parallax on scroll |
| Navbar | `components/common/Navbar.jsx` | CSS transition + Framer Motion (mobile menu) | Background fades to solid on scroll (CSS transition); mobile drawer height/opacity animates open/closed |
| BrandMarquee | `components/home/BrandMarquee.jsx` | CSS `@keyframes` | Infinite horizontal scroll (`marquee-scroll`), pauses on hover via CSS |
| FeaturedCars | `components/home/FeaturedCars.jsx` | Composes CarGrid + ScrollReveal | Section title reveals on scroll; cards stagger via CarGrid |
| CarCard | `components/cars/CarCard.jsx` | Framer Motion (`cardHover`) + CSS | Lift + scale on hover; inner image zooms via `group-hover:scale-110` |
| CarGallery | `components/cars/CarGallery.jsx` | Swiper + CSS fade-up | Slide transitions between gallery images; thumbnail strip syncs main view |
| CarSpecs | `components/cars/CarSpecs.jsx` | Framer Motion (`staggerContainer` + `fadeUp`) | Spec grid items fade up in sequence as the section scrolls into view |
| InstallmentSimulator | `components/cars/InstallmentSimulator.jsx` | AnimatedCounter | Monthly payment figure animates when sliders change |
| TestDriveCTA | `components/home/TestDriveCTA.jsx` | ScrollReveal + CSS glow | Section content fades up; ambient radial glow sits behind text |
| Footer | `components/common/Footer.jsx` | None (static) | Intentionally un-animated — footer content is informational, not promotional |
| AdminDashboard (Dashboard page) | `pages/admin/Dashboard.jsx` via DashboardStats | Framer Motion (`staggerContainer` + `fadeUp`) + AnimatedCounter | Stat cards fade up in sequence on mount; numeric values count up |
| Sidebar (Admin) | `components/admin/Sidebar.jsx` | Framer Motion | Slides in from the left + fades on mount |
| CarTable (Admin) | `components/admin/CarTable.jsx` | Framer Motion | Simple fade-in on mount |
| FloatingWhatsApp | `components/common/FloatingWhatsApp.jsx` | Framer Motion + CSS `animate-ping` | Scales in after a 1s delay; persistent pulse ring draws attention |
| PageTransition (all pages) | `components/common/PageTransition.jsx` | Framer Motion (`pageTransition` variant) | Fade + 16px y-shift between routes, coordinated via `AnimatePresence` in `App.jsx` |
| ShowroomExperience | `components/home/ShowroomExperience.jsx` | ScrollReveal + ParallaxImage + AnimatedCounter | Text/stats fade up; showroom photo parallaxes; stat numbers count up |
| Testimonials | `components/home/Testimonials.jsx` | Swiper (autoplay) | Auto-rotating carousel of client quotes |
| WhyChooseUs | `components/home/WhyChooseUs.jsx` | ScrollReveal (staggered via `delay` prop) | Each reason card fades up with an incremental delay |

## Reusable Effect Primitives

These live in `components/effects/` and are composed into the
page-level components above rather than containing page-specific
logic themselves:

| Primitive | Powers |
|---|---|
| `SmoothScroll` | Site-wide Lenis smooth scrolling (mounted once in `App.jsx`) |
| `ScrollReveal` | Generic fade-up-on-scroll wrapper (GSAP ScrollTrigger) |
| `ParallaxImage` | Vertical parallax on any image (Hero, ShowroomExperience, About) |
| `MagneticButton` | Cursor-following hover for all CTA buttons (`Button.jsx`) |
| `AnimatedCounter` | Count-up numbers (Dashboard stats, ShowroomExperience stats, InstallmentSimulator) |
| `CursorGlow` | Optional ambient cursor-following glow (not currently mounted by default — available for any `relative`-positioned dark section) |
