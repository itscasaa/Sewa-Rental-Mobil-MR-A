<?php
/**
 * database.php
 * Establishes a mysqli connection using credentials from env.php.
 * Include this at the top of any API file that needs database access.
 */

require_once __DIR__ . '/env.php';

function getDbConnection(): mysqli
{
    static $connection = null;

    if ($connection !== null) {
        return $connection;
    }

    $connection = new mysqli(
        env('DB_HOST', 'localhost'),
        env('DB_USER', 'root'),
        env('DB_PASS', ''),
        env('DB_NAME', 'premium_car_dealer')
    );

    if ($connection->connect_error) {
        http_response_code(500);
        header('Content-Type: application/json');
        echo json_encode([
            'success' => false,
            'message' => 'Database connection failed.',
            'errors'  => ['database' => $connection->connect_error],
        ]);
        exit;
    }

    $connection->set_charset('utf8mb4');

    return $connection;
}
