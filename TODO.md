# Pretext — Working To-Do

> The shared backlog we work off of. Current build: **v2.52.1**. Add anything under **Inbox / to triage** and I'll fold it into the right section.
> Status key: `[ ]` not started · `[~]` in progress · `[x]` done · `(?)` needs a decision from you first.
>
> Three sections: the **Active feature backlog** (what's next), the **Completed changelog** (everything shipped, for review/planning), and the preserved **Engineering backlog** (the 2026-11-28 analysis pass).

---

# Active feature backlog

## A. Post-submit flow & page chaining  *(new theme — several items overlap here)*

- [x] **A1 — Process the login submit (real or simulated POST).** *(v2.38.0)* "Preview / Test" now intercepts the form submit inside the preview iframe and captures the entered fields; a **▶ Simulate submit** banner button covers JS/SPA logins with no native `<form>`. Named fields always listed; typed-but-unnamed inputs surfaced too.
- [x] **A2 — Advance to a next page after submit.** *(v2.38.0)* On submit the preview advances to a branded **"Pretext — Login Page Preview"** result page showing exactly what was captured, with a Reset to test again. *Next:* advancing to a real chained page (MFA / 2nd page) when one is configured — arrives with A3 + E1 (needs the per-page post-submit config).
- [x] **A3 — Configure what happens after creds are entered.** *(v2.39.0)* Per-page **⚙ Post-submit & gating** modal (button on every login card + in the test banner): after-submit action (capture-only branded result / redirect to real site / redirect to custom URL) and configurable capture endpoint. Applied to the exported Copy/Download HTML and reflected in the live test result. *Note:* the 5 JS-fetch "custom design" pages have a hardcoded redirect — parametrizing those is a small follow-up (see engineering backlog).
- [ ] **A4 — Wrong-password loop toggle.** When creds are entered, respond "incorrect, try again" — indefinitely. **Off by default**, with config options. Include a lockout variant: *"You've entered incorrect credentials 3 times; this account is locked for 5 minutes."* (configurable count/duration/message).

## B. Login-page editing, gating & snippets

- [ ] **B1 — Edit button on every library login page + copy-on-edit.** Today pages have Preview / Copy / Download — add **Edit**. Editing the code (view → change → save → re-edit) **auto-creates a new copy** so the original stays intact.
- [x] **B2 — RID / referer-gating toggle (GoPhish-style).** *(v2.39.0)* Per-page gating in the same modal: the **exported** page redirects anyone arriving without `?<param>=…` (default `email` for `{{RID}}`) to the real site — blocking crawlers/scanners/coworkers and stray submissions. Injected as a single self-contained `<head>` snippet via `applyLoginBehavior()` — the **first of the reusable snippet framework**. The in-app test always shows the page.
- [ ] **B3 — Responsiveness toggle in template building.** A toggle to enable responsive/mobile design, **on by default**, wherever we build templates.

## C. Mobile & responsiveness

- [ ] **C1 — Audit ALL login pages for mobile / responsive design.** Full pass; fix layout breaks in place (keep real logos/images intact). Pairs with **B3**.

## D. Email library & builders

- [x] **D1 — RE: Reply-Chain as a ready-made library email.** *(v2.37.0)* Shipped `tpl-re-mfa-chain` in the email library (Authority-Based); body generated live from the builder seed (zero drift), with an **Edit in RE: Reply-Chain Builder** link in the preview header that seeds the tool.
- [ ] **D2 — ClickFix builder tool.** Expand the existing ClickFix email into a tool that helps build these. Include a **"Verify You Are Human" / "I'm not a robot" / fake-reCAPTCHA** variant (per your screenshot). ⚠️ Keep the copied command a **benign marker only** (prints "this was a simulation") — never ship a real payload, per project policy.
- [x] **D3 — Fix the GitHub token email + re-audit missing logos.** *(v2.37.0)* Root cause: `tpl-github-pat` and `tpl-github-signin` used a Unicode glyph (`&#9775;`) in place of a logo, so the earlier `<img>`-based audit never flagged them. Both now point at the real GitHub emblem PNG already in the repo. Full repo audit: 0 remaining glyph-as-logo emails. ⚠️ *Your GitHub screenshot didn't attach (only the CAPTCHA image came through) — if you want the body copy/layout to match your exact received email, re-send it and I'll adjust.*

## E. Full simulation preview mode

- [ ] **E1 — End-to-end flow preview.** One mode that walks the analyst through: simulated email → click link → configured landing page → submit → view the data collected. A thinking/preview aid for the whole engagement flow. (Ties together A1–A3 and D1.)

## Carryover (previously identified, still open)

- [ ] **X1 — Email wizard: image insertion** (inline body images beyond the logo; upload or reuse project images).
- [x] **X2a — Inline body shortcodes `{{BUTTON}}` / `{{LINK}}`.** *(v2.40.0)* Type `{{BUTTON}}`, `{{BUTTON:Label}}`, `{{BUTTON:Label|URL}}`, or `{{LINK:text|URL}}` directly in any body text to drop styled buttons/links inline — lets authors place several buttons with copy between them. A line that's just `{{BUTTON}}` becomes a centered button; inline tags flow with the text; bare tags reuse the form's Button/Link fields; default URL is `{{.URL}}`. Shared engine (`renderBodyWithTokens`) wired into the **Email Wizard body** and the **RE: Reply-Chain** message editor (old `{{link}}` still works). The dedicated form fields are untouched — shortcodes are purely additive. GoPhish merge tags (`{{.URL}}`, `{{.FirstName}}`, `{{RID}}`) pass through untouched.
- [ ] **X2b — Variable/token palette** (clickable chips to drop `{{company}}`, `{{target}}`, `{{domain}}`, the new shortcodes, etc. at the cursor — the discoverable UI layer over X2a).
- [ ] **X3 — Multi-page login flows** (2+ linked pages in one flow, theme inherited) — now largely merged with **A2**.
- [ ] **(?) X4 —** Confirm repo visibility (goal: flip `naturalstate/pretext` public once scrubbed) and optionally ask GitHub to GC old pre-rewrite commits.

## Inbox / to triage
*(Add new backlog items here — I'll sort them into the sections above.)*

-

---

# Completed — changelog

Everything shipped, newest first. Versioned releases are tagged in `git` (subject = `vX.Y.Z — …`); the running build shows in the nav bar and Settings. 110 commits total.

## Login-page test & recent features
- **v2.52.1** — **Code-editor: fix double-text + add word wrap.** The highlighter is the standard transparent-textarea-over-highlighted-`<pre>` overlay, but a CSS-specificity bug (each editor's own `color:var(--text)` beating `.ce-ta{color:transparent}`) made the caret-layer text opaque, so you saw two copies (highlighted + white). Now forced transparent inline with `!important`, so no host rule can bring it back. Also switched both layers to `white-space:pre-wrap` with `scrollbar-gutter:stable`, so long lines **wrap** instead of scrolling far horizontally. Applies to every editor (campaign item, Create New, wizard code view, email body).
- **v2.52.0** — **Promote-to-project.** Anything you make or browse can now become the seed of a new campaign without hunting: a **"+ Campaign"** button on **Library** login cards, **Library** email cards, and **Portal Collection** results starts a fresh New-Campaign wizard (auto-named) with that item pre-selected and ready to move forward. Library items select by id; a generated collection page is first saved to the library (so it's reusable + visible in the wizard) then selected. Promoting an email stages a copy, so the shared library template is never mutated. The existing builder hand-off ("Use in a new campaign") now routes through the same path.
- **v2.51.0** — **Edit everywhere.** The code editor (syntax-highlighted HTML + live preview) is now reachable from every surface, not just the saved campaign. **Library** login cards get an **Edit** button — edits a user template in place, or saves an **editable copy** of a built-in (shipped files can't be changed in place); library email cards already had Edit, now with a **syntax-highlighted body**. **New Campaign wizard** steps 2 (login) and 3 (email) get an **✎ Edit** button on the selected item that stages a campaign-local override which **survives saving the campaign** (and is re-loaded when you edit the campaign again). Overrides are stored on copies, so editing in the wizard never mutates the shared library template. *(Remaining from this round: promote-to-project.)*
- **v2.50.0** — **Portal Collection (variations generator).** New Tools + home entry: define a brand once (company, target URL, accent, logo) and **generate a whole set of branded login portals in one shot** — VPN, HR, Employee Intranet, LMS, Sales, CRM, ERP, Partner Extranet, IT Service Desk, Webmail. Pick which types; "Vary layouts" cycles card/top-bar/split/minimal/glass for visual variety. Each result shows a live thumbnail with Preview/Copy/Download, and **Download selected as `.zip`** (with a README). Built on the existing login-page generator + dependency-free ZIP writer; the fast "create-many, grab-what-you-want" path alongside the methodical campaign flow.
- **v2.49.0** — **Editor split-screen upgrades, preview-link fix, auto codename.** Fixed previews getting destroyed when you click a link whose target is still an unresolved merge token (`{{.URL}}` etc.): a shared `_previewSafeHtml()` neutralizes such `href`/`action`/`src` to `#` in every preview iframe (item editor, login customizer/test, page-wizard, Create New), so clicks no longer navigate the frame to a broken URL. The in-campaign **code editor** gained a **draggable vertical divider** (double-click to reset), a **Desktop/Mobile** preview toggle (phone-width device frame), and a **Full** button that hides the editor so the preview fills the modal — on top of the existing syntax highlighting. New campaigns now **auto-fill the campaign name with a random codename** (e.g. "Umbra-Slate-48") so you can hit Next instantly, with a 🎲 Random button to reroll or just type your own.
- **v2.48.0** — **Create-New fixes + login-wizard sizing/validation.** Fixed the big one: **in-campaign Edit (and Behavior) did nothing on wizard-saved campaigns** — `loadCampaigns()` regenerated random item `uid`s on every call for old single-item campaigns, so the per-row button's uid never matched; migration is now **persisted once** so uids stay stable (also un-breaks Preview/Download/Remove on those campaigns). **Full-screen preview no longer traps you**: the Exit button was hidden behind the nav bar — added an always-visible floating **"✕ Exit full screen (Esc)"** button, and made **Escape close every** overlay/full-screen consistently (it previously only closed 3 of them). Login Page wizard gained a **Card & inputs** section: card **width, min-height, padding, corner radius**, **input field height**, and **input width %**, plus an **email-validation** toggle that shows an inline "Please enter a valid email address" error on the generated page (email identifier only).
- **v2.47.0** — **Create-New overhaul, part 3 (signature picker, login-wizard upgrades, consistent hand-off).** **Step-1 saved-signature picker** — choose a previously built signature straight from the New Campaign step 1 (and from campaign-detail project settings) without detouring through the Signature Creator. **Login Page wizard:** text wordmark now has **font, weight, size, letter-spacing, uppercase, and theme-vs-fixed color** controls; new **"Paste SVG code"** logo source (sanitized — scripts/handlers stripped); **"Trace image → SVG"** button powered by the new vendored **`imagetracer.js`** (offline raster→SVG, labelled approximate); and the single footer text becomes a **footer design picker** (simple, top-rule, legal-links row, two-column, social-row, none) with an optional links field. **Consistent "use this template" hand-off:** saving from either wizard or either Create-New flow now ends on a clear result dialog — **"Use in this campaign"** (when building for a campaign) or **"Use in a new campaign" / "Open in Library"** — instead of silently dropping you in the library; returning to a campaign scrolls to and flashes the just-built item so it's never lost.
- **v2.46.0** — **Create-New overhaul, part 2 (in-campaign editing + per-campaign behavior + app-wide syntax highlighting).** New vendored **`codeedit.js`** — a tiny dependency-free syntax-highlighting code editor (HTML, with inline CSS/JS/PHP coloring; theme-aware; MIT). Campaign landing pages and emails now each have an **Edit** action opening a two-pane **code editor** (highlighted HTML + live preview + Save/Copy/Download/Reset); Save stores a **campaign-local override** (login → `item.html`+`edited`; email → `item.htmlOverride`) used everywhere that campaign renders/exports the item — never touches disk, the library, or shared templates. **Post-submit & gating behavior is now per-campaign** (stored on the landing-page item, not globally): each landing-page row has a **⚙ Behavior** button; two campaigns using the same template can differ, and the project ZIP/download/copy apply each page's own behavior. Syntax highlighting also wired into the **Create New** paste box and the **Login/Email wizard** code view. Edited/behavior state shows a badge on the campaign row.
- **v2.45.0** — **Create-New pathway overhaul, part 1 (Library preview-only + preview fixes + captive-portal thumbnails).** The **Library is now browse/preview/download only** — removed the per-card **Behavior** button and made customizable **Design** pages open a **read-only Preview** (`openLoginDesignPreview`) instead of the editable customizer; all editing/config moves into the campaign flow (parts 2–3). The **sort filter** ("Newest" dropdown) moved off the category-chip row down into the count row. Login-page preview/test fixes: the **Post-submit & gating** modal no longer opens *behind* the preview (z-index 1000→6000) and is hidden in Library context (config is per-campaign); removed the pointless **Simulate submit** button (type credentials + Submit still shows the branded capture result). Generated proper **480×360 thumbnails for all 10 captive portals** (`login-pages/thumbs/lp-cp-*.png`). Hardened a latent library-search crash on pages missing a title.
- **v2.44.0** — **Email Signature Creator: per-element colors + more designs.** Colors are no longer one brand swatch — the form now exposes independent pickers for **Accent, Name, Job title, Body text, Links, Tagline, Button/badge text, and Card background**, plus six one-click **color themes** (Corporate blue, Slate, Emerald, Crimson, Gold, Graphite dark-card) and a **Reset to theme default**. Added a **Font** selector (9 email-safe families: Arial, Segoe UI, Verdana, Tahoma, Trebuchet, Georgia, Times, Garamond, Courier). Five **new designs** bring the library to 12: **Sidebar** (accent column w/ photo or initials), **Monogram** (initials tile), **Banner** (full-width colored header), **Badge** (pill role + social), **Elegant** (serif, centered, hairline rules). Saved signatures store the full palette/font; older saves fall back to sensible defaults on load.
- **v2.43.1** — **`{{QR}}` email shortcode.** Inline `{{QR:https://your-link}}` in any body editor renders a scannable QR (data-URI PNG) via the vendored qrcode.js; a line that is just `{{QR}}` becomes a centered block. Guards against baking an unresolved `{{.URL}}` token into the image (shows a "needs a literal URL" hint instead) and the editor hint flags that some mail clients block inline images. Joins `{{BUTTON}}`/`{{LINK}}` in the shared token engine.
- **v2.43.0** — **Backup/Restore + Export Center.** Settings now has **Backup & Restore** (download/import a full `pretext-backup-*.json` of every `pretext_*` store + IndexedDB, replace-or-merge on import) and **Factory reset** (type-RESET confirm, wipes localStorage + IndexedDB). New Tools → **Export Center**: package any saved login page or email into a `.zip` for **Portable bundle**, **GoPhish** (landing page + `.eml` email template), **PhishingClub** (folder/`landing.html` ZIP convention), **Evilginx companion** (bakes a lure URL into a redirector/landing page or delivery email — not a phishlet, by design), or a **device captive portal** (Flipper Zero, ESP32/Marauder/Bruce, Pico Portal, Wi-Fi Pineapple, RaspyJack/Pi, Mobile-SMS; single-file vs folder flavor auto-selected). Optional **open-source font bundling** (Inter/Roboto/Open Sans/Lato/Source Sans 3, OFL/Apache) detects referenced web fonts and embeds them for offline-identical rendering. Hand-rolled store-only ZIP writer (CRC32, no deps, validated). Also removed **all Chase pages** (built-in `lp-chase-signin` + 5 on-disk files) ahead of adding the user's "Chase Finalist". *Pending:* add Chase Finalist (needs the HTML from the running app); optional `{{QR}}` email shortcode.
- **v2.42.0** — **QR Code Generator** tool (Tools menu): offline QR from any link for "quishing" lures — error-correction level, size, dark/light colors, quiet zone, optional center logo; live preview + Download PNG/SVG + Copy to clipboard. Vendors `qrcode-generator` (MIT) as `qrcode.js`. Also fixed the Electron `files` list to bundle `login-pages/**/*` (captive portals + chase-signin) and `qrcode.js`. *Follow-up:* `{{QR}}` inline shortcode for email bodies.
- **v2.41.0** — **Captive Portals** category + 10 Wi-Fi splash pages (Spectrum, Starbucks, T-Mobile, AT&T, Verizon, Starlink, Delta, Southwest, Spirit, Alaska) adapted from CodyTolene/Red-Portals (MIT): self-contained, inline SVG logos, no JS, form rewired to `/capture.php` + `_redirect={{.URL}}`. *Follow-up:* real thumbnails (currently title-card placeholders); optionally the 7 other Red-Portals brands (Amazon/Apple/Discord/Facebook/Google/Instagram/Microsoft) as second versions of existing logins.
- **v2.40.0** — **Inline body shortcodes** `{{BUTTON}}` / `{{LINK}}` in the Email Wizard body and RE: chain message editor: drop styled buttons and links straight into the text (multiple buttons with copy between them), with forgiving `:Label|URL` args and sensible defaults. Shared `renderBodyWithTokens()` engine; dedicated form fields and GoPhish merge tags left intact. *(X2a)*
- **v2.39.0** — Per-page **Post-submit & gating** (A3/B2): configure the after-submit redirect (real site / custom URL / capture-only) + capture endpoint, and a GoPhish-style **RID gate** that hides the payload from non-targets — injected into the exported HTML and reflected in the live test.
- **v2.38.0** — Login-page **live test**: submitting a login page in Preview/Test captures the entered fields and advances to a branded "Pretext — Login Page Preview" result; Simulate-submit button for JS/SPA logins. *(A1/A2)*
- **v2.37.0** — GitHub email **logo fix** (Unicode glyph → real emblem) + repo-wide logo audit; **ready-made RE: reply-chain** library email with an "Edit in RE: Reply-Chain Builder" link. *(D1/D3)*
- **v2.36.0** — **Email wizard** (Login/Email mode toggle), full-screen + editable **code view** on the wizard & Create-New, campaign-row actions, README refresh.
- **v2.35.0** — Fix **silent save failure** on large custom pages/emails (localStorage quota → **IndexedDB** persistence layer + in-memory cache).
- **v2.34.0** — Surface **Wizard / Create-New / Clone as cards** in the Library + campaign builder; add a **Custom** category for emails.
- **v2.33.0** — Real, distinct **emails for all 22 pretext scenarios** (were placeholder stubs).

## Custom builder & blocks (the multi-phase build)
- **v2.32.1** — Restore the **real 1Password logo** on its login page (was a crude recreated SVG).
- **v2.32.0** — **Signature save-to-library**; **cookie-banner block** (3 intrusiveness levels); forgot-block extras (**Forgot User ID** / **Register**); custom-design **edit persistence**.
- **v2.31.0** — **Login Page Wizard**: guided custom login-page builder *(Phase 3)*.
- **v2.30.0** — **Page Blocks**: reusable Forgot-password + SSO blocks *(Phase 2)*.
- **v2.29.0** — **Create New**: paste raw HTML straight into the library *(Phase 1)*.
- **v2.28.1** — Link the Signature Creator into the campaign flow.
- **v2.28.0** — **RE: Reply-Chain Builder** tool.

## Campaign, library & content
- **v2.27.0** — Campaign wizard: brand-matched emails, settings on creation, signature + image fixes.
- **v2.26.0 – v2.26.2** — Library **grid/list views + thumbnails**, iCloud rebuild, cloner fixes; GitHub login **dark-mode toggle** + badge; Chase sign-in page.
- **v2.25.0** — Convert **all 46 web-archive login pages** to self-contained local pages + thumbnails.
- **v2.14.0 – v2.24.0** — Built the **pixel-exact email library**: imported ~145 brand/phishing email templates across 9 batches, externalized content to `email-content.js`, added the **clean template preview** (Gmail/Outlook toggle), fixed logos/styling.
- **v2.13.0 – v2.13.2** — Rebuild 8 emails from originals with real images; add **CLAUDE.md** project rules (use email HTML as-is, never rebuild from text).
- **v2.10.0 – v2.12.0** — Import 15 archived login pages; add 18 email templates; auto **"New"** badge by recency.
- **v2.8.0 – v2.9.0** — WHS email templates + Policy Overview formatting; 10 more email templates.
- **v2.6.0 – v2.7.0** — Teams "Meeting In Progress" email + M365 Teams campaign set.

## Platform, redesign & projects
- **v2.11.0 – v2.11.1** — **Responsive layout**: mobile hamburger nav + desktop alignment; Windows-safe filename fix.
- **v2.4.0 – v2.5.0** — Self-contained login-page export; dedicated **Settings** page.
- **v2.3.0 – v2.3.2** — **Visual redesign** (warm-black + ember-orange, Hanken Grotesk, monochrome icons).
- **v2.2.0 – v2.2.1** — **Projects**: multiple emails + landing pages, shared settings, **export-all-as-zip**.
- **v2.1.0 – v2.1.1** — Batch D tools + versioning scheme; Signature Creator layouts.

## Foundation (pre-versioning, v2.0 and earlier)
- Dashboard + **campaign builder/wizard**, sets with override, localStorage persistence.
- Login-page **Library** with 44 Zphisher templates; **email preview modal** (Gmail + Outlook OWA), marker toggle, email download.
- **MFA page library** + dedicated wizard step; **Favorites**; Settings.
- **Electron desktop app** with Express backend; CI builds (Win/Mac/Linux).
- **Domain Builder** tool (6 strategies, availability checking, IANA bootstrap TLDs).
- **Page Cloner** UI + `cloner.php` (later: working URL cloner, split-screen source viewer).
- **Security hardening**: redirect/CSV/SSRF/XSS fixes, captured data moved outside the web root, PHP 8.3.
- Landing-page rebuilds (self-contained), repo tidy, README overhauls + SVG hero, Docker support.
- **Pre-public secret scrub**: rotated the leaked GitHub PAT and purged it from git history.

---

# Engineering backlog

Working backlog from the 2026-11-28 analysis pass. Grouped by area and priority:
🔴 security · 🟠 broken/incomplete · 🟡 consistency/quality · 🟢 architecture · 🔵 front-end · ⚪ docs/repo.

> **Reconciliation note (2026-12-11):** since this list was written, several items have shipped and are struck through / marked `[x]` below — the 22 placeholder scenario emails now have real bodies (v2.33.0); the template/email stores gained try/catch + IndexedDB persistence, fixing the silent `QuotaExceededError` data loss (v2.35.0); the 5 custom-design login pages gained Copy/Download/Save in the editor (v2.32.0); and the GitHub logo-glyph bug is fixed (v2.37.0). The original hardening pass also already moved captured data outside the web root and landed redirect/CSV/SSRF/XSS fixes, `.htaccess`, and PHP 8.3. The rest below still needs triage.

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

- [~] **Persistence is localStorage-only** (campaigns + favorites) — clearing the browser wipes all engagement data. *(v2.35.0 moved custom templates/emails to IndexedDB; campaigns + favorites are still localStorage-only.)* Add export/import (JSON) and/or an optional file/DB backend.
- [ ] **Keep Electron ↔ PHP parity** — the Express server should implement every PHP endpoint (currently missing the domain endpoints). Add a parity test.
- [x] **Remove dead/duplicate files** — removed `dashboard-backup.html`, `clone_page.html`, `clone_page2.html`. (Legacy `mfa-page.html` kept for now — still the standalone MFA page.)
- [ ] **Root tidy (done partially)** — docs moved to `docs/`, README images to `docs/images/`, `gmail_logo.png` to `gmail_graphics/`, RDAP cache untracked. Optional next step: move the whole served app into a `public/` folder for a minimal root (touches Docker / `php -S` / Electron / Apache config).
- [ ] **Captured-data viewer** — add an in-dashboard view/export of captured results instead of reading `captured.json` / `captured_mfa.csv` by hand. *(Related to E1 above.)*
- [ ] **Tests** — none exist. Add smoke tests for the capture endpoints and a template linter (asserts each template has a form that posts to `capture.php`).

## 🔵 Front-end (`dashboard.html`)

**Capture-breaking (highest priority)**
- [ ] **The 5 custom-design login pages capture nothing** — the generated capture script POSTs `application/json` to `capture.php`, which only reads `$_POST` (PHP doesn't populate `$_POST` from a JSON body), so `fields` is logged empty. Fix: send a form-encoded body, or make `capture.php` also parse a JSON body. (The `sites/*` templates use native form POST and work.) *(Overlaps with A1/A3 — the post-submit work.)*
- [ ] **Custom-design redirect is hardcoded to Microsoft** — every design bounces to `login.microsoftonline.com` and never sends `_redirect`, so `capture.php`'s configurable-redirect logic is unreachable from generated pages. *(Overlaps with A3.)*

**Broken features**
- [x] **Download is a no-op for the 5 custom designs** — *(v2.32.0)* the customizer now has Copy HTML / Download / Save changes / Reset in `#lpc-footer`.
- [ ] **Cloned templates are un-viewable** — saved with inline `html`, but `allLoginPages()` maps them to a `templates/<id>.<fmt>` path that nothing writes; Preview/Download/Copy then `fetch()` a 404. Use the stored inline HTML instead. *(The newer Create-New flow uses stored inline HTML + live iframe thumbs; verify the legacy cloner path.)*
- [~] **Email variable substitution** — three clashing token syntaxes historically: real bodies use `[FirstName]`/`[Company Name]`, plus `{{company}}`/`{{target}}`/`{{.URL}}`. `_applyEmailCtx` now substitutes `{{company/companyShort/target}}`; `[Bracket]` tokens are intentional human-fill. Decide if any `[Bracket]` tokens should auto-fill too.
- [x] **22 of 28 email templates are placeholders** — *(v2.33.0)* all 22 pretext scenarios now have real, visually-distinct bodies in `email-content.js`.
- [ ] **API-keys feature is dead** — `namecheap`/`domainr` keys save to localStorage but are never read into any request. Wire them in or drop the inputs.

**Bugs**
- [ ] `downloadEmailHTML` mutates the shared `emailContent` object by reference — corrupts the template for the rest of the session.
- [ ] `renderCampaignDetail` null-derefs `c.loginPage.file/.title` and `c.emailTemplate.id` — a campaign missing either object blanks the detail view.
- [ ] No `.catch`/error state on `downloadMfaPage`, `copyMfaPage`, or iframe previews → silent failures / blank iframes.
- [ ] Blob URL leak in `setCloneResult` (never `revokeObjectURL`'d).
- [x] `localStorage.setItem` saves lack try/catch — a `QuotaExceededError` silently loses the write. *(v2.35.0 — template/email stores now try/catch + fall back to IndexedDB; extend the same guard to campaigns/favorites.)*
- [ ] Campaign/template IDs use `Date.now()` — same-millisecond clone/save can collide.

**UX / accessibility**
- [ ] Destructive "Clear all campaigns/templates" use a single `confirm()` with no export/undo — add a backup path first.
- [ ] Accessibility: actionable controls are `<a href="#">` / `onclick` divs; wizard steps are clickable `<div>`s with no role/tabindex/keyboard handling; toast has no `aria-live`.
- [ ] Dead code: `renderSubjectBar` no-op, `nav-metrics` reference, stray `console.log` at bootstrap.

## ⚪ Docs / repo

- [ ] README: Domain Builder and Cloner are described as working — mark the Cloner as WIP until implemented.
- [ ] Clarify licensing — "Authorized Use Only" is a usage policy, not an OSI license; state it explicitly for a public repo.
- [ ] Consider converting this list into GitHub Issues/Projects for tracking.
