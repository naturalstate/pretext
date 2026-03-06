# Microsoft Phishing Page - Penetration Testing Tool

**⚠️ FOR AUTHORIZED SECURITY TESTING ONLY ⚠️**

This is a realistic Microsoft 365 login phishing page for use in authorized penetration testing and security awareness training.

## 📋 Requirements

**Legal Requirements:**
- ✅ Signed Statement of Work (SOW) or engagement letter
- ✅ Written authorization from client
- ✅ Defined scope and target list
- ✅ Rules of engagement documented
- ✅ Incident response plan in place

**Technical Requirements:**
- Web server with PHP 7.0+ support
- HTTPS/SSL certificate (required for realistic phishing)
- Domain name (looks suspicious without proper domain)

## 🚀 Quick Deployment

### Option 1: Local Testing (Quickest)

```bash
# Navigate to the directory
cd /path/to/phishing-page

# Start PHP development server
php -S localhost:8080

# Access at: http://localhost:8080
# Dashboard at: http://localhost:8080/dashboard.html
```

### Option 2: Apache/Nginx Deployment

**Apache (.htaccess already included):**

```bash
# Copy files to web root
sudo cp -r phishing-page/ /var/www/html/login

# Set permissions
sudo chown -R www-data:www-data /var/www/html/login
sudo chmod 700 /var/www/html/login/logs
sudo chmod 600 /var/www/html/login/logs/*.txt

# Access at: https://yourserver.com/login
```

**Nginx configuration:**

```nginx
server {
    listen 443 ssl;
    server_name login.yourcompany.com;
    
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    root /var/www/phishing;
    index index.html;
    
    location / {
        try_files $uri $uri/ =404;
    }
    
    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php-fpm.sock;
        fastcgi_index index.php;
        include fastcgi_params;
    }
    
    # Protect logs directory
    location /logs/ {
        deny all;
        return 404;
    }
}
```

### Option 3: Cloud Hosting (Digital Ocean, AWS, etc.)

```bash
# SSH into server
ssh user@your-server

# Install dependencies
sudo apt update
sudo apt install apache2 php php-fpm certbot

# Clone/upload files
# Configure SSL with Let's Encrypt
sudo certbot --apache -d login.yourcompany.com

# Deploy files (as shown in Option 2)
```

## 🔧 Configuration

### 1. Customize Domain/Branding

Edit `index.html` to match your target environment:

```html
<!-- Change page title -->
<title>Sign in to your Company account</title>

<!-- Modify redirect after capture (line ~200) -->
window.location.href = 'https://login.microsoftonline.com/';
```

### 2. Secure Logs Directory

```bash
# Create logs directory with restricted permissions
mkdir logs
chmod 700 logs

# Or in capture.php, change log location:
$LOG_FILE = '/var/secure/logs/phishing-credentials.txt';
```

### 3. Set Up Email/SMS Campaign

**Sample phishing email:**

```
Subject: [Action Required] Microsoft Account Security Alert

Dear [Employee Name],

We've detected unusual sign-in activity on your Microsoft account from an 
unrecognized device in [Foreign Country].

To verify this was you, please sign in here:
https://login-verify.yourcompany.com/

If this wasn't you, your account may be compromised. Sign in immediately to 
secure your account.

Microsoft Account Team
```

**Best practices:**
- Use URL shorteners (bit.ly, tinyurl) for tracking
- Send from spoofed/similar domain if authorized
- Include urgency but not too aggressive
- Test email deliverability first

## 📊 Monitoring & Metrics

### Access Dashboard

```
Navigate to: https://yourserver.com/dashboard.html
```

**Dashboard shows:**
- Total submissions
- Unique users compromised
- Unique IP addresses
- Success rate (unique users / total attempts)
- Real-time credential table

**Security notes:**
- Protect dashboard with .htaccess password
- Use VPN/IP whitelist
- Don't expose to targets

### Protect Dashboard

Create `.htaccess` in root:

```apache
<Files "dashboard.html">
    AuthType Basic
    AuthName "Restricted Access"
    AuthUserFile /path/to/.htpasswd
    Require valid-user
</Files>
```

Create password file:

```bash
htpasswd -c /var/www/.htpasswd admin
```

### View Raw Logs

```bash
# View credentials log
tail -f logs/credentials.txt

# View metrics
cat logs/metrics.json | python3 -m json.tool
```

## 📈 Campaign Tips

### Targeting

**High-value targets:**
- IT administrators (elevated privileges)
- Finance/HR (access to sensitive data)
- Executives (authority for wire transfers)
- New employees (less security aware)

**Timing:**
- Monday morning (overwhelmed with emails)
- Friday afternoon (rushing, less careful)
- During known company events
- After holidays (backlog of emails)

### Realistic Scenarios

**Scenario 1: Password Expiration**
```
Subject: Your password expires in 3 days
Body: Click here to reset your password before it expires.
```

**Scenario 2: Shared Document**
```
Subject: [Colleague Name] shared "Q4 Budget.xlsx" with you
Body: View document in Microsoft OneDrive
```

