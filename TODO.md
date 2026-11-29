# Pretext — TODO / Roadmap

Working backlog from the 2026-11-28 analysis pass. Grouped by area and priority:
🔴 security · 🟠 broken/incomplete · 🟡 consistency/quality · 🟢 architecture · 🔵 front-end · ⚪ docs/repo.

> Status note: a security hardening pass already landed (redirect/CSV/SSRF/XSS fixes,
> `.htaccess`, PHP 8.3) and captured data now writes outside the web root. The items
> below are what remains.

---

## 🔴 Security (remaining)

- [ ] **Untrack `.claude/settings.local.json`** — still tracked in git (token is now `***REMOVED***`, but the file shouldn't be in the repo at all). `git rm --cached` it; it's already in `.gitignore`.
- [ ] **Strip live third-party telemetry from cloned templates** — ~15 template files still load analytics/telemetry from the *real* brands (Google Analytics, `connect.facebook.net`, Netflix `sdk.js`, Origin `utag`/`analytics.js`, DoubleClick). On a live engagement these beacon to the brand when the target loads the page — an opsec leak that can tip off defenders, plus they bloat the page and may break rendering offline. Strip them (this is exactly what the Cloner is supposed to do).
- [ ] **Add access control to the dashboard + capture endpoints** — no auth today; anyone who finds the engagement server can read `dashboard.html` and hit the capture endpoints. Add HTTP basic auth or an IP allowlist.
- [ ] **Scope/remove `Access-Control-Allow-Origin: *`** on `cloner.php`, `check_domain.php`, `bootstrap_cache.php` — they don't need to be callable cross-origin.
- [ ] **Pin the Docker base image by digest** and add a `clear-captured-data` script for post-engagement cleanup (README already mandates deletion).
- [ ] **Replace `shell_exec(curl …)`** in `check_domain.php` / `bootstrap_cache.php` with the PHP cURL extension (install `ext-curl` in the Dockerfile) — more robust, no shelling out.
- [ ] **Rate-limit / size-cap the capture endpoints** (partial: MFA body is capped; add simple throttling to avoid log flooding).

## 🟠 Broken / incomplete features

- [ ] **Page Cloner is a stub** — `cloner.php` only echoes the request back ("Backend Not Implemented"). The whole feature is non-functional. Implement fetch → tracker-strip → asset-inline → capture-wire, with an **SSRF allowlist** and output encoding (see the design notes already in the file).
- [ ] **`ip.php` is missing** — referenced via `include 'ip.php'` by `xbox/login.php` and several `index.php` files, but the file doesn't exist anywhere → PHP warnings on load and the intended IP logging never happens. Either add `ip.php` or remove the includes (capture already records IP).
- [ ] **`xbox` template is broken** — `login.html` has **no form action** (credentials never submit) and it includes the missing `ip.php`. Fix the form wiring.
- [ ] **MFA capture is fragmented** — the 7 `mfa-pages/*.html` POST to `capture.php` (the login endpoint), *not* the dedicated `capture-mfa.php` (which writes the nice CSV/log). Only the legacy `mfa-page.html` uses `capture-mfa.php`. Unify MFA capture on one endpoint.
- [ ] **Domain Builder is broken in the Electron app** — `electron/server.js` routes `/capture.php` and `/capture-mfa.php` but **not** `/check_domain.php` or `/bootstrap_cache.php`; `express.static` then serves those as raw PHP source. Port both endpoints to the Express server.
- [ ] **Metrics page removed** ("coming soon" per `dashboard.html`) — decide: rebuild it or remove the dead nav/code.

## 🟡 Template consistency & quality

- [ ] **Unify credential capture across templates** — today there are two mechanisms: 45 `sites/*/login.php` write `usernames.txt`, while `capture.php` writes `captured.json`. Route every template through the hardened `capture.php` so all captured data is in one place (and benefits from the locking/validation already added). This supersedes the per-site `usernames.txt` writers.
- [ ] **Form-wiring audit** — 75 forms use `action=""`, only ~40 explicitly target `/capture.php`, a few point at `login2.html`. The README claims every template is standardized to `capture.php`; reconcile reality with the claim.
- [ ] **Offline-render audit** — many templates pull CSS/fonts/images from CDNs or live brand hosts; they break or beacon when served standalone. Inline or vendor the assets per template.
- [ ] **Standardize per-site structure** (`index.php` → `login.html` → `capture.php`) and document the expected layout so new templates are consistent.

## 🟢 Architecture / app

- [ ] **Persistence is localStorage-only** (campaigns + favorites) — clearing the browser wipes all engagement data. Add export/import (JSON) and/or an optional file/DB backend.
- [ ] **Keep Electron ↔ PHP parity** — the Express server should implement every PHP endpoint (currently missing the domain endpoints). Add a parity test.
- [x] **Remove dead/duplicate files** — removed `dashboard-backup.html`, `clone_page.html`, `clone_page2.html`. (Legacy `mfa-page.html` kept for now — still the standalone MFA page.)
- [ ] **Root tidy (done partially)** — docs moved to `docs/`, README images to `docs/images/`, `gmail_logo.png` to `gmail_graphics/`, RDAP cache untracked. Optional next step: move the whole served app into a `public/` folder for a minimal root (touches Docker / `php -S` / Electron / Apache config).
- [ ] **Captured-data viewer** — add an in-dashboard view/export of captured results instead of reading `captured.json` / `captured_mfa.csv` by hand.
- [ ] **Tests** — none exist. Add smoke tests for the capture endpoints and a template linter (asserts each template has a form that posts to `capture.php`).

## 🔵 Front-end (`dashboard.html`)

**Capture-breaking (highest priority)**
- [ ] **The 5 custom-design login pages capture nothing** — the generated capture script POSTs `application/json` to `capture.php`, which only reads `$_POST` (PHP doesn't populate `$_POST` from a JSON body), so `fields` is logged empty. Fix: send a form-encoded body, or make `capture.php` also parse a JSON body. (The `sites/*` templates use native form POST and work.)
- [ ] **Custom-design redirect is hardcoded to Microsoft** — every design bounces to `login.microsoftonline.com` and never sends `_redirect`, so `capture.php`'s configurable-redirect logic is unreachable from generated pages.

**Broken features**
- [ ] **Download is a no-op for the 5 custom designs** — `downloadLibLoginPage` bails on `!lp.file`; designs have no `file`, so Download does nothing in the wizard summary, Library, and campaign detail (Copy works).
- [ ] **Cloned templates are un-viewable** — saved with inline `html`, but `allLoginPages()` maps them to a `templates/<id>.<fmt>` path that nothing writes; Preview/Download/Copy then `fetch()` a 404. Use the stored inline HTML instead.
- [ ] **Email variable substitution never fires** — three clashing token syntaxes: real bodies use `[FirstName]`/`[Company Name]`, `substituteTokens` expects `{{company}}`/`{{targetName}}`, `downloadEmailHTML` uses `{{company}}`/`{{target}}`. Preview and download render literal `[FirstName]`. Pick one format and apply it to the selected body.
- [ ] **22 of 28 email templates are placeholders** — only the 6 written templates have real bodies; the 22 pretext scenarios fall through to a generic "placeholder preview" string. (README sells 28 usable templates.)
- [ ] **API-keys feature is dead** — `namecheap`/`domainr` keys save to localStorage but are never read into any request. Wire them in or drop the inputs.

**Bugs**
- [ ] `downloadEmailHTML` mutates the shared `emailContent` object by reference — corrupts the template for the rest of the session.
- [ ] `renderCampaignDetail` null-derefs `c.loginPage.file/.title` and `c.emailTemplate.id` — a campaign missing either object blanks the detail view.
- [ ] No `.catch`/error state on `downloadMfaPage`, `copyMfaPage`, or iframe previews → silent failures / blank iframes.
- [ ] Blob URL leak in `setCloneResult` (never `revokeObjectURL`'d).
- [ ] `localStorage.setItem` saves lack try/catch — a `QuotaExceededError` (cloned templates store full HTML inline) silently loses the write.
- [ ] Campaign/template IDs use `Date.now()` — same-millisecond clone/save can collide.

**UX / accessibility**
- [ ] Destructive "Clear all campaigns/templates" use a single `confirm()` with no export/undo — add a backup path first.
- [ ] Accessibility: actionable controls are `<a href="#">` / `onclick` divs; wizard steps are clickable `<div>`s with no role/tabindex/keyboard handling; toast has no `aria-live`.
- [ ] Dead code: `renderSubjectBar` no-op, `nav-metrics` reference, stray `console.log` at bootstrap.

## ⚪ Docs / repo

- [ ] README: Domain Builder and Cloner are described as working — mark the Cloner as WIP until implemented.
- [ ] Clarify licensing — "Authorized Use Only" is a usage policy, not an OSI license; state it explicitly for a public repo.
- [ ] Consider converting this list into GitHub Issues/Projects for tracking.
