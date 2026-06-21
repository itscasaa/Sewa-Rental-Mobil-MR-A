# Setup Guide

This guide walks through running the full project locally: frontend,
backend, and database.

## Prerequisites

- Node.js 18+ and npm
- PHP 8.0+ (CLI or via XAMPP/MAMP)
- MySQL 5.7+ / MariaDB 10.3+
- A code editor (VS Code recommended)

## 1. Frontend Setup

```bash
cd frontend
npm install
```

Create `frontend/.env`:
```env
VITE_API_BASE_URL=http://localhost/premium-car-dealer/backend
```
(Adjust the URL to match wherever your backend is served — see step 2.)

Start the dev server:
```bash
npm run dev
```
Visit `http://localhost:5173`. The frontend runs entirely on dummy data
(`frontend/src/data/dummyCars.js`) until you connect the backend — see
`FRONTEND_GUIDE.md` for how the data layer is structured.

## 2. Backend Setup

### Option A — XAMPP / MAMP (recommended for beginners)

1. Copy the `backend/` folder into your XAMPP `htdocs` directory, e.g.
   `C:/xampp/htdocs/premium-car-dealer/backend` (or
   `/Applications/MAMP/htdocs/...` on macOS).
2. Start Apache and MySQL from the XAMPP/MAMP control panel.
3. Create `backend/.env` (copy from the root `.env.example`):
   ```env
   DB_HOST=localhost
   DB_NAME=premium_car_dealer
   DB_USER=root
   DB_PASS=
   ALLOWED_ORIGINS=http://localhost:5173
   ```
4. Confirm it's working: visit
   `http://localhost/premium-car-dealer/backend/api/health.php` — you
   should see a JSON response with `"success": true`.

### Option B — PHP built-in server

```bash
cd backend
cp ../.env.example .env   # edit DB_* values
php -S localhost:8000
```
Then set `VITE_API_BASE_URL=http://localhost:8000` in `frontend/.env`.

## 3. Database Setup

1. Create a database named `premium_car_dealer` (or match whatever you
   put in `DB_NAME`).
2. Import `database/schema.sql`.
3. Import `database/seed.sql`.

Via phpMyAdmin: open the database → **Import** tab → choose file → Go
(repeat for both files, schema first).

Via CLI:
```bash
mysql -u root -p premium_car_dealer < database/schema.sql
mysql -u root -p premium_car_dealer < database/seed.sql
```

Default admin login after seeding:
- Email: `admin@premiumauto.com`
- Password: `Admin@12345`

## 4. Connecting Frontend to Backend

By default, `frontend/src/services/carService.js` uses dummy data
(`USE_DUMMY_DATA = true`). Once your backend and database are running:

1. Set `USE_DUMMY_DATA = false` in `carService.js`.
2. Uncomment the corresponding `api.get(...)` / `api.post(...)` calls.
3. Confirm `VITE_API_BASE_URL` in `frontend/.env` points to your running
   backend.

`bookingService.js` and `authService.js` are already wired to the API
and require no changes.

## 5. Environment Variables Reference

See `.env.example` at the project root. Key variables:

| Variable | Used by | Purpose |
|---|---|---|
| `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS` | backend | MySQL connection |
| `ALLOWED_ORIGINS` | backend | CORS allow-list (comma-separated) |
| `VITE_API_BASE_URL` | frontend | Base URL the frontend calls for the API |

## Troubleshooting

- **CORS errors in the browser console** → confirm your frontend origin
  is listed in `backend/.env`'s `ALLOWED_ORIGINS`.
- **"Database connection failed"** → check `DB_HOST`/`DB_USER`/`DB_PASS`
  in `backend/.env`, and confirm MySQL is running.
- **Blank car images** → see the `README.md` files inside each
  `frontend/public/images/*` folder for expected filenames; add your
  own photos there.
- **Admin login fails** → confirm `database/seed.sql` was imported
  (it creates the default admin account).
