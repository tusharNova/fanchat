# Fanchat Authentication API — Documentation

**Base URL (Development):** `http://127.0.0.1:8000`  
**Content-Type:** `application/json`  
**Auth Header:** `Authorization: Bearer <access_token>`

---

## 📋 Table of Contents

### Mobile App — `/api/v1/auth/`
1. [User Registration](#1-user-registration)
2. [Creator Registration](#2-creator-registration)
3. [Login (Email or Username)](#3-login-email-or-username)
4. [Google Login](#4-google-login)
5. [Token Refresh](#5-token-refresh)
6. [Logout](#6-logout)
7. [Get Current User (Me)](#7-get-current-user-me)

### Admin Panel — `/api/admin/auth/`
8. [Admin Login](#8-admin-login)
9. [Admin Logout](#9-admin-logout)
10. [Get Admin Profile (Me)](#10-get-admin-profile-me)
11. [KYC List (Table)](#11-kyc-list-table)
12. [KYC Detail](#12-kyc-detail)
13. [KYC Review (Approve/Reject)](#13-kyc-review-approvereject)

---

## Mobile App Endpoints

---

### 1. User Registration

Register a new **Fan / User** account.

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/api/v1/auth/register/user/` |
| **Auth Required** | ❌ No |

#### Request Body

```json
{
  "username":         "john_doe",
  "email":            "john@example.com",
  "password":         "SecurePass@123",
  "password_confirm": "SecurePass@123",
  "first_name":       "John",
  "last_name":        "Doe",
  "dob":              "1995-06-15",
  "mobile_number":    "+919876543210",
  "gender":           "male"
}
```

#### Field Reference

| Field | Type | Required | Notes |
|---|---|---|---|
| `username` | string | ✅ | Must be unique. Max 150 chars. |
| `email` | string | ✅ | Must be unique. Valid email format. |
| `password` | string | ✅ | Min 8 characters. |
| `password_confirm` | string | ✅ | Must match `password`. |
| `first_name` | string | ❌ | Max 100 chars. |
| `last_name` | string | ❌ | Max 100 chars. |
| `dob` | date | ❌ | Format: `YYYY-MM-DD`. |
| `mobile_number` | string | ❌ | Max 15 chars. |
| `gender` | string | ❌ | One of: `male`, `female`, `other`. |

#### ✅ Success Response — `201 Created`

```json
{
  "message": "Registration successful.",
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "mobile_number": "+919876543210",
    "role": "user",
    "dob": "1995-06-15",
    "gender": "male",
    "about_me": null,
    "profile_image": null,
    "country": null,
    "language": null,
    "is_online": true,
    "profile_status": "inactive",
    "vip": false,
    "available_coins": "0.00",
    "created_at": "2026-06-24T11:00:00Z"
  }
}
```

#### ❌ Error Responses

**400 — Username already taken**
```json
{
  "username": ["This username is already taken."]
}
```

**400 — Email already registered**
```json
{
  "email": ["An account with this email already exists."]
}
```

**400 — Passwords don't match**
```json
{
  "password_confirm": ["Passwords do not match."]
}
```

**400 — Missing required field**
```json
{
  "username": ["This field is required."],
  "email": ["This field is required."]
}
```

---

### 2. Creator Registration

Register a new **Creator** account. Creates a `FanchatUser` (role=`creator`) and a linked `CreatorProfile` with social handles. The creator starts as **unapproved** — an admin must activate the profile.

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/api/v1/auth/register/creator/` |
| **Auth Required** | ❌ No |

#### Request Body

```json
{
  "username":             "creator_sam",
  "email":                "sam@example.com",
  "password":             "SecurePass@123",
  "password_confirm":     "SecurePass@123",
  "first_name":           "Sam",
  "last_name":            "K",
  "dob":                  "1998-03-22",
  "mobile_number":        "+918765432109",
  "gender":               "female",
  "about_me":             "I create lifestyle and travel content.",
  "country":              "India",
  "language":             "English",
  "instagram_id":         "samk_official",
  "instagram_name":       "Sam K Official",
  "youtube_channel_name": "Sam K Vlogs"
}
```

#### Field Reference

| Field | Type | Required | Notes |
|---|---|---|---|
| `username` | string | ✅ | Must be unique. |
| `email` | string | ✅ | Must be unique. |
| `password` | string | ✅ | Min 8 characters. |
| `password_confirm` | string | ✅ | Must match `password`. |
| `first_name` | string | ❌ | |
| `last_name` | string | ❌ | |
| `dob` | date | ❌ | Format: `YYYY-MM-DD`. |
| `mobile_number` | string | ❌ | |
| `gender` | string | ❌ | `male`, `female`, `other`. |
| `about_me` | string | ❌ | Creator bio. |
| `country` | string | ❌ | Max 150 chars. |
| `language` | string | ❌ | Max 50 chars. |
| `instagram_id` | string | ❌ | Instagram handle/username. |
| `instagram_name` | string | ❌ | Instagram display name. |
| `youtube_channel_name` | string | ❌ | YouTube channel name. |

#### ✅ Success Response — `201 Created`

```json
{
  "message": "Creator registration successful. Your profile is pending admin approval.",
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 2,
    "username": "creator_sam",
    "email": "sam@example.com",
    "first_name": "Sam",
    "last_name": "K",
    "mobile_number": "+918765432109",
    "role": "creator",
    "dob": "1998-03-22",
    "gender": "female",
    "about_me": null,
    "profile_image": null,
    "country": null,
    "language": null,
    "is_online": true,
    "profile_status": "inactive",
    "vip": false,
    "available_coins": "0.00",
    "created_at": "2026-06-24T11:00:00Z"
  },
  "creator_profile": {
    "id": 1,
    "instagram_id": "samk_official",
    "instagram_name": "Sam K Official",
    "youtube_channel_name": "Sam K Vlogs",
    "about_me": "I create lifestyle and travel content.",
    "country": "India",
    "language": "English",
    "profile_status": "inactive",
    "approved": false
  }
}
```

#### ❌ Error Responses

Same as [User Registration](#1-user-registration) plus:

**400 — Password too short**
```json
{
  "password": ["Ensure this field has at least 8 characters."]
}
```

---

### 3. Login (Email or Username)

Authenticate using either an **email address** or a **username**. The API auto-detects which one was provided.

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/api/v1/auth/login/` |
| **Auth Required** | ❌ No |

#### Request Body

```json
{
  "login":    "john@example.com",
  "password": "SecurePass@123"
}
```

> **Tip:** The `login` field accepts **both** email and username.
> - `"login": "john@example.com"` → matched by email
> - `"login": "john_doe"` → matched by username

#### Field Reference

| Field | Type | Required | Notes |
|---|---|---|---|
| `login` | string | ✅ | Email address OR username. |
| `password` | string | ✅ | The account password. |

#### ✅ Success Response — `200 OK`

```json
{
  "message": "Login successful.",
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "mobile_number": "+919876543210",
    "role": "user",
    "dob": "1995-06-15",
    "gender": "male",
    "about_me": null,
    "profile_image": null,
    "country": null,
    "language": null,
    "is_online": true,
    "profile_status": "inactive",
    "vip": false,
    "available_coins": "0.00",
    "created_at": "2026-06-24T11:00:00Z"
  }
}
```

#### ❌ Error Responses

**400 — Email not found**
```json
{
  "non_field_errors": ["No account found with that email address."]
}
```

**400 — Wrong password**
```json
{
  "non_field_errors": ["Invalid credentials. Please try again."]
}
```

**400 — Account deactivated**
```json
{
  "non_field_errors": ["Your account has been deactivated."]
}
```

**400 — Account blocked**
```json
{
  "non_field_errors": ["Your account has been blocked. Contact support."]
}
```

---

### 4. Google Login

Authenticate using a **Google ID token** obtained from the Google Sign-In SDK on the client. If no account exists with the Google email, one is created automatically with `role=user`.

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/api/v1/auth/login/google/` |
| **Auth Required** | ❌ No |

#### Request Body

```json
{
  "id_token": "eyJhbGciOiJSUzI1NiIsImtpZCI6IjE..."
}
```

#### Field Reference

| Field | Type | Required | Notes |
|---|---|---|---|
| `id_token` | string | ✅ | Google ID token from the client-side Google Sign-In SDK. |

#### ✅ Success Response — `200 OK` (Existing User)

```json
{
  "message": "Google login successful.",
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "is_new_user": false,
  "user": {
    "id": 3,
    "username": "john_gmail",
    "email": "john@gmail.com",
    "first_name": "John",
    "last_name": "Smith",
    "role": "user",
    "dob": null,
    "gender": null,
    "about_me": null,
    "profile_image": null,
    "country": null,
    "language": null,
    "is_online": true,
    "profile_status": "inactive",
    "vip": false,
    "available_coins": "0.00",
    "created_at": "2026-06-24T11:00:00Z"
  }
}
```

#### ✅ Success Response — `200 OK` (New User — First Google Login)

```json
{
  "message": "Google login successful.",
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "is_new_user": true,
  "user": {
    "id": 4,
    "username": "john_gmail",
    "email": "john@gmail.com",
    "first_name": "John",
    "last_name": "Smith",
    "role": "user",
    "dob": null,
    "gender": null,
    "about_me": null,
    "profile_image": null,
    "country": null,
    "language": null,
    "is_online": true,
    "profile_status": "inactive",
    "vip": false,
    "available_coins": "0.00",
    "created_at": "2026-06-24T11:00:00Z"
  }
}
```

> **Tip:** Use `is_new_user: true` to redirect new Google users to a profile completion screen.

#### ❌ Error Responses

**400 — Invalid or expired Google token**
```json
{
  "non_field_errors": ["Invalid Google token: Token expired or malformed."]
}
```

**400 — Google account has no email**
```json
{
  "non_field_errors": ["Google account has no email address."]
}
```

> **Important:** Add `GOOGLE_CLIENT_ID=your_google_client_id` to your `.env` file before using this endpoint.

---

### 5. Token Refresh

Exchange an expired **access token** using a valid **refresh token**. The mobile app should call this automatically when it receives a `401` response.

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/api/v1/auth/refresh/` |
| **Auth Required** | ❌ No |

#### Request Body

```json
{
  "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Field Reference

| Field | Type | Required | Notes |
|---|---|---|---|
| `refresh` | string | ✅ | The refresh token received at login or registration. |

#### ✅ Success Response — `200 OK`

```json
{
  "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### ❌ Error Responses

**401 — Refresh token expired or invalid**
```json
{
  "detail": "Token is invalid or expired",
  "code": "token_not_valid"
}
```

> **Note:** If refresh also fails → clear all tokens and redirect user to the login screen.

---

### 6. Logout

Sign out the currently authenticated user. The server returns `200 OK`. The **mobile app must delete both tokens** from secure local storage.

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/api/v1/auth/logout/` |
| **Auth Required** | ✅ Yes — `Authorization: Bearer <access_token>` |

#### Request Body

```
(empty — no body needed)
```

#### ✅ Success Response — `200 OK`

```json
{
  "message": "Logged out successfully. Please clear your tokens."
}
```

#### ❌ Error Responses

**401 — No token or invalid token**
```json
{
  "detail": "Authentication credentials were not provided."
}
```

---

### 7. Get Current User (Me)

Returns the full profile of the currently authenticated user.

| Field | Value |
|---|---|
| **Method** | `GET` |
| **URL** | `/api/v1/auth/me/` |
| **Auth Required** | ✅ Yes — `Authorization: Bearer <access_token>` |

#### Request Body

```
(empty — no body needed)
```

#### ✅ Success Response — `200 OK`

```json
{
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "mobile_number": "+919876543210",
    "role": "user",
    "dob": "1995-06-15",
    "gender": "male",
    "about_me": null,
    "profile_image": null,
    "country": null,
    "language": null,
    "is_online": true,
    "profile_status": "inactive",
    "vip": false,
    "available_coins": "0.00",
    "created_at": "2026-06-24T11:00:00Z"
  }
}
```

#### ❌ Error Responses

**401 — No/Invalid token**
```json
{
  "detail": "Authentication credentials were not provided."
}
```

**401 — Token expired**
```json
{
  "detail": "Given token not valid for any token type",
  "code": "token_not_valid"
}
```

---

## Admin Panel Endpoints

> All admin endpoints are completely separate from the mobile app endpoints.
> A regular `user` or `creator` account **cannot** log in here — the server rejects them even if credentials are correct.

---

### 8. Admin Login

Authenticate as an admin. The account must have `is_staff=True` **and** `role` equal to `admin` or `sub_admin`.

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/api/admin/auth/login/` |
| **Auth Required** | ❌ No |

#### Request Body

```json
{
  "username": "admin_user",
  "password": "AdminPass@123"
}
```

#### Field Reference

| Field | Type | Required | Notes |
|---|---|---|---|
| `username` | string | ✅ | Admin account username. |
| `password` | string | ✅ | Admin account password. |

#### ✅ Success Response — `200 OK`

```json
{
  "message": "Admin login successful.",
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "admin": {
    "id": 10,
    "username": "admin_user",
    "email": "admin@fanchat.com",
    "first_name": "Admin",
    "last_name": "User",
    "role": "admin",
    "is_staff": true,
    "is_superuser": false,
    "profile_image": null,
    "last_login": "2026-06-24T10:30:00Z",
    "created_at": "2026-01-01T00:00:00Z"
  }
}
```

#### ❌ Error Responses

**400 — Wrong credentials**
```json
{
  "non_field_errors": ["Invalid credentials. Please check your username and password."]
}
```

**400 — Not an admin role (fan/creator trying to use admin login)**
```json
{
  "non_field_errors": ["You do not have admin access."]
}
```

**400 — Account deactivated**
```json
{
  "non_field_errors": ["This account has been deactivated."]
}
```

---

### 9. Admin Logout

Sign out the admin. Returns `200 OK`. The **React admin panel must delete both tokens** from its storage.

| Field | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `/api/admin/auth/logout/` |
| **Auth Required** | ✅ Yes — `Authorization: Bearer <access_token>` |

#### Request Body

```
(empty — no body needed)
```

#### ✅ Success Response — `200 OK`

```json
{
  "message": "Logged out successfully. Please clear your tokens."
}
```

#### ❌ Error Responses

**401 — No/Invalid token**
```json
{
  "detail": "Authentication credentials were not provided."
}
```

---

### 10. Get Admin Profile (Me)

Returns the profile of the currently authenticated admin. Only accessible by `admin` and `sub_admin` roles.

| Field | Value |
|---|---|
| **Method** | `GET` |
| **URL** | `/api/admin/auth/me/` |
| **Auth Required** | ✅ Yes — `Authorization: Bearer <access_token>` + Admin Role |

#### Request Body

```
(empty — no body needed)
```

#### ✅ Success Response — `200 OK`

```json
{
  "admin": {
    "id": 10,
    "username": "admin_user",
    "email": "admin@fanchat.com",
    "first_name": "Admin",
    "last_name": "User",
    "role": "admin",
    "is_staff": true,
    "is_superuser": false,
    "profile_image": null,
    "last_login": "2026-06-24T10:30:00Z",
    "created_at": "2026-01-01T00:00:00Z"
  }
}
```

#### ❌ Error Responses

**401 — No/Invalid token**
```json
{
  "detail": "Authentication credentials were not provided."
}
```

**403 — Authenticated but not admin role**
```json
{
  "detail": "You do not have permission to perform this action."
}
```

---

## 🔑 Token Reference

| Token | Lifetime | When to use |
|---|---|---|
| `access_token` | **1 hour** | Sent on every API request as `Authorization: Bearer <token>` |
| `refresh_token` | **7 days** | Used only at `/refresh/` to get a new access token |

### Auth Header Format
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Recommended Storage (Flutter)
```dart
// Store on login
await secureStorage.write(key: 'fanchat_access_token',  value: accessToken);
await secureStorage.write(key: 'fanchat_refresh_token', value: refreshToken);

// Clear on logout
await secureStorage.delete(key: 'fanchat_access_token');
await secureStorage.delete(key: 'fanchat_refresh_token');
```

---

## 📊 All Endpoints — Quick Reference

### Mobile App — `/api/v1/auth/`

| # | Method | Endpoint | Auth | Description |
|---|---|---|---|---|
| 1 | `POST` | `register/user/` | ❌ | Fan/User signup |
| 2 | `POST` | `register/creator/` | ❌ | Creator signup + social handles |
| 3 | `POST` | `login/` | ❌ | Email or username login |
| 4 | `POST` | `login/google/` | ❌ | Google OAuth login |
| 5 | `POST` | `refresh/` | ❌ | Refresh access token |
| 6 | `POST` | `logout/` | ✅ Bearer | Logout |
| 7 | `GET`  | `me/` | ✅ Bearer | Current user profile |

### Admin Panel — `/api/admin/auth/`

| # | Method | Endpoint | Auth | Description |
|---|---|---|---|---|
| 8  | `POST`  | `login/`  | ❌ | Admin login (staff + role guard) |
| 9  | `POST`  | `logout/` | ✅ Bearer | Admin logout |
| 10 | `GET`   | `me/`     | ✅ Bearer + Admin Role | Admin profile |
| 11 | `GET`   | `kyc/list/` | ✅ Bearer + Admin Role | KYC list with filters |
| 12 | `GET`   | `kyc/<id>/` | ✅ Bearer + Admin Role | Creator KYC detail |
| 13 | `PATCH` | `kyc/<id>/review/` | ✅ Bearer + Admin Role | Approve or reject KYC |

---

### 11. KYC List (Table)

List all creators with KYC details in a table-friendly format. Supports search, status, and date filters.

| Field | Value |
|---|---|
| **Method** | `GET` |
| **URL** | `/api/admin/auth/kyc/list/` |
| **Auth Required** | ✅ Bearer + Admin Role |

#### Query Parameters

| Parameter | Type | Example | Description |
|---|---|---|---|
| `search` | string | `?search=rohit` | Search by creator name or username |
| `status` | string | `?status=pending` | Filter: `pending`, `approved`, `rejected`, `no_kyc` |
| `from_date` | date | `?from_date=2026-06-01` | Creators registered on or after this date |
| `to_date` | date | `?to_date=2026-06-25` | Creators registered on or before this date |

#### Success Response — `200 OK`

```json
{
  "count": 2,
  "results": [
    {
      "id": 1,
      "creator_name": "Rohit Sharma",
      "username": "rohit_creator",
      "email": "rohit@example.com",
      "mobile_number": "9876543210",
      "profile_image": null,
      "kyc_status": "approved",
      "created_at": "2026-06-20T10:30:00Z"
    },
    {
      "id": 3,
      "creator_name": "Amit Patel",
      "username": "amit_creator",
      "email": "amit@example.com",
      "mobile_number": "9234567890",
      "profile_image": null,
      "kyc_status": "pending",
      "created_at": "2026-06-18T14:00:00Z"
    }
  ]
}
```

---

### 12. KYC Detail

Get full KYC details for a single creator profile.

| Field | Value |
|---|---|
| **Method** | `GET` |
| **URL** | `/api/admin/auth/kyc/<id>/` |
| **Auth Required** | ✅ Bearer + Admin Role |

#### Success Response — `200 OK`

```json
{
  "id": 1,
  "creator_info": {
    "first_name": "Rohit",
    "last_name": "Sharma",
    "username": "rohit_creator",
    "email": "rohit@example.com",
    "mobile_number": "9876543210",
    "gender": "male",
    "dob": "1995-04-15",
    "country": "India",
    "language": "Hindi",
    "profile_image": null,
    "about_me": "Fitness creator from Mumbai"
  },
  "bank_details": {
    "account_holder_name": "Rohit Sharma",
    "bank_account_number": "1234567890123456",
    "ifsc_code": "SBIN0001234"
  },
  "kyc_details": {
    "qr_scanner_image": null,
    "kyc_status": "approved",
    "approved": true,
    "rejected": false,
    "work_in_progress": false,
    "no_kyc": false,
    "rejection_reason": null
  },
  "stats": {
    "total_connections": 150,
    "available_coins": "2500.00",
    "avg_rating": "4.50",
    "created_at": "2026-06-20T10:30:00+00:00"
  }
}
```

#### Error Response — `404 Not Found`

```json
{
  "error": "Creator profile not found."
}
```

---

### 13. KYC Review (Approve/Reject)

Approve or reject a creator's KYC submission.

| Field | Value |
|---|---|
| **Method** | `PATCH` |
| **URL** | `/api/admin/auth/kyc/<id>/review/` |
| **Auth Required** | ✅ Bearer + Admin Role |

#### Request Body — Approve

```json
{
  "action": "approve"
}
```

#### Request Body — Reject

```json
{
  "action": "reject",
  "rejection_reason": "Bank account name does not match the profile name"
}
```

#### Success Response — `200 OK` (Approve)

```json
{
  "message": "Creator KYC has been approved.",
  "id": 1,
  "kyc_status": "approved"
}
```

#### Success Response — `200 OK` (Reject)

```json
{
  "message": "Creator KYC has been rejected.",
  "id": 1,
  "kyc_status": "rejected"
}
```

#### Error Response — `400 Bad Request` (Missing rejection reason)

```json
{
  "rejection_reason": ["Rejection reason is required when rejecting KYC."]
}
```

