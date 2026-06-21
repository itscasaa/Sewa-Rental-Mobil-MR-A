<?php
/**
 * POST /api/contact.php
 * Stores a general contact form submission.
 *
 * Request body:
 * {
 *   "name": "Jane Doe",
 *   "email": "jane@example.com",
 *   "phone": "+15551234567",
 *   "subject": "Inquiry about S-Class",
 *   "message": "..."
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

$errors = validateRequired($input, ['name', 'email', 'message']);
if (!empty($input['email']) && !isValidEmail($input['email'])) {
    $errors['email'] = 'Please provide a valid email address.';
}
if ($errors) {
    sendError('Validation failed.', $errors, 422);
}

$db = getDbConnection();

$stmt = $db->prepare("
    INSERT INTO contacts (name, email, phone, subject, message, created_at)
    VALUES (?, ?, ?, ?, ?, NOW())
");

$name = sanitizeString($input['name']);
$email = sanitizeString($input['email']);
$phone = sanitizeString($input['phone'] ?? '');
$subject = sanitizeString($input['subject'] ?? '');
$message = sanitizeString($input['message']);

$stmt->bind_param('sssss', $name, $email, $phone, $subject, $message);
$stmt->execute();

sendSuccess(['id' => $stmt->insert_id], 'Message sent successfully.', 201);
