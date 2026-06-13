# Humara Pandit — Astrologer CRM Backend

A RESTful backend API for managing astrologer client relationships, consultations, and appointments. Built for the Humara Pandit internship challenge.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL
- **Driver:** `pg` (no ORM)
- **Auth:** JWT + bcrypt

## Project Overview

This API allows astrologers to:

- Register and login securely
- Manage client profiles (birth details, contact info, notes)
- Record consultations with payment status
- Schedule and track appointments
- View a dashboard with summary stats and recent activity

All client data is scoped to the logged-in astrologer — one user cannot access another user's clients.

## Installation

### Prerequisites

- Node.js 18+
- PostgreSQL 14+

### Steps

```bash
cd backend
npm install
```

### Environment Setup

Copy the example env file and update values:

```bash
cp .env.example .env
```

Required variables:

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 5000) |
| `DB_HOST` | PostgreSQL host |
| `DB_USER` | PostgreSQL username |
| `DB_PASSWORD` | PostgreSQL password |
| `DB_NAME` | Database name (`humara_pandit`) |
| `DB_PORT` | PostgreSQL port (default: 5432) |
| `JWT_SECRET` | Secret key for signing JWTs |
| `JWT_EXPIRES_IN` | Token expiry (default: 7d) |

### Database Setup

**Option A — Node script (recommended):**

```bash
npm run db:init
```

**Option B — psql:**

```bash
psql -U postgres -f database/schema.sql
```

### Start Server

```bash
npm start
# or with auto-reload
npm run dev
```

Server runs at `http://localhost:5000`

## API Documentation

Base URL: `http://localhost:5000`

All protected routes require:

```
Authorization: Bearer <your_jwt_token>
```

---

### Health Check

```
GET /health
```

---

### Authentication

#### Register

```
POST /api/auth/register
```

**Body:**

```json
{
  "name": "Pandit Sharma",
  "email": "pandit@example.com",
  "password": "secure123",
  "role": "astrologer"
}
```

**Response (201):**

```json
{
  "success": true,
  "message": "User registered successfully.",
  "data": {
    "user": { "id": 1, "name": "...", "email": "...", "role": "astrologer", "created_at": "..." },
    "token": "eyJhbG..."
  }
}
```

#### Login

```
POST /api/auth/login
```

**Body:**

```json
{
  "email": "pandit@example.com",
  "password": "secure123"
}
```

---

### Clients

#### List Clients

```
GET /api/clients
```

#### Create Client

```
POST /api/clients
```

**Body:**

```json
{
  "name": "Rahul Verma",
  "phone": "9876543210",
  "email": "rahul@example.com",
  "date_of_birth": "1990-05-15",
  "birth_time": "14:30:00",
  "birth_place": "Delhi",
  "notes": "Interested in career guidance"
}
```

#### Update Client

```
PUT /api/clients/:id
```

#### Delete Client

```
DELETE /api/clients/:id
```

---

### Consultations

#### List Consultations

```
GET /api/consultations
```

#### Create Consultation

```
POST /api/consultations
```

**Body:**

```json
{
  "client_id": 1,
  "consultation_type": "Horoscope Reading",
  "problem_category": "Career",
  "notes": "Discussed job change timing",
  "payment_status": "paid",
  "consultation_date": "2026-06-10"
}
```

---

### Appointments

#### List Appointments

```
GET /api/appointments
```

#### Create Appointment

```
POST /api/appointments
```

**Body:**

```json
{
  "client_id": 1,
  "appointment_date": "2026-06-15",
  "appointment_time": "10:00:00",
  "status": "scheduled"
}
```

---

### Dashboard

```
GET /api/dashboard
```

**Response:**

```json
{
  "success": true,
  "data": {
    "total_clients": 12,
    "total_consultations": 45,
    "upcoming_appointments": [...],
    "recent_activity": [...]
  }
}
```

---

## Database Structure

### users

| Column | Type |
|--------|------|
| id | SERIAL PRIMARY KEY |
| name | VARCHAR(255) |
| email | VARCHAR(255) UNIQUE |
| password | VARCHAR(255) |
| role | VARCHAR(50) |
| created_at | TIMESTAMP |

### clients

| Column | Type |
|--------|------|
| id | SERIAL PRIMARY KEY |
| user_id | FK → users(id) |
| name | VARCHAR(255) |
| phone | VARCHAR(50) |
| email | VARCHAR(255) |
| date_of_birth | DATE |
| birth_time | TIME |
| birth_place | VARCHAR(255) |
| notes | TEXT |
| created_at | TIMESTAMP |

### consultations

| Column | Type |
|--------|------|
| id | SERIAL PRIMARY KEY |
| client_id | FK → clients(id) |
| consultation_type | VARCHAR(100) |
| problem_category | VARCHAR(100) |
| notes | TEXT |
| payment_status | VARCHAR(50) |
| consultation_date | DATE |

### appointments

| Column | Type |
|--------|------|
| id | SERIAL PRIMARY KEY |
| client_id | FK → clients(id) |
| appointment_date | DATE |
| appointment_time | TIME |
| status | VARCHAR(50) |

## Project Structure

```
backend/
├── src/
│   ├── config/database.js
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── database/schema.sql
├── scripts/initDb.js
├── .env
└── package.json
```

## Future Improvements

- Input validation library (e.g. Joi or express-validator)
- Pagination and filtering on list endpoints
- Update/delete for consultations and appointments
- Refresh tokens and token blacklisting
- Rate limiting and request logging
- Unit and integration tests
- Docker Compose for local development
- API versioning (`/api/v1/...`)
