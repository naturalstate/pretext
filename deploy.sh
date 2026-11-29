#!/bin/bash
#
# Microsoft Phishing Page - Quick Deployment Script
# FOR AUTHORIZED PENETRATION TESTING ONLY
#
# This script sets up the phishing page with proper permissions
# Run as: sudo ./deploy.sh [web-root-path]

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}╔═══════════════════════════════════════════════════════════╗${NC}"
echo -e "${YELLOW}║     Microsoft Phishing Page Deployment Script            ║${NC}"
echo -e "${YELLOW}║     FOR AUTHORIZED PENETRATION TESTING ONLY               ║${NC}"
echo -e "${YELLOW}╚═══════════════════════════════════════════════════════════╝${NC}"
echo ""

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    echo -e "${RED}❌ Please run as root: sudo ./deploy.sh${NC}"
    exit 1
fi

# Get web root path
WEB_ROOT="${1:-/var/www/html/login}"

echo -e "${YELLOW}⚙️  Configuration:${NC}"
echo "   Web Root: $WEB_ROOT"
echo ""

# Confirm deployment
read -p "Do you have proper authorization for this engagement? (yes/no): " AUTHORIZED
if [ "$AUTHORIZED" != "yes" ]; then
    echo -e "${RED}❌ Deployment cancelled. Authorization required.${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}✓ Starting deployment...${NC}"

# Create directory structure
echo -e "${YELLOW}📁 Creating directory structure...${NC}"
mkdir -p "$WEB_ROOT"
mkdir -p "$WEB_ROOT/logs"

# Copy files
echo -e "${YELLOW}📋 Copying files...${NC}"
cp index.html "$WEB_ROOT/"
cp m365-login.html "$WEB_ROOT/"
cp capture.php "$WEB_ROOT/"
cp dashboard.html "$WEB_ROOT/"
cp .htaccess "$WEB_ROOT/"

# Set permissions
echo -e "${YELLOW}🔐 Setting permissions...${NC}"
chown -R www-data:www-data "$WEB_ROOT"
chmod 755 "$WEB_ROOT"
chmod 644 "$WEB_ROOT"/*.html
chmod 644 "$WEB_ROOT"/*.php
chmod 644 "$WEB_ROOT"/.htaccess
chmod 700 "$WEB_ROOT/logs"

# Create empty log files with correct permissions
touch "$WEB_ROOT/logs/credentials.txt"
touch "$WEB_ROOT/logs/metrics.json"
chmod 600 "$WEB_ROOT/logs/credentials.txt"
chmod 600 "$WEB_ROOT/logs/metrics.json"
chown www-data:www-data "$WEB_ROOT/logs/"*

# Initialize metrics file
echo '{}' > "$WEB_ROOT/logs/metrics.json"

# Check for Apache
if ! command -v apache2 &> /dev/null; then
    echo -e "${YELLOW}⚠️  Apache not found. Installing...${NC}"
    apt update && apt install -y apache2 php libapache2-mod-php
fi

# Enable required Apache modules
echo -e "${YELLOW}🔧 Enabling Apache modules...${NC}"
a2enmod rewrite headers expires deflate php 2>/dev/null || true

# Restart Apache
echo -e "${YELLOW}🔄 Restarting Apache...${NC}"
systemctl restart apache2

# Get server IP
SERVER_IP=$(hostname -I | awk '{print $1}')

echo ""
echo -e "${GREEN}╔═══════════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║                  ✅ Deployment Complete!                   ║${NC}"
echo -e "${GREEN}╚═══════════════════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${YELLOW}📍 Access Points:${NC}"
echo "   Phishing Page: http://$SERVER_IP$(echo $WEB_ROOT | sed 's|/var/www/html||')/"
echo "   Dashboard:     http://$SERVER_IP$(echo $WEB_ROOT | sed 's|/var/www/html||')/dashboard.html"
echo ""
echo -e "${YELLOW}📝 Next Steps:${NC}"
echo "   1. Configure SSL/HTTPS (required for production)"
echo "   2. Set up custom domain"
echo "   3. Test with dummy credentials"
echo "   4. Protect dashboard with password"
echo "   5. Launch authorized campaign"
echo ""
echo -e "${YELLOW}🔐 Security Reminders:${NC}"
echo "   • Logs directory: $WEB_ROOT/logs/ (protected)"
echo "   • Credentials log: credentials.txt (chmod 600)"
echo "   • Metrics file: metrics.json (chmod 600)"
echo ""
echo -e "${YELLOW}📊 Monitor Campaign:${NC}"
echo "   tail -f $WEB_ROOT/logs/credentials.txt"
echo ""
echo -e "${RED}⚠️  IMPORTANT: Only use for authorized penetration testing!${NC}"
echo ""
