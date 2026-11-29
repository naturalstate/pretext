# Phishing & Social-Engineering Pretext Intelligence — 2026 Review

> **FOR AUTHORIZED PENETRATION TESTING ONLY.** A defensive reference catalogue of
> **publicly reported** phishing / social-engineering pretexts, roughly **Nov 2025 – Nov 2026**.
> Primary source: The Hacker News (THN), corroborated by vendor / government reporting.
> Entries describe lures, themes, and techniques at news-reporting level only — no payloads,
> code, or operational infrastructure. Use this to model realistic lures for simulations and
> to prioritize what to train employees against.
>
> **Confidence tags:** *Confirmed* = primary article fetched and verified · *Reported/unverified*
> = from search snippets or secondary vendor blogs, not independently confirmed. Treat all
> cited statistics cautiously (see "Research notes" at the end).

---

## 1. Device-code & OAuth consent phishing

### 1.1 EvilTokens device-code PhaaS ("read some files")
- **Pretext / lure:** "Enter this verification code to read shared files," via construction-bid, voicemail, payroll, logistics and meeting decoys.
- **Impersonated brand:** Microsoft (the *genuine* microsoft.com/devicelogin page); decoy pages mimic DocuSign, Adobe Acrobat, SharePoint.
- **Delivery vector:** Email; URLs wrapped in Cisco/Trend Micro/Mimecast redirect services, then multi-hop through compromised sites, Cloudflare Workers and Vercel.
- **The hook:** Landing page auto-displays a device code; a "Continue to Microsoft" button opens the real Microsoft login in a pop-up. Trigger: authority + routine obligation.
- **Why it worked / notability:** Authentication happens on Microsoft's real endpoint, so nothing looks wrong; attacker harvests access/refresh tokens that survive a password reset. Turnkey PhaaS sold via Telegram; hit 340+ M365 orgs in 5 countries. Anti-analysis (disabled devtools, infinite debugger).
- **Source:** THN, "Device Code Phishing Hits 340+ Microsoft 365 Orgs Across Five Countries via OAuth Abuse," https://thehackernews.com/2026/03/device-code-phishing-hits-340-microsoft.html — Mar 25, 2026. *Confirmed.*

### 1.2 Kali365 device-code token theft (FBI-flagged)
- **Pretext / lure:** Collaboration/file-share themes prompting entry of a Microsoft device code.
- **Impersonated brand:** Microsoft 365 (Outlook/Teams/OneDrive).
- **Delivery vector:** Email.
- **The hook:** Victim completes a real MFA challenge "to verify," handing over access/refresh tokens. Trigger: urgency/authority.
- **Why it worked / notability:** Subject of an FBI PSA (reported May 21, 2026); captured tokens reach Outlook/Teams/OneDrive without a further MFA prompt. Passkeys/hardware keys don't help because theft happens *after* successful auth.
- **Source:** FBI warning summary; context in THN, "6 Reasons Why Device Code Phishing is the Fastest-Growing Threat of 2026," https://thehackernews.com/2026/07/6-reasons-why-device-code-phishing-is.html — Jul 31, 2026. *Reported/partly unverified.*

### 1.3 DEBULL device-code tooling
- **Pretext / lure:** Collaboration-themed messages prompting a device-code entry.
- **Impersonated brand:** Microsoft 365. **Delivery:** Email.
- **The hook:** Enter code to "access" shared content.
- **Why it worked / notability:** Another dedicated tool industrializing device-code phishing within months of the technique going mainstream.
- **Source:** THN, "DEBULL Tooling Abuses Microsoft Device-Code Flow…," https://thehackernews.com/2026/07/debull-tooling-abuses-microsoft-device.html — Jul 2026. *Reported.*

