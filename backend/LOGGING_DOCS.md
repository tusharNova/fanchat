# Fanchat Backend — Logging Documentation

**Location:** `backend/logs/`  
**Config:** `backend/fanchat/settings.py` → `LOGGING` block  
**Logger calls:** `apps/user/views.py` · `apps/admin_auth/views.py`

---

## 📋 Table of Contents

1. [Overview](#1-overview)
2. [Log Files](#2-log-files)
3. [Log Format](#3-log-format)
4. [Log Levels](#4-log-levels)
5. [Loggers (Namespaces)](#5-loggers-namespaces)
6. [What Each View Logs](#6-what-each-view-logs)
7. [Sample Log Entries](#7-sample-log-entries)
8. [Log Rotation Policy](#8-log-rotation-policy)
9. [How to Add Logging to a New View](#9-how-to-add-logging-to-a-new-view)
10. [Viewing Logs](#10-viewing-logs)
11. [Production Notes](#11-production-notes)

---

## 1. Overview

The Fanchat backend uses Python's built-in `logging` module configured through Django's `LOGGING` setting. Logs are written simultaneously to the **console** (development) and **rotating log files** (all environments).

```
Every API request
       │
       ▼
   View method
       │
       ├── logger.info(...)   → console + file
       ├── logger.warning(...)→ console + file + errors.log
       └── logger.error(...)  → console + file + errors.log
```

---

## 2. Log Files

All log files live in the `backend/logs/` directory. This folder is **gitignored** — log files are never committed to the repository.

| File | Level Captured | Purpose | Max Size | Backups |
|---|---|---|---|---|
| `auth.log` | `DEBUG` and above | Every auth event: login, register, logout | 5 MB | 5 |
| `general.log` | `INFO` and above | General Django app activity | 5 MB | 5 |
| `api.log` | `INFO` and above | API-level activity (future use) | 5 MB | 5 |
| `errors.log` | `WARNING` and above | All warnings & errors across the project | 10 MB | 10 |

### File Path

```
backend/
└── logs/
    ├── auth.log          ← primary file for auth debugging
    ├── auth.log.1        ← rotated backup (created automatically)
    ├── general.log
    ├── api.log
    └── errors.log
```

> **Note:** Rotated backups are named `<filename>.1`, `<filename>.2`, etc. up to the `backupCount` limit.

---

## 3. Log Format

### File Format (`verbose`)
```
[{timestamp}] {level:<8} {logger_name} | {message}
```

**Example:**
```
[2026-06-24 17:21:17] INFO     apps.user | LOGIN success | user_id=1 | username=john_doe | role=user | ip=127.0.0.1
```

### Console Format (`simple`)
```
{level:<8} {logger_name} | {message}
```

**Example:**
```
INFO     apps.user | LOGIN success | user_id=1 | username=john_doe | role=user | ip=127.0.0.1
```

### Message Convention

All log messages follow a **structured key=value** pattern for easy grepping:

```
ACTION_NAME | key1=value1 | key2=value2 | ...
```

**Examples:**
```
LOGIN attempt  | login=john@example.com | ip=127.0.0.1
LOGIN success  | user_id=1 | username=john | role=user | ip=127.0.0.1
LOGIN failed   | login=john@example.com | ip=127.0.0.1 | errors={'non_field_errors': [...]}
```

---

## 4. Log Levels

| Level | Numeric | When to use |
|---|---|---|
| `DEBUG` | 10 | High-frequency, low-priority calls (e.g. `/me/` endpoint). Off in production files. |
| `INFO` | 20 | Normal successful operations — register, login, logout. |
| `WARNING` | 30 | Expected failures — wrong password, invalid token, validation errors. |
| `ERROR` | 40 | Unexpected failures — exceptions caught, third-party API errors. |
| `CRITICAL` | 50 | System-breaking failures — database down, config missing. |

---

## 5. Loggers (Namespaces)

Each Django app has its own logger. Use `logging.getLogger("<namespace>")` in your views.

| Logger Name | Handles | Writes To |
|---|---|---|
| `apps.user` | Mobile app auth views | console, `auth.log`, `errors.log` |
| `apps.admin_auth` | Admin panel auth views | console, `auth.log`, `errors.log` |
| `fanchat.api` | Shared API activity | console, `api.log`, `errors.log` |
| `django` | Core Django internals | console, `general.log` |
| `django.db.backends` | SQL queries | console only (WARNING by default) |
| `""` (root) | Anything not matched | console, `general.log`, `errors.log` |

> **Tip:** To see SQL queries during development, temporarily change `django.db.backends` level to `DEBUG` in `settings.py`.

---

## 6. What Each View Logs

### Mobile App — `apps.user`

#### `POST /api/v1/auth/register/user/`

| Event | Level | Fields Logged |
|---|---|---|
| Registration attempt | `INFO` | `ip`, all fields except `password` |
| Validation failure | `WARNING` | `ip`, `serializer.errors` |
| Registration success | `INFO` | `user_id`, `username`, `email`, `ip` |

#### `POST /api/v1/auth/register/creator/`

| Event | Level | Fields Logged |
|---|---|---|
| Registration attempt | `INFO` | `ip`, `username`, `email` |
| Validation failure | `WARNING` | `ip`, `serializer.errors` |
| Registration success | `INFO` | `user_id`, `username`, `email`, `instagram_id`, `youtube_channel_name`, `ip` |

#### `POST /api/v1/auth/login/`

| Event | Level | Fields Logged |
|---|---|---|
| Login attempt | `INFO` | `login` (email or username), `ip` |
| Validation failure | `WARNING` | `login`, `ip`, `serializer.errors` |
| Login success | `INFO` | `user_id`, `username`, `role`, `ip` |

#### `POST /api/v1/auth/login/google/`

| Event | Level | Fields Logged |
|---|---|---|
| Google login attempt | `INFO` | `ip` |
| Invalid token | `WARNING` | `ip`, `serializer.errors` |
| Login success | `INFO` | `user_id`, `email`, `is_new_user`, `ip` |

#### `POST /api/v1/auth/logout/`

| Event | Level | Fields Logged |
|---|---|---|
| Logout | `INFO` | `user_id`, `username`, `ip` |

#### `GET /api/v1/auth/me/`

| Event | Level | Fields Logged |
|---|---|---|
| Profile fetch | `DEBUG` | `user_id`, `username`, `ip` |

> Logged at `DEBUG` because `/me/` is called frequently. Use `DEBUG` level only for high-frequency, low-priority events.

---

### Admin Panel — `apps.admin_auth`

#### `POST /api/admin/auth/login/`

| Event | Level | Fields Logged |
|---|---|---|
| Admin login attempt | `INFO` | `username`, `ip` |
| Validation / role failure | `WARNING` | `username`, `ip`, `serializer.errors` |
| Admin login success | `INFO` | `user_id`, `username`, `role`, `ip` |

#### `POST /api/admin/auth/logout/`

| Event | Level | Fields Logged |
|---|---|---|
| Admin logout | `INFO` | `user_id`, `username`, `ip` |

#### `GET /api/admin/auth/me/`

| Event | Level | Fields Logged |
|---|---|---|
| Admin profile fetch | `DEBUG` | `user_id`, `username`, `ip` |

---

## 7. Sample Log Entries

### Successful User Registration
```
[2026-06-24 10:00:01] INFO     apps.user | USER REGISTER attempt | ip=192.168.1.1 | data={'username': 'john_doe', 'email': 'john@example.com', ...}
[2026-06-24 10:00:01] INFO     apps.user | USER REGISTER success | user_id=42 | username=john_doe | email=john@example.com | ip=192.168.1.1
```

### Failed Login (Wrong Password)
```
[2026-06-24 10:02:15] INFO     apps.user | LOGIN attempt | login=john@example.com | ip=192.168.1.1
[2026-06-24 10:02:15] WARNING  apps.user | LOGIN failed (validation) | login=john@example.com | ip=192.168.1.1 | errors={'non_field_errors': ['Invalid credentials. Please try again.']}
```

### Successful Creator Registration
```
[2026-06-24 10:05:30] INFO     apps.user | CREATOR REGISTER attempt | ip=10.0.0.5 | username=creator_sam | email=sam@example.com
[2026-06-24 10:05:30] INFO     apps.user | CREATOR REGISTER success | user_id=43 | username=creator_sam | email=sam@example.com | instagram=samk_official | youtube=Sam K Vlogs | ip=10.0.0.5
```

### Google Login — New User
```
[2026-06-24 10:07:00] INFO     apps.user | GOOGLE LOGIN attempt | ip=203.0.113.5
[2026-06-24 10:07:01] INFO     apps.user | GOOGLE LOGIN success | user_id=44 | email=jane@gmail.com | is_new_user=True | ip=203.0.113.5
```

### Admin Login — Role Rejected
```
[2026-06-24 10:10:00] INFO     apps.admin_auth | ADMIN LOGIN attempt | username=regular_user | ip=10.0.0.2
[2026-06-24 10:10:00] WARNING  apps.admin_auth | ADMIN LOGIN failed | username=regular_user | ip=10.0.0.2 | errors={'non_field_errors': ['You do not have admin access.']}
```

### Successful Admin Login
```
[2026-06-24 10:11:00] INFO     apps.admin_auth | ADMIN LOGIN attempt | username=admin_user | ip=10.0.0.1
[2026-06-24 10:11:00] INFO     apps.admin_auth | ADMIN LOGIN success | user_id=1 | username=admin_user | role=admin | ip=10.0.0.1
```

---

## 8. Log Rotation Policy

Rotation is handled by Python's `RotatingFileHandler`. When a file reaches its `maxBytes` limit, it is renamed and a fresh file is started.

```
Before rotation:           After rotation:
auth.log (5 MB full)  →   auth.log      (new, empty)
                           auth.log.1    (was auth.log)
                           auth.log.2    (was auth.log.1)
                           ...
                           auth.log.5    (oldest — deleted when .6 would be created)
```

| File | Max Size | Max Backups | Total Storage |
|---|---|---|---|
| `auth.log` | 5 MB | 5 | ~30 MB |
| `general.log` | 5 MB | 5 | ~30 MB |
| `api.log` | 5 MB | 5 | ~30 MB |
| `errors.log` | 10 MB | 10 | ~110 MB |

---

## 9. How to Add Logging to a New View

### Step 1 — Get the logger at the top of your views file

```python
import logging

logger = logging.getLogger("apps.your_app_name")
```

### Step 2 — Log inside your view methods

```python
class YourView(APIView):
    def post(self, request):
        ip = request.META.get("REMOTE_ADDR", "unknown")

        # Log the attempt
        logger.info("YOUR_ACTION attempt | key=%s | ip=%s", value, ip)

        # ... your logic ...

        if error:
            # Log the failure
            logger.warning("YOUR_ACTION failed | reason=%s | ip=%s", reason, ip)
            return Response(...)

        # Log the success
        logger.info("YOUR_ACTION success | user_id=%s | ip=%s", user.id, ip)
        return Response(...)
```

### Step 3 — Register the logger in settings.py (if new app)

```python
"loggers": {
    # Add this block for a new app
    "apps.your_app_name": {
        "handlers": ["console", "file_general", "file_errors"],
        "level": "DEBUG",
        "propagate": False,
    },
}
```

### Level Guidelines

| Situation | Level |
|---|---|
| User triggered an action | `INFO` |
| User input failed validation | `WARNING` |
| Third-party call failed (Google, FCM, etc.) | `ERROR` |
| Endpoint called frequently (e.g. `/me/`, health check) | `DEBUG` |
| System is broken / config missing | `CRITICAL` |

---

## 10. Viewing Logs

### Windows (PowerShell)

```powershell
# Read entire auth log
Get-Content backend\logs\auth.log

# Follow auth log in real-time (like tail -f)
Get-Content backend\logs\auth.log -Wait

# Search for all failed logins
Select-String "LOGIN failed" backend\logs\auth.log

# Search for a specific user
Select-String "username=john_doe" backend\logs\auth.log

# Search for a specific IP address
Select-String "ip=192.168.1.100" backend\logs\auth.log

# View last 50 lines of errors
Get-Content backend\logs\errors.log | Select-Object -Last 50
```

### Linux / macOS (bash)

```bash
# Follow auth log in real-time
tail -f backend/logs/auth.log

# Search for all failed logins
grep "LOGIN failed" backend/logs/auth.log

# Search for a specific user
grep "username=john_doe" backend/logs/auth.log

# Search for all WARNING level entries
grep "WARNING" backend/logs/auth.log

# Count login attempts in the last hour
grep "LOGIN attempt" backend/logs/auth.log | grep "$(date +'%Y-%m-%d %H')" | wc -l
```

---

## 11. Production Notes

> [!IMPORTANT]
> Before deploying to production, review and update the following:

### 1. Move logs to a persistent volume
In Docker / AWS ECS, the container filesystem is ephemeral. Mount the `logs/` directory to a persistent volume or EBS:
```yaml
volumes:
  - /var/app/logs:/app/backend/logs
```

### 2. Set `DEBUG=False`
Console logging continues to work at `WARNING` and above. The `django.db.backends` SQL query logger is already set to `WARNING` so it won't flood logs in production.

### 3. Consider a log aggregation service
For production, consider shipping logs to a centralised service:
- **AWS CloudWatch Logs** — use `watchtower` package with a CloudWatch handler
- **Sentry** — add `sentry-sdk[django]` for automatic error capturing
- **Datadog / Papertrail / Logtail** — replace `RotatingFileHandler` with their respective handlers

### 4. Never log passwords or tokens
The existing views deliberately exclude `password` and `password_confirm` from log messages. Always keep this practice when adding new views.

```python
# ✅ Safe — password excluded
logger.info("REGISTER attempt | data=%s", {
    k: v for k, v in request.data.items() if k != "password"
})

# ❌ Never do this
logger.info("REGISTER data=%s", request.data)  # logs raw password!
```
