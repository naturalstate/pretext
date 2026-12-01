# Sample Phishing Email Templates
# FOR AUTHORIZED PENETRATION TESTING ONLY

## Template 1: Password Expiration (Most Effective)

**Subject:** Action Required: Your password expires in 2 days

**Body:**
```
Hello [FirstName],

Your Microsoft 365 password will expire in 2 days. To avoid interruption to your email and applications, please update your password now.

Update Password: https://login.yourcompany.com/

If you don't update your password before [Date], you will be locked out of your account and will need to contact IT Support for assistance.

This is an automated message. Please do not reply to this email.

IT Service Desk
[Company Name]
```

**Why it works:**
- Creates urgency without panic
- Common legitimate scenario
- Actionable deadline
- Professional tone

---

## Template 2: Shared Document (High Click Rate)

**Subject:** [Colleague Name] shared "Q4 Budget - Final.xlsx" with you

**Body:**
```
Hi [FirstName],

[Colleague Name] has shared a document with you in Microsoft OneDrive.

Document: Q4 Budget - Final.xlsx
Shared by: [Colleague Name]
Date: [Today's Date]

View Document: https://login.yourcompany.com/

This link will expire in 7 days.

Microsoft OneDrive Team
```

**Why it works:**
- Leverages social engineering (trusted colleague)
- Appears to be automated system email
- Time-sensitive (expiring link)
- Familiar scenario

---

## Template 3: IT Security Notice (Authority)

**Subject:** [URGENT] Complete Mandatory Security Training by [Date]

**Body:**
```
Dear [FirstName],

As part of our annual compliance requirements, all employees must complete the updated Security Awareness Training by [Date].

Your completion status: NOT STARTED

Access Training Portal: https://login.yourcompany.com/

Failure to complete this training by the deadline will result in:
- Loss of network access
- Manager notification
- Possible disciplinary action

Estimated completion time: 15 minutes

If you have questions, contact the IT Security Team at security@yourcompany.com

[Company Name] Information Security
```

**Why it works:**
- Authority (IT Security/Compliance)
- Negative consequences for inaction
- Realistic deadline pressure
- Appears mandatory

---

## Template 4: HR Benefits (Personal Interest)

**Subject:** Update Your Benefits Selections - Open Enrollment

**Body:**
```
Hi [FirstName],

It's time for annual benefits open enrollment. Please review and update your selections by [Date].

Access Benefits Portal: https://login.yourcompany.com/

New this year:
• Enhanced 401(k) matching
• Additional PTO options
• Flexible spending accounts

Missing the deadline means your current elections will automatically renew.

Questions? Contact HR at hr@yourcompany.com

Human Resources Department
[Company Name]
```

**Why it works:**
- Personal financial interest
- Familiar annual process
- Positive framing (benefits)
- Self-interest motivation

---

## Template 5: Account Security Alert (Fear)

**Subject:** Unusual sign-in activity detected on your account

**Body:**
```
Hello,

We detected an unusual sign-in attempt to your Microsoft account from:

Location: [Foreign Country/City]
Device: [Device Type]
IP Address: [Random IP]
Time: [Recent Timestamp]

If this was you, you can disregard this message.

If this wasn't you, your account may be compromised. Secure your account immediately:

Verify Sign-in: https://login.yourcompany.com/

For your security, we recommend:
• Changing your password
• Enabling two-factor authentication
• Reviewing recent account activity

Microsoft Account Team
```

**Why it works:**
- Fear of compromise
- Immediate action required
- Appears to be legitimate security alert
- Provides "helpful" security tips

---

## Template 6: Calendar Invite (Curiosity)

**Subject:** Meeting Request: [Department] Strategy Session - [Date/Time]

**Body:**
```
You've been invited to a meeting:

Title: [Department] Strategy Session
Organizer: [Manager/Executive Name]
Date: [Next Week]
Time: [Business Hours]
Location: Conference Room B / Microsoft Teams

Accept Invitation: https://login.yourcompany.com/

Meeting Agenda:
1. Q4 Performance Review
2. 2025 Strategic Planning
3. Budget Allocations
4. Team Restructuring

Please confirm your attendance by [Date].

Microsoft Outlook Calendar
```

