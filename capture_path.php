<?php
/**
 * Resolve the directory where captured engagement data is written.
 *
 * Default: one level ABOVE the application root, so captured data is never
 * inside the web server's document root and never git-tracked.
 *
 * Override with the PRETEXT_DATA_DIR environment variable (absolute path
 * outside your web root) — strongly recommended for production engagements.
 */
function pretext_data_dir() {
    static $dir = null;
    if ($dir !== null) return $dir;

    $dir = getenv('PRETEXT_DATA_DIR');
    if (!$dir) {
        $dir = dirname(__DIR__) . '/pretext-data';
    }
    if (!is_dir($dir)) {
        @mkdir($dir, 0700, true);
        // Defense-in-depth if this dir ever lands inside a web root:
        @file_put_contents($dir . '/.htaccess', "Require all denied\nDeny from all\n");
        @file_put_contents($dir . '/index.html', '');
    }
    return $dir;
}
