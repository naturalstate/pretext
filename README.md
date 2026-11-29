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
  <img src="https://img.shields.io/badge/version-2.0-6366f1?style=flat-square" alt="Version 2.0">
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

Pretext is a **local-first content studio** for red teams and social engineering engagements. Instead of hand-building a convincing landing page and matching lure email for every engagement, you assemble them from a curated library through a guided wizard, preview them exactly as the target will see them, and export clean HTML ready to drop into your delivery tooling.

Pretext **does not send email or manage delivery** — it focuses entirely on asset generation and campaign planning. You bring the infrastructure (GoPhish, Evilginx, your own server); Pretext gives you the pages and copy, fast.

---

## Why use it

- **Speed** — Go from blank slate to a complete login page + MFA page + matched lure email in a few clicks.
- **Realism** — 50+ login templates, 7 MFA flows, and 28 email templates, plus an inbox preview that renders your email as Gmail or Outlook would.
- **Consistency** — Company name, target name, and branding flow through every asset from a single client-info step.
- **Portability** — Everything exports as standalone HTML. Nothing is locked into Pretext.
- **Offline & self-contained** — Runs entirely on your machine. No accounts, no cloud, no telemetry.

---

## Feature Highlights

| Area | What you get |
|---|---|
| **Campaign Builder** | Guided 5-step wizard: client info → login page → email → MFA → summary |
| **Login Page Library** | 50+ templates across social, tech, email/cloud, gaming, entertainment, finance; plus 5 fully customizable branded designs |
| **MFA Page Library** | 7 MFA flows (Microsoft Authenticator, Duo, Okta, Google 2-Step, Salesforce, AWS, Generic TOTP) with auto-pairing to the matching login page |
| **Email Template Library** | 28 templates — 6 full HTML emails + 22 pretext scenarios across 6 psychological categories |
| **Inbox Preview** | See your email rendered in Gmail or Outlook chrome, light/dark, desktop/mobile, with live variable substitution |
| **Page Cloner** | Point at any URL and generate a local copy of its login page |
| **Library & Favorites** | Browse, search, filter, star, preview, download, and copy any asset outside the wizard |
| **Campaign Management** | Save, edit, clone, and delete campaigns; reopen any campaign fully pre-populated |

---

## Usage

### The Campaign Builder

The core workflow is a guided 5-step wizard that assembles a complete simulation.

**Step 1 — Client Info.** Enter the campaign name, client company name and abbreviation, target name, and target role. These values pre-fill custom login designs, the Generic TOTP MFA page, and every email template placeholder.

**Step 2 — Login Page.** Pick from 50+ templates with text search, category filter pills, and inline previews. Templates that have a pre-matched email template are flagged with a star. The 5 custom designs (Clean Minimal, Corporate Blue, Dark Professional, Gradient Modern, Enterprise Suite) open a customizer where you set company name, logo URL, subtitle, support email, and footer — all pre-populated from Step 1.

**Step 3 — Email Template.** Choose from 28 templates in one searchable list. If you picked a login page in Step 2 that has a recommended email, it's sorted to the top. Preview any template in the inbox simulator before selecting.

**Step 4 — MFA Page (optional).** Pretext auto-selects a matching MFA page based on your login choice (Microsoft login → Microsoft Authenticator, Google → Google 2-Step, everything else → Generic TOTP). Change it, or hit **Skip — No MFA**.

**Step 5 — Summary.** Review every selection, then **Preview**, **Download**, or **Copy** each asset. Navigate freely between steps via the Back button, left sidebar, breadcrumb bar, or the browser back button.

<p align="center">
  <img src="docs/images/select_a_set.jpg" alt="Selecting an asset set in the Campaign Builder" width="700">
</p>

### Inbox Preview

Before you commit to an email, preview how it actually lands in the target's inbox. The preview renders your template in authentic Gmail or Outlook chrome, and Pretext tailors the generated message to the target's role — an executive and a graphic designer get different framing — for extra realism.

<p align="center">
  <img src="docs/images/email_preview_gmail_list.png" alt="Simulated Gmail inbox list" width="700">
  <br><em>Simulated Gmail inbox</em>
</p>

<p align="center">
  <img src="docs/images/email_preview_outlook_open.png" alt="Simulated Outlook opened email" width="700">
  <br><em>Simulated Outlook opened email</em>
</p>

Preview controls:

- **Gmail / Outlook chrome** — toggle inbox styling
- **Light / dark mode** — check both color schemes
- **Desktop / mobile viewport** — verify responsive rendering
- **Variable substitution** — company and target placeholders replaced with Step 1 values

### Library & Favorites

The Library page lets you browse all login pages, email templates, and MFA pages outside the wizard. Every item supports search, category filtering, preview, download, copy-to-clipboard, and a star toggle. Favorites are shared between the Library and the wizard — star something in one place and it appears under the "Starred" filter everywhere. Favorites persist in browser `localStorage`.

### Campaign Management

Saved campaigns appear on the home screen as cards (name, client, creation date). Each supports:

- **Edit** — reopen the full wizard with every field pre-populated
- **Clone** — duplicate the campaign with "(Copy)" appended
- **Delete** — remove after confirmation

Campaigns are stored in browser `localStorage`.

---

## Asset Libraries in Detail

### Login Pages (50+)

- **Custom Designs (5):** Clean Minimal, Corporate Blue, Dark Professional, Gradient Modern, Enterprise Suite — you control company name, logo, subtitle, support email, and footer.
- **Microsoft 365:** two-step email/password sign-in with an associated MFA page.
- **Template library (44):** Social (Facebook, Instagram, Twitter, LinkedIn, Snapchat, TikTok, Pinterest, Reddit, VK, Badoo, Quora), Tech/Dev (GitHub, GitLab, WordPress, Stack Overflow, Discord), Email/Cloud (Google, Microsoft, Yahoo, ProtonMail, Yandex, Dropbox, MediaFire), Gaming (Steam, PlayStation, Xbox, Roblox, Origin), Entertainment (Netflix, Spotify, Twitch, DeviantArt), Finance/Shopping (PayPal, eBay).
- **Cloned pages:** generate a local copy of any login URL with the built-in cloner; cloned pages appear under the "Cloned" category.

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

### Email Templates (28)

- **Written templates (6):** Password Expiration, Shared Document, IT Security Notice, HR Benefits Enrollment, Account Security Alert, Calendar Invite — full styled HTML with from/subject/preview text and company/target placeholders.
- **Pretext scenarios (22):** across Authority-Based, Time-Sensitive/Urgency, Financial/Compensation, Professional Development, Company-Specific Events, and Social/Community categories.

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
    capture.php             Credential capture endpoint (PHP)
    capture-mfa.php         MFA code capture endpoint (PHP)
    cloner.php              Login page cloner backend
    index.html              Microsoft 365 login page
    mfa-page.html           Microsoft MFA page (legacy standalone)
    docs/email-templates.md  Email template reference
    docs/pretext-reference.md  Pretext scenario catalog
    electron/               Electron desktop app (main, server, preload)
    mfa-pages/              7 MFA page templates
    sites/                  44 login page templates
    gmail_graphics/         Assets for the Gmail inbox preview
```

---

## Settings & Shortcuts

- **Theme** — dark / light toggle in the top navigation
- **Clear all campaigns** — wipe saved campaigns from `localStorage`
- **ESC** — close any open modal or preview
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

**Version:** 2.0 &nbsp;•&nbsp; **License:** Authorized Use Only
