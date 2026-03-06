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
