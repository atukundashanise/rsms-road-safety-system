# 🛡️ Road Safety Management System (RSMS)

A full-featured, modern road safety management platform for Uganda built with **React + Django + PostgreSQL**.

## Tech Stack
| Layer       | Technology                                          |
|-------------|-----------------------------------------------------|
| Frontend    | React 18, Redux Toolkit, React Router, Recharts     |
| Backend     | Django 4.2, Django REST Framework, SimpleJWT        |
| Database    | PostgreSQL 15                                       |
| Auth        | JWT (Access + Refresh tokens with blacklisting)     |
| Maps        | Leaflet / OpenStreetMap                             |
| Charts      | Recharts                                            |
| Deployment  | Docker, Docker Compose, Nginx, Gunicorn             |
| API Docs    | Swagger / OpenAPI (drf-yasg)                        |

## Quick Start
```bash
docker-compose up --build
```
Then open http://localhost:3000 and login with `admin@rsms.ug` / `Admin@1234`

## Features
- ✅ JWT Authentication + Role-based access (6 roles)
- ✅ Accident reporting and management workflow
- ✅ Traffic violation issuing and fine tracking
- ✅ Driver registration with license expiry alerts
- ✅ Vehicle registration and insurance tracking
- ✅ Road hazard reporting with community voting
- ✅ Emergency response dispatch and tracking
- ✅ Fine payment management
- ✅ Safety campaign management
- ✅ Reports & analytics with charts + CSV export
- ✅ Audit trail for all actions
- ✅ Swagger API documentation
- ✅ Docker deployment ready

## Project Structure
```
rsms/
├── backend/          Django backend
│   ├── apps/         All Django apps
│   ├── config/       Settings, URLs, WSGI
│   └── Dockerfile
├── frontend/         React frontend
│   ├── src/
│   │   ├── pages/    All page components
│   │   ├── components/ Shared UI components
│   │   ├── redux/    State management
│   │   └── services/ API client
│   └── Dockerfile
├── nginx/            Nginx configuration
├── docs/             Documentation
└── docker-compose.yml
```

## API Documentation
Visit http://localhost:8000/api/docs for interactive Swagger docs.

## Docs
- [Installation Guide](docs/INSTALLATION.md)
- [User Manual](docs/USER_MANUAL.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [ERD & Database Design](docs/ERD.md)
