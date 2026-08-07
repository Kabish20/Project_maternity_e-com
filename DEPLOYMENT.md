# SHARA WEAR — Deployment Guide 🚀

A production-ready deployment guide for the SHARA WEAR maternity ecommerce app.

---

## Table of Contents

1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Environment Configuration](#environment-configuration)
3. [Database Setup](#database-setup)
4. [Backend Deployment](#backend-deployment)
5. [Frontend Deployment](#frontend-deployment)
6. [Domain & SSL](#domain--ssl)
7. [Monitoring & Maintenance](#monitoring--maintenance)

---

## Pre-Deployment Checklist

- [ ] Environment variables are stored securely and never committed
- [ ] Django `SECRET_KEY` is strong and not shared
- [ ] `DEBUG=False` in production
- [ ] `ALLOWED_HOSTS` is configured correctly
- [ ] PostgreSQL access is restricted to trusted hosts
- [ ] HTTPS is enforced for frontend and backend
- [ ] API authentication and permissions are validated
- [ ] Static files are collected and served correctly
- [ ] Database migrations are applied before release

---

## Environment Configuration

### Backend production variables

Create a production `.env` file for the backend:

```env
POSTGRES_DB=maternity_db
POSTGRES_USER=prod_user
POSTGRES_PASSWORD=secure_password
POSTGRES_HOST=your-db-host
POSTGRES_PORT=5432
DJANGO_SECRET_KEY=very_long_random_secret_key
DJANGO_DEBUG=False
DJANGO_ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com
```

### Frontend production variables

The React frontend can use an `.env.production` file or the hosting platform's environment settings:

```env
REACT_APP_API_URL=https://api.yourdomain.com/api
REACT_APP_ENV=production
```

---

## Database Setup

### PostgreSQL production setup

1. Provision a PostgreSQL instance.
2. Create a dedicated database and user.
3. Grant the user only the required privileges.

Example SQL:

```sql
CREATE DATABASE maternity_db;
CREATE USER prod_user WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE maternity_db TO prod_user;
```

### Run migrations

```bash
python manage.py migrate
```

---

## Backend Deployment

### Option 1: Deploy to a Linux server

1. Install Python 3.11+ and PostgreSQL client.
2. Clone the repository.
3. Create and activate a virtual environment.
4. Install dependencies.
5. Create a production `.env` file.
6. Run migrations.
7. Collect static files:

```bash
python manage.py collectstatic --noinput
```

8. Use a production-ready server such as Gunicorn behind Nginx.

Example Gunicorn command:

```bash
gunicorn server.wsgi:application --bind 0.0.0.0:8000 --workers 3
```

### Option 2: Use a managed platform

- Deploy the backend to services like Railway, Render, or Heroku.
- Configure environment variables securely on the platform.
- Use a managed PostgreSQL add-on for production storage.

---

## Frontend Deployment

### Option 1: Deploy to Vercel or Netlify

- Build the app locally or in the platform pipeline.
- Set `REACT_APP_API_URL` to the production API URL.
- Deploy the `frontend` directory.

Build command:

```bash
npm run build
```

### Option 2: Serve with Nginx

- Build the React app.
- Use Nginx to serve static files.
- Proxy API requests to the backend.

---

## Domain & SSL

- Use HTTPS for all traffic.
- Configure SSL certificates with Let’s Encrypt or the hosting provider.
- Redirect HTTP to HTTPS.

---

## Monitoring & Maintenance

- Monitor backend logs and performance.
- Enable database backups.
- Update dependencies regularly.
- Review security settings after each deployment.

---

## Notes

This guide is tailored for the existing React frontend and Django backend stack. Confirm that deployed environment variables match the values used in `backend/server/settings.py` and `frontend/src/services/api.js`.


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
