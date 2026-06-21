<?php
/**
 * auth.php
 * Minimal session-based admin authentication. login.php starts a PHP
 * session and stores the admin's id/email in $_SESSION; protected
 * admin endpoints call requireAuth() to guard access.
 *
 * For production hardening, consider moving to signed JWT tokens,
 * but session auth is simpler to deploy on shared hosting.
 */

require_once __DIR__ . '/response.php';

function startAdminSession(): void
{
    if (session_status() === PHP_SESSION_NONE) {
        session_set_cookie_params([
            'lifetime' => 60 * 60 * 8, // 8 hours
            'path'     => '/',
            'samesite' => 'Lax',
            'secure'   => isset($_SERVER['HTTPS']),
            'httponly' => true,
        ]);
        session_start();
    }
}

function loginAdminSession(array $admin): void
{
    startAdminSession();
    $_SESSION['admin_id'] = $admin['id'];
    $_SESSION['admin_email'] = $admin['email'];
    $_SESSION['admin_role'] = $admin['role'];
}

function logoutAdminSession(): void
{
    startAdminSession();
    $_SESSION = [];
    session_destroy();
}

function requireAuth(): void
{
    startAdminSession();
    if (empty($_SESSION['admin_id'])) {
        sendError('Unauthorized. Please log in.', [], 401);
    }
}

function currentAdminId(): ?int
{
    return $_SESSION['admin_id'] ?? null;
}
