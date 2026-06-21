<?php
/**
 * POST /api/upload-car-image.php
 * Uploads an image file for a car and stores a record in car_images.
 * Requires admin authentication.
 *
 * Request: multipart/form-data
 *   - image: file
 *   - car_id: int
 *   - is_cover: "1" | "0" (optional, default "0")
 */

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';
require_once __DIR__ . '/../helpers/auth.php';

applyCors();
requireAuth();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendError('Method not allowed.', [], 405);
}

if (empty($_FILES['image']) || empty($_POST['car_id'])) {
    sendError('Both "image" file and "car_id" are required.', [], 422);
}

$allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
$maxSizeBytes = 5 * 1024 * 1024; // 5MB

$file = $_FILES['image'];

if ($file['error'] !== UPLOAD_ERR_OK) {
    sendError('File upload failed.', [], 400);
}
if (!in_array($file['type'], $allowedTypes, true)) {
    sendError('Only JPEG, PNG, and WEBP images are allowed.', [], 422);
}
if ($file['size'] > $maxSizeBytes) {
    sendError('Image must be smaller than 5MB.', [], 422);
}

$uploadDir = __DIR__ . '/../uploads/cars/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

$extension = pathinfo($file['name'], PATHINFO_EXTENSION);
$filename = uniqid('car_', true) . '.' . $extension;
$destination = $uploadDir . $filename;

if (!move_uploaded_file($file['tmp_name'], $destination)) {
    sendError('Failed to save uploaded file.', [], 500);
}

// Publicly accessible URL — adjust to match your hosting setup.
$publicUrl = '/backend/uploads/cars/' . $filename;

$db = getDbConnection();
$isCover = !empty($_POST['is_cover']) && $_POST['is_cover'] === '1' ? 1 : 0;
$carId = (int) $_POST['car_id'];

$stmt = $db->prepare('INSERT INTO car_images (car_id, image_url, is_cover, created_at) VALUES (?, ?, ?, NOW())');
$stmt->bind_param('isi', $carId, $publicUrl, $isCover);
$stmt->execute();

sendSuccess([
    'id'  => $stmt->insert_id,
    'url' => $publicUrl,
], 'Image uploaded successfully.', 201);
