<?php
/**
 * POST /api/login.php
 * Authenticates an admin user and starts a PHP session.
 *
 * Request body:
 * { "email": "admin@premiumauto.com", "password": "secret" }
 *
 * Success response includes a "token" field for parity with the
 * frontend's authService.js, but the real session is cookie-based.
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/validation.php';
require_once __DIR__ . '/../helpers/auth.php';

applyCors();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendError('Method not allowed.', [], 405);
}

$input = getJsonInput();
$errors = validateRequired($input, ['email', 'password']);
if ($errors) {
    sendError('Validation failed.', $errors, 422);
}

$db = getDbConnection();

$stmt = $db->prepare('SELECT id, name, email, password, role FROM admin_users WHERE email = ? LIMIT 1');
$email = sanitizeString($input['email']);
$stmt->bind_param('s', $email);
$stmt->execute();
$admin = $stmt->get_result()->fetch_assoc();

if (!$admin || !password_verify($input['password'], $admin['password'])) {
    sendError('Invalid email or password.', [], 401);
}

loginAdminSession($admin);

sendSuccess([
    'token' => session_id(), // session-cookie based; token is informational only
    'admin' => [
        'id'    => $admin['id'],
        'name'  => $admin['name'],
        'email' => $admin['email'],
        'role'  => $admin['role'],
    ],
], 'Login successful.');