**Scenario 3: IT Security Notice**
```
Subject: Mandatory: Complete Security Training
Body: Complete your annual security awareness training by [date]
```

### Red Flags to Avoid

❌ Too many spelling/grammar errors (unrealistic for Microsoft)
❌ Overly aggressive threats ("ACCOUNT WILL BE DELETED")
❌ Suspicious domains (microsoft-login.ru)
❌ Generic greetings ("Dear User")

✅ Professional formatting
✅ Sense of urgency (not panic)
✅ Legitimate-looking domain
✅ Personalization (use real names)

## 🛡️ Post-Campaign

### 1. Analyze Results

```bash
# Generate report
cat logs/metrics.json

# Export CSV for client report
# Use dashboard Export button
```

**Key metrics to report:**
- Click-through rate (emails clicked / emails sent)
- Submission rate (credentials entered / links clicked)
- Time to first submission
- Repeat offenders
- Department breakdown

### 2. Security Awareness Training

**Immediate actions:**
- Send educational email to those who clicked
- Schedule training sessions
- Share red flags to watch for
- Demonstrate how attack worked

**Sample follow-up email:**

```
Subject: Security Awareness - Recent Phishing Test

You recently clicked on a simulated phishing link as part of our security 
assessment. This was a test - your credentials were NOT compromised.

However, this demonstrates how easily sophisticated attacks can succeed. 
Please review these warning signs:
- Check sender email address carefully
- Hover over links before clicking
- Be suspicious of urgent requests
- When in doubt, contact IT directly

Thank you for participating in this important security exercise.
```

### 3. Cleanup

```bash
# Delete logs after client receives final report
rm -rf logs/*.txt
rm -rf logs/*.json

# Remove deployment
sudo rm -rf /var/www/html/login

# Document in pentest report
```

## 🔐 Security Considerations

### Protecting Captured Data

```bash
# Encrypt logs immediately
gpg --encrypt --recipient client@company.com logs/credentials.txt

# Use encrypted communication
scp -i key.pem logs/credentials.txt.gpg user@secure-server:/encrypted/

# Secure delete originals
shred -vfz -n 10 logs/credentials.txt
```

### Log Rotation

Prevent log files from growing too large:

```bash
# Add to crontab
0 0 * * * cd /var/www/phishing && gzip logs/credentials.txt && mv logs/credentials.txt.gz logs/backup-$(date +\%Y\%m\%d).txt.gz
```

### Access Control

```apache
# .htaccess for entire directory
AuthType Basic
AuthName "Authorized Personnel Only"
AuthUserFile /var/www/.htpasswd
Require valid-user

<FilesMatch "index.html">
    Satisfy Any
    Allow from all
</FilesMatch>
```

## 📝 Reporting

### Include in Pentest Report

**Executive Summary:**
- X% of employees clicked phishing link
- X% submitted credentials
- Average time to submission: X minutes
- Comparison to industry benchmarks

**Technical Details:**
- Email template used
- Landing page screenshot
- Captured credential examples (sanitized)
- Timeline of submissions

**Recommendations:**
1. Implement email filtering/anti-phishing tools
2. Require MFA for all accounts
3. Regular security awareness training
4. Phishing simulation exercises quarterly
5. Technical controls (SPF, DMARC, DKIM)

### Sample Metrics Table

| Metric | Count | Percentage |
|--------|-------|------------|
| Emails Sent | 500 | 100% |
| Links Clicked | 147 | 29.4% |
| Credentials Submitted | 89 | 17.8% |
| Unique Users Compromised | 73 | 14.6% |
| Repeat Submissions | 16 | 3.2% |

## 🚨 Troubleshooting

### Credentials Not Capturing

```bash
# Check PHP errors
tail -f /var/log/apache2/error.log

# Verify file permissions
ls -la logs/

# Test PHP directly
curl -X POST http://localhost/capture.php \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

### HTTPS Certificate Issues

```bash
# Generate self-signed cert (testing only)
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout /etc/ssl/private/selfsigned.key \
  -out /etc/ssl/certs/selfsigned.crt

# Or use Let's Encrypt (production)
sudo certbot --apache -d login.yourcompany.com
```

### Emails Going to Spam

- Use authenticated domain (SPF, DKIM, DMARC)
- Start with small batches
- Don't use URL shorteners in some cases
- Test with mail-tester.com
- Warm up sending IP if using dedicated server

## ⚖️ Legal Disclaimer

This tool is provided for authorized security testing ONLY. Unauthorized use 
is illegal and unethical. Always:

1. Obtain written authorization before deployment
2. Define clear scope and rules of engagement
3. Document all activities
4. Handle captured data responsibly
5. Provide remediation recommendations
6. Delete all data after engagement concludes

The developers assume no liability for misuse of this tool.

## 📞 Support

For pentest-specific questions:
- Review OWASP Phishing resources
- Check SANS SEC504 course materials
- Consult your engagement SOW/RoE

---

**Version:** 1.0  
**Last Updated:** 2024  
**License:** Authorized Use Only
