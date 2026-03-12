# Pretext — Social Engineering Framework

**⚠️ FOR AUTHORIZED PENETRATION TESTING ONLY**

A phishing simulation toolkit for use in authorized penetration tests and security awareness training engagements. Includes fake login pages, credential capture, MFA simulation, and a campaign dashboard.

---

## Requirements

**Legal:**
- Signed Statement of Work (SOW) or engagement letter
- Written authorization from client
- Defined scope and target list
- Rules of engagement documented
- Incident response plan in place

**Technical:**
- Web server with PHP 7.0+ support
- HTTPS/SSL certificate
- Domain name

---

## Quick Deployment

### Option 1: Local Testing

```bash
cd /path/to/pretext
php -S localhost:8080
# Dashboard at: http://localhost:8080/dashboard.html
```

### Option 2: Apache/Nginx

**Apache:**

```bash
sudo cp -r pretext/ /var/www/html/login
sudo chown -R www-data:www-data /var/www/html/login
sudo chmod 700 /var/www/html/login/logs
sudo chmod 600 /var/www/html/login/logs/*.txt
```

**Nginx:**

```nginx
server {
    listen 443 ssl;
    server_name login.yourcompany.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    root /var/www/pretext;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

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

### Option 3: Cloud (DigitalOcean, AWS, etc.)

```bash
ssh user@your-server
sudo apt update
sudo apt install apache2 php php-fpm certbot
sudo certbot --apache -d login.yourcompany.com
```

---

## Configuration

### Customize Domain/Branding

Edit `index.html`:

```html
<title>Sign in to your Company account</title>

<!-- Redirect after capture -->
window.location.href = 'https://login.microsoftonline.com/';
```

### Secure Logs Directory

```bash
mkdir logs
chmod 700 logs

# Or change path in capture.php:
$LOG_FILE = '/var/secure/logs/credentials.txt';
```

---

## Monitoring & Metrics

Navigate to `https://yourserver.com/dashboard.html`

Dashboard shows:
- Total submissions
- Unique users
- Unique IP addresses
- Success rate
- Real-time credential table

**Protect the dashboard:**

```apache
<Files "dashboard.html">
    AuthType Basic
    AuthName "Restricted Access"
    AuthUserFile /path/to/.htpasswd
    Require valid-user
</Files>
```

```bash
htpasswd -c /var/www/.htpasswd admin
```

**View raw logs:**

```bash
tail -f logs/credentials.txt
cat logs/metrics.json | python3 -m json.tool
```

---

## Campaign Tips

**High-value targets:**
- IT administrators (elevated privileges)
- Finance/HR (sensitive data access)
- Executives (wire transfer authority)
- New employees (lower security awareness)

**Timing:**
- Monday morning
- Friday afternoon
- During known company events
- Post-holiday backlog periods

**Red flags to avoid:**
- Spelling/grammar errors
- Overly aggressive threats
- Suspicious domains
- Generic greetings ("Dear User")

---

## Post-Campaign

### Analyze Results

```bash
cat logs/metrics.json
# Use dashboard Export button for CSV
```

Key metrics:
- Click-through rate (clicked / sent)
- Submission rate (submitted / clicked)
- Time to first submission
- Repeat offenders
- Department breakdown

### Security Awareness Training

Send an educational follow-up to those who clicked. Schedule training sessions and demonstrate how the attack worked.

### Cleanup

```bash
rm -rf logs/*.txt
rm -rf logs/*.json
sudo rm -rf /var/www/html/login
```

---

## Security Considerations

### Protect Captured Data

```bash
gpg --encrypt --recipient client@company.com logs/credentials.txt
scp -i key.pem logs/credentials.txt.gpg user@secure-server:/encrypted/
shred -vfz -n 10 logs/credentials.txt
```

### Log Rotation

```bash
# crontab entry
0 0 * * * cd /var/www/pretext && gzip logs/credentials.txt && mv logs/credentials.txt.gz logs/backup-$(date +\%Y\%m\%d).txt.gz
```

### Access Control

```apache
AuthType Basic
AuthName "Authorized Personnel Only"
AuthUserFile /var/www/.htpasswd
Require valid-user

<FilesMatch "index.html">
    Satisfy Any
    Allow from all
</FilesMatch>
```

---

## Reporting

**Executive Summary:**
- X% of employees clicked the phishing link
- X% submitted credentials
- Average time to first submission: X minutes
- Comparison to industry benchmarks

**Technical Details:**
- Email template used
- Landing page screenshot
- Sanitized credential examples
- Submission timeline

**Recommendations:**
1. Implement email filtering and anti-phishing tools
2. Require MFA for all accounts
3. Regular security awareness training
4. Quarterly phishing simulations
5. Technical controls (SPF, DMARC, DKIM)

**Sample metrics table:**

| Metric | Count | Percentage |
|--------|-------|------------|
| Emails Sent | 500 | 100% |
| Links Clicked | 147 | 29.4% |
| Credentials Submitted | 89 | 17.8% |
| Unique Users | 73 | 14.6% |
| Repeat Submissions | 16 | 3.2% |

---

## Troubleshooting

**Credentials not capturing:**

```bash
tail -f /var/log/apache2/error.log
ls -la logs/
curl -X POST http://localhost/capture.php \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

**HTTPS certificate issues:**

```bash
# Self-signed (testing only)
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout /etc/ssl/private/selfsigned.key \
  -out /etc/ssl/certs/selfsigned.crt

# Production
sudo certbot --apache -d login.yourcompany.com
```

**Emails going to spam:**
- Set up SPF, DKIM, DMARC on sending domain
- Send in small batches initially
- Test with mail-tester.com
- Warm up sending IP if using dedicated server

---

## Legal Disclaimer

This tool is for authorized security testing only. Unauthorized use is illegal. Always:

1. Obtain written authorization before deployment
2. Define clear scope and rules of engagement
3. Document all activities
4. Handle captured data responsibly
5. Provide remediation recommendations
6. Delete all data after the engagement concludes

The developers assume no liability for misuse.

---

## References

- OWASP Social Engineering resources
- SANS SEC504
- Engagement SOW/Rules of Engagement

---

**Version:** 1.0
**Last Updated:** 2025
**License:** Authorized Use Only

<img src="select_a_sest.jpg" width="800">
