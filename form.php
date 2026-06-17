<?php
/* ============================================
   form.php — Contact Form Handler
============================================ */

header('Content-Type: text/plain');
header('Access-Control-Allow-Origin: *');

// Only accept POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo 'Method not allowed.';
    exit;
}

require_once 'config.php';

// --- Collect & validate ---
$name    = trim($_POST['name']    ?? '');
$email   = trim($_POST['email']   ?? '');
$subject = trim($_POST['subject'] ?? '');
$message = trim($_POST['message'] ?? '');

$errors = [];

if (strlen($name) < 2)                       $errors[] = 'Name must be at least 2 characters.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Invalid email address.';
if (strlen($subject) < 3)                    $errors[] = 'Subject is too short.';
if (strlen($message) < 10)                   $errors[] = 'Message is too short.';

if (!empty($errors)) {
    http_response_code(400);
    echo implode(' ', $errors);
    exit;
}

// --- Save to DB ---
$conn = getDBConnection();
if (!$conn) {
    http_response_code(500);
    echo 'Database error. Please try again.';
    exit;
}

$name    = sanitize($conn, $name);
$email   = sanitize($conn, $email);
$subject = sanitize($conn, $subject);
$message = sanitize($conn, $message);

$sql = "INSERT INTO contacts (name, email, subject, message, created_at)
        VALUES ('$name', '$email', '$subject', '$message', NOW())";

if (mysqli_query($conn, $sql)) {
    echo 'success';
} else {
    http_response_code(500);
    echo 'Could not save message. Try again.';
}

mysqli_close($conn);
?>
