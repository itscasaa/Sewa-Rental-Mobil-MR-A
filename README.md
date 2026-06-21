# Premium Car Dealer

A modern, cinematic luxury car dealer website — built as a full starter
project with a React + Vite frontend and a PHP Native + MySQL REST API
backend.

![Stack](https://img.shields.io/badge/React-Vite-149eca) ![Stack](https://img.shields.io/badge/Tailwind-CSS-38bdf8) ![Stack](https://img.shields.io/badge/PHP-Native-777bb4) ![Stack](https://img.shields.io/badge/MySQL-Database-4479a1)

## Description

Premium Car Dealer is a complete scaffold for a premium/used car
showroom website: a public-facing site for browsing inventory, booking
test drives, and contacting the dealership, plus an admin panel for
managing the vehicle catalog. The UI uses a dark luxury theme with
cinematic motion — GSAP scroll reveals, Framer Motion transitions, Lenis
smooth scrolling, and a Swiper-powered gallery.

## Stack

**Frontend:** React · Vite · Tailwind CSS · React Router · GSAP +
ScrollTrigger · Framer Motion · Lenis · Swiper · Lucide React

**Backend:** PHP Native (mysqli) · MySQL · REST-style JSON API

**Deployment:** Frontend → Vercel · Backend & DB → InfinityFree / shared
hosting / VPS

## Features

- Cinematic animated homepage (hero parallax, brand marquee, stats counters)
- Car listing with brand/price filters
- Car detail page with gallery, specs, and an interactive installment simulator
- Test drive booking and contact forms wired to the PHP API
- Admin panel: login, dashboard stats, manage/add/edit/delete cars, image upload
- Reusable animation effect components (scroll reveal, parallax, magnetic buttons, animated counters, cursor glow)
- Full REST API with standardized JSON responses
- MySQL schema + seed data ready to import

## Folder Structure

```
premium-car-dealer/
├── frontend/     React + Vite app (public site + admin panel)
├── backend/      PHP Native REST API
├── database/     MySQL schema + seed data
├── docs/         Full documentation set (setup, API, animation system, etc.)
├── .env.example  Environment variable reference
└── README.md     You are here
```

See `docs/PROJECT_STRUCTURE.md` for a full breakdown of every folder.

## Installation

### 1. Clone / extract the project
```bash
cd premium-car-dealer
```

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example ../frontend/.env   # or create frontend/.env manually
npm run dev
```
Frontend runs at `http://localhost:5173`.

### 3. Backend (local development with XAMPP/MAMP/PHP built-in server)
```bash
cd backend
cp ../.env.example .env   # then edit DB_* values
php -S localhost:8000     # or place inside your XAMPP htdocs folder
```

### 4. Database
Import `database/schema.sql` then `database/seed.sql` into MySQL (via
phpMyAdmin or the `mysql` CLI). Full instructions: `database/README.md`.

Full step-by-step setup (including XAMPP): `docs/SETUP_GUIDE.md`.

## Development Commands

| Command (run inside `frontend/`) | Purpose |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build → `frontend/dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Deployment Overview

- **Frontend** → push `frontend/` to a Git repo, import into Vercel, set
  `VITE_API_BASE_URL` to your deployed backend URL.
- **Backend** → upload the `backend/` folder to InfinityFree / shared
  hosting / a VPS, create `.env` with production DB credentials, import
  the database schema.

Full walkthrough: `docs/DEPLOYMENT_GUIDE.md`.

## Pages Included

**Public:** Home · Cars · Car Detail · About · Contact · Test Drive

**Admin:** Login · Dashboard · Manage Cars · Add Car · Edit Car

## Documentation

The `docs/` folder contains 14 detailed guides covering setup, the
frontend architecture, every backend endpoint, the database schema, the
admin panel, deployment, and the full animation system (GSAP, Framer
Motion, Lenis). Start with `docs/README.md`.

## License

This starter project is provided as-is for use as a foundation for your
own car dealer website. Replace placeholder content, images, and the
default admin password before going to production.
