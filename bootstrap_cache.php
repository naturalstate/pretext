<?php
/**
 * Warms / refreshes the IANA RDAP bootstrap cache.
 * Called on Domain Builder page load (silent background fetch).
 * Returns JSON: { "status": "fresh"|"updated"|"failed", "tlds": N, "cached": "ISO date" }
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

define('BOOTSTRAP_URL',   'https://data.iana.org/rdap/dns.json');
define('BOOTSTRAP_CACHE', __DIR__ . '/iana_rdap_bootstrap.json');
define('BOOTSTRAP_TTL',   86400); // 24 hours

// Already fresh?
if (file_exists(BOOTSTRAP_CACHE) && (time() - filemtime(BOOTSTRAP_CACHE)) < BOOTSTRAP_TTL) {
    $data  = @json_decode(file_get_contents(BOOTSTRAP_CACHE), true);
    $count = isset($data['index']) ? count($data['index']) : 0;
    echo json_encode([
        'status' => 'fresh',
        'tlds'   => $count,
        'cached' => date('c', filemtime(BOOTSTRAP_CACHE)),
    ]);
    exit;
}

// Fetch using system curl (PHP curl extension not available in this env)
$tmpFile = sys_get_temp_dir() . '/iana_rdap_' . getmypid() . '.json';
$cmd = 'curl -s --max-time 10 -o ' . escapeshellarg($tmpFile) . ' ' . escapeshellarg(BOOTSTRAP_URL);
exec($cmd, $output, $exitCode);

$raw = ($exitCode === 0 && file_exists($tmpFile)) ? file_get_contents($tmpFile) : false;
@unlink($tmpFile);

if (!$raw) {
    // Fallback: if we have any existing cache (even stale), report it
    if (file_exists(BOOTSTRAP_CACHE)) {
        $data  = @json_decode(file_get_contents(BOOTSTRAP_CACHE), true);
        $count = isset($data['index']) ? count($data['index']) : 0;
        echo json_encode(['status' => 'stale', 'tlds' => $count, 'cached' => date('c', filemtime(BOOTSTRAP_CACHE))]);
    } else {
        echo json_encode(['status' => 'failed', 'tlds' => 0, 'cached' => null]);
    }
    exit;
}

$data = @json_decode($raw, true);
if (!$data || !isset($data['services'])) {
    echo json_encode(['status' => 'failed', 'tlds' => 0, 'cached' => null]);
    exit;
}

// Build flat index: tld → base_url
$index = [];
foreach ($data['services'] as $service) {
    list($tlds, $urls) = $service;
    $baseUrl = rtrim($urls[0], '/') . '/';
    foreach ($tlds as $tld) {
        $index[strtolower($tld)] = $baseUrl;
    }
}

$cacheData = ['services' => $data['services'], 'index' => $index];
@file_put_contents(BOOTSTRAP_CACHE, json_encode($cacheData));

echo json_encode([
    'status' => 'updated',
    'tlds'   => count($index),
    'cached' => date('c'),
]);
