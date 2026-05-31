Django backend for Maternity Ecommerce

Quick start:

1. Create a virtualenv and install requirements:

```bash
python -m venv .venv
.venv\Scripts\activate    # Windows
pip install -r requirements.txt
```

2. Set environment variables (example `.env`):

```
POSTGRES_DB=maternity_db
POSTGRES_USER=postgres
POSTGRES_PASSWORD=secret
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
DJANGO_SECRET_KEY=change-me
DJANGO_DEBUG=True
```

3. Run migrations and start server:

```bash
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Notes:
- Endpoints are under `/api/`.
- JWT auth endpoints: `/api/auth/jwt/token/` and `/api/auth/jwt/token/refresh/`.
