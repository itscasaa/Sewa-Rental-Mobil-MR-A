# Database

This folder contains the MySQL schema and seed data for Premium Car Dealer.

## Files

- `schema.sql` — creates all tables (`admin_users`, `brands`, `cars`, `car_images`, `bookings`, `test_drive_requests`, `contacts`).
- `seed.sql` — inserts sample brands, cars, gallery images, and one admin login.

## Import order

1. Create a database (e.g. `premium_car_dealer`).
2. Import `schema.sql`.
3. Import `seed.sql`.

### Via phpMyAdmin (shared hosting / XAMPP)
1. Open phpMyAdmin → create a new database.
2. Select the database → **Import** tab.
3. Choose `schema.sql` → Go.
4. Repeat for `seed.sql`.

### Via CLI
```bash
mysql -u root -p premium_car_dealer < schema.sql
mysql -u root -p premium_car_dealer < seed.sql
```

## Default admin login (development only)

| Field    | Value                     |
|----------|---------------------------|
| Email    | admin@premiumauto.com     |
| Password | Admin@12345                |

**Change this password before deploying to production.** Generate a new
hash with PHP:

```php
echo password_hash('your-new-password', PASSWORD_BCRYPT);
```

Then update the `admin_users.password` column directly in the database.

See `docs/DATABASE_SCHEMA.md` for a full description of every table and column.
