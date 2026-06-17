<?php
/* ============================================
   hello.php — PHP Environment Test
============================================ */
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>PHP Test</title>
  <style>
    body { font-family: 'Segoe UI', sans-serif; background: #0a0a0f; color: #e8e8f0; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; }
    .box { background: #1a1a2e; border: 1px solid rgba(108,99,255,0.3); border-radius: 16px; padding: 40px 60px; text-align: center; }
    h1 { color: #6c63ff; font-size: 28px; }
    p  { color: #9090a8; margin-top: 10px; }
    .badge { display: inline-block; background: rgba(0,255,127,0.1); border: 1px solid rgba(0,255,127,0.3); color: #00ff7f; padding: 6px 16px; border-radius: 50px; font-size: 13px; margin-top: 16px; }
  </style>
</head>
<body>
  <div class="box">
    <h1>✅ PHP is Working!</h1>
    <p>PHP Version: <strong><?php echo phpversion(); ?></strong></p>
    <p>Server: <strong><?php echo $_SERVER['SERVER_SOFTWARE'] ?? 'Apache/XAMPP'; ?></strong></p>
    <p>Date: <strong><?php echo date('Y-m-d H:i:s'); ?></strong></p>
    <span class="badge">Environment OK</span>
  </div>
</body>
</html>
