# Fanchat

Fanchat is a creator-economy platform that lets creators monetise direct access to their fans through paid chat, audio/video calls, live streaming, gifting, subscriptions, and exclusive content, settled through an internal coin wallet.

This repository primarily details the core backend and the hybrid architecture that drives the platform.

## Tech Stack & Architecture

Fanchat leverages a hybrid architecture to ensure performance, scalability, and security:

- **Core Backend Framework:** Python/Django & Django REST Framework (DRF)
  - Owns business logic, relational data, the coin wallet & ledger (immutable double-entry pattern), payments, subscriptions, content metadata, and the Django Admin panel. It is the core source of truth.
- **Real-Time / WebSockets:** Go (Golang)
  - A dedicated Go WebSocket service handles high-concurrency real-time connections, presence management, JWT handshakes, and low-latency message fan-out via Redis pub/sub.
- **Database:** PostgreSQL
- **Caching & Pub/Sub:** Redis
- **Asynchronous Tasks:** Celery & Redis
  - Handles async jobs such as payout processing, push notifications, API calls to moderation services, analytics aggregation, and the KYC pipeline.
- **Media Storage & CDN:** AWS S3 + CloudFront
- **Authentication:** JWT (JSON Web Tokens) with role-based access control (Creator/Fan/Admin).
- **Push Notifications:** Firebase Cloud Messaging (FCM)
- **Audio/Video & Live Streaming:** ZegoCloud
- **Search:** PostgreSQL Full-Text Search (MVP) transitioning to Typesense/OpenSearch (V2).
- **Infrastructure & Hosting:** AWS (ECS/Fargate containers + Load Balancer + Auto-scaling).
- **Observability:** Sentry for error tracking and AWS CloudWatch.

### AI & Moderation Service
A dedicated AI component handles text abuse/spam classification, NSFW image detection, content recommendations, and trend modeling. This is exposed as an internal API consumed by the Django and Go services.

## Platform Repositories

The project is split across several repositories to maintain clear boundaries:

- `fanchat-backend`: Core Django API, admin, and worker tasks.
- `fanchat-realtime`: Go WebSocket service for real-time chat and presence.
- `fanchat-mobile`: Primary client application built with Flutter.
- `fanchat-web`: Next.js web portal (SEO public pages, dashboards).
- `fanchat-infra`: Infrastructure as Code (IaC) and deployment configurations.

## Key Features & Phased Delivery

The platform is built iteratively across multiple phases:

- **Phase 1 (MVP):** Authentication, profiles, coin wallet & payments (top-ups), real-time paid 1:1 chat, creator earnings & withdrawals, creator discovery, basic KYC, notifications, and AI text moderation.
- **Phase 2 (V1):** 1:1 Audio/video calls, content feeds (stories/reels/posts/exclusive content), subscription tiers, virtual gifting, NSFW image moderation, and the Next.js public web portal.
- **Phase 3 (V2):** Live streaming, live gifting, leaderboards, analytics dashboards, personalized AI recommendations, referral programs, and multi-language support.

## Setup & Local Development (Backend)

The following steps are for setting up the core Django backend (`fanchat/backend`).

1. **Clone the repository**
   ```bash
   git clone https://github.com/tusharNova/fanchat.git
   cd fanchat/backend
   ```

2. **Create and activate a virtual environment (using `uv` or `venv`):**
   ```bash
   uv venv
   # On Windows:
   .venv\Scripts\activate
   # On Mac/Linux:
   source .venv/bin/activate
   ```

3. **Install dependencies:**
   Since this project uses `uv`, you can install dependencies quickly:
   ```bash
   uv sync
   ```
   *(Alternatively, run `pip install -r requirements.txt` if using pip).*

4. **Environment Variables (.env File):**
   Create a `.env` file in the `backend/` directory and configure your PostgreSQL database connection along with other secrets:
   ```env
   # Database Configuration (PostgreSQL)
   DB_NAME=fanchat
   DB_USER=postgres
   DB_PASSWORD=password
   DB_HOST=localhost
   DB_PORT=5432

   # Add other required keys (Redis, AWS, Firebase, etc.)
   SECRET_KEY=your-local-secret-key
   DEBUG=True
   ALLOWED_HOSTS=localhost,127.0.0.1
   ```

5. **Apply Database Migrations:**
   Ensure your local PostgreSQL server is running and the database specified in `DB_NAME` exists, then run:
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

6. **Create a Superuser (Admin):**
   ```bash
   python manage.py createsuperuser
   ```

7. **Run the Development Server:**
   ```bash
   python manage.py runserver
   ```

8. **Start Celery Worker & Beat (Async Tasks):**
   ```bash
   celery -A fanchat worker -l info
   celery -A fanchat beat -l info
   ```

*Note: For local real-time chat testing, you will also need to spin up the `fanchat-realtime` Go service and ensure Redis is running to bridge the communication.*

