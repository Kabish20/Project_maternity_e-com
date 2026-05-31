# QUICK START GUIDE ⚡

Get SHARA WEAR running in 10 minutes!

---

## Prerequisites

- Node.js 16+ ([Download](https://nodejs.org/))
- MongoDB ([Free Atlas](https://www.mongodb.com/cloud/atlas))
- Stripe Account ([Sign Up](https://stripe.com))
- Cloudinary Account ([Sign Up](https://cloudinary.com)) - Optional

---

## 1️⃣ BACKEND SETUP (5 minutes)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

**Edit `backend/.env`:**
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/maternity-ecommerce
JWT_SECRET=generate-a-random-string-here-at-least-32-chars
STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_test_your_webhook_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CORS_ORIGIN=http://localhost:3000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
SMTP_FROM_EMAIL=noreply@sharawear.com
```

**Start Backend:**
```bash
npm run dev
# Server runs on http://localhost:5000
```

---

## 2️⃣ FRONTEND SETUP (3 minutes)

```bash
# Open new terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

**Edit `frontend/.env`:**
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key
```

**Start Frontend:**
```bash
npm start
# App opens at http://localhost:3000
```

---

## 3️⃣ TEST THE APPLICATION (2 minutes)

### Create Account
1. Click Register
2. Fill in details:
   - Name: Test User
   - Email: test@example.com
   - Password: Test@1234

### Browse Products
- Home → Browse products
- Click product for details
- Add to cart, add to wishlist

### Test Payment
1. Add items to cart
2. Go to checkout
3. Fill shipping address
4. Use Stripe test card:
   - Number: `4242 4242 4242 4242`
   - Expiry: Any future date
   - CVC: Any 3 digits
5. Click Pay

### Test Features
- ⭐ Leave a product review
- 💗 Save to wishlist
- 🤰 Try pregnancy calculator
- 📦 View order history

---

## 📚 KEY FEATURES TO TRY

### Payment Processing
```
POST http://localhost:5000/api/payments/create-intent
{
    "amount": 99.99,
    "orderId": "order_id_from_checkout"
}
```

### Reviews
```
POST http://localhost:5000/api/reviews/:productId
{
    "rating": 5,
    "comment": "Perfect for pregnancy!",
    "trimesterStage": "second"
}
```

### Wishlist
```
POST http://localhost:5000/api/wishlist/add/:productId
{
    "priority": "high"
}
```

### Pregnancy Calculator
Visit: `http://localhost:3000/categories` or add route to App.jsx

---

## 🛠️ USEFUL COMMANDS

### Backend
```bash
# Development
npm run dev

# Production build
npm start

# Run tests
npm test
```

### Frontend
```bash
# Development
npm start

# Production build
npm run build

# Run tests
npm test
```

---

## 📝 API ENDPOINTS

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### Products
- `GET /api/products` - List products
- `GET /api/products/:id` - Get product details

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details

### Payments
- `POST /api/payments/create-intent` - Create payment
- `POST /api/payments/confirm` - Confirm payment

### Reviews
- `GET /api/reviews/:productId` - Get reviews
- `POST /api/reviews/:productId` - Add review

### Wishlist
- `GET /api/wishlist` - Get wishlist
- `POST /api/wishlist/add/:productId` - Add item

---

## 🐛 TROUBLESHOOTING

### **Port Already in Use**
```bash
# Find process using port
lsof -i :5000  # For backend
lsof -i :3000  # For frontend

# Kill process
kill -9 <PID>
```

### **MongoDB Connection Error**
- Check MongoDB URI in .env
- Verify IP whitelist in MongoDB Atlas
- Ensure network connectivity

### **Stripe Payment Fails**
- Use test card: 4242 4242 4242 4242
- Check Stripe keys in .env
- Verify webhook secret

### **CORS Errors**
- Check CORS_ORIGIN in backend .env
- Ensure frontend URL matches
- Restart backend after changes

### **Dependencies Issue**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📖 FULL DOCUMENTATION

- **Full Setup**: See `IMPLEMENTATION_GUIDE.md`
- **Deployment**: See `DEPLOYMENT.md`
- **Security**: See `SECURITY.md`
- **Analysis**: See `PROJECT_ANALYSIS.md`

---

## 🔗 USEFUL LINKS

- [Stripe Test Cards](https://stripe.com/docs/testing)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Express Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Framer Motion](https://www.framer.com/motion/)

---

## ✨ NEXT STEPS

1. **Explore Components**: Check `/src/components` and `/src/pages`
2. **Review API**: Check backend routes in `/routes`
3. **Customize Brand**: Update colors in `tailwind.config.js`
4. **Add Products**: Use admin endpoints to create products
5. **Deploy**: Follow `DEPLOYMENT.md` for production

---

## 🎉 SUCCESS!

Your SHARA WEAR platform is running! 

**What to do next:**
- Explore the admin features
- Customize the UI to your brand
- Add real products
- Configure email notifications
- Test full payment flow
- Deploy to production

---

**Happy coding! 🚀**

Need help? Check the documentation files or test the API endpoints in Postman.
