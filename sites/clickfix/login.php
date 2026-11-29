<?php
// ClickFix follow-through logger. Records that a target clicked "Verify" and was
// shown the paste-and-run steps. No payload is delivered — the lure's command is a
// benign simulation marker (see login.html). Authorized engagements only.
@include_once __DIR__ . '/../../capture_path.php';
if (!function_exists('pretext_data_dir')) { function pretext_data_dir(){ return getenv('PRETEXT_DATA_DIR') ?: __DIR__; } }

$event = isset($_POST['event']) ? preg_replace('/[^\w:\- ]/', '', $_POST['event']) : 'clickfix:verify-clicked';
$ip    = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'unknown';
$ua    = isset($_SERVER['HTTP_USER_AGENT']) ? substr(preg_replace('/[\r\n]/', '', $_SERVER['HTTP_USER_AGENT']), 0, 256) : '';
$ts    = date('c');
file_put_contents(
  pretext_data_dir() . "/usernames.txt",
  "ClickFix event: " . $event . " | IP: " . $ip . " | UA: " . $ua . " | " . $ts . "\n",
  FILE_APPEND | LOCK_EX
);
http_response_code(204);
exit();
?>
