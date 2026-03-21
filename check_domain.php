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

// ── Helpers ────────────────────────────────────────────────────────────────────

function json_out($arr) {
    echo json_encode($arr);
    exit;
}

function sanitize_domain($raw) {
    $d = strtolower(trim($raw));
    // Strip scheme, www, path
    $d = preg_replace('#^https?://#', '', $d);
    $d = preg_replace('#^www\.#', '', $d);
    $d = preg_replace('#/.*$#', '', $d);
    // Only allow valid hostname chars (including IDN with non-ASCII for homoglyphs)
    // Basic safety: reject anything with spaces or obvious injections
    if (preg_match('/\s/', $d) || strlen($d) > 253 || strlen($d) < 3) return null;
    return $d;
}

// ── Known broker / parking nameserver fragments ───────────────────────────────

$PARKING_NS = [
    'afternic', 'sedoparking', 'sedo.com', 'dan.com', 'undeveloped',
    'cashparking', 'parkingcrew', 'bodis.com', 'above.com', 'domainhostage',
    'domainmarket', 'hu-ns.com', 'godaddy', 'uniregistry', 'flippa',
    'brandbucket', 'squadhelp', 'epik.com', 'namecheap.com', 'parklogic',
    'trellian', 'namedrive', 'parkpage', 'domainsponsor'
];

// ── RDAP TLD → registry endpoint map (most common TLDs) ──────────────────────

function rdap_url_for($domain) {
    // Use IANA bootstrap (JSON) or known fast endpoints
    $tld = strtolower(substr($domain, strrpos($domain, '.') + 1));
    $map = [
        'com'     => 'https://rdap.verisign.com/com/v1/domain/',
        'net'     => 'https://rdap.verisign.com/net/v1/domain/',
        'org'     => 'https://rdap.pir.org/query/v1/domain/',
        'io'      => 'https://rdap.nic.io/domain/',
        'co'      => 'https://rdap.nic.co/domain/',
        'us'      => 'https://rdap.arin.net/registry/domain/',
        'info'    => 'https://rdap.donuts.co/domain/',
        'biz'     => 'https://rdap.donuts.co/domain/',
        'xyz'     => 'https://rdap.nic.xyz/domain/',
        'app'     => 'https://rdap.nic.google/domain/',
        'dev'     => 'https://rdap.nic.google/domain/',
        'page'    => 'https://rdap.nic.google/domain/',
        'online'  => 'https://rdap.donuts.co/domain/',
        'site'    => 'https://rdap.donuts.co/domain/',
        'tech'    => 'https://rdap.donuts.co/domain/',
        'store'   => 'https://rdap.donuts.co/domain/',
        'email'   => 'https://rdap.donuts.co/domain/',
        'club'    => 'https://rdap.donuts.co/domain/',
        'pro'     => 'https://rdap.donuts.co/domain/',
        'solutions' => 'https://rdap.donuts.co/domain/',
        'services'  => 'https://rdap.donuts.co/domain/',
        'company'   => 'https://rdap.donuts.co/domain/',
        'cloud'   => 'https://rdap.donuts.co/domain/',
        'live'    => 'https://rdap.donuts.co/domain/',
    ];
    return isset($map[$tld]) ? $map[$tld] . $domain : null;
}

// ── HTTP fetch helper ─────────────────────────────────────────────────────────

function http_get($url, $timeout = 5) {
    $ctx = stream_context_create([
        'http' => [
            'timeout'         => $timeout,
            'ignore_errors'   => true,
            'follow_location' => true,
            'max_redirects'   => 3,
            'user_agent'      => 'Mozilla/5.0 (compatible; DomainChecker/1.0)',
        ],
        'ssl' => [
            'verify_peer'      => false,
            'verify_peer_name' => false,
        ]
    ]);
    $result = @file_get_contents($url, false, $ctx);
    $code = null;
    if (isset($http_response_header)) {
        foreach ($http_response_header as $h) {
            if (preg_match('#HTTP/\S+\s+(\d+)#', $h, $m)) {
                $code = (int)$m[1];
            }
        }
    }
    return ['body' => $result, 'code' => $code, 'headers' => $http_response_header ?? []];
}

// ── Input ─────────────────────────────────────────────────────────────────────

$raw    = $_GET['domain'] ?? '';
$doDns  = ($_GET['dns']  ?? '1') === '1';
$doRdap = ($_GET['rdap'] ?? '1') === '1';
$doSale = ($_GET['sale'] ?? '1') === '1';

