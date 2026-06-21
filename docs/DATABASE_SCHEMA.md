# Database Schema

Engine: InnoDB · Charset: utf8mb4. Full SQL in `database/schema.sql`.

## admin_users

Stores admin panel login credentials.

| Column | Type | Notes |
|---|---|---|
| id | INT UNSIGNED, PK, AI | |
| name | VARCHAR(100) | |
| email | VARCHAR(150) | UNIQUE |
| password | VARCHAR(255) | bcrypt hash via `password_hash()` |
| role | ENUM('admin','superadmin') | default `admin` |
| created_at | TIMESTAMP | default `CURRENT_TIMESTAMP` |

## brands

Vehicle manufacturers shown in the brand marquee and used as a filter.

| Column | Type | Notes |
|---|---|---|
| id | INT UNSIGNED, PK, AI | |
| name | VARCHAR(100) | UNIQUE |
| logo | VARCHAR(255) | path to logo asset, nullable |
| created_at | TIMESTAMP | |

## cars

The core inventory table.

| Column | Type | Notes |
|---|---|---|
| id | INT UNSIGNED, PK, AI | |
| brand_id | INT UNSIGNED | FK → `brands.id`, `ON DELETE CASCADE` |
| name | VARCHAR(150) | display name, e.g. "BMW 7 Series" |
| slug | VARCHAR(180) | UNIQUE, used in `/cars/:slug` URLs |
| model | VARCHAR(100) | nullable |
| year | SMALLINT UNSIGNED | |
| price | DECIMAL(12,2) | |
| mileage | INT UNSIGNED | default 0 |
| transmission | VARCHAR(50) | default `Automatic` |
| fuel_type | VARCHAR(50) | default `Petrol` |
| engine_capacity | VARCHAR(100) | nullable |
| color | VARCHAR(60) | nullable |
| seat_capacity | TINYINT UNSIGNED | default 5 |
| description | TEXT | nullable |
| status | ENUM('available','reserved','sold') | default `available` |
| is_featured | TINYINT(1) | default 0; controls homepage featured section |
| main_image | VARCHAR(255) | cover image path |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | auto-updates `ON UPDATE CURRENT_TIMESTAMP` |

Indexes: `status`, `is_featured`, `brand_id`.

## car_images

Additional gallery images per car (beyond `cars.main_image`).

| Column | Type | Notes |
|---|---|---|
| id | INT UNSIGNED, PK, AI | |
| car_id | INT UNSIGNED | FK → `cars.id`, `ON DELETE CASCADE` |
| image_url | VARCHAR(255) | |
| is_cover | TINYINT(1) | default 0 |
| created_at | TIMESTAMP | |

## bookings

General reservation/purchase inquiries tied to a specific car.

| Column | Type | Notes |
|---|---|---|
| id | INT UNSIGNED, PK, AI | |
| car_id | INT UNSIGNED | FK → `cars.id`, `ON DELETE CASCADE` |
| customer_name | VARCHAR(150) | |
| phone | VARCHAR(30) | |
| email | VARCHAR(150) | |
| booking_date | DATE | |
| message | TEXT | nullable |
| status | ENUM('pending','confirmed','cancelled') | default `pending` |
| created_at | TIMESTAMP | |

## test_drive_requests

Test drive scheduling requests submitted via the `/test-drive` page.

| Column | Type | Notes |
|---|---|---|
| id | INT UNSIGNED, PK, AI | |
| car_id | INT UNSIGNED | FK → `cars.id`, `ON DELETE CASCADE` |
| customer_name | VARCHAR(150) | |
| phone | VARCHAR(30) | |
| email | VARCHAR(150) | |
| preferred_date | DATE | |
| preferred_time | TIME | |
| message | TEXT | nullable |
| status | ENUM('pending','confirmed','completed','cancelled') | default `pending` |
| created_at | TIMESTAMP | |

## contacts

General contact form submissions (not tied to a specific car).

| Column | Type | Notes |
|---|---|---|
| id | INT UNSIGNED, PK, AI | |
| name | VARCHAR(150) | |
| email | VARCHAR(150) | |
| phone | VARCHAR(30) | nullable |
| subject | VARCHAR(200) | nullable |
| message | TEXT | |
| created_at | TIMESTAMP | |

## Entity Relationships

```
brands 1───* cars 1───* car_images
                 │
                 ├──* bookings
                 └──* test_drive_requests

contacts (standalone — no FK)
admin_users (standalone — no FK)
```

All car-related child tables cascade-delete when their parent `cars`
row is deleted, so removing a car via `/admin/delete-car.php` also
cleans up its images, bookings, and test drive requests.
