<?php
/* ============================================
   config.php — Database Configuration
============================================ */

define('DB_HOST',     'localhost');
define('DB_USER',     'root');
define('DB_PASS',     '');
define('DB_NAME',     'portfolio_db');
define('DB_CHARSET',  'utf8mb4');

function getDBConnection() {
    $conn = mysqli_connect(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    if (!$conn) {
        error_log("DB Connection failed: " . mysqli_connect_error());
        return null;
    }
    mysqli_set_charset($conn, DB_CHARSET);
    return $conn;
}

// Sanitize input helper
function sanitize($conn, $data) {
    return mysqli_real_escape_string($conn, htmlspecialchars(strip_tags(trim($data))));
}
?>