$domain = sanitize_domain($raw);
if (!$domain) {
    json_out(['error' => 'Invalid domain']);
}

$result = [
    'domain' => $domain,
    'status' => 'unknown',
    'dns'    => null,
    'rdap'   => null,
    'sale'   => null,
    'note'   => '',
];

// ── 1. DNS Check ──────────────────────────────────────────────────────────────
// For subdomain stacking / path obfuscation URLs, extract the registrable host
$checkHost = $domain;
// If domain looks like a URL with a path, extract host only
$checkHost = preg_replace('#/.*$#', '', $checkHost);
// If it's a deep subdomain (e.g. login.clientinc.com.secure-login.site), use full string for DNS
// DNS resolving any part of it confirms activity

if ($doDns) {
    $resolves = checkdnsrr($checkHost, 'ANY');
    if (!$resolves) $resolves = checkdnsrr($checkHost, 'A');
    if (!$resolves) $resolves = checkdnsrr($checkHost, 'AAAA');
    if (!$resolves) $resolves = checkdnsrr($checkHost, 'MX');
    $result['dns'] = $resolves;

    if ($resolves) {
        $result['status'] = 'taken'; // tentative — RDAP / sale may refine
    }
}

// ── 2. RDAP Check ─────────────────────────────────────────────────────────────
// For subdomain stacking, we need to extract the REGISTERED domain (rightmost 2 labels)
// e.g. login.clientinc.com.secure-login.site → secure-login.site
function registrable_domain($host) {
    $parts = explode('.', $host);
    if (count($parts) >= 2) {
        return implode('.', array_slice($parts, -2));
    }
    return $host;
}

if ($doRdap) {
    $rdapHost  = registrable_domain($checkHost);
    $rdapUrl   = rdap_url_for($rdapHost);
    $registered = false;

    if ($rdapUrl) {
        $resp = http_get($rdapUrl, 5);
        if ($resp['code'] === 200 && $resp['body']) {
            $json = @json_decode($resp['body'], true);
            $registered = ($json && isset($json['ldhName']));
        } elseif ($resp['code'] === 404) {
            $registered = false;
        } else {
            // Non-200/404 (timeout, unsupported TLD, etc) → treat as unknown, don't override
            $registered = null;
        }
    } else {
        $registered = null; // TLD not in map
    }

    $result['rdap'] = $registered;

    if ($registered === true) {
        $result['status'] = 'taken';
    } elseif ($registered === false && $result['dns'] === false) {
        // Neither DNS nor RDAP shows activity → available
        $result['status'] = 'available';
    } elseif ($registered === false && $result['dns'] === null) {
        // Only RDAP ran, not registered
        $result['status'] = 'available';
    }
}

// ── 3. For Sale / Parking Detection ───────────────────────────────────────────
// Only useful if domain is registered (taken status) — a parked/for-sale domain IS registered
// but owner is selling it. We check NS records for known broker nameservers.

if ($doSale && $result['status'] === 'taken') {
    global $PARKING_NS;
    $isSale = false;
    $note   = '';

    // Check nameservers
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

    // If NS check didn't find it, try a quick HTTP check for redirect to marketplace
    if (!$isSale) {
        $httpCheck = http_get('http://' . $checkHost, 4);
        $finalUrl  = '';
        // Look for Location header in redirect chain
        foreach (($httpCheck['headers'] ?? []) as $h) {
            if (preg_match('/^Location:\s*(.+)/i', $h, $m)) {
                $finalUrl = strtolower(trim($m[1]));
            }
        }
        foreach ($PARKING_NS as $marker) {
            if (strpos($finalUrl, $marker) !== false) {
                $isSale = true;
                $note   = 'Redirect: ' . $finalUrl;
                break;
            }
        }
        // Also check body for GoDaddy Buy Now / Afternic patterns
        $body = strtolower($httpCheck['body'] ?? '');
        $saleMarkers = ['buy this domain', 'domain for sale', 'make an offer', 'afternic', 'sedo', 'undeveloped', 'dan.com', 'this domain may be for sale'];
        foreach ($saleMarkers as $m) {
            if (strpos($body, $m) !== false) {
                $isSale = true;
                $note   = 'Page content: "' . $m . '"';
                break;
            }
        }
    }

    $result['sale'] = $isSale;
    if ($isSale) {
        $result['status'] = 'sale';
        $result['note']   = $note;
    }
}

// ── Final fallback ────────────────────────────────────────────────────────────
// If all checks were skipped, status stays 'unknown'
// If DNS said taken but RDAP wasn't run, keep 'taken'

json_out($result);
