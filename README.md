<p align="center">
  <img src="docs/images/pretext_header.svg" alt="Pretext — Social Engineering Simulation Toolkit" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/PHP-7.0+-777BB4?style=for-the-badge&logo=php&logoColor=white" alt="PHP">
  <img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/Electron-2C2E3B?style=for-the-badge&logo=electron&logoColor=9FEAF9" alt="Electron">
  <img src="https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-2.35-6366f1?style=flat-square" alt="Version 2.35">
  <img src="https://img.shields.io/badge/license-Authorized%20Use%20Only-f0b43a?style=flat-square" alt="License: Authorized Use Only">
  <img src="https://img.shields.io/badge/purpose-Red%20Team%20%7C%20Security%20Awareness-22d3ee?style=flat-square" alt="Purpose: Red Team / Security Awareness">
</p>

<p align="center">
  Build phishing-simulation assets — login pages, MFA pages, and email templates — in minutes,<br>
  then export them to GoPhish, Evilginx, King Phisher, or your own engagement infrastructure.
</p>

<p align="center">
  <em>⚠️ For authorized penetration testing and security awareness training only.</em>
</p>

---

## What is Pretext?

Pretext is a **local-first content studio** for red teams and social engineering engagements. Instead of hand-building a convincing landing page and matching lure email for every engagement, you assemble them from a large curated library, **build your own with guided wizards or raw HTML**, preview them exactly as the target will see them, and export clean HTML ready to drop into your delivery tooling.

Pretext **does not send email or manage delivery** — it focuses entirely on asset generation and campaign planning. You bring the infrastructure (GoPhish, Evilginx, your own server); Pretext gives you the pages and copy, fast.

---

## Why use it

- **Speed** — Go from blank slate to a complete login page + MFA page + matched lure email in a few clicks.
- **Realism** — 100+ login templates, 7 MFA flows, and 190+ email templates (including 22 fully-written pretext scenarios), plus an inbox preview that renders your email as Gmail or Outlook would.
- **Build your own** — Guided **Login Page / Email wizards**, a **Create New** paste-raw-HTML path, a **page cloner**, and reusable **blocks** (Forgot-password, SSO, Cookie banner). Everything you make becomes a first-class library template.
- **Consistency** — Company name, target name, and branding flow through every asset from a single client-info step.
- **Portability** — Everything exports as standalone HTML. Nothing is locked into Pretext.
- **Offline & self-contained** — Runs entirely on your machine. No accounts, no cloud, no telemetry.

---

## Feature Highlights

| Area | What you get |
|---|---|
| **Campaign Builder** | Guided 5-step wizard: client info → login page → email → MFA → summary. Create a new login/email right inside the flow and return with it selected. |
| **Login Page Library** | 100+ templates across 9 categories (Custom Designs, Social, Tech & Dev, Password Managers, Email & Cloud, Gaming, Entertainment, Finance & Shopping, Other), including 5 fully customizable branded designs with persisted edits |
| **MFA Page Library** | 7 MFA flows (Microsoft Authenticator, Duo, Okta, Google 2-Step, Salesforce, AWS, Generic TOTP) with auto-pairing to the matching login page |
| **Email Template Library** | 190+ templates — written HTML emails + 22 pretext scenarios (each now a complete, varied email) across 6 psychological categories |
| **Login Page / Email Wizard** | Guided builders: background, theme, layout style, fonts, logo, form behavior, CTA; a Code view for hand-edits; full-screen preview; saves to the library |
| **Create New (paste HTML)** | Drop in any raw HTML for a login page or email → it becomes a regular library template with live thumbnail, category, and tags |
| **Page Blocks** | Drop-in **Forgot-password**, **SSO** (8 providers, multiple looks), and **Cookie-banner** blocks that wire to `{{.URL}}` |
| **Email tools** | **Signature Creator** (save/reuse), **RE: Reply-Chain Builder**, **Base64 Image Converter**, **Domain Builder** |
| **Inbox Preview** | See your email rendered in Gmail or Outlook chrome, light/dark, desktop/mobile, with live variable substitution |
| **Library & Favorites** | Browse, search, filter, star, preview, download, copy, and delete any asset; create-new actions surfaced as cards in the Custom category |
| **Campaign Management** | Save, edit, clone, and delete campaigns; reopen any campaign fully pre-populated |
| **Durable storage** | Custom pages and emails persist to IndexedDB, so large base64-heavy assets save reliably (well past the localStorage cap) and survive reloads |

---

## Usage

### The Campaign Builder

The core workflow is a guided 5-step wizard that assembles a complete simulation.

**Step 1 — Client Info.** Enter the campaign name, client company name and abbreviation, target name, and target role, plus optional project settings (website, phishing domain, logo upload, email signature). These values pre-fill custom login designs, the Generic TOTP MFA page, and every email template placeholder.

