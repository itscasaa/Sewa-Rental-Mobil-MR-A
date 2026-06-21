# Deployment Guide

## Frontend → Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. In Vercel, **Import Project** and select the repo.
3. Set the **Root Directory** to `frontend`.
4. Build settings (Vercel auto-detects Vite, but confirm):
   - Build command: `npm run build`
   - Output directory: `dist`
5. Add an environment variable:
   - `VITE_API_BASE_URL` = your deployed backend URL (e.g.
     `https://api.yourdomain.com/backend`)
6. Deploy. Vercel will give you a `*.vercel.app` URL (or attach your
   own domain under Project Settings → Domains).

Re-deploy whenever you push to the connected branch, or change env vars
and trigger a redeploy from the Vercel dashboard.

## Backend → Shared Hosting (e.g. InfinityFree) or VPS

### Shared hosting (InfinityFree or similar)

1. Create a MySQL database through your hosting control panel; note the
   host, database name, username, and password.
2. Upload the contents of `backend/` to your hosting account (via FTP
   or the file manager) — typically into a subdirectory like
   `public_html/backend` or a dedicated subdomain.
3. Create `backend/.env` on the server with your production DB
   credentials and `ALLOWED_ORIGINS` set to your Vercel frontend URL:
   ```env
   DB_HOST=sql.yourhost.com
   DB_NAME=your_db_name
   DB_USER=your_db_user
   DB_PASS=your_db_password
   ALLOWED_ORIGINS=https://your-frontend.vercel.app
   ```
4. Import `database/schema.sql` then `database/seed.sql` via
   phpMyAdmin (provided by most shared hosts).
5. Ensure `backend/uploads/cars/` is writable (chmod 755 or 775
   depending on your host's PHP user).
6. Visit `https://yourdomain.com/backend/api/health.php` to confirm
   the API and database connection are working.

### VPS (more control, recommended for production traffic)

1. Install PHP 8+, MySQL, and a web server (Nginx or Apache).
2. Point a virtual host's document root at the `backend/` folder (or a
   parent folder containing it), with PHP-FPM configured.
3. Set environment variables via `.env` (same as above) or your
   process manager / systemd unit.
4. Import the database schema and seed data as above.
5. Set up HTTPS (Let's Encrypt via Certbot is the standard free option).
6. Consider putting Nginx in front with rate limiting on `/api/login.php`
   to slow down brute-force attempts.

## Database Import (Recap)

```bash
mysql -u DB_USER -p DB_NAME < database/schema.sql
mysql -u DB_USER -p DB_NAME < database/seed.sql
```
Or via phpMyAdmin: Import tab → choose file → Go (schema first, then seed).

**Before going live:** change the default admin password (see
`database/README.md`) and remove or change any sample data you don't
want public.

## Environment Variable Setup (Recap)

| Variable | Where | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Vercel project settings | `https://api.yourdomain.com/backend` |
| `DB_HOST` / `DB_NAME` / `DB_USER` / `DB_PASS` | `backend/.env` on the server | host-specific |
| `ALLOWED_ORIGINS` | `backend/.env` | `https://your-frontend.vercel.app` |

## CORS Setup

`backend/config/cors.php` only allows origins listed in
`ALLOWED_ORIGINS` (comma-separated). After deploying the frontend,
update this to your real Vercel URL(s) — include both the production
domain and any preview deployment domains you test against, or
requests will be silently blocked by the browser.

## Common Deployment Problems

| Symptom | Likely cause | Fix |
|---|---|---|
| Frontend loads but no cars/data appears | `VITE_API_BASE_URL` wrong, or `USE_DUMMY_DATA` still `true` | Check `.env` value; flip the flag in `carService.js` |
| Browser console shows CORS errors | Frontend origin not in `ALLOWED_ORIGINS` | Add the exact origin (including `https://`) to `backend/.env` |
| Admin login works locally but not in prod | Session cookies blocked by `SameSite`/`Secure` mismatch over HTTP | Serve the backend over HTTPS; `auth.php` sets `secure` based on `$_SERVER['HTTPS']` |
| "Database connection failed" | Wrong credentials, or DB not yet created on host | Re-check `backend/.env`; confirm the database exists |
| Image uploads fail (500 error) | `backend/uploads/cars/` not writable | `chmod 755` (or `775`) the folder via FTP/SSH |
| 404 on `/cars/some-slug` after refresh (Vercel) | SPA routing not configured | Vercel handles this automatically for Vite SPAs; if using a custom server, add a rewrite-all-to-`index.html` rule |
