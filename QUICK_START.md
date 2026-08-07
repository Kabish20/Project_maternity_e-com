# QUICK START GUIDE ⚡

Get SHARA WEAR running in minutes with the React frontend and Django backend.

## Prerequisites

- Python 3.11+
- Node.js 18+
- PostgreSQL 14+

---

## 1️⃣ BACKEND SETUP

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate    # Windows
pip install -r requirements.txt
copy .env.example .env
```

Update `backend/.env` with your PostgreSQL settings and secret key.

### Migrate database

```bash
python manage.py makemigrations
python manage.py migrate
```

### Create an admin user

```bash
python manage.py createsuperuser
```

### Start the backend

```bash
python manage.py runserver
```

The backend API will be available at `http://127.0.0.1:8000/api/`.

---

## 2️⃣ FRONTEND SETUP

```bash
cd frontend
npm install
npm start
```

The React app runs at `http://localhost:3000`.

---

## 3️⃣ VERIFY THE APP

### Register and login
- Open the app at `http://localhost:3000`
- Register a new account
- Login and browse available products

### Check backend APIs
- `GET http://127.0.0.1:8000/api/products/`
- `GET http://127.0.0.1:8000/api/categories/`
- `GET http://127.0.0.1:8000/api/reviews/`

### Token endpoints
- `POST http://127.0.0.1:8000/api/auth/jwt/token/`
- `POST http://127.0.0.1:8000/api/auth/jwt/token/refresh/`

---

## Useful commands

### Backend
```bash
python manage.py runserver
python manage.py test
```

### Frontend
```bash
npm start
npm run build
```

---

## Notes

- Keep all secrets in `.env` files.
- Do not commit `.env` or local Python environments.
- This codebase uses Django REST Framework for the API and React for the frontend.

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