**Step 2 — Login Page.** Pick from 100+ templates with text search, category filter pills, and inline previews. Templates with a pre-matched email are flagged with a star. **Build with Wizard**, **Create New (paste HTML)**, and **Clone from URL** appear as cards at the top of the Custom category — create one mid-campaign and you return with it selected. The 5 custom designs open a customizer (company, logo, subtitle, support email, footer) whose edits now **persist** per design.

**Step 3 — Email Template.** Choose from 190+ templates in one searchable list. If your Step 2 login page has a recommended email, it's sorted to the top. **Create with Email Wizard** and **Create New Email (paste HTML)** are available here too. Preview any template in the inbox simulator before selecting.

**Step 4 — MFA Page (optional).** Pretext auto-selects a matching MFA page based on your login choice. Change it, or hit **Skip — No MFA**.

**Step 5 — Summary.** Review every selection, then **Preview**, **Download**, or **Copy** each asset.

<p align="center">
  <img src="docs/images/select_a_set.jpg" alt="Selecting an asset set in the Campaign Builder" width="700">
</p>

### Build-your-own tools

Everything you create becomes a normal library template (live thumbnail, category, tags) and can be dropped straight into a campaign.

- **Login Page / Email Wizard** — a guided builder for either asset. For login pages: background (solid / gradient / image), theme color, five layout styles, identifier type, single or two-step flow, button styling, and optional Forgot/SSO/extra-link blocks. For emails: from/subject/preview, heading and body, a themed CTA button, email-safe fonts, logo, and signature. Both offer a **Code view** to hand-edit the generated HTML (with a note that doing so takes it out of wizard control) and a **full-screen preview**.
- **Create New (paste HTML)** — paste raw HTML for a login page or email and add it to the library as-is, with a full-screen preview and the same block-insert helpers.
- **Page Blocks** — generate drop-in **Forgot-password** (link / button / help-row / panel, plus optional *Forgot user ID* and *Create account* links), **SSO** (Google, Microsoft, Apple, Facebook, GitHub, LinkedIn, Okta, generic SAML — stacked/row/icon layouts and brand/filled/outlined/neutral styles), and **Cookie-banner** (dismissible bar / floating card / blocking modal) blocks. All links wire to `{{.URL}}`.
- **Signature Creator** — build an email signature and save it to a reusable library; drop it into campaigns or the email wizard.
- **RE: Reply-Chain Builder** — make an email look like a forwarded reply thread (Outlook or Gmail style), with a link in any message.
- **Page Cloner / Domain Builder / Base64 Image Converter** — clone a real login page from a URL (or pasted source), brainstorm look-alike domains, and inline images as base64.

### Inbox Preview

Before you commit to an email, preview how it lands in the target's inbox — in authentic Gmail or Outlook chrome, light/dark, desktop/mobile, with company and target placeholders substituted.

<p align="center">
  <img src="docs/images/email_preview_gmail_list.png" alt="Simulated Gmail inbox list" width="700">
  <br><em>Simulated Gmail inbox</em>
</p>

<p align="center">
  <img src="docs/images/email_preview_outlook_open.png" alt="Simulated Outlook opened email" width="700">
  <br><em>Simulated Outlook opened email</em>
</p>

### Library & Favorites

The Library page lets you browse all login pages, email templates, and MFA pages outside the wizard. Every item supports search, category filtering, preview, download, copy-to-clipboard, delete (for your own items), and a star toggle. The **Custom** category surfaces the create-new actions as cards. Favorites are shared between the Library and the wizard and persist across sessions.

### Campaign Management

Saved campaigns appear on the home screen as cards (name, client, creation date) and support **Edit** (reopen fully pre-populated), **Clone**, and **Delete**.

---

## Asset Libraries in Detail

### Login Pages (100+)

Nine categories: **Custom Designs** (5 fully brandable layouts whose edits persist), **Social Media**, **Tech & Dev**, **Password Managers** (1Password, Bitwarden, LastPass, Dashlane, Keeper, NordPass…), **Email & Cloud**, **Gaming**, **Entertainment**, **Finance & Shopping**, and **Other** — plus your own cloned, wizard-built, and pasted-HTML pages. Real brand logos are used as images (never redrawn).

### MFA Pages (7)

| Template | Verification methods |
|---|---|
| Microsoft Authenticator | Number matching, SMS, call, TOTP |
| Duo Security | Push, call, passcode |
| Okta Verify | Push, TOTP, SMS, email |
| Google 2-Step | Phone prompt, SMS, TOTP |
| Salesforce MFA | Salesforce Authenticator, TOTP, SMS |
| AWS MFA | TOTP |
| Generic TOTP | TOTP with SMS/email fallback (brandable, accepts a `company` URL parameter) |

### Email Templates (190+)

