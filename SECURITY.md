# SHARA WEAR - Security Guidelines 🔒

Comprehensive security documentation for SHARA WEAR ecommerce platform.

---

## TABLE OF CONTENTS

1. [Security Overview](#security-overview)
2. [Authentication & Authorization](#authentication--authorization)
3. [Payment Security](#payment-security)
4. [Data Protection](#data-protection)
5. [API Security](#api-security)
6. [Frontend Security](#frontend-security)
7. [Infrastructure Security](#infrastructure-security)
8. [Incident Response](#incident-response)
9. [Compliance](#compliance)

---

## SECURITY OVERVIEW

### Security Principles

1. **Principle of Least Privilege** - Users/services get minimum required access
2. **Defense in Depth** - Multiple layers of security controls
3. **Secure by Default** - Security features enabled by default
4. **Fail Securely** - Errors don't expose sensitive information
5. **Regular Updates** - Keep all dependencies current

### Security Stack

- **Framework Security**: Express.js middleware (Helmet, CORS, rate limiting)
- **Encryption**: bcryptjs for passwords, TLS/SSL for transit
- **Token Security**: JWT with strong secrets and expiration
- **Payment**: PCI-DSS compliant Stripe integration
- **Database**: MongoDB encryption at rest and in transit

---

## AUTHENTICATION & AUTHORIZATION

### Password Requirements

```javascript
// Enforced requirements:
// - Minimum 8 characters
// - At least 1 uppercase letter
// - At least 1 lowercase letter
// - At least 1 number
// - At least 1 special character (!@#$%^&*)

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

if (!passwordRegex.test(password)) {
    throw new Error('Password does not meet requirements');
}
```

### JWT Token Security

```javascript
// Backend: server.js
// Token configuration
const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { 
        expiresIn: '7d',  // Short expiration
        algorithm: 'HS256'
    }
);

// Token refresh strategy
// - Issue short-lived access tokens (1 hour)
// - Use refresh tokens for longer sessions (7 days)
// - Refresh tokens stored in httpOnly cookies
```

### Session Management

```javascript
// Implement logout properly
router.post('/logout', protect, (req, res) => {
    // Client should clear token from localStorage
    // Backend can maintain blacklist in Redis
    // Example:
    redis.setex(`token_blacklist:${token}`, 3600, 'true');
});
```

### Role-Based Access Control (RBAC)

```javascript
// Middleware for role-based access
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!rolesArray.includes(req.user.role)) {
            return res.status(403).json({
                error: 'Access Denied'
            });
        }
        next();
    };
};

// Usage:
router.delete('/products/:id', protect, authorize('admin'), deleteProduct);
```

---

## PAYMENT SECURITY

### PCI Compliance

**DO:**
- ✅ Use Stripe's hosted payment form
- ✅ Send sensitive data only to Stripe API
- ✅ Store only Stripe tokens in database
- ✅ Use HTTPS for all payment pages
- ✅ Validate amounts server-side

**DON'T:**
- ❌ Never store card numbers in database
- ❌ Never send card data through your server
- ❌ Never log sensitive payment data
- ❌ Never transmit data unencrypted

### Stripe Integration Security

```javascript
// Backend: paymentController.js

import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Always validate amount server-side
export const createPaymentIntent = asyncHandler(async (req, res) => {
    const { amount, orderId } = req.body;

    // Validate amount against order total
    const order = await Order.findById(orderId);
    if (order.totalPrice * 100 !== amount) {
        throw new Error('Amount mismatch');
    }

    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount),
        currency: 'usd',
        metadata: {
            userId: req.user._id.toString(),
            orderId: orderId.toString()
        }
    });

    res.json({ clientSecret: paymentIntent.client_secret });
});

// Verify webhook signature
export const stripeWebhook = asyncHandler(async (req, res) => {
    const sig = req.headers['stripe-signature'];
    
    let event;
    try {
        event = stripe.webhooks.constructEvent(
            req.body,
            sig,
            process.env.STRIPE_WEBHOOK_SECRET
        );
    } catch (err) {
        res.status(400).send('Webhook signature verification failed');
        return;
    }

    // Process event...
});
```

### Transaction Logging

```javascript
// Log payment transactions for audit
const logTransaction = async (transaction) => {
    await AuditLog.create({
        type: 'PAYMENT',
        userId: transaction.user,
        amount: transaction.amount,
        status: transaction.status,
        timestamp: new Date(),
        // Do NOT log card numbers or sensitive data
    });
};
```

---

## DATA PROTECTION

### Sensitive Data Security

```javascript
// DO: Use environment variables
process.env.JWT_SECRET
process.env.STRIPE_SECRET_KEY
process.env.DATABASE_PASSWORD

// DON'T: Hard-code secrets
const secret = "my-secret-key"; // ❌ WRONG!
```

### Database Encryption

```javascript
// Enable encryption at rest in MongoDB Atlas:
// - Go to Database > More > Encryption At Rest
// - Enable Encryption at Rest
// - Store keys in AWS KMS

// Encrypt sensitive fields in application
import crypto from 'crypto';

const encryptSensitiveData = (data) => {
    const cipher = crypto.createCipheriv(
        'aes-256-cbc',
        Buffer.from(process.env.ENCRYPTION_KEY),
        Buffer.from(process.env.ENCRYPTION_IV)
    );
    
    let encrypted = cipher.update(data);
    encrypted = Buffer.concat([encrypted, cipher.final()]);
    return encrypted.toString('hex');
};
```

### GDPR Compliance for Data Protection

```javascript
// Right to be forgotten
router.delete('/users/:id', protect, authorize('user'), async (req, res) => {
    // Only allow users to delete their own data
    if (req.user._id.toString() !== req.params.id) {
        throw new Error('Unauthorized');
    }

    // Anonymize rather than delete for order history
    await User.findByIdAndUpdate(req.params.id, {
        name: 'Deleted User',
        email: `deleted_${Date.now()}@deleted.local`,
        password: null,
        personalData: null
    });

    res.json({ message: 'User data deleted' });
});

// Data portability
router.get('/users/:id/export', protect, async (req, res) => {
    if (req.user._id.toString() !== req.params.id) {
        throw new Error('Unauthorized');
    }

    const userData = await User.findById(req.params.id);
    const orders = await Order.find({ user: req.params.id });

    res.json({
        user: userData,
        orders: orders
    });
});
```

---

## API SECURITY

### Rate Limiting

```javascript
// middleware/rateLimiter.js
import rateLimit from 'express-rate-limit';

// General API limit
export const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests, please try again later'
});

// Strict limit for auth endpoints
export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5, // 5 requests per 15 minutes
    skipSuccessfulRequests: true, // Don't count successful requests
    message: 'Too many login attempts, please try again later'
});

// Payment limit
export const paymentLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 20, // 20 payment attempts per hour
});

// Usage in routes
router.post('/login', authLimiter, login);
router.post('/payments', paymentLimiter, createPayment);
app.use('/api/', limiter);
```

### Input Validation & Sanitization

```javascript
// middleware/validation.js
import Joi from 'joi';

export const validateRegister = (req, res, next) => {
    const schema = Joi.object({
        name: Joi.string().required().min(2).max(50),
        email: Joi.string().email().required(),
        password: Joi.string()
            .required()
            .min(8)
            .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/),
        phone: Joi.string().optional().pattern(/^\+?[0-9]{10,}$/)
    });

    const { error, value } = schema.validate(req.body, {
        stripUnknown: true, // Remove unknown fields
        convert: false // Don't convert types
    });

    if (error) {
        return res.status(400).json({ error: error.details });
    }

    req.validated = value;
    next();
};

// Usage
router.post('/register', validateRegister, registerUser);
```

### CORS Configuration

```javascript
// server.js
import cors from 'cors';

app.use(cors({
    origin: process.env.CORS_ORIGIN?.split(',') || 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 86400 // 24 hours
}));
```

### Security Headers with Helmet

```javascript
// server.js
import helmet from 'helmet';

app.use(helmet());

// Customization
app.use(helmet.contentSecurityPolicy({
    directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "cdn.stripe.com"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "https:", "res.cloudinary.com"],
        connectSrc: ["'self'", "api.stripe.com", "https://api.sharawear.com"],
        // ... other directives
    }
}));

// Additional security headers
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
});
```

### API Authentication

```javascript
// Routes requiring authentication must use protect middleware
import { protect } from '../middleware/auth';

router.get('/profile', protect, getProfile);
router.post('/orders', protect, createOrder);
router.put('/users/:id', protect, updateUser);
```

---

## FRONTEND SECURITY

### XSS Prevention

```jsx
// DO: Use textContent for plain text
<div>{userInput}</div>  // React escapes by default

// DON'T: Use innerHTML with user input
<div dangerouslySetInnerHTML={{ __html: userInput }} /> // ❌

// Safe HTML rendering
import DOMPurify from 'dompurify';

<div>
    {DOMPurify.sanitize(userInput, { ALLOWED_TAGS: ['b', 'i', 'em', 'strong'] })}
</div>
```

### CSRF Token Implementation

```jsx
// In frontend form
<form onSubmit={handleSubmit}>
    <input type="hidden" name="csrf" value={csrfToken} />
    {/* form fields */}
</form>

// In backend
import cookieParser from 'cookie-parser';
import csrf from 'csurf';

app.use(cookieParser());
const csrfProtection = csrf({ cookie: true });

app.get('/form', csrfProtection, (req, res) => {
    res.json({ csrfToken: req.csrfToken() });
});

app.post('/form', csrfProtection, (req, res) => {
    // CSRF token automatically validated
});
```

### Secure Token Storage

```javascript
// ✅ BEST: httpOnly cookies (Secure over HTTPS)
// Backend sets token in httpOnly cookie
res.cookie('token', jwtToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
});

// Frontend automatically includes in requests
// No XSS vulnerability possible

// ❌ AVOID: localStorage
// Vulnerable to XSS attacks
localStorage.setItem('token', token);
```

### Content Security Policy

```javascript
// Global CSP header
app.use((req, res, next) => {
    res.setHeader(
        'Content-Security-Policy',
        `default-src 'self'; ` +
        `script-src 'self' cdn.stripe.com; ` +
        `style-src 'self' 'unsafe-inline'; ` +
        `img-src 'self' data: https: res.cloudinary.com; ` +
        `font-src 'self'; ` +
        `connect-src 'self' api.stripe.com; ` +
        `frame-src 'self' stripe.com`
    );
    next();
});
```

---

## INFRASTRUCTURE SECURITY

### SSL/TLS Configuration

```bash
# Strong SSL configuration
# Use Mozilla SSL Configuration Generator:
# https://ssl-config.mozilla.org/

# Test SSL: https://www.ssllabs.com/ssltest/
```

### DDoS Protection

- Use Cloudflare DDoS protection
- Enable rate limiting
- Configure firewall rules
- Implement bot detection

### Firewall Rules

```bash
# UFW (Ubuntu Firewall)
sudo ufw enable
sudo ufw allow 22/tcp     # SSH
sudo ufw allow 80/tcp     # HTTP
sudo ufw allow 443/tcp    # HTTPS
sudo ufw deny from any to any port 5000  # Hide backend
```

### Secrets Management

```bash
# Use environment variables (Never in code)
export JWT_SECRET="generate-strong-random-string"
export STRIPE_SECRET_KEY="sk_live_..."

# Use AWS Secrets Manager for production
# Or HashiCorp Vault
```

---

## INCIDENT RESPONSE

### Security Incident Procedure

1. **Detection**: Monitor logs, alerts, user reports
2. **Assessment**: Determine severity and scope
3. **Containment**: Isolate affected systems
4. **Investigation**: Determine root cause
5. **Recovery**: Restore systems to normal
6. **Post-Incident**: Review and improve

### Security Breach Response

```javascript
// Immediate actions:
// 1. Disable affected accounts
// 2. Revoke all JWT tokens from device
// 3. Force password reset on next login
// 4. Notify user immediately

const handleBreach = async (userId) => {
    // 1. Mark user's sessions as compromised
    await redis.setex(`breach:${userId}`, 86400, 'true');
    
    // 2. Invalidate all tokens
    const keys = await redis.keys(`token:${userId}:*`);
    await Promise.all(keys.map(key => redis.del(key)));
    
    // 3. Send alert email
    await sendSecurityAlert(userId);
    
    // 4. Log incident
    await AuditLog.create({
        type: 'SECURITY_INCIDENT',
        userId,
        action: 'account_compromised',
        timestamp: new Date()
    });
};
```

---

## COMPLIANCE

### GDPR Compliance

- [ ] Privacy policy clearly displayed
- [ ] Explicit user consent for data collection
- [ ] Right to access personal data
- [ ] Right to be forgotten (data deletion)
- [ ] Right to data portability
- [ ] Breach notification within 72 hours
- [ ] Data Protection Impact Assessment (DPIA)

### PCI DSS Compliance

- [ ] Use Stripe for payment processing
- [ ] No sensitive card data stored
- [ ] PCI compliance annually verified
- [ ] Encryption in transit and at rest
- [ ] Regular security testing

### E-Commerce Best Practices

- [ ] Clear return/refund policy
- [ ] Secure checkout process
- [ ] Order confirmation emails
- [ ] SSL on all pages
- [ ] Privacy policy
- [ ] Terms of service
- [ ] Contact information

---

## SECURITY CHECKLIST

**Before Production Launch:**

- [ ] All dependencies updated
- [ ] No console.log with sensitive data
- [ ] Environment variables configured
- [ ] SSL/TLS certificate installed
- [ ] Rate limiting enabled
- [ ] Input validation on all endpoints
- [ ] CORS properly configured
- [ ] Helmet security headers active
- [ ] Password hashing implemented
- [ ] JWT secrets strong
- [ ] Database encryption enabled
- [ ] Backups automated
- [ ] Monitoring and alerting setup
- [ ] Security headers tested
- [ ] OWASP Top 10 reviewed
- [ ] Team security training completed

---

**Last Updated**: February 12, 2026  
**Version**: 1.0.0  
**Status**: Production Ready
