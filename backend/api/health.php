<?php
/**
 * GET /api/health.php
 * Simple health check used during deployment to confirm the API
 * and database connection are reachable.
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';

applyCors();

$db = getDbConnection();

sendSuccess([
    'api'      => 'ok',
    'database' => $db->ping() ? 'ok' : 'unreachable',
    'time'     => date('c'),
], 'Premium Car Dealer API is healthy.');
