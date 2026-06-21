<?php
/**
 * cors.php
 * Sets CORS headers so the Vite frontend (different origin in dev,
 * different domain in prod) can call this API. Include at the very
 * top of every public-facing API file, before any output.
 */

require_once __DIR__ . '/env.php';

function applyCors(): void
{
    $allowedOrigins = array_map('trim', explode(',', env('ALLOWED_ORIGINS', 'http://localhost:5173')));
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';

    if (in_array($origin, $allowedOrigins, true)) {
        header("Access-Control-Allow-Origin: $origin");
    }

    header('Access-Control-Allow-Credentials: true');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    header('Content-Type: application/json; charset=utf-8');

    // Preflight requests get an empty 204 response.
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}
