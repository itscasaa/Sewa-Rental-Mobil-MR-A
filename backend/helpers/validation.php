<?php
/**
 * validation.php
 * Lightweight validation helpers. Not a full framework — just enough
 * to keep endpoint files clean and consistent.
 */

/**
 * Validates that required fields are present and non-empty.
 *
 * @param array $input
 * @param string[] $requiredFields
 * @return array Map of fieldName => error message (empty array = valid)
 */
function validateRequired(array $input, array $requiredFields): array
{
    $errors = [];
    foreach ($requiredFields as $field) {
        if (!isset($input[$field]) || trim((string) $input[$field]) === '') {
            $errors[$field] = ucfirst($field) . ' is required.';
        }
    }
    return $errors;
}

function isValidEmail(string $email): bool
{
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

function sanitizeString(string $value): string
{
    return htmlspecialchars(trim($value), ENT_QUOTES, 'UTF-8');
}
