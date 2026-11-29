# Pretext — Overhaul Roadmap

> Planning doc turning the Nov-2026 overhaul brief into phases. Ordered so that
> foundational/architectural work lands **before** the content that depends on it
> (e.g. the brand-swap engine before we mass-produce brand-specific templates).
> Nothing here is committed as built until its phase is done and verified.
> Each phase is independently shippable.

Legend: ✅ done · 🔜 ready to start · 🧭 needs a decision from you first · 💬 discuss-only (no build yet)

---

## Phase 0 — Done this session ✅
- 10 new email templates (brand alerts / billing / GA anomaly / OAuth-grant / ClickFix) + AWS/NordVPN/ClickFix landing pages + `docs/phishing-intel-2026.md`. **Pushed to GitHub.**

---

## Phase 1 — Library UX quick wins ✅ (done 2026-11-28)
*Self-contained; no dependency on the template architecture. Shipped: New tag + filter (library + campaign wizard), Sort control, preview split (Email Content default + Inbox View / "In Inbox" button), curated Recommended set + chip, inline email editor (Edit button → save to localStorage → Edited badge → Reset), and ATT&CK technique tags on email cards.*
1. **"New" tag + filter** — add a `new: true` (or `addedDate`) flag to templates, login pages, and MFA pages; add a **New** chip to the filter rows in both the Library and the campaign-creation wizard (alongside All / Starred / Custom Designs / Social Media…). Shows the newest content first.
2. **Sort control** — a Sort dropdown on each library list: *Date added (newest)*, *Date added (oldest)*, *A→Z*, *Z→A*, *Starred first*, and (once we have it) *Recommended first*. Applies to login pages, email templates, and MFA pages.
3. **Preview refactor** — make the **default** preview show the email **content directly** (rendered email body, optionally in a neutral "email client" frame — header/subject/sender, but NOT the full fake inbox). Add a separate **"Preview in Gmail / Outlook"** button that opens the current full-inbox simulation. Two clearly-labelled options on every card.
4. **Recommended / pinned set** — a curated **Recommended** group (hand-picked high-effectiveness templates + landing pages) surfaced at the top of the library and as a filter chip. *Decision:* see 🧭 "Recommended" below — curated vs. telemetry.
5. **Inline email editing** — let the user edit email template text (subject, preview text, body copy) with simple inline/textarea editing, saved to localStorage as a user-modified copy (doesn't overwrite the built-in). "Reset to original" to revert.
6. **Metadata / tagging axis** (from the frameworks research) — give each template an optional **MITRE ATT&CK technique ID** (T1566.002 link, T1598.003 info-elicit, T1566.004 vishing, +T1588.007 for AI lures) and optionally a kill-chain phase. Enables filtering/reporting by technique and client-facing mapping. See `se-frameworks-references.md`.

---

## Phase 2 — Fixes & missing building blocks ◧ (mostly done 2026-11-28)
*Done: URL cloner backend implemented (SSRF-guarded fetch → tracker-strip → absolute/base64 assets → login-form rewire; `cloner.php`); cloned-template preview bug fixed (clones render/download/copy from inline HTML); two ClickFix skeletons (Cloudflare + Classic, benign engagement-logging markers only, no credential capture); email→landing-page click-through flow in the preview. **Deferred: new MFA capture pages** — not building brand-impersonating MFA/credential-capture pages; use an established simulation framework for live capture.*
1. **Fix "🔗 Clone a new page from URL"** — the cloner is currently a stub (`cloner.php` echoes the request back; the Electron server doesn't route it). Implement real fetch → strip third-party trackers → inline assets → rewire the form to capture, with an **SSRF allowlist** and output encoding. (This is also TODO item #1 under "Broken features.")
2. **ClickFix landing-page skeletons ×2** — proper reusable form skeletons matching the main theme: **(a) Classic** ("fix this error / run this to continue" Windows-style prompt) and **(b) Cloudflare** ("verify you are human" — refine the one already built into a clean skeleton). Both keep the **benign simulation marker** (no real payload).
3. **New MFA templates** — expand beyond the current 7 (`aws-mfa`, `duo-push`, `generic-totp`, `google-2step`, `microsoft-authenticator`, `okta-verify`, `salesforce-mfa`). Candidates: **push-fatigue / "Approve sign-in?" number-match**, **SMS OTP**, **passkey / FIDO fallback prompt**, **Entra ID verification**, **Okta Verify push**, **backup-code entry**, **device-code entry page** (ties to Phase 4). Tagged "New".
4. **Campaign flow: email → landing page** — in the campaign/preview experience, clicking the email's action link **loads the defined landing page** (in the preview frame or a new view) so you can walk the full target experience end-to-end.

---

## Phase 3 — Brand-swap "dynamic template" engine 🧭 (architectural — biggest lever)
*This is the key decision. Instead of dozens of near-identical brand templates, one template renders for any selected brand — swapping logo, product name, colors, sender domain, and the paired login page.*
- **Brand registry**: a data table of brands (Microsoft 365, Google, GitHub, AWS, GCP, Okta, Slack, Dropbox, Adobe, DocuSign, Salesforce, Zoom, LinkedIn, Apple/iCloud, Atlassian…) each with { display name, logo/mark, brand color, sender domain pattern, login-page id }.
- **Dynamic template families** that take a brand parameter: **Account Security Alert** (sign-in/new-device/token-added), **Calendar Invite** (Google or MS), **Shared Document**, **Billing / Payment Failed**, **MFA Enrollment**.
- **Payoff**: one "Account Security Alert" entry replaces ~8 separate ones; adding a brand is one row, not a new template.
- **Target-company impersonation** (your settings idea) is the *same mechanism pointed inward*: a "This company" pseudo-brand pulls name/logo/domain/footer from campaign settings and auto-injects them, so an internal-IT pretext brands itself as the target org automatically.
- 🧭 **Decision:** build this engine **before** Phase 4's next-wave templates, so the new content is authored as brand-swap families rather than one-offs we'd later refactor. Confirm the approach and the initial brand roster.

---

## Phase 4 — Next-wave content (top-10 pretexts + AI + Doodle + Custom Designs) 🔜
*Built on the Phase 3 engine where applicable. Driven by `phishing-intel-2026.md`.*
1. **Top-10 research pretexts as templates**: device-code phishing ("enter this code to read the files"), TOAD / callback "subscription renewal, call this number" (no-link), calendar-invite AiTM, IRS/EFIN "Transcript Viewer", OAuth consent-vishing, trusted-platform relay, help-desk / SSO-reset.
2. **Doodle poll email** — "please finish the Doodle poll about X." Research finding: real Doodle invites show sender "Doodle" + organizer + poll title + one CTA; they do **NOT** list other participants in the body. So the **co-worker preview** feature is a deliberate *embellishment* (added legitimacy beyond real Doodle behavior) — we'll build it but label it as such. See `se-frameworks-references.md` Part B.
3. **AI / LLM-themed templates** — themes, not using AI ourselves: e.g. "Your access to the company Copilot/LLM assistant is expiring," "New AI policy — acknowledge & sign in," "Your AI meeting-notes recording is ready," "LLM data-retention consent required." Grounded in the OWASP LLM / AI-phishing references from the research.
4. **Improve Custom Designs** — audit the 5 current generic designs, fix the known capture bug (custom designs POST JSON that `capture.php` can't read → they capture nothing — TODO front-end item #1), add new design patterns, and add "custom template templates" for themes that benefit most (e.g. a configurable SSO/IdP page, a generic "document portal," an AI-assistant login).

---

## Phase 5 — Tools menu additions 🧭
*Effort: S = hours, M = half-day-ish, L = multi-session. ✅clean = no capture-page concern.*

**5.1 Captured-data viewer** ✅clean · **M** · *recommended first*
- In-dashboard panel to view and export captured results instead of hand-reading `captured.json` / `usernames.txt` / `captured_mfa.*` / `captured_clone.txt`.
- Build: a read-only PHP endpoint that reads the out-of-webroot data dir and returns JSON; a dashboard "Results" view with a sortable table (time, source page, fields, IP, UA), per-campaign filter, and CSV/JSON export.
- **Depends on 6.2 (sign-on)** — it exposes captured credentials, so it must be access-gated before any deployed/live use. Fine unauthenticated on localhost only.

**5.2 Clear-engagement-data button** ✅clean · **S–M** · *recommended first*
- Post-engagement cleanup (README already mandates deletion). A guarded action that wipes the capture files in the data dir; optional "also clear local campaigns/templates."
- Build: a PHP delete endpoint scoped to known capture filenames + a Tools button with a type-to-confirm dialog. Destructive → strong confirm, report what was deleted.

**5.3 Pretext picker / ATT&CK mapper** ✅clean · **M**
- Filter `pretext-reference.md` pretexts + templates by target role and MITRE ATT&CK technique (uses the Phase-1 ATT&CK tags); suggest a pretext + email + landing combo.
- Build: client-side view over existing data; no backend.

**5.4 Deliverability / spoofing checklist** ✅clean · **S**
- Reference panel: SPF/DKIM/DMARC notes, spam-score reminder (mail-tester), send-timing and pre-send checklist. Surfaces the best-practices already in `email-templates.md`.
- Build: static content view.

**5.5 Look-alike domain helper** ✅clean (name generation only) · **M**
- Given a target domain, generate look-alike candidates (homoglyphs, typosquats, combosquats like `brand-security.com`, TLD swaps); optionally check availability via the existing RDAP/`check_domain.php`.
- Build: client-side generator + reuse domain-check endpoint. Standard recon (dnstwist/urlcrazy-style); generates names only, registration left to the user.

**5.6 Tracking-link + QR generator** ◧ note · **M**
- Campaign tracking-link builder (adds `?c=&u=` params) — ✅clean. Plus an optional **QR image** generator for quishing campaigns (a top-2026 vector we don't cover) — a QR just encodes the engagement URL the user supplies; it's delivery tooling, not credential capture, so acceptable, but it's the most "offensive-delivery"-flavored item here — your call.
- Build: trivial link builder; QR needs a small vendored lib (e.g. qrcode.js).

*Suggested order: 5.1 + 5.2 (highest operational value), then 5.3 / 5.4, then 5.5 / 5.6.*

---

## Phase 6 — Front page, sign-on & data 💬 (discuss first, per your note)
*Mostly architecture — no capture-page concern. The sign-on piece is the single biggest security gap in the project today.*

**6.1 New front page / home** · **M**
- Replace "jump straight into the dashboard" with a real home. Options: (a) keep dashboard-first; (b) an **overview home** — what the tool is (authorized-sim framing), quick-action cards (New Campaign / Library / Tools), recent campaigns, simple stats; (c) a **gated** landing behind auth (ties to 6.2).
- Sub-tasks: pick layout → build home view → wire nav/routing → quick-action cards → (optional) recent-activity + stat tiles.
- **Decisions:** what it communicates, whether it gates behind auth, which widgets.

**6.2 Sign-on / access control** · **S (basic auth / IP allowlist) → L (per-user)** · *highest-impact gap*
- Today the dashboard + capture endpoints have **no auth** (TODO-flagged): anyone who finds the engagement host can open the dashboard and read captured data. Key distinction: **landing/capture endpoints must stay reachable by targets**, but the **admin dashboard + results viewer (5.1) + tools must be locked down**.
- Options & trade-offs: (a) none / local-only (current) — unsafe once deployed; (b) **single shared password / HTTP Basic Auth** (server `.htaccess` or a PHP gate) — simplest real protection, one team cred; (c) **per-user accounts** (PHP sessions + user store) — adds per-operator attribution/audit; (d) **IP allowlist** — simple and strong for a known team, can combine with (b).
- Recommendation: (b) or (d) as the minimum before any deployed engagement; (c) if you want operator attribution.
- Sub-tasks: choose model → gate dashboard/results/tools (leave capture open) → document in README.

**6.3 Data persistence** · **S (export/import) → L (DB backend)**
- Today campaigns, favorites, template edits, and cloned templates live in **localStorage** — per-browser, wiped on clear, not shared across the team.
- Options: (a) **JSON export/import** (quick backup/restore/share) — do first; (b) **file-backed store** (PHP reads/writes a JSON file server-side, shared + survives browser clear); (c) **SQLite/DB**; (d) **Electron app owns a local DB** for the desktop build. Captured data stays separate, in the out-of-webroot data dir.
- Sub-tasks: export/import first → optional server store → migrate existing localStorage on first load.

**6.4 Data-driven "Recommended" / performance tracking** · **M** · *depends on 6.2 + 6.3*
- Record per-campaign/template click + submit counts so the Phase-1 "Recommended" chip becomes data-driven instead of curated. Needs a place to store counts (6.3) and ideally auth (6.2).

*Dependencies: 5.1 pairs with 6.2 (don't expose the results viewer without a gate); 6.4 needs 6.2 + 6.3. Natural sequence within Phase 6: 6.2 → 6.3 → 6.1 → 6.4.*

---

## 🧭 Open decisions (need your call)
1. **Brand-swap engine (Phase 3) before next-wave templates?** — recommended yes; confirm the brand roster.
2. **"Recommended / best-performing"** — we have no live per-template performance data (localStorage sim only). Start with a **curated** Recommended set (my picks from known effectiveness + the research), and add **real tracking** later once Phase 6 data persistence exists. OK?
3. **Phase order** — proposed: 1 → 2 → 3 → 4 → 5, with 6 discussed in parallel. Want to resequence anything (e.g. pull the cloner fix or MFA templates earlier)?

---

*Maps every item from the overhaul brief; nothing dropped. Update as phases land.*
