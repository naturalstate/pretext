# Pretext — Social Engineering Simulation Toolkit

**FOR AUTHORIZED PENETRATION TESTING ONLY**

A phishing simulation toolkit for generating login pages, MFA pages, and email templates for use in authorized penetration tests and security awareness training. Designed to work alongside tools like GoPhish, Evilginx, and similar platforms.

---

## Features

### Campaign Builder (5-Step Wizard)
- **Step 1: Client Info** — Campaign name, client company, target details
- **Step 2: Login Page** — Choose from 50+ login page templates with search, category filters, and preview
- **Step 3: Email Template** — Choose from 28 email templates (6 written + 22 pretext scenarios) with preview
- **Step 4: MFA Page** — Optional MFA page selection with auto-pairing recommendations, or skip
- **Step 5: Summary** — Review all selections with preview, download, and copy-to-clipboard for each component

### Login Page Library (50+ Templates)
- **Microsoft 365** — Full two-step sign-in with MFA support
- **5 Custom Designs** — Clean Minimal, Corporate Blue, Dark Professional, Gradient Modern, Enterprise Suite — all customizable with company name, logo, support email, and footer
- **44 Zphisher Templates** — Facebook, Google, Instagram, LinkedIn, Twitter, Discord, Steam, Netflix, PayPal, GitHub, and many more
- **Cloned Pages** — Clone any login page from a URL via the built-in cloner

Categories: Social Media, Tech & Dev, Email & Cloud, Gaming, Entertainment, Finance & Shopping, Custom Designs

### MFA Page Library (7 Templates)
- **Microsoft Authenticator** — Number matching with SMS/call/TOTP fallback
- **Duo Security** — Push notification, call, or passcode entry
- **Okta Verify** — Push, TOTP, SMS, and email verification
- **Google 2-Step** — Phone prompt with SMS/TOTP fallback
- **Salesforce MFA** — Salesforce Authenticator, TOTP, or SMS
- **AWS MFA** — TOTP code entry for console access
- **Generic TOTP** — Clean, brandable design with company name pre-filled

Auto-pairing: Microsoft login pages recommend Microsoft Authenticator, Google pages recommend Google 2-Step, etc.

### Email Template Library (28 Templates)
- **6 Written Templates** — Password Expiration, Shared Document, IT Security Notice, HR Benefits, Account Security Alert, Calendar Invite — full HTML with styled body, CTA buttons
- **22 Pretext Scenarios** — CEO Urgent Request, Package Delivery, Bonus Notification, Mandatory Training, Employee Survey, and more across 6 categories

Categories: Authority-Based, Time-Sensitive/Urgency, Financial/Compensation, Professional Development, Company-Specific Events, Social/Community

### Library Page
- Browse all login pages, email templates, and MFA pages without creating a campaign
- Search, category filters, and preview/download/copy for every item
- **Favorites** — Star any item to bookmark it; starred items appear in both Library and campaign wizard

### Campaign Management
- Create, edit, clone, and delete campaigns
- Full re-editing reopens wizard at step 1
- Campaign detail view with preview/download/copy for all components
- All data stored in browser localStorage

### Email Preview
- Gmail and Outlook chrome simulation
- Light and dark mode preview
- Desktop and mobile viewport

### Additional Features
- Dark/light theme toggle
- Standardized credential capture via `capture.php`
- Browser back button support in wizard
- ESC key closes all modals and previews
- Copy-to-clipboard with fallback for sandboxed contexts

---

## Quick Start

```bash
git clone https://github.com/naturalstate/pretext.git
cd pretext
php -S localhost:8080
# Open: http://localhost:8080/dashboard.html
```

---

## Requirements

**Legal:**
- Written authorization from client
- Defined scope and target list
- Rules of engagement documented

**Technical:**
- Web server with PHP 7.0+ (for credential capture)
- HTTPS/SSL certificate (for production deployment)

---

## Project Structure

```
pretext/
  dashboard.html        — Main application (single-page app)
  capture.php           — Standardized credential capture endpoint
  index.html            — Microsoft 365 login page
  mfa-page.html         — Legacy Microsoft MFA page
  mfa-pages/            — MFA page templates (7 pages)
  sites/                — Zphisher login page templates (44 sites)
  email-templates.md    — Email template reference
  cloner.php            — Login page cloner backend
```

---

## How It Works

Pretext generates login pages, MFA pages, and email templates. It does **not** send emails or manage delivery. Use the generated assets with:

- **GoPhish** — Import login pages and email templates
- **Evilginx** — Use login pages as phishlets
- **King Phisher** — Import templates
- **Custom setups** — Download HTML and deploy on your own infrastructure

### Credential Capture

All login pages submit to `capture.php`, which logs:
- Timestamp, IP, user agent
- All form fields (email, password, etc.)
- Redirects user to legitimate site after capture

---

## Legal Disclaimer

This tool is for authorized security testing only. Unauthorized use is illegal. Always obtain written authorization, define scope, document activities, handle captured data responsibly, and delete all data after the engagement.

---

**Version:** 2.0
**License:** Authorized Use Only
