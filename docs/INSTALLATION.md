# Road Safety Management System — Installation Guide

## Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL 15+
- Docker & Docker Compose (for containerized setup)

---

## Option A: Docker Compose (Recommended)

### 1. Clone / Extract the project
```bash
unzip rsms.zip
cd rsms
```

### 2. Start all services
```bash
docker-compose up --build
```

### 3. Access the system
| Service    | URL                          |
|------------|------------------------------|
| Frontend   | http://localhost:3000        |
| Backend API| http://localhost:8000/api/v1 |
| API Docs   | http://localhost:8000/api/docs |
| Admin      | http://localhost:8000/admin  |

### Default Login Credentials
| Role    | Email              | Password    |
|---------|--------------------|-------------|
| Admin   | admin@rsms.ug      | Admin@1234  |
| Police  | police@rsms.ug     | Police@1234 |
| Driver  | driver@rsms.ug     | Driver@1234 |

---

## Option B: Manual Setup

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate          # Linux/Mac
venv\Scripts\activate             # Windows

# Install dependencies
pip install -r requirements.txt

# Create PostgreSQL database
psql -U postgres -c "CREATE DATABASE rsms_db;"
psql -U postgres -c "CREATE USER rsms_user WITH PASSWORD 'rsms_password';"
psql -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE rsms_db TO rsms_user;"

# Configure environment
cp .env.example .env
# Edit .env with your settings

# Run migrations
python manage.py migrate

# Load seed data
python manage.py shell < seed_data.py

# Start development server
python manage.py runserver
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install --legacy-peer-deps

# Configure API URL
echo "REACT_APP_API_URL=http://localhost:8000/api/v1" > .env.local

# Start development server
npm start
```

---

## Environment Variables

### Backend (.env)
| Variable            | Description              | Default               |
|---------------------|--------------------------|-----------------------|
| SECRET_KEY          | Django secret key        | (required in prod)    |
| DEBUG               | Debug mode               | True                  |
| DB_NAME             | PostgreSQL database name | rsms_db               |
| DB_USER             | PostgreSQL username      | rsms_user             |
| DB_PASSWORD         | PostgreSQL password      | rsms_password         |
| DB_HOST             | PostgreSQL host          | localhost             |
| EMAIL_HOST_USER     | SMTP email address       | (optional)            |
| EMAIL_HOST_PASSWORD | SMTP email password      | (optional)            |

### Frontend (.env.local)
| Variable              | Description      | Default                        |
|-----------------------|------------------|--------------------------------|
| REACT_APP_API_URL     | Backend API URL  | http://localhost:8000/api/v1   |

---

## Production Deployment Checklist
- [ ] Set `DEBUG=False` in backend .env
- [ ] Generate new `SECRET_KEY`
- [ ] Configure PostgreSQL with strong passwords
- [ ] Set up SSL/TLS certificates
- [ ] Configure email (SMTP)
- [ ] Set `ALLOWED_HOSTS` to your domain
- [ ] Configure `CORS_ALLOWED_ORIGINS` to your frontend domain
- [ ] Run `python manage.py collectstatic`
- [ ] Use Gunicorn + Nginx in production
