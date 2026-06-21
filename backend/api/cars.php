<?php
/**
 * GET /api/cars.php
 * Returns a list of cars, with optional query filters:
 *   ?brand=BMW
 *   ?featured=true
 *   ?min_price=50000&max_price=200000
 *   ?status=available
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';

applyCors();

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendError('Method not allowed.', [], 405);
}

$db = getDbConnection();

$where = [];
$params = [];
$types = '';

if (!empty($_GET['brand'])) {
    $where[] = 'b.name = ?';
    $params[] = $_GET['brand'];
    $types .= 's';
}

if (!empty($_GET['featured']) && $_GET['featured'] === 'true') {
    $where[] = 'c.is_featured = 1';
}

if (!empty($_GET['status'])) {
    $where[] = 'c.status = ?';
    $params[] = $_GET['status'];
    $types .= 's';
}

if (!empty($_GET['min_price'])) {
    $where[] = 'c.price >= ?';
    $params[] = (float) $_GET['min_price'];
    $types .= 'd';
}

if (!empty($_GET['max_price'])) {
    $where[] = 'c.price <= ?';
    $params[] = (float) $_GET['max_price'];
    $types .= 'd';
}

$whereClause = $where ? ('WHERE ' . implode(' AND ', $where)) : '';

$sql = "
    SELECT c.id, c.name, c.slug, c.model, c.year, c.price, c.mileage,
           c.transmission, c.fuel_type, c.engine_capacity, c.color,
           c.seat_capacity, c.description, c.status, c.is_featured,
           c.main_image, b.name AS brand
    FROM cars c
    LEFT JOIN brands b ON b.id = c.brand_id
    $whereClause
    ORDER BY c.created_at DESC
";

$stmt = $db->prepare($sql);
if ($params) {
    $stmt->bind_param($types, ...$params);
}
$stmt->execute();
$result = $stmt->get_result();

$cars = [];
while ($row = $result->fetch_assoc()) {
    $row['price'] = (float) $row['price'];
    $row['mileage'] = (int) $row['mileage'];
    $row['is_featured'] = (bool) $row['is_featured'];
    $cars[] = $row;
}

sendSuccess($cars, 'Cars retrieved successfully.');