- **Written templates** — brand- and scenario-specific HTML emails with real logos/imagery, from/subject/preview metadata, and company/target placeholders. Many are pixel-matched from real sources and kept intact.
- **Pretext scenarios (22):** Authority-Based, Time-Sensitive/Urgency, Financial/Compensation, Professional Development, Company-Specific Events, and Personal/Lifestyle — **each is now a complete, visually distinct email** (BEC note, official notice, courier banner, event invite, IT enrollment, and so on).

Emails use consistent tokens: `{{company}}`, `{{companyShort}}`, `{{target}}`, `{{domain}}`, `{{.URL}}` (the live phishing link), plus `[FirstName]`, `[Company Name]`, `[Date]` and similar human-fill brackets.

See [`pretext-reference.md`](docs/pretext-reference.md) for the full pretext catalog and targeting notes, and [`email-templates.md`](docs/email-templates.md) for the email reference.

---

## Credential Capture & Integration

Pretext produces the HTML and email content; your infrastructure handles delivery and collection.

All login and MFA pages submit to a shared `capture.php` endpoint that logs a timestamp, IP, user agent, and referrer, appends submitted fields to `captured.json`, and redirects to a configurable legitimate URL. It's intentionally simple and stateless — for real engagements you'll typically repoint the form action at your **GoPhish** or **Evilginx** capture endpoint instead.

- **GoPhish** — import exported login pages and emails; point the form action at your GoPhish server.
- **Evilginx** — use the clean page HTML as the basis for phishlets.
- **King Phisher** — import templates and login pages into King Phisher.
- **Manual** — deploy any downloaded page on your own server with the bundled `capture.php` or your own mechanism.

> **Captured data is written outside the web root** — by default a `pretext-data/` folder one level above the app; override with the `PRETEXT_DATA_DIR` environment variable. It is never served over HTTP and never git-tracked. The bundled `.htaccess` additionally denies direct access to any capture artifacts, and the Docker image enables `.htaccess` and stores data in `/var/pretext-data`.

---

## Installation

### Option 1 — PHP dev server (quickest)

Requires PHP 7.0+.

```bash
git clone https://github.com/naturalstate/pretext.git
cd pretext
php -S localhost:8080
```

Open `http://localhost:8080/dashboard.html`.

### Option 2 — Docker

No PHP needed.

```bash
git clone https://github.com/naturalstate/pretext.git
cd pretext
docker-compose up
```

Open `http://localhost:8080/dashboard.html`.

### Option 3 — Desktop app (Electron)

Run Pretext as a native window with a bundled server (no PHP required).

```bash
npm install
npm start
```

Build distributables with `npm run build:mac`, `build:win`, or `build:linux`. Tagged releases (`v*`) build automatically via GitHub Actions.

### Option 4 — Apache / Nginx (engagement server)

For deploying pages on an engagement server with HTTPS.

**Apache:**

```bash
sudo cp -r pretext/ /var/www/html/login
sudo chown -R www-data:www-data /var/www/html/login
sudo chmod 700 /var/www/html/login/logs
```

**Nginx:**

```nginx
server {
    listen 443 ssl;
    server_name login.targetdomain.com;
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    root /var/www/pretext;
    index index.html;

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php-fpm.sock;
        fastcgi_index index.php;
        include fastcgi_params;
    }

    location /logs/ {
        deny all;
        return 404;
    }
}
```

A `deploy.sh` helper is included for scripted Apache setup.

---

## Project Structure

```
pretext/
    dashboard.html          Single-page application (all HTML, CSS, JS)
    email-content.js        Email template bodies (loaded by the dashboard)
    capture.php             Credential capture endpoint (PHP)
    capture-mfa.php         MFA code capture endpoint (PHP)
    cloner.php              Login page cloner backend
    index.html              Microsoft 365 login page
    mfa-page.html           Microsoft MFA page (legacy standalone)
    docs/email-templates.md   Email template reference
    docs/pretext-reference.md Pretext scenario catalog
    electron/               Electron desktop app (main, server, preload)
    mfa-pages/              MFA page templates
    sites/                  Login page templates
    login-pages/            Imported / cloned login pages
    gmail_graphics/         Assets for the Gmail inbox preview + email images
```

---

## Settings & Shortcuts

- **Theme** — dark / light toggle in the top navigation
- **Clear all campaigns** — wipe saved campaigns from storage
- **Full-screen preview** — in the wizards and Create New, toggle a full-window preview
- **Code view** — in the wizards, view and hand-edit the generated HTML
- **Browser back** — step back through the wizard

---

## Legal & Authorized Use

Pretext is built **exclusively for authorized security engagements**. Before any use:

- Obtain **written authorization** from the client (SOW or engagement letter).
- Define scope, target list, and rules of engagement.
- Document all activity during the engagement.
- Handle captured credentials per the client's data-handling requirements.
- **Delete all captured data** once the engagement concludes.

Unauthorized use against systems you do not have explicit permission to test is illegal.

---

**Version:** 2.35 &nbsp;•&nbsp; **License:** Authorized Use Only
