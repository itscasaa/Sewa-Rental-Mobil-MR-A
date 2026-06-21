<?php
/**
 * GET /api/brands.php
 * Returns the list of all brands.
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';

applyCors();

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendError('Method not allowed.', [], 405);
}

$db = getDbConnection();
$result = $db->query('SELECT id, name, logo FROM brands ORDER BY name ASC');

$brands = [];
while ($row = $result->fetch_assoc()) {
    $brands[] = $row;
}

sendSuccess($brands, 'Brands retrieved successfully.');
