# Humara Pandit — Astrologer CRM Frontend

React frontend for the Astrologer CRM MVP project.

## Tech Stack

- React.js (Create React App)
- JavaScript
- CSS (custom, no UI framework)
- Axios
- React Router

## Prerequisites

- Node.js 18+
- Backend API running on `http://localhost:5000`

## Installation

```bash
cd frontend
npm install
```

## Environment

Create or update `.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Running

Start the backend first (port 5000), then:

```bash
npm start
```

Frontend runs at `http://localhost:3000`

## Features

- Register / Login with JWT auth
- Dashboard with stats and recent activity
- Client CRUD with search
- Consultation management
- Appointment scheduling
- Responsive sidebar layout

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Route pages
├── services/       # Axios API services
├── context/        # AuthContext
├── routes/         # ProtectedRoute
├── App.js
└── App.css
```