**Why it works:**
- Appears to be system-generated
- Creates FOMO (important meeting)
- Uses authority (executive/manager)
- Familiar interface (calendar)

---

## Template 7: GitHub — Personal Access Token Added (Developer Fear)

**Subject:** [GitHub] A fine-grained personal access token has been added to your account

**Body:**
```
@[Username], a personal access token was created on your account.

Hey [FirstName]!

A fine-grained personal access token (Headhunter) was recently added to your account.

View your token: https://github.com/settings/tokens

Your security audit log · Contact support
GitHub, Inc.
```

**Why it works:**
- Developers know a rogue PAT means full repo/account access — instant alarm
- Mirrors a real GitHub notification the target may have seen before
- "View your token" is the natural, reflexive click
- Lands a technical audience that is usually harder to phish

**Pairs with:** GitHub login page (`sites/github`)

---

## Template 8: GitHub — New Device Sign-in

**Subject:** [GitHub] A new device signed in to your account

**Why it works:**
- Classic "was this you?" fear trigger, aimed at a developer audience
- Device/location/time table reads as a genuine security notice
- Reinforces the GitHub credential-harvest theme

**Pairs with:** GitHub login page (`sites/github`)

---

## Template 9: Google — New Sign-in on Mac OS (Security Alert)

**Subject:** Security alert

**Why it works:**
- Near-identical to Google's real "new sign-in" alert (see reference screenshots)
- Minimal, calm layout lowers suspicion
- "Check activity" is the only obvious action

**Pairs with:** Google login page (`sites/google`)

---

## Template 10: Google — Third-Party App Granted Access (Consent Phishing)

**Subject:** Security alert

**Body highlight:** "Gallery Cloud Sync was granted access to your linked Google Account. If you did not grant access, you should check this activity and secure your account."

**Why it works:**
- Models the fast-growing **OAuth/consent-phishing** theme (see `phishing-intel-2026.md` §1)
- Unfamiliar app name ("Gallery Cloud Sync") drives the "I didn't do this" reflex
- Teaches targets to recognize app-grant alerts, a blind spot for most users

**Pairs with:** Google login page (`sites/google`)

---

## Template 11: AWS — Console Sign-in From a New Location

**Subject:** Your AWS account: sign-in from a new location

**Why it works:**
- Targets cloud/DevOps staff; root-user sign-in is a high-stakes alarm
- Account ID / IP / location table matches AWS's notification style
- Pairs with a faithful AWS console sign-in page

**Pairs with:** AWS sign-in page (`sites/aws`)

---

## Template 12: VPN / Subscription — Payment Failed (Modeled on NordVPN)

**Subject:** Action required: Your payment info needs updating

**Body highlight:** "20 days left: Please update your payment details." Masked card on file; "Update Payment Details" button.

**Why it works:**
- Based on a real, received Nord renewal email — high fidelity
- "Card on file failed" is believable and personally relevant
- Dark branded layout matches the genuine template

**Pairs with:** NordVPN account login (`sites/nordvpn`) — captures the account login, not card data (see note below)

---

## Template 13: Domain Registrar / Hosting — Payment Failed, Suspension Pending

**Subject:** Payment failed — [domain] and your hosting plan will be suspended

**Why it works:**
- High **business** urgency: website + email going dark is a real operational threat
- Concrete suspension date and "your domain may be released" raise the stakes
- Brand-tokenized (`[registrar]`, `[domain]`) so it can match the target's real provider

