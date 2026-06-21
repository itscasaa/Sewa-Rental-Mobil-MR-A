<?php
/**
 * POST /admin/update-car.php
 * Updates an existing car. Requires admin authentication.
 *
 * Request body: same shape as create-car.php, plus required "id".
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
$errors = validateRequired($input, ['id', 'name', 'price']);
if ($errors) {
    sendError('Validation failed.', $errors, 422);
}

$db = getDbConnection();

$stmt = $db->prepare("
    UPDATE cars SET
        brand_id = ?, name = ?, model = ?, year = ?, price = ?, mileage = ?,
        transmission = ?, fuel_type = ?, engine_capacity = ?, color = ?,
        seat_capacity = ?, description = ?, status = ?, is_featured = ?,
        main_image = ?, updated_at = NOW()
    WHERE id = ?
");

$brandId = (int) ($input['brandId'] ?? 0);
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
$id = (int) $input['id'];

// Type string matches param order exactly:
// brandId(i) name(s) model(s) year(i) price(d) mileage(i) transmission(s)
// fuelType(s) engineCapacity(s) color(s) seatCapacity(i) description(s)
// status(s) isFeatured(i) mainImage(s) id(i)
$stmt->bind_param(
    'issidissssissisi',
    $brandId, $name, $model, $year, $price, $mileage, $transmission,
    $fuelType, $engineCapacity, $color, $seatCapacity, $description,
    $status, $isFeatured, $mainImage, $id
);

$stmt->execute();

if ($stmt->affected_rows === 0) {
    sendError('Car not found or no changes were made.', [], 404);
}

sendSuccess(['id' => $id], 'Car updated successfully.');
