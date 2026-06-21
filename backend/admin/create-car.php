<?php
/**
 * POST /admin/create-car.php
 * Creates a new car. Requires admin authentication.
 *
 * Request body:
 * {
 *   "brandId": 1, "name": "...", "slug": "...", "model": "...",
 *   "year": 2024, "price": 185000, "mileage": 1200,
 *   "transmission": "Automatic", "fuelType": "Petrol",
 *   "engineCapacity": "4.0L V8", "color": "Black", "seatCapacity": 5,
 *   "description": "...", "status": "available", "isFeatured": true,
 *   "mainImage": "/backend/uploads/cars/xyz.jpg"
 * }
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/validation.php';
require_once __DIR__ . '/../helpers/auth.php';

applyCors();
requireAuth();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendError('Method not allowed.', [], 405);
}

$input = getJsonInput();
$errors = validateRequired($input, ['brandId', 'name', 'price']);
if ($errors) {
    sendError('Validation failed.', $errors, 422);
}

$db = getDbConnection();

$slug = !empty($input['slug'])
    ? $input['slug']
    : strtolower(trim(preg_replace('/[^A-Za-z0-9]+/', '-', $input['name']), '-'));

$stmt = $db->prepare("
    INSERT INTO cars (
        brand_id, name, slug, model, year, price, mileage, transmission,
        fuel_type, engine_capacity, color, seat_capacity, description,
        status, is_featured, main_image, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
");

$brandId = (int) $input['brandId'];
$name = sanitizeString($input['name']);
$model = sanitizeString($input['model'] ?? '');
$year = (int) ($input['year'] ?? date('Y'));
$price = (float) $input['price'];
$mileage = (int) ($input['mileage'] ?? 0);
$transmission = sanitizeString($input['transmission'] ?? 'Automatic');
$fuelType = sanitizeString($input['fuelType'] ?? 'Petrol');
$engineCapacity = sanitizeString($input['engineCapacity'] ?? '');
$color = sanitizeString($input['color'] ?? '');
$seatCapacity = (int) ($input['seatCapacity'] ?? 5);
$description = sanitizeString($input['description'] ?? '');
$status = sanitizeString($input['status'] ?? 'available');
$isFeatured = !empty($input['isFeatured']) ? 1 : 0;
$mainImage = sanitizeString($input['mainImage'] ?? '');

// Type string maps 1:1 to the params below, in order:
// brandId(i) name(s) slug(s) model(s) year(i) price(d) mileage(i)
// transmission(s) fuelType(s) engineCapacity(s) color(s) seatCapacity(i)
// description(s) status(s) isFeatured(i) mainImage(s)
$stmt->bind_param(
    'isssidissssissis',
    $brandId, $name, $slug, $model, $year, $price, $mileage, $transmission,
    $fuelType, $engineCapacity, $color, $seatCapacity, $description,
    $status, $isFeatured, $mainImage
);

$stmt->execute();

sendSuccess(['id' => $stmt->insert_id, 'slug' => $slug], 'Car created successfully.', 201);
