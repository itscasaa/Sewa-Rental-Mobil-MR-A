<?php
/**
 * POST /api/logout.php
 * Destroys the current admin session.
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/auth.php';

applyCors();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendError('Method not allowed.', [], 405);
}

logoutAdminSession();

sendSuccess([], 'Logged out successfully.');
