# Fanchat

Fanchat is a creator-economy platform that lets creators monetise direct access to their fans through paid chat, audio/video calls, live streaming, gifting, subscriptions, and exclusive content, settled through an internal coin wallet.

This repository contains the **core backend** (Django) and the **admin frontend** (React) that together power the platform.

---

## Table of Contents

- [Tech Stack & Architecture](#tech-stack--architecture)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [How to Run the Project](#how-to-run-the-project)
  - [1. Backend (Django)](#1-backend-django)
  - [2. Frontend (React + Vite)](#2-frontend-react--vite)
- [Platform Repositories](#platform-repositories)
- [Key Features & Phased Delivery](#key-features--phased-delivery)

---

## Tech Stack & Architecture

Fanchat leverages a hybrid architecture to ensure performance, scalability, and security:

| Layer | Technology |
|---|---|
| **Core Backend** | Python / Django & Django REST Framework (DRF) |
| **Admin Frontend** | React 19, Vite 8, TailwindCSS v4, React Router v7 |
| **Real-Time / WebSockets** | Go (Golang) – dedicated WebSocket service |
| **Database** | PostgreSQL |
| **Caching & Pub/Sub** | Redis |
| **Async Tasks** | Celery & Redis |
| **Media Storage & CDN** | AWS S3 + CloudFront |
| **Authentication** | JWT with role-based access control (Creator / Fan / Admin) |
| **Push Notifications** | Firebase Cloud Messaging (FCM) |
| **Audio/Video & Live Streaming** | ZegoCloud |
| **Search** | PostgreSQL Full-Text Search (MVP) → Typesense/OpenSearch (V2) |
| **Infrastructure** | AWS (ECS/Fargate + ALB + Auto-scaling) |
| **Observability** | Sentry + AWS CloudWatch |

### AI & Moderation Service
A dedicated AI component handles text abuse/spam classification, NSFW image detection, content recommendations, and trend modeling. This is exposed as an internal API consumed by the Django and Go services.

---

## Project Structure

```
fanchat/
├── backend/                # Django backend (API, admin, workers)
│   ├── apps/               # Django apps (users, wallet, chat, etc.)
│   ├── fanchat/            # Django project settings
│   ├── manage.py
│   ├── requirements.txt
│   ├── pyproject.toml
│   └── .env                # Environment variables (not committed)
│
├── frontend/               # React admin dashboard
│   ├── src/
│   │   ├── api/            # Axios API client & service modules
│   │   ├── assets/         # Static assets (images, icons)
│   │   ├── pages/          # Page components (Login, Dashboard)
│   │   ├── App.jsx         # Root component with routing
│   │   ├── main.jsx        # Application entry point
│   │   └── index.css       # Global styles (TailwindCSS)
│   ├── public/             # Public static files
│   ├── index.html          # HTML entry point
│   ├── package.json
│   └── vite.config.js      # Vite + React + TailwindCSS config
│
├── README.md               # ← You are here
└── .gitignore
```

---

## Prerequisites

Before running the project, make sure you have the following installed:

| Tool | Version | Purpose |
|---|---|---|
| **Python** | 3.12+ | Backend runtime |
| **Node.js** | 18+ (LTS recommended) | Frontend runtime |
| **npm** | 9+ (comes with Node.js) | Frontend package manager |
| **PostgreSQL** | 14+ | Database |
| **Redis** | 6+ | Caching, Celery broker, pub/sub |
| **uv** *(optional)* | Latest | Fast Python package manager |

---

## How to Run the Project

### 1. Backend (Django)

```bash
# Clone the repository
git clone https://github.com/tusharNova/fanchat.git
cd fanchat/backend
```

#### a) Create & activate a virtual environment

Using **uv** (recommended):
```bash
uv venv
# Windows:
.venv\Scripts\activate
# Mac/Linux:
source .venv/bin/activate
```

Or using standard **venv**:
```bash
python -m venv .venv
# Windows:
.venv\Scripts\activate
# Mac/Linux:
source .venv/bin/activate
```

#### b) Install dependencies

```bash
# With uv (fast):
uv sync

# Or with pip:
pip install -r requirements.txt
```

#### c) Configure environment variables

Create a `.env` file in the `backend/` directory:

```env
# Database Configuration (PostgreSQL)
DB_NAME=fanchat
DB_USER=postgres
DB_PASSWORD=password
DB_HOST=localhost
DB_PORT=5432

# Django
SECRET_KEY=your-local-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Add other required keys (Redis, AWS, Firebase, etc.)
```

#### d) Apply database migrations

Ensure PostgreSQL is running and the database exists, then:

```bash
python manage.py makemigrations
python manage.py migrate
```

#### e) Create a superuser (admin)

```bash
python manage.py createsuperuser
```

#### f) Run the backend dev server

```bash
python manage.py runserver
```

The API will be available at **http://localhost:8000**.

#### g) Start Celery workers (async tasks)

In separate terminals:

```bash
celery -A fanchat worker -l info
celery -A fanchat beat -l info
```

---

### 2. Frontend (React + Vite)

The frontend is a **React 19** single-page application built with **Vite 8** and **TailwindCSS v4**. It provides the admin dashboard with login and management views.

#### a) Navigate to the frontend directory

```bash
cd fanchat/frontend
```

#### b) Install dependencies

```bash
npm install
```

#### c) Run the frontend dev server

```bash
npm run dev
```

Vite will start the development server with Hot Module Replacement (HMR).  
By default, the app will be available at **http://localhost:5173**.

#### d) Build for production (optional)

```bash
npm run build
```

The production-ready bundle will be output to the `dist/` directory.

#### e) Preview the production build

```bash
npm run preview
```

#### f) Lint the codebase

```bash
npm run lint
```

> **Note:** Make sure the backend server is running at `http://localhost:8000` before using the frontend, as it calls the Django REST API for authentication and data.

---

### Running Both Together (Quick Start)

For the full local development experience, open **two terminals**:

| Terminal | Directory | Command |
|---|---|---|
| **Terminal 1** – Backend | `fanchat/backend` | `python manage.py runserver` |
| **Terminal 2** – Frontend | `fanchat/frontend` | `npm run dev` |

Then open **http://localhost:5173** in your browser.

---

## Platform Repositories

The project is split across several repositories to maintain clear boundaries:

- `fanchat-backend`: Core Django API, admin, and worker tasks.
- `fanchat-realtime`: Go WebSocket service for real-time chat and presence.
- `fanchat-mobile`: Primary client application built with Flutter.
- `fanchat-web`: Next.js web portal (SEO public pages, dashboards).
- `fanchat-infra`: Infrastructure as Code (IaC) and deployment configurations.

---

## Key Features & Phased Delivery

The platform is built iteratively across multiple phases:

- **Phase 1 (MVP):** Authentication, profiles, coin wallet & payments (top-ups), real-time paid 1:1 chat, creator earnings & withdrawals, creator discovery, basic KYC, notifications, and AI text moderation.
- **Phase 2 (V1):** 1:1 Audio/video calls, content feeds (stories/reels/posts/exclusive content), subscription tiers, virtual gifting, NSFW image moderation, and the Next.js public web portal.
- **Phase 3 (V2):** Live streaming, live gifting, leaderboards, analytics dashboards, personalized AI recommendations, referral programs, and multi-language support.

---

*For local real-time chat testing, you will also need to spin up the `fanchat-realtime` Go service and ensure Redis is running to bridge the communication.*

