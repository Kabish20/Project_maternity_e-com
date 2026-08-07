# Backend README — SHARA WEAR

This repository contains the Django API backend for the SHARA WEAR maternity ecommerce app.

## Setup

### 1. Create a Python virtual environment

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate    # Windows
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure environment variables

Copy the example env file and update the values:

```bash
copy .env.example .env
```

Required variables:

```env
POSTGRES_DB=maternity_db
POSTGRES_USER=postgres
POSTGRES_PASSWORD=secure_password
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
DJANGO_SECRET_KEY=replace-with-a-secure-key
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1
```

### 4. Apply database migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Create a superuser

```bash
python manage.py createsuperuser
```

### 6. Run the backend

```bash
python manage.py runserver
```

The backend API is now available at `http://127.0.0.1:8000/api/`.

## API Endpoints

### Authentication
- `POST /api/auth/jwt/token/` — obtain access and refresh tokens
- `POST /api/auth/jwt/token/refresh/` — refresh the access token

### Main resources
- `GET /api/products/`
- `GET /api/categories/`
- `GET /api/reviews/`
- `GET /api/orders/`
- `GET /api/wishlist/`
- `GET /api/blogposts/`
- `POST /api/users/register/` — register new users

## Notes

- Backend code is implemented with Django REST Framework.
- The `backend/api/` app contains models, serializers, views, and routes.
- Keep local secrets in `backend/.env` only.
