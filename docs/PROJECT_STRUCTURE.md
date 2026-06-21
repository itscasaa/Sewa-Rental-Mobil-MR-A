# Project Structure

A guide to every main folder in the repository and what it's responsible for.

```
premium-car-dealer/
├── frontend/        React + Vite application
├── backend/         PHP Native REST API
├── database/        MySQL schema + seed data
├── docs/            This documentation set
├── .env.example     Environment variable reference
├── .gitignore
└── README.md
```

## frontend/

| Folder | Purpose |
|---|---|
| `public/images/` | Static image assets, organized by use (`cars/`, `hero/`, `brands/`, `showroom/`) |
| `public/icons/` | Favicon and other static icons |
| `src/assets/styles/` | Global CSS: Tailwind entry, design tokens (`variables.css`), ambient keyframes (`animations.css`) |
| `src/components/common/` | Site-wide UI: Navbar, Footer, Button, SectionTitle, FloatingWhatsApp, PageTransition |
| `src/components/home/` | Homepage-only sections: Hero, BrandMarquee, FeaturedCars, WhyChooseUs, ShowroomExperience, TestDriveCTA, Testimonials |
| `src/components/cars/` | Car listing/detail UI: CarCard, CarGrid, CarFilter, CarGallery, CarSpecs, InstallmentSimulator |
| `src/components/admin/` | Admin panel UI: AdminLayout, Sidebar, CarForm, CarTable, DashboardStats |
| `src/components/effects/` | Reusable animation primitives: SmoothScroll, ScrollReveal, ParallaxImage, MagneticButton, AnimatedCounter, CursorGlow |
| `src/pages/` | Route-level page components, including `pages/admin/` for the admin panel |
| `src/data/` | Static/dummy data: `dummyCars.js`, `brands.js`, `navigation.js`, `animationPresets.js` |
| `src/hooks/` | Custom React hooks: `useCars`, `useScrollAnimation`, `useLenis` |
| `src/services/` | API layer: `api.js` (base fetch client), `carService.js`, `bookingService.js`, `authService.js` |
| `src/utils/` | Pure helper functions: currency/mileage formatting, installment math, WhatsApp link building |

## backend/

| Folder | Purpose |
|---|---|
| `api/` | Public REST endpoints: cars, car-detail, brands, booking, contact, login, logout, upload-car-image, health |
| `admin/` | Admin-only endpoints (require an authenticated session): create-car, update-car, delete-car, get-dashboard-stats |
| `config/` | `database.php` (mysqli connection), `cors.php` (CORS headers), `env.php` (.env loader) |
| `uploads/cars/` | Uploaded car images land here (gitignored except `.gitkeep`) |
| `helpers/` | Shared utilities: `response.php` (JSON helpers), `validation.php`, `auth.php` (session auth) |

## database/

| File | Purpose |
|---|---|
| `schema.sql` | Creates all 7 tables with foreign keys and indexes |
| `seed.sql` | Sample brands, cars, gallery images, and one admin login |
| `README.md` | Import instructions |

## docs/

Fourteen guides covering setup, structure, frontend, backend API,
database schema, admin panel usage, deployment, and the full animation
system (GSAP, Framer Motion, Lenis). See `docs/README.md` for the index.