**Pairs with:** a registrar/account login page (reuse or clone the target's provider)

---

## Template 14: Microsoft 365 — Subscription Billing Failure

**Subject:** Your Microsoft 365 subscription is about to be suspended

**Why it works:**
- Broad reach: nearly every business runs M365
- Losing Outlook/Teams/OneDrive is an immediate, tangible loss
- "Card ending in [####] declined" feels specific and legitimate

**Pairs with:** Microsoft login page (`sites/microsoft_zphisher` or a cloned M365 page)

---

## Template 15: Google Analytics — Traffic Anomaly Alert

**Subject:** Anomaly detected: a significant change in your website traffic

**Body highlight:** Metric cards showing Active Users ▼ 78% and Conversions ▼ 71% week-over-week; "View report snapshot" button.

**Why it works:**
- Targets marketing / web owners, who check analytics reflexively
- A sudden drop (or spike) is alarming and demands "why?" — curiosity + fear
- Mirrors Google Analytics' real report email styling

**Pairs with:** Google login page (`sites/google`)

---

## Template 16: ClickFix — Shared Document → "Verify You Are Human"

**Subject:** [Colleague Name] shared "Contract_Final_v3.pdf" with you

**Why it works:**
- Combines a trusted shared-doc lure with the 2026 **ClickFix** technique (`phishing-intel-2026.md` §3)
- The email only needs a click; the social engineering happens on the landing page
- Measures a dangerous behavior: whether a user will follow "paste and run" instructions

**Pairs with:** ClickFix lure page (`sites/clickfix`). **Safety:** the page copies a *benign* marker command — if a target actually runs it, it only prints a notice that this was a simulation. No payload ships in this repo; swap in your own approved benign marker/beacon per engagement.

---

## Template 17: LastPass — Reset Your Master Password

**Subject:** Action required: reset your Master Password

**Why it works:**
- Password managers are the single highest-value credential target — one master password unlocks everything
- Leans on genuine "security improvement" fatigue; LastPass users have been conditioned by real breach notices to expect reset prompts
- Authority + mild urgency (72 hours) without the over-the-top panic that trips spam filters

**Pairs with:** LastPass vault login (`sites/lastpass`). Captures email + master password. **ATT&CK:** T1566.002.

---

## Template 18: 1Password — New Sign-in to Your Account

**Subject:** New sign-in to your 1Password account

**Why it works:**
- "Was this you?" security alerts have very high open and click rates
- 1Password's sign-in requires the **Secret Key** in addition to the master password — the paired landing page captures all three, which is what makes 1Password otherwise hard to phish
- Device/location detail makes it feel authentic

**Pairs with:** 1Password sign-in (`sites/1password`). Captures email + Secret Key + master password. **ATT&CK:** T1566.002.

---

## Template 19: Bitwarden — New Device Logged In

**Subject:** New device logged in to your vault

**Why it works:**
- Mirrors Bitwarden's real new-device notification almost verbatim
- Fear of unauthorized vault access drives an immediate "verify" click
- Works well against security-conscious users who self-host or use open-source tooling

**Pairs with:** Bitwarden web-vault login (`sites/bitwarden`). Captures email + master password. **ATT&CK:** T1566.002.

---

## Template 20: WordPress — New Administrator Sign-in

**Subject:** [Site] — New administrator login detected

**Why it works:**
- Targets site owners/admins, a narrow but high-value audience (site defacement, web-shell, supply-chain pivots)
- WordPress's own "Howdy" tone and admin-notification format are instantly familiar to anyone who runs a site
- The paired page is the self-hosted `wp-login.php`, not wordpress.com — matches real self-hosted installs

**Pairs with:** WordPress admin login (`sites/wordpress`, wp-login.php). Captures `log` + `pwd`. **ATT&CK:** T1566.002.

---

## Template 21: Microsoft Teams — Meeting In Progress (Authority + FOMO)

**Subject:** Your Workplace Safety & Compliance Briefing is starting now

**Why it works:**
- Mirrors Teams' real "meeting notification" layout (purple chrome, meeting card, **Join now** button) that employees click reflexively
- The "we haven't logged your attendance — join now to be marked present" hook pairs compliance authority with time pressure and fear of being flagged absent
- A mandatory-briefing pretext is plausible in almost any organization and doesn't depend on the target expecting a specific sender

**Pairs with:** a Microsoft 365 / Teams login landing page. The **Join now** and footer links are placeholders (`href="#"`) — point them at your tracked landing page. **ATT&CK:** T1566.002.

> Reference HTML: `docs/email-samples/MS_Teams_Workplace_Safety_meeting.html`.

---

> **Billing / payment templates — capture note:** The billing-failure pretexts (12–14)
> deliberately land on the brand's **account login** page (you must sign in before you can
> "update billing"). This library does **not** capture full card numbers — harvesting real
> PANs creates PCI/liability exposure and is unnecessary for a simulation, where the measured
> event is that the target clicked through and authenticated. If a client's scope specifically
> requires a payment-form interaction, build that page separately and confirm it in the rules
> of engagement.

