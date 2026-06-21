<?php
/**
 * POST /admin/delete-car.php
 * Deletes a car (and its images, via ON DELETE CASCADE). Requires
 * admin authentication.
 *
 * Request body: { "id": 1 }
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
$errors = validateRequired($input, ['id']);
if ($errors) {
    sendError('Validation failed.', $errors, 422);
}

$db = getDbConnection();
$id = (int) $input['id'];

$stmt = $db->prepare('DELETE FROM cars WHERE id = ?');
$stmt->bind_param('i', $id);
$stmt->execute();

if ($stmt->affected_rows === 0) {
    sendError('Car not found.', [], 404);
}

sendSuccess(['id' => $id], 'Car deleted successfully.');
