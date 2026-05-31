# SHARA WEAR - Deployment Guide 🚀

Production-ready deployment instructions for SHARA WEAR ecommerce platform.

---

## TABLE OF CONTENTS

1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Environment Configuration](#environment-configuration)
3. [Database Setup](#database-setup)
4. [Backend Deployment](#backend-deployment)
5. [Frontend Deployment](#frontend-deployment)
6. [Domain & SSL Setup](#domain--ssl-setup)
7. [Monitoring & Maintenance](#monitoring--maintenance)
8. [Performance Optimization](#performance-optimization)

---

## PRE-DEPLOYMENT CHECKLIST

### Security Review
- [ ] All sensitive data in environment variables
- [ ] JWT secrets are strong (32+ characters)
- [ ] CORS configured properly
- [ ] HTTPS enforced
- [ ] API rate limiting enabled
- [ ] CSRF tokens implemented
- [ ] Input validation for all endpoints
- [ ] SQL injection prevention verified

### Code Quality
- [ ] All tests passing
- [ ] No console.log in production code
- [ ] No TODO/FIXME comments in critical paths
- [ ] Error handling implemented
- [ ] Logging configured properly
- [ ] Dependencies updated (npm audit clean)

### Performance
- [ ] Images optimized
- [ ] Lazy loading implemented
- [ ] Database indexes created
- [ ] Caching strategies in place
- [ ] Bundle size analyzed

### Business
- [ ] Payment processing tested
- [ ] Email notifications verified
- [ ] Terms of Service ready
- [ ] Privacy Policy ready
- [ ] Refund policy defined

---

## ENVIRONMENT CONFIGURATION

### Production Environment Variables

**Backend (.env.production)**
```
PORT=8000
NODE_ENV=production
MONGODB_URI=mongodb+srv://prod_user:secure_password@prod-cluster.mongodb.net/maternity-ecommerce
JWT_SECRET=very_long_random_string_here_at_least_32_characters
STRIPE_PUBLIC_KEY=pk_live_your_production_key
STRIPE_SECRET_KEY=sk_live_your_production_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_production_webhook_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CORS_ORIGIN=https://www.sharawear.com,https://sharawear.com
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=SG.your_sendgrid_api_key
SMTP_FROM_EMAIL=noreply@sharawear.com
SMTP_FROM_NAME=SHARA WEAR
REDIS_URL=redis://prod-redis-host:6379
SENTRY_DSN=https://your_sentry_dsn@sentry.io/project_id
```

**Frontend (.env.production)**
```
REACT_APP_API_URL=https://api.sharawear.com
REACT_APP_STRIPE_PUBLIC_KEY=pk_live_your_production_key
REACT_APP_ENV=production
REACT_APP_GOOGLE_ANALYTICS_ID=UA-XXXXX-X
REACT_APP_SENTRY_DSN=https://your_sentry_dsn@sentry.io/project_id
```

---

## DATABASE SETUP

### MongoDB Atlas Production Setup

```bash
# 1. Create production cluster
# - Choose M20 or higher tier for production
# - Enable automated backups
# - Enable read replicas for redundancy
# - Configure IP whitelist: add your server IPs

# 2. Create database user
# - Username: prod_user
# - Password: (use strong unique password)
# - Roles: Read/Write to maternity-ecommerce database

# 3. Enable monitoring
# - Enable Performance Advisor
# - Enable alerts for CPU/Memory/Disk

# 4. Connection string format
mongodb+srv://prod_user:password@cluster.mongodb.net/maternity-ecommerce?retryWrites=true&w=majority
```

### Database Indexing

```bash
# SSH into backend server and run:

db.products.createIndex({ 
    name: "text", 
    description: "text", 
    brand: "text" 
})

db.products.createIndex({ category: 1 })
db.products.createIndex({ maternityStages: 1 })
db.products.createIndex({ price: 1 })

db.users.createIndex({ email: 1 }, { unique: true })
db.orders.createIndex({ user: 1 })
db.orders.createIndex({ createdAt: -1 })

db.reviews.createIndex({ product: 1 })
db.reviews.createIndex({ status: 1 })
```

---

## BACKEND DEPLOYMENT

### Option 1: Heroku Deployment

```bash
# 1. Create Heroku app
heroku create shara-wear-api

# 2. Add buildpack
heroku buildpacks:add heroku/nodejs

# 3. Configure environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_secret_key
# ... set all other variables

# 4. Deploy from Git
git push heroku main

# 5. View logs
heroku logs --tail

# 6. Setup MongoDB add-on (or use external)
# Using external: Already configured in environment variables
```

### Option 2: AWS EC2 Deployment

```bash
# 1. Launch EC2 instance
# - AMI: Ubuntu 22.04 LTS
# - Instance: t3.medium (minimum for production)
# - Storage: 50GB SSD
# - Security Groups: Allow ports 22, 80, 443, 5000

# 2. SSH into instance
ssh -i key.pem ubuntu@your-instance-ip

# 3. Update system
sudo apt update && sudo apt upgrade -y

# 4. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 5. Install PM2 (process manager)
sudo npm install -g pm2

# 6. Clone repository
git clone https://github.com/your-repo/maternity-ecommerce.git
cd maternity-ecommerce/backend

# 7. Install dependencies
npm ci --production

# 8. Create .env file
nano .env
# Paste production environment variables

# 9. Start with PM2
pm2 start server.js --name "shara-api"
pm2 startup
pm2 save

# 10. Setup Nginx reverse proxy
sudo apt install nginx -y
sudo nano /etc/nginx/sites-available/default
```

**Nginx Configuration:**
```nginx
server {
    listen 80;
    server_name api.sharawear.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

### Option 3: Railway Deployment

```bash
# 1. Connect GitHub repo to Railway
# 2. Add MongoDB plugin from Railway dashboard
# 3. Set environment variables in Railway dashboard
# 4. Deploy automatically on push
```

---

## FRONTEND DEPLOYMENT

### Vercel Deployment

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Configure project settings
# - Framework: Create React App
# - Build command: npm run build
# - Output directory: build

# 4. Add environment variables
# In Vercel dashboard: Settings > Environment Variables
# Add all REACT_APP_* variables

# 5. Configure custom domain
# In Vercel: Settings > Domains
```

### Netlify Deployment

```bash
# 1. Install Netlify CLI
npm install -g netlify-cli

# 2. Deploy
netlify deploy --prod --dir=frontend/build

# 3. Or connect GitHub repo:
# - Authorize Netlify with GitHub
# - Select repository
# - Configure build settings
#   Build command: npm run build
#   Publish directory: frontend/build
# - Set environment variables

# 4. Add custom domain
# In Netlify dashboard: Settings > Domain management
```

### AWS S3 + CloudFront

```bash
# 1. Create S3 bucket
aws s3 mb s3://sharawear.com

# 2. Enable static website hosting
aws s3api put-bucket-website \
    --bucket sharawear.com \
    --website-configuration file://website.json

# 3. Build React app
npm run build

# 4. Upload to S3
aws s3 sync frontend/build s3://sharawear.com --delete

# 5. Create CloudFront distribution
# Point to S3 bucket as origin
# Add your domain certificate
```

---

## DOMAIN & SSL SETUP

### Domain Configuration

```bash
# 1. DNS records to add:

# For api.sharawear.com (Backend)
Type: A
Value: Your API Server IP / CNAME

# For www.sharawear.com (Frontend)
Type: A / CNAME
Value: CDN / Vercel / Netlify endpoint

# For sharawear.com (Apex domain)
Type: A / CNAME
Value: Frontend endpoint
```

### SSL/TLS Certificate Setup

#### Option 1: Let's Encrypt (Free)

```bash
# Using Certbot on Ubuntu
sudo apt install certbot python3-certbot-nginx -y
sudo certbot certonly --nginx -d sharawear.com -d www.sharawear.com -d api.sharawear.com

# Auto-renewal
sudo systemctl enable certbot.timer
```

#### Option 2: AWS Certificate Manager

```bash
# 1. Request certificate in ACM console
# 2. Add domain names:
#    - sharawear.com
#    - www.sharawear.com
#    - api.sharawear.com
# 3. Verify domain ownership
# 4. Attach to CloudFront / ALB
```

---

## MONITORING & MAINTENANCE

### Application Monitoring

```bash
# 1. Install Sentry for error tracking
npm install --save @sentry/node

# 2. Configure in backend/server.js
import * as Sentry from "@sentry/node";

Sentry.init({
    dsn: process.env.SENTRY_DSN,
    environment: process.env.NODE_ENV,
});

# 3. Setup LogRocket for frontend
npm install --save logrocket

# 4. Configure in frontend/index.js
import LogRocket from 'logrocket';

LogRocket.init('your-app-id');
```

### Uptime Monitoring

```bash
# Use UptimeRobot.com (free)
# Monitor:
# - https://api.sharawear.com/health
# - https://www.sharawear.com
# - Stripe payments endpoint

# Configure alerts to Slack/Email
```

### Application Logs

```bash
# Backend logging with Winston
npm install winston

# Configure structured logging
# Monitor: Error logs, Payment logs, Auth logs
```

### Database Monitoring

- MongoDB Atlas: Built-in monitoring
- Alerts for:
  - CPU usage > 80%
  - Memory > 85%
  - Replication lag > 5s
  - Connections > 80% of limit

---

## PERFORMANCE OPTIMIZATION

### Backend Optimization

```javascript
// 1. Enable compression
import compression from 'compression';
app.use(compression());

// 2. Enable CORS caching
app.use(cors({
    credentials: true,
    maxAge: 86400 // 24 hours
}));

// 3. Implement response caching
import redis from 'redis';
const client = redis.createClient(process.env.REDIS_URL);

// 4. Database query optimization
// Add indexes for frequently queried fields
// Use projection to limit returned fields
// Use lean() for query optimization

Model.find({}).select('name price').lean();
```

### Frontend Optimization

```javascript
// 1. Code splitting
import React, { lazy, Suspense } from 'react';

const Orders = lazy(() => import('./pages/Orders'));

// 2. Image optimization
<img loading="lazy" src={url} />

// 3. Bundle analysis
npm install -D cra-bundle-analyzer
npm run analyze

// 4. Service Workers for offline support
// Already included with Create React App in production build
```

### CDN & Caching Headers

```nginx
# In Nginx config
location /api/ {
    proxy_pass http://localhost:5000;
    proxy_cache_key "$scheme$request_method$host$request_uri";
    proxy_cache_valid 200 10m;
    proxy_cache_valid 404 1m;
}

location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

---

## BACKUP & DISASTER RECOVERY

```bash
# 1. MongoDB backup
mongodump --uri="mongodb+srv://user:pass@host/db" --out ./backup

# 2. Application backup
aws s3 sync /path/to/app s3://backup-bucket --delete

# 3. Automated backups
# Use MongoDB Atlas: Enable automated backups
# Use AWS: Configure S3 versioning + lifecycle policies
# Retention: Keep 30 days of daily backups

# 4. Restore from backup
mongorestore --uri="mongodb+srv://..." ./backup
```

---

## SECURITY HARDENING

```bash
# 1. Update all packages
npm audit fix --force

# 2. Setup firewall rules
sudo ufw enable
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# 3. Fail2ban for brute force protection
sudo apt install fail2ban -y

# 4. Setup WAF rules in AWS/CloudFlare
# - Block SQL injection patterns
# - Rate limit per IP
# - Block non-US traffic (optional)
```

---

## LAUNCH CHECKLIST

Before going live:

- [ ] All environment variables configured
- [ ] Database indexed and optimized
- [ ] SSL certificate valid and installed
- [ ] DNS records properly configured
- [ ] Backups automated and tested
- [ ] Monitoring and alerts setup
- [ ] Load testing completed
- [ ] Security audit passed
- [ ] Error tracking (Sentry) configured
- [ ] Email notifications tested
- [ ] Payment processing (test mode) working
- [ ] Admin account created
- [ ] Terms of Service displayed
- [ ] Privacy Policy available
- [ ] Contact form tested
- [ ] GDPR compliance verified
- [ ] Analytics installed (Google Analytics)

---

## POST-LAUNCH MAINTENANCE

**Daily:**
- Check error logs
- Monitor payment processing
- Review uptime status

**Weekly:**
- Database backup verification
- Performance metrics review
- User feedback check

**Monthly:**
- Security updates
- Performance optimization
- Feature updates

**Quarterly:**
- Security audit
- Disaster recovery drill
- Infrastructure scaling review

---

**Version**: 1.0.0  
**Last Updated**: February 12, 2026  
**Status**: Ready for Production
