# SHARA WEAR — Maternity Ecommerce 🤰✨

A polished maternity ecommerce experience with a React storefront and a Django REST backend.

## Overview

This project combines:
- **React** frontend with Tailwind CSS and animations
- **Django REST Framework** backend
- **PostgreSQL** database for structured ecommerce data
- **JWT authentication** for secure user sessions

The app is designed for maternity shoppers to browse curated products, manage a cart, place orders, and save favorites.

## Project Architecture

- `frontend/` — React application
- `backend/` — Django API application
- `backend/api/` — Django app containing models, serializers, views, and API routes
- `frontend/src/services/api.js` — shared Axios API client with JWT support

## Key Features

- Responsive product catalog and category browsing
- User registration and login with JWT
- Order creation and history support
- Reviews and wishlist support
- Modern UI with motion and Tailwind styling

## Getting Started

### Prerequisites
- Python 3.11+ installed
- Node.js 18+ installed
- PostgreSQL installed and configured

### Backend Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate    # Windows
pip install -r requirements.txt
copy .env.example .env
```

Update `backend/.env` with your database credentials and secret key.

Apply migrations and create a superuser:

```bash
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
```

Start the backend server:

```bash
python manage.py runserver
```

Backend API is available at `http://127.0.0.1:8000/api/`

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs at `http://localhost:3000`.

## Environment Variables

Backend environment variables are defined in `backend/.env.example`:

```env
POSTGRES_DB=maternity_db
POSTGRES_USER=postgres
POSTGRES_PASSWORD=secure_password
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
DJANGO_SECRET_KEY=replace-with-secure-key
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1
```

Frontend environment variables are defined in `frontend/.env.example`.

## API Endpoints

### Authentication
- `POST /api/auth/jwt/token/` — obtain access and refresh tokens
- `POST /api/auth/jwt/token/refresh/` — refresh access token
- `POST /api/users/register/` — register a new user

### Catalog
- `GET /api/products/` — list products
- `GET /api/categories/` — list categories
- `GET /api/reviews/` — list reviews

### Orders & Wishlist
- `GET /api/orders/` — list orders for authenticated user
- `GET /api/wishlist/` — wishlist data for authenticated user

## Recommended Workflow

- Use the backend API to seed products and categories
- Keep frontend and backend running in separate terminals
- Store secrets in `.env` files and never commit them

## Project Health Improvements

- Added a root `.gitignore` to exclude environment files and Python/Node build artifacts
- Added `backend/.env.example` to document required Django environment settings
- Aligned documentation with the actual Django/PostgreSQL backend

## Notes

The current codebase is a hybrid project where the frontend is built with React and the backend is implemented with Django REST Framework. The docs have been updated to reflect the real architecture so the project is easier to onboard and maintain.

## 📸 Screenshots

### Home Page
- Hero section with "New Arrivals"
- Featured products grid
- Newsletter subscription

### Shop Page
- Category filtering
- Product grid with animations
- Hover effects

### Product Detail
- Large product image
- Add to cart functionality
- Quantity selector

### Cart & Checkout
- Cart summary
- Shipping information form
- Order placement

## 🤝 Contributing

This is a personal project for SHARA WEAR maternity ecommerce. For major changes, please open an issue first.

## 📄 License

MIT License - feel free to use this project for learning purposes.

## 👤 Author

**SHARA WEAR Team**
- Website: Coming Soon
- Email: hello@sharawear.com

---

**Built with ❤️ for mothers everywhere** 🤰✨
