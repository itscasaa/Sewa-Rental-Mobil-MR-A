<?php
/**
 * POST /api/booking.php
 * Creates a test drive request.
 *
 * Request body:
 * {
 *   "carId": 1,
 *   "customerName": "Jane Doe",
 *   "phone": "+15551234567",
 *   "email": "jane@example.com",
 *   "preferredDate": "2026-07-01",
 *   "preferredTime": "14:30",
 *   "message": "Optional note"
 * }
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/validation.php';

applyCors();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendError('Method not allowed.', [], 405);
}

$input = getJsonInput();

$errors = validateRequired($input, ['carId', 'customerName', 'phone', 'email', 'preferredDate', 'preferredTime']);
if (!empty($input['email']) && !isValidEmail($input['email'])) {
    $errors['email'] = 'Please provide a valid email address.';
}
if ($errors) {
    sendError('Validation failed.', $errors, 422);
}

$db = getDbConnection();

$stmt = $db->prepare("
    INSERT INTO test_drive_requests
        (car_id, customer_name, phone, email, preferred_date, preferred_time, message, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', NOW())
");

$carId = (int) $input['carId'];
$name = sanitizeString($input['customerName']);
$phone = sanitizeString($input['phone']);
$email = sanitizeString($input['email']);
$date = $input['preferredDate'];
$time = $input['preferredTime'];
$message = sanitizeString($input['message'] ?? '');

$stmt->bind_param('issssss', $carId, $name, $phone, $email, $date, $time, $message);
$stmt->execute();

sendSuccess(['id' => $stmt->insert_id], 'Test drive request submitted successfully.', 201);
