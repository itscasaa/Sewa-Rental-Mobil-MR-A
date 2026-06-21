<?php
/**
 * response.php
 * Standardized JSON response helpers so every endpoint replies with
 * the same shape:
 *   success: { success: true, message, data }
 *   error:   { success: false, message, errors }
 */

function sendSuccess($data = [], string $message = 'Success', int $statusCode = 200): void
{
    http_response_code($statusCode);
    echo json_encode([
        'success' => true,
        'message' => $message,
        'data'    => $data,
    ]);
    exit;
}

function sendError(string $message = 'Something went wrong', array $errors = [], int $statusCode = 400): void
{
    http_response_code($statusCode);
    echo json_encode([
        'success' => false,
        'message' => $message,
        'errors'  => $errors,
    ]);
    exit;
}

/** Reads and decodes a JSON request body into an associative array. */
function getJsonInput(): array
{
    $raw = file_get_contents('php://input');
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}
