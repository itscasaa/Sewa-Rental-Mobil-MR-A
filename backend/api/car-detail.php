<?php
/**
 * GET /api/car-detail.php?id=1
 * GET /api/car-detail.php?slug=mercedes-benz-s-class
 * Returns a single car with its gallery images.
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';

applyCors();

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendError('Method not allowed.', [], 405);
}

if (empty($_GET['id']) && empty($_GET['slug'])) {
    sendError('Provide either an id or slug query parameter.', [], 400);
}

$db = getDbConnection();

if (!empty($_GET['id'])) {
    $stmt = $db->prepare("
        SELECT c.*, b.name AS brand
        FROM cars c
        LEFT JOIN brands b ON b.id = c.brand_id
        WHERE c.id = ?
    ");
    $stmt->bind_param('i', $_GET['id']);
} else {
    $stmt = $db->prepare("
        SELECT c.*, b.name AS brand
        FROM cars c
        LEFT JOIN brands b ON b.id = c.brand_id
        WHERE c.slug = ?
    ");
    $stmt->bind_param('s', $_GET['slug']);
}

$stmt->execute();
$car = $stmt->get_result()->fetch_assoc();

if (!$car) {
    sendError('Car not found.', [], 404);
}

$imagesStmt = $db->prepare('SELECT image_url, is_cover FROM car_images WHERE car_id = ? ORDER BY is_cover DESC, id ASC');
$imagesStmt->bind_param('i', $car['id']);
$imagesStmt->execute();
$imagesResult = $imagesStmt->get_result();

$images = [];
while ($row = $imagesResult->fetch_assoc()) {
    $images[] = $row['image_url'];
}

$car['price'] = (float) $car['price'];
$car['mileage'] = (int) $car['mileage'];
$car['is_featured'] = (bool) $car['is_featured'];
$car['images'] = $images;

sendSuccess($car, 'Car retrieved successfully.');
