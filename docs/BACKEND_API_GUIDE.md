# Backend API Guide

All endpoints return JSON in one of two shapes:

**Success:**
```json
{ "success": true, "message": "Success message", "data": {} }
```

**Error:**
```json
{ "success": false, "message": "Error message", "errors": {} }
```

Admin endpoints (anything under `/admin/`, plus `/api/upload-car-image.php`)
require an authenticated session — call `/api/login.php` first, and the
browser's session cookie will be sent automatically on subsequent
requests (the frontend's `api.js` sets `credentials: 'include'`).

Base URL in development: `http://localhost/premium-car-dealer/backend`
(or wherever you've placed/served the `backend/` folder — see
`SETUP_GUIDE.md`).

---

## GET /api/cars.php

Returns a list of cars. Supports optional query filters.

**Query parameters:** `brand`, `featured` (`true`), `status`
(`available`/`reserved`/`sold`), `min_price`, `max_price`

**Example:** `GET /api/cars.php?brand=BMW&featured=true`

**Response:**
```json
{
  "success": true,
  "message": "Cars retrieved successfully.",
  "data": [
    {
      "id": 3,
      "name": "BMW 7 Series",
      "slug": "bmw-7-series",
      "model": "760i xDrive",
      "year": 2024,
      "price": 142000,
      "mileage": 800,
      "transmission": "Automatic",
      "fuel_type": "Petrol",
      "engine_capacity": "4.4L V8 TwinPower",
      "color": "Frozen Pure Grey",
      "seat_capacity": 5,
      "description": "A flagship sedan...",
      "status": "available",
      "is_featured": true,
      "main_image": "/images/cars/7-series-main.jpg",
      "brand": "BMW"
    }
  ]
}
```

---

## GET /api/car-detail.php?id=1

Also supports `?slug=bmw-7-series`. Returns one car including its
gallery images.

**Response:**
```json
{
  "success": true,
  "message": "Car retrieved successfully.",
  "data": {
    "id": 3,
    "name": "BMW 7 Series",
    "...": "...all car fields...",
    "images": ["/images/cars/7-series-1.jpg", "/images/cars/7-series-2.jpg"]
  }
}
```

---

## GET /api/brands.php

Returns all brands.

**Response:**
```json
{
  "success": true,
  "message": "Brands retrieved successfully.",
  "data": [
    { "id": 1, "name": "Mercedes-Benz", "logo": "/images/brands/mercedes.svg" }
  ]
}
```

---

## POST /api/booking.php

Creates a test drive request.

**Request body:**
```json
{
  "carId": 3,
  "customerName": "Jane Doe",
  "phone": "+15551234567",
  "email": "jane@example.com",
  "preferredDate": "2026-07-01",
  "preferredTime": "14:30",
  "message": "Interested in the 760i trim."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Test drive request submitted successfully.",
  "data": { "id": 42 }
}
```

---

## POST /api/contact.php

Submits a general contact form.

**Request body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+15551234567",
  "subject": "Question about financing",
  "message": "Do you offer in-house financing?"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully.",
  "data": { "id": 17 }
}
```

---

## POST /api/login.php

Authenticates an admin and starts a session.

**Request body:**
```json
{ "email": "admin@premiumauto.com", "password": "Admin@12345" }
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful.",
  "data": {
    "token": "php-session-id",
    "admin": { "id": 1, "name": "Showroom Admin", "email": "admin@premiumauto.com", "role": "superadmin" }
  }
}
```

---

## POST /api/logout.php

Destroys the current admin session. No request body required.

---

## POST /admin/create-car.php  *(requires auth)*

**Request body:**
```json
{
  "brandId": 2,
  "name": "BMW 7 Series",
  "model": "760i xDrive",
  "year": 2024,
  "price": 142000,
  "mileage": 800,
  "transmission": "Automatic",
  "fuelType": "Petrol",
  "engineCapacity": "4.4L V8 TwinPower",
  "color": "Frozen Pure Grey",
  "seatCapacity": 5,
  "description": "A flagship sedan...",
  "status": "available",
  "isFeatured": true,
  "mainImage": "/backend/uploads/cars/car_abc123.jpg"
}
```

**Response:**
```json
{ "success": true, "message": "Car created successfully.", "data": { "id": 7, "slug": "bmw-7-series" } }
```

---

## POST /admin/update-car.php  *(requires auth)*

Same body as `create-car.php`, plus a required `"id"` field.

---

## POST /admin/delete-car.php  *(requires auth)*

**Request body:**
```json
{ "id": 7 }
```

---

## POST /api/upload-car-image.php  *(requires auth)*

**Request:** `multipart/form-data`
- `image` — file (JPEG/PNG/WEBP, max 5MB)
- `car_id` — integer
- `is_cover` — `"1"` or `"0"` (optional)

**Response:**
```json
{ "success": true, "message": "Image uploaded successfully.", "data": { "id": 12, "url": "/backend/uploads/cars/car_64f1.jpg" } }
```

---

## GET /admin/get-dashboard-stats.php  *(requires auth)*

**Response:**
```json
{
  "success": true,
  "message": "Dashboard stats retrieved successfully.",
  "data": {
    "totalCars": 6,
    "available": 4,
    "pendingBookings": 3,
    "totalRevenue": 1145000
  }
}
```

---

## GET /api/health.php

Simple health/connectivity check — useful after deployment.

```json
{ "success": true, "message": "Premium Car Dealer API is healthy.", "data": { "api": "ok", "database": "ok", "time": "2026-06-20T10:00:00+00:00" } }
```
