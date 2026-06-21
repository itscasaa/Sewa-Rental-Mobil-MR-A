-- =========================================================
-- Premium Car Dealer — Database Schema
-- Engine: InnoDB | Charset: utf8mb4
-- Import this file first, then database/seed.sql for sample data.
-- =========================================================

SET FOREIGN_KEY_CHECKS = 0;

-- ---------------------------------------------------------
-- admin_users
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS admin_users (
    id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100)        NOT NULL,
    email      VARCHAR(150)        NOT NULL UNIQUE,
    password   VARCHAR(255)        NOT NULL, -- bcrypt hash (password_hash)
    role       ENUM('admin', 'superadmin') NOT NULL DEFAULT 'admin',
    created_at TIMESTAMP           NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------------------------------------------------------
-- brands
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS brands (
    id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100) NOT NULL UNIQUE,
    logo       VARCHAR(255) DEFAULT NULL,
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------------------------------------------------------
-- cars
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS cars (
    id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    brand_id        INT UNSIGNED        NOT NULL,
    name            VARCHAR(150)        NOT NULL,
    slug            VARCHAR(180)        NOT NULL UNIQUE,
    model           VARCHAR(100)        DEFAULT NULL,
    year            SMALLINT UNSIGNED   NOT NULL,
    price           DECIMAL(12,2)       NOT NULL,
    mileage         INT UNSIGNED        DEFAULT 0,
    transmission    VARCHAR(50)         DEFAULT 'Automatic',
    fuel_type       VARCHAR(50)         DEFAULT 'Petrol',
    engine_capacity VARCHAR(100)        DEFAULT NULL,
    color           VARCHAR(60)         DEFAULT NULL,
    seat_capacity   TINYINT UNSIGNED    DEFAULT 5,
    description     TEXT                DEFAULT NULL,
    status          ENUM('available','reserved','sold') NOT NULL DEFAULT 'available',
    is_featured     TINYINT(1)          NOT NULL DEFAULT 0,
    main_image      VARCHAR(255)        DEFAULT NULL,
    created_at      TIMESTAMP           NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP           NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_cars_brand FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE CASCADE,
    INDEX idx_cars_status (status),
    INDEX idx_cars_featured (is_featured),
    INDEX idx_cars_brand (brand_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------------------------------------------------------
-- car_images
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS car_images (
    id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    car_id     INT UNSIGNED  NOT NULL,
    image_url  VARCHAR(255)  NOT NULL,
    is_cover   TINYINT(1)    NOT NULL DEFAULT 0,
    created_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_images_car FOREIGN KEY (car_id) REFERENCES cars(id) ON DELETE CASCADE,
    INDEX idx_images_car (car_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------------------------------------------------------
-- bookings  (general vehicle reservation / purchase inquiries)
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS bookings (
    id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    car_id        INT UNSIGNED   NOT NULL,
    customer_name VARCHAR(150)   NOT NULL,
    phone         VARCHAR(30)    NOT NULL,
    email         VARCHAR(150)   NOT NULL,
    booking_date  DATE           NOT NULL,
    message       TEXT           DEFAULT NULL,
    status        ENUM('pending','confirmed','cancelled') NOT NULL DEFAULT 'pending',
    created_at    TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_bookings_car FOREIGN KEY (car_id) REFERENCES cars(id) ON DELETE CASCADE,
    INDEX idx_bookings_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------------------------------------------------------
-- test_drive_requests
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS test_drive_requests (
    id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    car_id         INT UNSIGNED   NOT NULL,
    customer_name  VARCHAR(150)   NOT NULL,
    phone          VARCHAR(30)    NOT NULL,
    email          VARCHAR(150)   NOT NULL,
    preferred_date DATE           NOT NULL,
    preferred_time TIME           NOT NULL,
    message        TEXT           DEFAULT NULL,
    status         ENUM('pending','confirmed','completed','cancelled') NOT NULL DEFAULT 'pending',
    created_at     TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_test_drive_car FOREIGN KEY (car_id) REFERENCES cars(id) ON DELETE CASCADE,
    INDEX idx_test_drive_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---------------------------------------------------------
-- contacts  (general contact form submissions)
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS contacts (
    id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(150)  NOT NULL,
    email      VARCHAR(150)  NOT NULL,
    phone      VARCHAR(30)   DEFAULT NULL,
    subject    VARCHAR(200)  DEFAULT NULL,
    message    TEXT          NOT NULL,
    created_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

SET FOREIGN_KEY_CHECKS = 1;
