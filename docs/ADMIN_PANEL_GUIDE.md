# Admin Panel Guide

The admin panel lives under `/admin/*` routes and is excluded from the
public Navbar/Footer (see `App.jsx`'s `isAdminRoute` check).

## Admin Login

URL: `/admin/login`

Enter the admin email/password (default seed credentials:
`admin@premiumauto.com` / `Admin@12345` — see `database/README.md`).
On success, `authService.login()` calls `POST /api/login.php`, which
starts a PHP session; the browser stores the session cookie
automatically. `sessionStorage` also stores a token flag so
`isAuthenticated()` can gate routes client-side without an extra
network call.

All other `/admin/*` pages wrap themselves in `<AdminLayout>`, which
redirects to `/admin/login` if `isAuthenticated()` is false.

## Dashboard

URL: `/admin/dashboard`

Shows four animated stat cards (Total Vehicles, Available Now, Pending
Bookings, Total Inventory Value) via `<DashboardStats>`. Currently
computed from `dummyCars.js` on the frontend — connect to
`GET /admin/get-dashboard-stats.php` for live data (see
`BACKEND_API_GUIDE.md`).

## Manage Cars

URL: `/admin/cars`

Lists every car in a `<CarTable>` with edit/delete actions per row.
Deleting prompts a confirmation dialog, then calls
`carService.deleteCar(id)` (wire to `POST /admin/delete-car.php`).

## Add Car

URL: `/admin/cars/add`

Renders `<CarForm>` with empty defaults. On submit, calls
`carService.createCar()` → `POST /admin/create-car.php`, then redirects
to Manage Cars.

## Edit Car

URL: `/admin/cars/edit/:id`

Loads the car by id (currently from `dummyCars.js`; swap for
`getCarById()` once connected to the API), pre-fills `<CarForm>`, and
submits via `carService.updateCar()` → `POST /admin/update-car.php`.

## Delete Car

Triggered from the trash icon in `<CarTable>`. Calls
`POST /admin/delete-car.php`, which cascades to delete the car's
images, bookings, and test drive requests (see `DATABASE_SCHEMA.md`).

## Upload Images

`carService.uploadCarImage(file, carId)` posts to
`POST /api/upload-car-image.php` as `multipart/form-data`. The backend
validates file type (JPEG/PNG/WEBP) and size (≤5MB), saves it to
`backend/uploads/cars/`, and inserts a `car_images` row. The
`<CarForm>` component doesn't yet include a file input in this
starter — wire one up using `uploadCarImage()` and store the returned
URL into the car's `mainImage` field before saving.

## Change Car Status

The `status` field (`available` / `reserved` / `sold`) is part of
`<CarForm>` — change it and save to update a car's status. There's no
separate "quick toggle" UI in this starter; add one to `<CarTable>` if
you want one-click status changes.

## View Booking Requests

Test drive and contact submissions are stored in `test_drive_requests`
and `contacts` (see `DATABASE_SCHEMA.md`) but this starter doesn't yet
include a dedicated admin UI to browse them. Recommended next step: add
a "Bookings" page that calls a new `GET /admin/bookings.php` endpoint
(follow the same pattern as `get-dashboard-stats.php`).
