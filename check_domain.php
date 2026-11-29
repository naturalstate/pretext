<?php
/**
 * Domain Availability Checker
 * Checks: DNS resolution, RDAP registration, For Sale / Parked detection
 *
 * GET /check_domain.php?domain=example.com&dns=1&rdap=1&sale=1
 *
 * Response JSON:
 * {
 *   "domain": "example.com",
 *   "status": "available" | "taken" | "sale" | "unknown",
 *   "dns":  true|false|null,   // resolves? null = skipped
 *   "rdap": true|false|null,   // registered? null = skipped
 *   "sale": true|false|null,   // for sale / parked? null = skipped
 *   "note": "..."              // optional human-readable detail
 * }
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// ── Constants ─────────────────────────────────────────────────────────────────

define('BOOTSTRAP_URL',   'https://data.iana.org/rdap/dns.json');
define('BOOTSTRAP_CACHE', __DIR__ . '/iana_rdap_bootstrap.json');
define('BOOTSTRAP_TTL',   86400); // 24 hours

// ── Helpers ───────────────────────────────────────────────────────────────────

function json_out($arr) {
    echo json_encode($arr);
    exit;
}

function sanitize_domain($raw) {
    $d = strtolower(trim($raw));
    $d = preg_replace('#^https?://#', '', $d);
    $d = preg_replace('#^www\.#', '', $d);
    $d = preg_replace('#/.*$#', '', $d);
    if (preg_match('/\s/', $d) || strlen($d) > 253 || strlen($d) < 3) return null;
    // Strict hostname only: DNS labels + a real alphabetic TLD.
    // Rejects IP literals, localhost, and other non-public single-label names.
    if (!preg_match('/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/', $d)) return null;
    return $d;
}

// Extract the registrable domain (rightmost two labels)
// e.g. login.clientinc.com.secure-login.site → secure-login.site
function registrable_domain($host) {
    $parts = explode('.', $host);
    return count($parts) >= 2 ? implode('.', array_slice($parts, -2)) : $host;
}

// ── HTTP fetch helper ─────────────────────────────────────────────────────────

function http_get($url, $timeout = 5) {
    $bodyFile   = tempnam(sys_get_temp_dir(), 'dc_body_');
    $headerFile = tempnam(sys_get_temp_dir(), 'dc_hdr_');

    // Dump headers to $headerFile, body to $bodyFile
    // Avoid %-format strings in -w (Windows cmd.exe expands % before curl sees it)
    $cmd = 'curl -s -L -k'
        . ' --max-time ' . (int)$timeout
        . ' -H ' . escapeshellarg('Accept: application/rdap+json')
        . ' -A ' . escapeshellarg('Mozilla/5.0 (compatible; DomainChecker/1.0)')
        . ' -D ' . escapeshellarg($headerFile)
        . ' -o ' . escapeshellarg($bodyFile)
        . ' ' . escapeshellarg($url);

    shell_exec($cmd);

    $body    = file_exists($bodyFile)   ? file_get_contents($bodyFile)   : false;
    $rawHdr  = file_exists($headerFile) ? file_get_contents($headerFile) : '';
    $headers = array_values(array_filter(explode("\r\n", $rawHdr)));

    @unlink($bodyFile);
    @unlink($headerFile);

    // Parse the LAST HTTP status line (handles 301/302 redirect chains)
    $code = null;
    foreach ($headers as $h) {
        if (preg_match('#^HTTP/\S+\s+(\d+)#', trim($h), $m)) {
            $code = (int)$m[1];
        }
    }

    return ['body' => $body, 'code' => $code, 'headers' => $headers];
}

// SSRF guard — resolve a host and refuse private/loopback/reserved targets.
// Used before any fetch to a user-supplied host.
function host_is_public($host) {
    $ips = [];
    $a = @dns_get_record($host, DNS_A);
    if ($a) foreach ($a as $r) { if (!empty($r['ip']))   $ips[] = $r['ip']; }
    $aaaa = @dns_get_record($host, DNS_AAAA);
    if ($aaaa) foreach ($aaaa as $r) { if (!empty($r['ipv6'])) $ips[] = $r['ipv6']; }
    if (!$ips) {
        $resolved = @gethostbyname($host);
        if ($resolved && $resolved !== $host) $ips[] = $resolved;
    }
    if (!$ips) return false; // unresolvable -> do not fetch
    foreach ($ips as $ip) {
        if (!filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) {
            return false; // private, loopback, link-local, or reserved
        }
    }
    return true;
}

// ── IANA Bootstrap ────────────────────────────────────────────────────────────
// Fetches https://data.iana.org/rdap/dns.json and caches it for 24h.
// Format: { "services": [ [ ["tld",...], ["https://rdap.example.com/"] ], ... ] }

function load_bootstrap() {
    // Use cache if fresh
    if (file_exists(BOOTSTRAP_CACHE) && (time() - filemtime(BOOTSTRAP_CACHE)) < BOOTSTRAP_TTL) {
        $data = @json_decode(file_get_contents(BOOTSTRAP_CACHE), true);
        if ($data && isset($data['services'])) return $data;
    }

    // Fetch fresh copy
    $resp = http_get(BOOTSTRAP_URL, 8);
    if ($resp['code'] === 200 && $resp['body']) {
        $data = @json_decode($resp['body'], true);
        if ($data && isset($data['services'])) {
            // Build a flat tld → base_url index and cache it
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
            return $cacheData;
        }
    }

    return null;
}

// Build the TLD → base URL index from bootstrap (or rebuild from services if needed)
function get_bootstrap_index() {
    static $index = null;
    if ($index !== null) return $index;

    $data = load_bootstrap();
    if (!$data) { $index = []; return $index; }

    // If we stored the pre-built index, use it
    if (isset($data['index'])) {
        $index = $data['index'];
        return $index;
    }

    // Rebuild from services
    $index = [];
    foreach ($data['services'] as $service) {
        list($tlds, $urls) = $service;
        $baseUrl = rtrim($urls[0], '/') . '/';
        foreach ($tlds as $tld) {
            $index[strtolower($tld)] = $baseUrl;
        }
    }
    return $index;
}

// ── Static fallback map (used if IANA bootstrap is unavailable) ───────────────

$STATIC_RDAP = [
    'com'       => 'https://rdap.verisign.com/com/v1/domain/',
    'net'       => 'https://rdap.verisign.com/net/v1/domain/',
    'org'       => 'https://rdap.pir.org/query/v1/domain/',
    'io'        => 'https://rdap.nic.io/domain/',
    'co'        => 'https://rdap.nic.co/domain/',
    'us'        => 'https://rdap.arin.net/registry/domain/',
    'info'      => 'https://rdap.donuts.co/domain/',
    'biz'       => 'https://rdap.donuts.co/domain/',
    'xyz'       => 'https://rdap.nic.xyz/domain/',
    'app'       => 'https://rdap.nic.google/domain/',
    'dev'       => 'https://rdap.nic.google/domain/',
    'page'      => 'https://rdap.nic.google/domain/',
    'online'    => 'https://rdap.donuts.co/domain/',
    'site'      => 'https://rdap.donuts.co/domain/',
    'tech'      => 'https://rdap.donuts.co/domain/',
    'store'     => 'https://rdap.donuts.co/domain/',
    'email'     => 'https://rdap.donuts.co/domain/',
    'club'      => 'https://rdap.donuts.co/domain/',
    'pro'       => 'https://rdap.donuts.co/domain/',
    'solutions' => 'https://rdap.donuts.co/domain/',
    'services'  => 'https://rdap.donuts.co/domain/',
    'company'   => 'https://rdap.donuts.co/domain/',
    'cloud'     => 'https://rdap.donuts.co/domain/',
    'live'      => 'https://rdap.donuts.co/domain/',
];

function rdap_url_for($domain) {
    global $STATIC_RDAP;
    $tld   = strtolower(substr($domain, strrpos($domain, '.') + 1));
    $index = get_bootstrap_index();

    // RDAP URL format per RFC 9083: <base_url>domain/<domain>
    // IANA bootstrap gives base URL only; we always append "domain/"
    if (!empty($index) && isset($index[$tld])) {
        return rtrim($index[$tld], '/') . '/domain/' . $domain;
    }

    // Static map already includes "domain/" in the path
    if (isset($STATIC_RDAP[$tld])) {
        return $STATIC_RDAP[$tld] . $domain;
    }

    return null;
}

// ── Parking / broker detection ────────────────────────────────────────────────

$PARKING_NS = [
    'afternic', 'sedoparking', 'sedo.com', 'dan.com', 'undeveloped',
    'cashparking', 'parkingcrew', 'bodis.com', 'above.com', 'domainhostage',
    'domainmarket', 'hu-ns.com', 'godaddy', 'uniregistry', 'flippa',
    'brandbucket', 'squadhelp', 'epik.com', 'namecheap.com', 'parklogic',
    'trellian', 'namedrive', 'parkpage', 'domainsponsor',
];

$SALE_BODY_MARKERS = [
    'buy this domain', 'domain for sale', 'make an offer',
    'afternic', 'sedo', 'undeveloped', 'dan.com',
    'this domain may be for sale', 'purchase this domain',
    'inquire about this domain',
];

// ── Input ─────────────────────────────────────────────────────────────────────

$raw    = $_GET['domain'] ?? '';
$doDns  = ($_GET['dns']  ?? '1') === '1';
$doRdap = ($_GET['rdap'] ?? '1') === '1';
$doSale = ($_GET['sale'] ?? '1') === '1';

$domain = sanitize_domain($raw);
if (!$domain) json_out(['error' => 'Invalid domain']);

// Strip path from domain for host-level checks
$checkHost = preg_replace('#/.*$#', '', $domain);

$result = [
    'domain' => $domain,
    'status' => 'unknown',
    'dns'    => null,
    'rdap'   => null,
    'sale'   => null,
    'note'   => '',
];

// ── 1. DNS Check ──────────────────────────────────────────────────────────────

if ($doDns) {
    $resolves = checkdnsrr($checkHost, 'ANY')
             || checkdnsrr($checkHost, 'A')
             || checkdnsrr($checkHost, 'AAAA')
             || checkdnsrr($checkHost, 'MX');

    $result['dns'] = $resolves;
    if ($resolves) $result['status'] = 'taken'; // tentative
}

// ── 2. RDAP Check ─────────────────────────────────────────────────────────────

if ($doRdap) {
    $rdapHost   = registrable_domain($checkHost);
    $rdapUrl    = rdap_url_for($rdapHost);
    $registered = null; // null = inconclusive

    if ($rdapUrl) {
        $resp = http_get($rdapUrl, 6);
        if ($resp['code'] === 200 && $resp['body']) {
            $json = @json_decode($resp['body'], true);
            $registered = ($json && isset($json['ldhName']));
        } elseif ($resp['code'] === 404) {
            $registered = false; // definitely not registered
        }
        // Any other code (timeout, 400, 500, etc.) → leave as null (inconclusive)
    }
    // null rdapUrl → TLD not found even in bootstrap → leave null

    $result['rdap'] = $registered;

    if ($registered === true) {
        $result['status'] = 'taken';
    } elseif ($registered === false) {
        // RDAP confirmed not registered
        if ($result['dns'] === false || $result['dns'] === null) {
            // DNS also not resolving (or skipped) → available
            $result['status'] = 'available';
        }
        // If DNS said taken but RDAP says not registered:
        // DNS wins — it's resolving to something, so mark taken still
        // (edge case: CDN / wildcard DNS)
    }
    // If registered === null → leave status as-is (taken from DNS, or unknown)
}

// ── 3. For Sale / Parking Detection ───────────────────────────────────────────
// Only run if domain appears registered

if ($doSale && $result['status'] === 'taken') {
    global $PARKING_NS, $SALE_BODY_MARKERS;
    $isSale = false;
    $note   = '';

    // Check NS records against known broker/parking nameservers
    $nsRecords = dns_get_record($checkHost, DNS_NS);
    if ($nsRecords) {
        foreach ($nsRecords as $ns) {
            $nsHost = strtolower($ns['target'] ?? '');
            foreach ($PARKING_NS as $marker) {
                if (strpos($nsHost, $marker) !== false) {
                    $isSale = true;
                    $note   = 'NS: ' . $nsHost;
                    break 2;
                }
            }
        }
    }

    // HTTP redirect + body check (SSRF-guarded: only fetch resolvable PUBLIC hosts)
    if (!$isSale && host_is_public($checkHost)) {
        $httpCheck = http_get('http://' . $checkHost, 4);
        $finalUrl  = '';
        foreach (($httpCheck['headers'] ?? []) as $h) {
            if (preg_match('/^Location:\s*(.+)/i', $h, $m)) {
                $finalUrl = strtolower(trim($m[1]));
            }
        }
        // Check redirect destination against parking markers
        foreach ($PARKING_NS as $marker) {
            if (strpos($finalUrl, $marker) !== false) {
                $isSale = true;
                $note   = 'Redirect → ' . $finalUrl;
                break;
            }
        }
        // Check page body
        if (!$isSale) {
            $body = strtolower($httpCheck['body'] ?? '');
            foreach ($SALE_BODY_MARKERS as $marker) {
                if (strpos($body, $marker) !== false) {
                    $isSale = true;
                    $note   = 'Page: "' . $marker . '"';
                    break;
                }
            }
        }
    }

    $result['sale'] = $isSale;
    if ($isSale) {
        $result['status'] = 'sale';
        $result['note']   = $note;
    }
}

json_out($result);