---

## Email Sending Best Practices

### Timing
- **Monday 9-10 AM**: Overwhelmed with emails
- **Friday 3-5 PM**: Rushing to finish week
- **After lunch**: Less focused
- **End of quarter**: High stress, less vigilant

### Personalization
```
Use variables:
- [FirstName] / [LastName]
- [Department]
- [Manager]
- [Date] / [Today]
```

### Domain Spoofing (If Authorized)
```
Legitimate: noreply@microsoft.com
Spoofed:    noreply@micros0ft.com  (zero instead of o)
Similar:    noreply@microsoft-services.com
```

### URL Shorteners (For Tracking)
- bit.ly/customlink
- tinyurl.com/customlink
- Branded shortener: go.yourcompany.com/security

**Tracking parameters:**
```
https://login.yourcompany.com/?source=email&campaign=q4&user=[ID]
```

---

## Pre-Campaign Checklist

### Before Sending:
- [ ] Written authorization obtained
- [ ] Scope clearly defined
- [ ] Target list approved
- [ ] Phishing page tested
- [ ] Dashboard accessible
- [ ] Credentials capturing properly
- [ ] SSL certificate valid
- [ ] Domain appears legitimate
- [ ] Email deliverability tested
- [ ] Incident response plan ready

### Test Sends:
1. Send to yourself first
2. Check spam score (mail-tester.com)
3. Verify links work
4. Test from different email clients
5. Check mobile rendering

### During Campaign:
- Monitor dashboard every 30 minutes
- Track submission rate
- Respond to questions quickly
- Document all activities
- Be ready to pull campaign if issues

### Post-Campaign:
- Immediate: Send educational follow-up
- Week 1: Schedule training sessions
- Week 2: Deliver report to client
- Week 3: Securely delete all data
- Month 1: Follow-up assessment

---

## Red Flags to Teach (Post-Campaign)

Share these with employees who fell for the test:

**Warning Signs:**
1. ❌ Sender email doesn't match display name
2. ❌ Generic greetings ("Dear User")
3. ❌ Urgent threats ("Account will be deleted!")
4. ❌ Suspicious links (hover to check)
5. ❌ Grammar/spelling errors
6. ❌ Requests for sensitive information
7. ❌ Too good to be true offers
8. ❌ Unexpected attachments

**Safe Actions:**
1. ✅ Verify sender email carefully
2. ✅ Hover over links before clicking
3. ✅ Go directly to website (don't click links)
4. ✅ Contact sender via known channel
5. ✅ Report suspicious emails to IT
6. ✅ Use MFA everywhere possible
7. ✅ Keep software updated
8. ✅ Think before you click

---

## Success Metrics Benchmarks

### Industry Averages (2024):
- **Click Rate:** 20-30% (emails clicked)
- **Submission Rate:** 10-20% (credentials entered)
- **Repeat Offenders:** 3-8%

### Your Goals:
- **Excellent:** <10% submission rate
- **Good:** 10-15% submission rate
- **Needs Work:** 15-25% submission rate
- **Critical:** >25% submission rate

### Improvement Over Time:
- **After Training:** 40-60% reduction
- **After 6 Months:** Additional 20-30% reduction
- **After 1 Year:** 70-80% total reduction

---

**Remember:** The goal is education and improvement, not punishment!