### 1.4 Salesforce "Data Loader" OAuth consent vishing (UNC6040 / ShinyHunters)
- **Pretext / lure:** Caller posing as IT support walks an employee through Salesforce's OAuth consent screen to approve an app.
- **Impersonated brand:** Salesforce (attacker app disguised as Salesforce's own Data Loader tool).
- **Delivery vector:** Voice call (vishing).
- **The hook:** "Approve this app to complete a fix." Trigger: helpfulness/authority rather than fear.
- **Why it worked / notability:** Access comes via the user's own consent — no malware, no password replay — so sign-in/auth monitoring misses it. Behind intrusions at Google's own Salesforce instance, Chanel, Pandora; Adidas, Qantas, Allianz Life, LVMH brands named. Tracked UNC6040 (access) / UNC6240 (extortion).
- **Source:** THN, "Microsoft Maps Three Salesforce Attack Paths Tied to a Year of ShinyHunters Activity," https://thehackernews.com/2026/07/microsoft-maps-year-long-shinyhunters.html — Jul 14, 2026. *Confirmed.*

---

## 2. Adversary-in-the-Middle (AiTM) token-theft kits

### 2.1 Tycoon 2FA PhaaS
- **Pretext / lure:** Microsoft 365 login lures (document/voicemail/finance themes) behind a reverse-proxy page.
- **Impersonated brand:** Microsoft 365 (also banking). **Delivery:** Email → reverse-proxy page with bot-filtering (benign content to scanners, real page to humans).
- **The hook:** A pixel-perfect login that relays password + MFA to Microsoft live.
- **Why it worked / notability:** Highest-volume AiTM service in Proofpoint's visibility; a Microsoft DCU/Cloudflare takedown (Mar 2026) disrupted but didn't stop it — operators rehosted in April.
- **Source:** Sekoia AiTM analysis; useIDEEM 2026 bank-phishing review. *Reported/unverified figures.*

### 2.2 TA419 "Request for Feedback" reply-triggered AiTM
- **Pretext / lure:** Warm professional outreach impersonating prominent economists, AI policymakers and a named company employee; malicious link sent only *after* the target replies.
- **Impersonated brand:** Professional/academic identity (lure) → Microsoft/OneDrive sign-in (credential page).
- **Delivery vector:** Email; after reply, shortened URL → multi-stage redirect → Cloudflare Turnstile → fake OneDrive login built with "Frameless BitB" (browser-in-the-browser).
- **The hook:** Credibility and professional relevance; the victim is engaged before any link appears. Trigger: curiosity/flattery/authority.
- **Why it worked / notability:** BitB fakes a convincing browser window; credentials relayed to real Microsoft infrastructure so the victim sees a normal login while session cookies are stolen.
- **Source:** THN, "China-Aligned TA419 Targets U.S. AI Policy Experts With Microsoft AitM Phishing," https://thehackernews.com/2026/10/china-aligned-ta419-targets-us-ai.html — Oct 4, 2026. *Confirmed.*

### 2.3 Operation CloudFire — Google Calendar invites + live reverse proxy
- **Pretext / lure:** Deliberately boring Google Calendar invites (often BCC): voicemail notices, RFP/RFI requests, court summonses, missed-payment notices; later waves used Google Drive share invites.
- **Impersonated brand:** Google (its own /url redirector and sign-in page).
- **Delivery vector:** Invites sent from *compromised legitimate Google accounts* to the owner's real contacts, so messages come from known senders.
- **The hook:** Routine obligation/urgency (summons, missed payment). Trigger: trust in a known contact + urgency.
- **Why it worked / notability:** Every standard check passes — trusted Google domain, valid cert, real sender relationship; credential page built in-browser after Turnstile so scanners see nothing; a live reverse proxy relays password + second factor in real time. One month: 68,676 messages blocked, 897 domains taken down, 8,570 compromised senders.
- **Source:** THN, "Calendar Invites and Live Proxies: Inside a Google Session Hijacking Campaign," https://thehackernews.com/2026/11/calendar-invites-and-live-proxies.html — Nov 12, 2026. *Confirmed.*

---

## 3. ClickFix / FakeCaptcha / "paste this command" lures

### 3.1 FakeCaptcha → infostealer ("verify you are human")
- **Pretext / lure:** Fake CAPTCHA / "Verify you are human" page instructing the user to press Win+R and paste a command.
- **Impersonated brand:** Cloudflare / reCAPTCHA verification UI. **Delivery:** Compromised/malvertised websites.
- **The hook:** "Complete this quick check to continue." Trigger: routine compliance; victim infects self.
- **Why it worked / notability:** Bypasses email/URL filtering entirely (self-execution). Microsoft's 2025 Digital Defense Report put ClickFix at ~47% of initial-access cases; ESET reported a 108% detection rise H2'25→H1'26.
- **Source:** CyberProof, "The ClickFix Trap…," https://www.cyberproof.com/blog/fake-captcha-attack-uncovered-clickfix-infostealer-campaign/ — 2026. *Reported/unverified; vendor figures.*

### 3.2 ClickFix with on-chain C2 (EtherHiding)
- **Pretext / lure:** Swappable fake reCAPTCHA / fake Cloudflare check / fake blue-screen "fix" prompts (ClickFix-as-a-service).
- **Impersonated brand:** Cloudflare / Windows system dialogs. **Delivery:** Compromised sites; C2 address stored on the Polygon blockchain.
- **The hook:** "Run this to fix the error." Trigger: frustration/urgency.
- **Why it worked / notability:** EtherHiding (C2 on-chain) resists takedown; modular lure kit lowers barrier to entry.
- **Source:** Phisheye, "ClickFix 2026: Fake CAPTCHA Hides C2 On-Chain," https://phisheye.com/blog/clickfix-2026-fake-captcha-etherhiding — 2026. *Reported/unverified.*

### 3.3 ClickFix on hijacked WordPress → Vidar (ACSC-flagged)
- **Pretext / lure:** Fake verification prompts injected into legitimate (hijacked) WordPress sites.
- **Delivery vector:** ~3,800 compromised WordPress sites across 82 countries (Sekoia); AU-focused subset per ACSC (May 2026), delivering Vidar stealer.
- **Why it worked / notability:** Trusted, previously-clean sites defeat reputation filtering.
- **Source:** Sekoia / Australian Cyber Security Centre reporting. *Reported/unverified.*

### 3.4 macOS "TerminalFix" paste-to-Terminal
- **Pretext / lure:** Mac-specific error/verification page telling the user to paste a command into Terminal.
- **Why it worked / notability:** Extends ClickFix to macOS, where users are less conditioned to distrust Terminal prompts; Microsoft write-up ~Aug 28, 2026.
- **Source:** Microsoft / Bitdefender reporting. *Reported/unverified.*

---

## 4. QR-code phishing (quishing)

### 4.1 Kimsuky QR spearphishing (FBI flash)
- **Pretext / lure:** Targeted spearphishing with embedded malicious QR codes to think tanks, academia, government.
- **Delivery vector:** Email with QR image → victim scans on a mobile device.
- **The hook:** "Scan to view the document/portal." Trigger: authority/relevance; moves victim from monitored PC to unmanaged phone.
- **Why it worked / notability:** FBI calls quishing a high-confidence, MFA-resilient identity-intrusion vector; the device pivot bypasses email inspection and endpoint controls. Attributed to North Korean Kimsuky.
- **Source:** FBI FLASH AC-000001-MW, https://www.ic3.gov/CSA/2026/260108.pdf — Jan 8, 2026. *Authoritative (government).*

### 4.2 Gabagool split-image QR kit
- **Pretext / lure:** QR login lures where the code is split into two harmless-looking images that combine only when rendered in the mail client; one Q3 variant used salary-review lures funneling into a device-code flow.
- **Impersonated brand:** Microsoft 365.
- **Why it worked / notability:** Image-splitting defeats QR-reading email scanners; blends quishing with device-code phishing.
- **Source:** Barracuda reporting, 2026. *Reported/unverified.*

---

## 5. Callback / TOAD, help-desk & vishing social engineering

### 5.1 Fake subscription-renewal invoice (Geek Squad / Norton / McAfee / Coinbase)
- **Pretext / lure:** "Your subscription auto-renewed for a large amount — call this number to cancel/dispute."
- **Impersonated brand:** Geek Squad, Norton, McAfee, PayPal, Microsoft, Coinbase.
- **Delivery vector:** Email/SMS with a phone number and *no link or attachment* (TOAD); payload entirely inside an image.
- **The hook:** Fear of an unexpected charge + urgency to call before it posts. Trigger: fear/urgency.
- **Why it worked / notability:** No URL/attachment defeats secure email gateways; the call leads to remote-access install or credential/MFA/financial theft. Recycled templates (one sample left a mismatched "Windows Defender" footer).
- **Source:** IRONSCALES; Barracuda, "Callback phishing / fake-invoice TOAD attacks," Aug 28, 2026. *Reported/unverified.*

### 5.2 SLH recruiting paid vishing callers
- **Pretext / lure:** Callers pose as locked-out employees or help-desk staff asking for password/MFA resets or RMM installs.
- **Impersonated brand:** Internal IT help desk; follow-on lookalike branded SSO subdomains for phone-guided AiTM.
- **The hook:** "I'm locked out, please reset me." Trigger: helpfulness/authority.
- **Why it worked / notability:** Scattered LAPSUS$ Hunters reportedly pays recruits $500–$1,000 per call with scripts; a single reset/SSO session yields broad SaaS access without malware.
- **Source:** THN, "SLH Offers $500–$1,000 Per Call to Recruit … IT Help Desk Vishing," https://thehackernews.com/2026/02/slh-offers-5001000-per-call-to-recruit.html — Feb 25, 2026. *Confirmed.*

### 5.3 UNC6671 vishing to personal phones → fake Okta/Entra SSO
- **Pretext / lure:** "Mandatory, urgent security migration / account issue — complete it now."
- **Impersonated brand:** Internal help desk + Okta and Microsoft Entra ID SSO portals (lookalike domains e.g. passkeyhelpdesk[.]com, setupsso[.]com); spoofed help-desk caller ID.
- **Delivery vector:** Vishing to employees' *personal* mobile phones → fake AiTM login page during the call.
- **Why it worked / notability:** AiTM page captures credentials + MFA + live session tokens; attackers swap MFA devices for persistence. Personal device is outside corporate controls; Google tracked $10.6M in ransom (Jan–May 2026). Actor UNC6671 / "Cordial Spider."
- **Source:** THN, "UNC6671 Vishing Attacks Target Personal Phones to Steal SaaS Data," https://thehackernews.com/2026/08/unc6671-vishing-attacks-target-personal.html — Aug 7, 2026. *Confirmed.*

### 5.4 Scattered Spider help-desk reset (court-filing detail)
- **Pretext / lure:** Caller poses as a locked-out employee asking the help desk to reset password and MFA device.
- **Why it worked / notability:** A 2025 call to a luxury retailer's help desk got passwords and MFA reset; detailed in a July 2026 court filing — a canonical help-desk-impersonation blueprint.
- **Source:** THN, "Court Filing Reveals Windows Device ID Helped FBI Trace Alleged Scattered Spider Hacker," https://thehackernews.com/2026/07/court-filing-reveals-windows-device-id.html — Jul 2026. *Confirmed.*

---

## 6. BEC & payroll diversion

### 6.1 "Payroll Pirates" — AiTM M365 → payroll diversion
- **Pretext / lure:** Login lure to take over an M365 account, then quiet changes to direct-deposit/bank details in the payroll/HRIS system.
- **The hook:** Routine login; the fraud itself is silent (no inbox rules, no MFA changes).
- **Why it worked / notability:** Arctic Wolf (Aug 6, 2026) saw hundreds of orgs targeted in July 2026; avoided classic BEC tells, limiting early detection.
- **Source:** Arctic Wolf Labs, "Payroll Pirates…," https://arcticwolf.com/resources/blog/payroll-pirates-strange-new-tides-in-business-email-compromise/ — Aug 6, 2026. *Reported.*

### 6.2 Direct-deposit change request (classic payroll BEC)
- **Pretext / lure:** Email "from an employee" to HR/payroll: "Please update my direct deposit to this new account."
- **Why it worked / notability:** ~10% of BEC cash-out requests in Q2 2026 (Fortra); Microsoft noted a Feb 2026 spike. Defeated by callback-to-known-number and second-approver controls.
- **Source:** Fortra / Microsoft data, 2026. *Reported/unverified figures.*

---

## 7. Brand / service impersonation & trusted-platform abuse

### 7.1 IRS "Transcript Viewer" (EFIN fraud) → ScreenConnect RMM
- **Pretext / lure:** "Potentially irregular tax returns were filed under your EFIN — review them by downloading the IRS Transcript Viewer."
- **Impersonated brand:** IRS; download page masqueraded as SmartVault.
- **Delivery vector:** Email via Amazon SES → lookalike smartvault[.]im (Cloudflare bot-blocking so only humans get the payload).
- **The hook:** Fear that someone filed under your identifier + tax-season urgency.
- **Why it worked / notability:** Delivers trojanized ScreenConnect (RMM tools are trusted by IT, so persistence is overlooked); 29,000+ users across ~10,000 orgs (~95% U.S.).
- **Source:** THN, "Microsoft Warns IRS Phishing Hits 29,000 Users, Deploys RMM Malware," https://thehackernews.com/2026/03/microsoft-warns-irs-phishing-hits-29000.html — Mar 23, 2026. *Confirmed.*

### 7.2 Meta/Facebook "your account will be deleted" via Google AppSheet
- **Pretext / lure:** "Meta Support: your Business account will be permanently deleted unless you appeal." Variants: disablement, copyright complaints, verification review.
- **Delivery vector:** Email from noreply@appsheet.com (Google AppSheet as a "phishing relay" → trusted Google sender); pages on Netlify/Vercel.
- **The hook:** Fear of permanent account loss + urgency to appeal.
- **Why it worked / notability:** Trusted Google sender bypasses spam filters; ~30,000 compromised Facebook accounts.
- **Source:** THN, "30,000 Facebook Accounts Hacked via Google AppSheet Phishing Campaign," https://thehackernews.com/2026/05/30000-facebook-accounts-hacked-via.html — May 1, 2026. *Confirmed.*

### 7.3 Google Cloud "Send Email" abuse → fake Microsoft login
- **Pretext / lure:** Routine enterprise notices — missed voicemail, "Q4" shared-file access request.
- **Delivery vector:** Abuse of the "Send Email" task in Google Cloud Application Integration, so mail originates from Google infrastructure and passes DMARC/SPF; redirect chain uses a fake CAPTCHA to block scanners.
- **Why it worked / notability:** Trusted Google origin + familiar formatting; 9,394 emails to ~3,200 customers over 14 days (Dec 2025).
- **Source:** THN, "Cybercriminals Abuse Google Cloud Email Feature in Multi-Stage Phishing Campaign," https://thehackernews.com/2026/01/cybercriminals-abuse-google-cloud-email.html — Jan 2, 2026. *Confirmed.*

### 7.4 Invisible-Unicode finance/SBA-loan lures via ActiveCampaign
- **Pretext / lure:** Finance offers — business loans, lines of credit, "advance-funding" — aimed at SBA loan applicants.
- **Delivery vector:** Bulk email through the legitimate ActiveCampaign marketing platform (reputable sender + click-tracking).
- **Why it worked / notability:** Invisible Unicode Tag characters (U+E0000–U+E007F) inserted into keywords so humans read the word but string/regex filters miss it; reputable-platform origin also defeats reputation filtering.
- **Source:** THN, "Phishing Campaign Sends Millions of Emails Using Invisible Unicode to Evade Filters," https://thehackernews.com/2026/09/phishing-campaign-sends-millions-of.html — Sep 4, 2026. *Confirmed.*

### 7.5 DocuSign impersonation (FleetDeck RMM + LogoKit dynamic branding)
- **Pretext / lure:** "Document awaiting signature" + a fake "Update Required" prompt; or a "Review document" button.
- **Delivery vector:** Lookalike DocuSign sites → FleetDeck installer; or a page on IPFS/S3 loading LogoKit that builds DocuSign branding dynamically, target's email pre-filled in the URL.
- **Why it worked / notability:** Universally-expected e-signature workflow; real-time branding + trusted hosting make takedown/detection harder. Per Check Point Q3 2026, Microsoft is now ~1 in 3 brand-impersonation lures.
- **Source:** Check Point Q3 2026 Brand Phishing Report; Group-IB LogoKit analysis. *Reported/unverified.*

### 7.6 AWS SES abuse via leaked GitHub keys → DocuSign/Adobe notices
- **Pretext / lure:** Fake DocuSign/Adobe Sign document notifications, sent from Amazon's own infrastructure.
- **Delivery vector:** Attackers scan public GitHub for AWS keys with SES send permissions, then send phishing through AWS.
- **Why it worked / notability:** SPF/DKIM/DMARC all pass because mail is genuinely sent via AWS — defeats authentication-based filtering.
- **Source:** Kaspersky research, reported May 2026. *Reported/unverified.*

### 7.7 Crypto wallet seed-phrase harvest (Ledger / MetaMask)
- **Pretext / lure:** "Your wallet is compromised — re-enter your recovery phrase," or "enable 2FA for your wallet."
- **Impersonated brand:** Ledger (incl. a fake Ledger Live app on the App Store ~1 week, Apr 2026); MetaMask (fake "2FA" page, Jan 2026).
- **Why it worked / notability:** Vendor authority + account-security anxiety; "2FA" framing is counterintuitive for a non-custodial wallet. Ledger case: 50+ victims, ~$9.5M stolen.
- **Source:** crypto.news; crypto-security coverage, 2026. *Reported/unverified.*

---

## 8. AI-enabled / deepfake pretexts (novel 2026)

### 8.1 Email + confirming cloned-voice call (multi-channel executive fraud)
- **Pretext / lure:** An AI-written email (e.g., urgent wire/payment request) *followed by* a phone call from a cloned executive voice confirming it.
- **Impersonated brand:** Internal executive/CEO/CFO. **Delivery:** Email + voice (sometimes SMS/video); voice cloned from a short public sample.
- **The hook:** Authority + urgency, reinforced across two channels so the "verification" call itself is the fraud.
- **Why it worked / notability:** A target who gets both a phishing email and a confirming cloned-voice call is far more likely to comply than with either alone (a Maine municipality case is cited). Voice cloning is now cheap and mass-market. *(Several widely-shared stats on deepfake growth could not be confirmed against primary sources.)*
- **Source:** Multiple 2026 vendor analyses (itsa365/REVEL8; PurpleSec). *Reported/unverified.*

---

## Most novel / highest-impact pretexts to model

1. **Device-code phishing ("enter this code to read the files")** — bypasses MFA/passkeys because auth succeeds on Microsoft's *real* page; best M365 template to train against. *(Confirmed.)*
2. **Reply-triggered AiTM with warm professional outreach (TA419)** — no malicious link until after the target engages; models targeted spear-phishing against execs/knowledge workers. *(Confirmed.)*
3. **Google Calendar invite from a known (compromised) contact + live proxy (CloudFire)** — passes every reputation/auth check and arrives from a real contact. *(Confirmed.)*
4. **OAuth consent vishing — "approve this app" (Salesforce Data Loader / UNC6040)** — pure consent abuse, no credentials replayed. *(Confirmed.)*
5. **Help-desk impersonation to personal phones + fake SSO (UNC6671); SLH paid-caller model** — the dominant human-layer attack; essential for help-desk/identity drills. *(Confirmed.)*
6. **TOAD "subscription renewal" invoice with phone number, no link (Geek Squad/Norton/Coinbase)** — defeats email gateways entirely. *(Reported.)*
7. **ClickFix / FakeCaptcha "paste this command"** — victim self-executes, bypassing link/attachment controls; now a top awareness priority. *(Reported.)* — **built as a template in this library.**
8. **IRS/EFIN "Transcript Viewer" → RMM** — fear + seasonal timing + RMM abuse; strong seasonal/finance template. *(Confirmed.)*
9. **Trusted-platform relay (Google AppSheet / Google Cloud "Send Email" / AWS SES via leaked keys)** — mail that passes SPF/DKIM/DMARC because it's genuinely sent from the trusted platform. *(Confirmed/reported.)*
10. **Invisible-Unicode keyword evasion** — demonstrates filter-evasion to blue teams while the human-visible lure stays plausible. *(Confirmed.)*

---

## Research notes / confidence
- *Confirmed* entries were verified by fetching the primary (usually THN) article; dates/specifics are from the article body.
- *Reported/unverified* entries come from search snippets or secondary vendor blogs; several statistics (device-code "15x," "35k users / 26 countries," deepfake "442%," Microsoft QR "18.7M") could **not** be confirmed against primary sources and should be treated cautiously.
- A dedicated USPS/delivery smishing and a GoDaddy/Namecheap registrar-impersonation campaign were **not found** in 2026 THN reporting during this survey; the registrar-billing template in this library is modeled on the general pattern (and the user's own NordVPN sample), not a specific named campaign.
- 2026 crew attributions overlap heavily (ShinyHunters / Scattered Spider / LAPSUS$ = "Scattered LAPSUS$ Hunters"; UNC6040/UNC6240/UNC6671 vishing clusters); treat crew labels as fluid.

---

*Compiled 2026-11-28 from public reporting for authorized red-team use. Verify any statistic against the linked primary source before citing it to a client.*
