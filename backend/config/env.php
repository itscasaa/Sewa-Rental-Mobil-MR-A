<?php
/**
 * env.php
 * Minimal .env loader (no Composer dependency needed). Reads key=value
 * pairs from a .env file in the backend/ root and exposes them via env().
 *
 * In production, prefer setting real environment variables through your
 * hosting panel instead of shipping a .env file.
 */

function loadEnv(string $path): void
{
    static $loaded = false;
    if ($loaded || !file_exists($path)) {
        return;
    }

    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        $line = trim($line);
        if ($line === '' || str_starts_with($line, '#')) {
            continue;
        }
        [$key, $value] = array_pad(explode('=', $line, 2), 2, '');
        $key = trim($key);
        $value = trim($value, " \t\n\r\0\x0B\"'");
        if ($key !== '' && getenv($key) === false) {
            putenv("$key=$value");
            $_ENV[$key] = $value;
        }
    }

    $loaded = true;
}

function env(string $key, $default = null)
{
    loadEnv(__DIR__ . '/../.env');
    $value = getenv($key);
    return $value !== false ? $value : $default;
}
