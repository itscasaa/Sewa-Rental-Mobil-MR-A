-- =========================================================
-- Premium Car Dealer — Seed Data
-- Run AFTER schema.sql. Provides sample brands, cars, and one
-- admin login for local development.
-- =========================================================

-- ---------------------------------------------------------
-- Admin user
-- Email:    admin@premiumauto.com
-- Password: Admin@12345
-- (hash below was generated with PHP's password_hash() — bcrypt)
-- ---------------------------------------------------------
INSERT INTO admin_users (name, email, password, role) VALUES
('Showroom Admin', 'admin@premiumauto.com', '$2b$12$eSWMrypMX1yG72QBij8aEOGNDr.QjP9/hshYoTt.drN59Tc3o/dQO', 'superadmin');

-- ---------------------------------------------------------
-- Brands
-- ---------------------------------------------------------
INSERT INTO brands (name, logo) VALUES
('Mercedes-Benz', '/images/brands/mercedes.svg'),
('BMW',           '/images/brands/bmw.svg'),
('Porsche',       '/images/brands/porsche.svg'),
('Audi',          '/images/brands/audi.svg'),
('Range Rover',   '/images/brands/range-rover.svg'),
('Bentley',       '/images/brands/bentley.svg'),
('Lexus',         '/images/brands/lexus.svg'),
('Maserati',      '/images/brands/maserati.svg');

-- ---------------------------------------------------------
-- Cars
-- ---------------------------------------------------------
INSERT INTO cars
    (brand_id, name, slug, model, year, price, mileage, transmission, fuel_type, engine_capacity, color, seat_capacity, description, status, is_featured, main_image)
VALUES
    (1, 'Mercedes-Benz S-Class', 'mercedes-benz-s-class', 'S 580', 2024, 185000.00, 1200, 'Automatic', 'Petrol', '4.0L V8 Biturbo', 'Obsidian Black', 5,
     'The pinnacle of automotive luxury. Hand-finished leather, whisper-quiet cabin, and effortless power define the S 580.',
     'available', 1, '/images/cars/s-class-main.jpg'),

    (3, 'Porsche 911 Turbo S', 'porsche-911-turbo-s', '992 Turbo S', 2023, 230000.00, 3400, 'Automatic (PDK)', 'Petrol', '3.8L Twin-Turbo Flat-6', 'GT Silver Metallic', 4,
     'Iconic silhouette, race-bred engineering. The 911 Turbo S delivers 640 hp with everyday usability.',
     'available', 1, '/images/cars/911-turbo-main.jpg'),

    (2, 'BMW 7 Series', 'bmw-7-series', '760i xDrive', 2024, 142000.00, 800, 'Automatic', 'Petrol', '4.4L V8 TwinPower', 'Frozen Pure Grey', 5,
     'A flagship sedan that blends digital innovation with first-class comfort, headlined by the 31-inch theatre screen.',
     'available', 1, '/images/cars/7-series-main.jpg'),

    (5, 'Range Rover Autobiography', 'range-rover-autobiography', 'Autobiography LWB', 2023, 165000.00, 5600, 'Automatic', 'Diesel', '3.0L Inline-6 MHEV', 'Santorini Black', 5,
     'Commanding presence with serene off-road capability and a cabin crafted from the finest materials.',
     'available', 0, '/images/cars/range-rover-main.jpg'),

    (4, 'Audi RS e-tron GT', 'audi-rs-e-tron-gt', 'RS e-tron GT', 2024, 148000.00, 2100, 'Automatic', 'Electric', 'Dual Motor Electric', 'Daytona Grey', 4,
     'Performance redefined for the electric era — 637 hp, 3.1s 0-60, zero emissions, zero compromise.',
     'reserved', 1, '/images/cars/etron-gt-main.jpg'),

    (6, 'Bentley Continental GT', 'bentley-continental-gt', 'Continental GT Speed', 2023, 275000.00, 1800, 'Automatic', 'Petrol', '6.0L W12 Twin-Turbo', 'Beluga Black', 4,
     'Handcrafted grand touring at its finest, pairing 650 hp with deep-buttoned leather artistry.',
     'sold', 0, '/images/cars/continental-gt-main.jpg');

-- ---------------------------------------------------------
-- Car images (additional gallery photos)
-- ---------------------------------------------------------
INSERT INTO car_images (car_id, image_url, is_cover) VALUES
(1, '/images/cars/s-class-1.jpg', 0),
(1, '/images/cars/s-class-2.jpg', 0),
(1, '/images/cars/s-class-3.jpg', 0),
(2, '/images/cars/911-turbo-1.jpg', 0),
(2, '/images/cars/911-turbo-2.jpg', 0),
(3, '/images/cars/7-series-1.jpg', 0),
(3, '/images/cars/7-series-2.jpg', 0),
(4, '/images/cars/range-rover-1.jpg', 0),
(5, '/images/cars/etron-gt-1.jpg', 0),
(5, '/images/cars/etron-gt-2.jpg', 0),
(6, '/images/cars/continental-gt-1.jpg', 0);
