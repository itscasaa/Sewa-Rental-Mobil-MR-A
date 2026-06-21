<?php
/**
 * GET /admin/get-dashboard-stats.php
 * Returns aggregate stats for the admin Dashboard page. Requires
 * admin authentication.
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/auth.php';

applyCors();
requireAuth();

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendError('Method not allowed.', [], 405);
}

$db = getDbConnection();

$totalCars = (int) $db->query('SELECT COUNT(*) AS c FROM cars')->fetch_assoc()['c'];
$available = (int) $db->query("SELECT COUNT(*) AS c FROM cars WHERE status = 'available'")->fetch_assoc()['c'];
$pendingBookings = (int) $db->query("SELECT COUNT(*) AS c FROM test_drive_requests WHERE status = 'pending'")->fetch_assoc()['c'];
$totalRevenue = (float) $db->query('SELECT COALESCE(SUM(price), 0) AS s FROM cars')->fetch_assoc()['s'];

sendSuccess([
    'totalCars'        => $totalCars,
    'available'        => $available,
    'pendingBookings'  => $pendingBookings,
    'totalRevenue'     => $totalRevenue,
], 'Dashboard stats retrieved successfully.');
