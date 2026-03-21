# Pretext

### Social Engineering Simulation Toolkit

**For authorized penetration testing and security awareness training only.**

Pretext is a local-first toolkit for building phishing simulation campaigns. It generates login pages, MFA pages, and email templates that you export and deploy through tools like GoPhish, Evilginx, King Phisher, or your own infrastructure. Pretext does not send emails or manage delivery — it focuses entirely on content generation and campaign planning.

---

## Table of Contents

- [Installation](#installation)
- [Campaign Builder](#campaign-builder)
- [Login Page Library](#login-page-library)
- [MFA Page Library](#mfa-page-library)
- [Email Template Library](#email-template-library)
- [Library and Favorites](#library-and-favorites)
- [Campaign Management](#campaign-management)
- [Email Preview](#email-preview)
- [Credential Capture](#credential-capture)
- [Project Structure](#project-structure)
- [Integration with Other Tools](#integration-with-other-tools)
- [Legal Requirements](#legal-requirements)

---

## Installation

### Option 1: PHP Development Server (Quickest)

Requires PHP 7.0 or later installed on your machine.

```bash
git clone https://github.com/naturalstate/pretext.git
cd pretext
php -S localhost:8080
```

Open your browser to `http://localhost:8080/dashboard.html`.

### Option 2: Docker

No PHP installation required. Docker handles everything.

```bash
git clone https://github.com/naturalstate/pretext.git
cd pretext
docker-compose up
```

Open your browser to `http://localhost:8080/dashboard.html`.

### Option 3: Apache or Nginx (Production Deployment)

For deploying login pages on an engagement server with HTTPS.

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

### Option 4: Desktop App (Planned)

A standalone downloadable application is planned for a future release. This will allow you to run Pretext as a native desktop window without needing PHP, Docker, or a browser tab.

---

## Campaign Builder

The campaign builder is a guided 5-step wizard for assembling a complete phishing simulation.

### Step 1: Client Info

Enter the campaign name, client company name and abbreviation, target name, and target role. The company name is used to pre-fill custom login page designs and the Generic TOTP MFA page.

### Step 2: Login Page

Select a login page from the full library of 50+ templates. The selection screen includes:

- Text search across all login pages
- Category filter pills (Social Media, Tech and Dev, Email and Cloud, Gaming, Entertainment, Finance and Shopping, Custom Designs, Cloned, Starred)
- Inline preview button for each page
- Recommended email tags on login pages that have pre-matched email templates (marked with a star)
- Star/favorite button on each item

Custom design login pages (Clean Minimal, Corporate Blue, Dark Professional, Gradient Modern, Enterprise Suite) open a customizer panel where you can edit the company name, logo URL, subtitle, support email, and footer text. Fields are pre-populated from the client info entered in Step 1.

### Step 3: Email Template

Select an email template from the unified list of 28 templates. Written templates and pretext scenarios are merged into a single searchable list. The selection screen includes:

- Text search
- Category filter pills with a Starred filter
- Star/favorite button on each item
- Inline preview button (opens the email preview modal)
- Recommended emails sorted to the top when a matching login page was selected in Step 2

### Step 4: MFA Page (Optional)

Select a multi-factor authentication page to follow the login page. This step is optional — a "Skip — No MFA" button lets you proceed directly to the summary.

The wizard auto-selects a recommended MFA page based on the login page chosen in Step 2. For example, selecting a Microsoft login page will pre-select Microsoft Authenticator. Selecting a Google login page will pre-select Google 2-Step. Other login pages default to the Generic TOTP page, which can be changed or skipped.

The selection screen includes the same search, category filters, star buttons, and preview functionality as the other steps.

### Step 5: Summary

Review all selections before saving. The summary shows:

- Campaign name, client, target, and creation date
- Login page with Preview, Download, and Copy buttons
- Email template with Preview, Download, and Copy buttons
- MFA page (if selected) with Preview, Download, and Copy buttons

The Back button at the top and bottom of each step allows navigation to any previous step. The left sidebar and top breadcrumb bar also allow direct step navigation. The browser back button is supported through history.pushState.

---

## Login Page Library

Pretext includes 50+ login page templates organized into categories.

### Microsoft 365

A two-step sign-in page that captures email and password. Includes an associated MFA page.

### Custom Designs (5 templates)

Fully customizable login pages where you control the company name, logo, subtitle, support email, and footer. Designs include:

- **Clean Minimal** — Simple centered card with neutral styling
- **Corporate Blue** — Professional blue-toned enterprise layout
- **Dark Professional** — Dark background with light card
- **Gradient Modern** — Gradient background with modern form styling
- **Enterprise Suite** — Full-width enterprise portal layout

Custom design fields are automatically pre-populated from the client company name entered in Step 1.

### Zphisher Templates (44 templates)

Clone-quality login pages sourced from the Zphisher project, covering major platforms:

- **Social Media** — Facebook, Instagram, Twitter, LinkedIn, Snapchat, TikTok, Pinterest, Reddit, VK, Badoo, Quora
- **Tech and Dev** — GitHub, GitLab, WordPress, Stack Overflow, Discord
- **Email and Cloud** — Google, Microsoft, Yahoo, ProtonMail, Yandex, Dropbox, MediaFire
- **Gaming** — Steam, PlayStation, Xbox, Roblox, Origin
- **Entertainment** — Netflix, Spotify, Twitch, DeviantArt
- **Finance and Shopping** — PayPal, eBay

All Zphisher templates have been standardized to submit credentials to the shared `capture.php` endpoint.

### Cloned Pages

The built-in page cloner lets you enter any URL and generate a local copy of the login page. Cloned pages are saved to your browser and appear in the library under the "Cloned" category.

---

## MFA Page Library

Seven multi-factor authentication page templates that can follow a login page in the capture flow.

| Template | Style | Verification Methods |
|---|---|---|
| Microsoft Authenticator | Microsoft branding, white card layout | Number matching, SMS, call, TOTP code |
| Duo Security | Green Duo branding, rounded cards | Push notification, call, passcode |
| Okta Verify | Blue Okta branding, clean card | Push, TOTP, SMS, email |
| Google 2-Step | Google styling, minimal | Phone prompt, SMS, TOTP |
| Salesforce MFA | Salesforce blue header | Salesforce Authenticator, TOTP, SMS |
| AWS MFA | AWS console styling, yellow accents | TOTP code entry |
| Generic TOTP | Brandable, purple accent | TOTP code with SMS/email fallback links |

The Generic TOTP page accepts a `company` URL parameter and is pre-filled from the client info entered in Step 1.

All MFA pages submit captured codes to `capture.php` and redirect the user to a legitimate site after submission.

### Auto-Pairing

When you select a login page in the wizard, the MFA step automatically recommends a matching MFA page:

- Microsoft 365 or Microsoft (Zphisher) → Microsoft Authenticator
- Google or Google New (Zphisher) → Google 2-Step
- All other login pages → Generic TOTP

You can change the selection or skip MFA entirely.

---

## Email Template Library

28 email templates split across two types.

### Written Templates (6)

Full HTML emails with styled body, call-to-action buttons, proper from/subject/preview text, and variable placeholders for company and target names.

| Template | Category | Description |
|---|---|---|
| Password Expiration | Time-Sensitive | Password expires in 2 days, action required |
| Shared Document | Authority-Based | Colleague shared a file via OneDrive |
| IT Security Notice | Authority-Based | Mandatory security training with compliance deadline |
| HR Benefits Enrollment | Financial | Annual benefits open enrollment |
| Account Security Alert | Urgency/Fear | Unusual sign-in from foreign location |
| Calendar Invite | Company Events | Executive meeting request |

### Pretext Scenarios (22)

Scenario descriptions with generated email content across six categories:

- **Authority-Based** — CEO Urgent Request, Manager Document Review, IT Director Security Audit, Excel from Boss
- **Time-Sensitive/Urgency** — Package Delivery Failure, Parking Violation, PTO Expiring, M365 MFA Enrollment
- **Financial/Compensation** — Bonus/Raise Notification, W-2/Tax Document, 401k/Retirement Account, HR Benefits Portal
- **Professional Development** — Mandatory Training, Industry Conference, Webinar Registration, Professional License Renewal
- **Company-Specific Events** — Employee Survey, New System Rollout, Company Merger/Acquisition
- **Social/Community** — Team Building Event, Charity Drive, Employee Recognition

---

## Library and Favorites

The Library page lets you browse all login pages, email templates, and MFA pages outside of the campaign builder. Each tab provides:

- Text search
- Category filter pills
- Preview, Download, and Copy to Clipboard buttons on every item
- Star/favorite toggle on every item

Favorites are shared between the Library and the campaign wizard. Starring an item in the Library makes it appear under the "Starred" filter in the wizard, and vice versa. Favorites are stored in browser localStorage.

---

## Campaign Management

Saved campaigns appear on the home screen as cards showing the campaign name, client, and creation date.

Each campaign supports:

- **Edit** — Reopens the full 5-step wizard with all fields pre-populated
- **Clone** — Creates a copy of the campaign with "(Copy)" appended to the name
- **Delete** — Permanently removes the campaign after confirmation

The campaign detail view shows all selections (login page, email template, MFA page) with Preview, Download, and Copy buttons for each component.

Campaigns are currently stored in browser localStorage.

---

## Email Preview

The email preview modal simulates how an email will appear in a recipient's Outlook or Gmail inbox. Both Gmail and Outlook display their emails slightly differently. And it's helpful for a analyst to get a preview of how their phishing email actually looks in an inbox. Pretext even tries to generate accurate email messages based on the target. Whether the target is an Executive or works as a Graphic Artist. Pretext provides this extra realism to help the analyst craft the best possible phishing email.
Simulated Gmail Inbox is shown below:

<img src="email_preview_gmail_list.png">

And a simulated Outlook opened email is shown below:

<img src="email_preview_outlook_open.png">

Features include:
- **Gmail and Outlook chrome** — Toggle between Gmail and Outlook inbox styling
- **Light and dark mode** — Preview the email in both color schemes
- **Desktop and mobile viewport** — Check how the email renders on different screen sizes
- **Variable substitution** — Company name and target name placeholders are replaced with the values from Step 1

---

## Credential Capture

All login pages and MFA pages submit to `capture.php`, a shared endpoint that:

1. Logs the timestamp, IP address, user agent, and referrer
2. Captures all submitted form fields (email, password, MFA codes, etc.)
3. Appends each submission to a `captured.json` file
4. Redirects the user to a configurable legitimate URL (default: google.com)

The capture endpoint is intentionally simple and stateless. For production deployments, you would typically point your login pages at your GoPhish or Evilginx server's capture endpoint instead.

---

## Project Structure

```
pretext/
    dashboard.html          Single-page application (all HTML, CSS, JS)
    capture.php             Credential capture endpoint
    index.html              Microsoft 365 login page
    mfa-page.html           Microsoft MFA page (legacy standalone)
    cloner.php              Login page cloner backend
    email-templates.md      Email template reference document

    mfa-pages/
        microsoft-authenticator.html
        duo-push.html
        okta-verify.html
        google-2step.html
        salesforce-mfa.html
        aws-mfa.html
        generic-totp.html

    sites/                  Zphisher login page templates
        facebook/
        google/
        instagram/
        linkedin/
        ... (44 site directories)
```

---

## Integration with Other Tools

Pretext is a content generation tool. It produces the HTML files and email content that you then import into your phishing infrastructure.

**GoPhish** — Export login pages and email templates from Pretext, then import them into GoPhish campaigns. Point the login page form action at your GoPhish server.

**Evilginx** — Use Pretext login pages as the basis for evilginx phishlets. The clean HTML structure makes it straightforward to adapt.

**King Phisher** — Import Pretext email templates and login pages into King Phisher's template system.

**Manual deployment** — Download any login page, MFA page, or email template as standalone HTML. Deploy on your own server with the included `capture.php` or your own capture mechanism.

---

## Application Settings

Access settings from the top navigation bar.

- **Theme** — Toggle between dark mode and light mode
- **Clear all campaigns** — Remove all saved campaigns from localStorage

---

## Keyboard Shortcuts and Navigation

- **ESC** — Close any open modal or preview
- **Browser back button** — Navigate to the previous wizard step
- **Sidebar and breadcrumb bar** — Click any completed step to jump directly to it

---

## Legal Requirements

This tool is designed exclusively for authorized security engagements. Before any use:

- Obtain written authorization from the client (SOW or engagement letter)
- Define the scope, target list, and rules of engagement
- Document all activities during the engagement
- Handle captured credentials according to the client's data handling requirements
- Delete all captured data after the engagement concludes

Unauthorized use of this tool against systems you do not have permission to test is illegal.

---

**Version:** 2.0
**License:** Authorized Use Only
