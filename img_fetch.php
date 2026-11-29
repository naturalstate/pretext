<?php
// Image fetch + base64 encoder for the Base64 Image Converter tool.
// AUTHORIZED TESTING ONLY. SSRF-guarded: refuses private/reserved targets.
error_reporting(E_ERROR | E_PARSE);
ini_set('display_errors', '0');
header('Content-Type: application/json');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'POST only']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
$url = is_array($input) ? ($input['url'] ?? '') : '';
$url = trim((string)$url);

if ($url === '' || !preg_match('#^https?://#i', $url) || !filter_var($url, FILTER_VALIDATE_URL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Provide a valid http(s) image URL.']);
    exit;
}

$host = parse_url($url, PHP_URL_HOST);

function imgf_host_is_public($host) {
    if ($host === null || $host === '') return false;
    if (filter_var($host, FILTER_VALIDATE_IP)) {
        return (bool)filter_var($host, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE);
    }
    if (preg_match('/^(localhost|.*\.local|.*\.internal|.*\.localhost|.*\.test)$/i', $host)) return false;
    $ips = [];
    $a = @dns_get_record($host, DNS_A);       if ($a)    foreach ($a as $r)    if (!empty($r['ip']))   $ips[] = $r['ip'];
    $aaaa = @dns_get_record($host, DNS_AAAA); if ($aaaa) foreach ($aaaa as $r) if (!empty($r['ipv6'])) $ips[] = $r['ipv6'];
    if (!$ips) { $res = @gethostbyname($host); if ($res && $res !== $host) $ips[] = $res; }
    if (!$ips) return false;
    foreach ($ips as $ip) {
        if (!filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) return false;
    }
    return true;
}

if (!imgf_host_is_public($host)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Target host is not a public address (SSRF guard).']);
    exit;
}

$maxBytes = 5 * 1024 * 1024; // 5MB cap
$ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
$ctype = '';
$data = false;

if (function_exists('curl_init')) {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_MAXREDIRS      => 3,
        CURLOPT_TIMEOUT        => 15,
        CURLOPT_USERAGENT      => $ua,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_PROTOCOLS      => CURLPROTO_HTTP | CURLPROTO_HTTPS,
        CURLOPT_REDIR_PROTOCOLS=> CURLPROTO_HTTP | CURLPROTO_HTTPS,
        CURLOPT_BUFFERSIZE     => 65536,
        CURLOPT_NOPROGRESS     => false,
        CURLOPT_PROGRESSFUNCTION => function($ch, $dlTotal, $dlNow) use ($maxBytes) {
            return ($dlNow > $maxBytes) ? 1 : 0;
        },
    ]);
    $data  = curl_exec($ch);
    $ctype = (string)curl_getinfo($ch, CURLINFO_CONTENT_TYPE);
    curl_close($ch);
}

if ($data === false || $data === '') {
    http_response_code(502);
    echo json_encode(['success' => false, 'error' => 'Could not fetch the image (host unreachable or blocked).']);
    exit;
}
if (strlen($data) > $maxBytes) {
    http_response_code(413);
    echo json_encode(['success' => false, 'error' => 'Image exceeds the 5MB limit.']);
    exit;
}

// Validate it is actually an image.
$ctype = strtolower(trim(explode(';', $ctype)[0]));
$imageTypes = ['image/png','image/jpeg','image/jpg','image/gif','image/webp','image/svg+xml','image/x-icon','image/vnd.microsoft.icon','image/bmp'];
if (!in_array($ctype, $imageTypes, true)) {
    // Fall back to sniffing.
    $info = @getimagesizefromstring($data);
    if ($info && !empty($info['mime'])) {
        $ctype = strtolower($info['mime']);
    } else {
        http_response_code(415);
        echo json_encode(['success' => false, 'error' => 'URL did not return a recognized image type.']);
        exit;
    }
}

$dataUri = 'data:' . $ctype . ';base64,' . base64_encode($data);
echo json_encode([
    'success' => true,
    'dataUri' => $dataUri,
    'mime'    => $ctype,
    'bytes'   => strlen($data)
]);
