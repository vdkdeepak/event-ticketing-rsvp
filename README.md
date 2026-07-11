# EventHub Ticketing and RSVP

This repository contains a complete frontend and backend for an event booking platform.

## Backend

### Prerequisites
- Node.js 18+ installed
- MongoDB running locally or accessible remotely

### Setup
1. Open a terminal to `backend`
2. Copy `.env.example` to `.env`
3. Update `.env` with your MongoDB connection and JWT secret

### Install dependencies
```bash
cd backend
npm install
```

### Run backend
```bash
npm run dev
```

### API Base URL
`http://localhost:5000/api`

### Available API routes
- `POST /api/auth/register` - register user
- `POST /api/auth/login` - login user
- `GET /api/auth/me` - get current user
- `GET /api/events` - list all events
- `GET /api/events/:id` - get event details
- `POST /api/bookings` - create a booking
- `GET /api/bookings/:id` - get booking details (protected)
- `POST /api/payments` - process payment
- `POST /api/contact` - send contact message

## Frontend

Open `frontend/index.html` in the browser or serve the `frontend` folder with a static web server.

## Notes
- The frontend now calls the backend at `http://localhost:5000/api` for events, bookings, payments, authentication, and contact submissions.
- Local storage is used only for temporary state and token persistence.
