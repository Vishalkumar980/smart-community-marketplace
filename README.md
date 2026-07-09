# NearBy — Smart Community Service & Local Marketplace Platform

Submission for Teyzix Core Internship — Task ID: FSWD-3

A full-stack marketplace where users list products, offer services, book appointments, chat in real time, leave reviews, and get notified — with a full admin panel.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 (Vite), React Router, Tailwind CSS, Axios, Socket.io-client, lucide-react icons |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcrypt password hashing |
| Real-time | Socket.io |
| Media Storage | Cloudinary |
| Deployment (suggested) | Frontend → Vercel/Netlify, Backend → Render/Railway, DB → MongoDB Atlas |

## Folder Structure

```
smart-marketplace/
├── backend/
│   ├── config/          db.js, cloudinary.js
│   ├── controllers/     auth, user, product, service, booking, message, review, notification, admin
│   ├── middleware/       auth.js, role.js, error.js
│   ├── models/          User, Product, Service, Booking, Conversation, Message, Review, Notification
│   ├── routes/           one route file per controller
│   ├── socket/           index.js (Socket.io events)
│   ├── utils/            generateToken.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── api/          axios.js
│   │   ├── context/      AuthContext.jsx, SocketContext.jsx
│   │   ├── routes/       ProtectedRoute.jsx
│   │   ├── components/   Navbar, Footer, ProductCard, ServiceCard, StarRating, Loader
│   │   ├── pages/        Home, Login, Register, ForgotPassword, Products, ProductDetail,
│   │   │                 CreateProduct, Services, ServiceDetail, CreateService, Bookings,
│   │   │                 Messages, Notifications, Profile, Dashboard, Admin
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## Features Implemented

- **Authentication**: register, login, logout, forgot/reset password, JWT-protected routes, password hashing (bcrypt)
- **User profiles**: picture upload (Cloudinary), bio, skills, location, ratings, active listings
- **Product marketplace**: create/edit/delete, multi-image upload, keyword search, category + price filters, pagination
- **Service marketplace**: category-based service listings, portfolio images, pricing, delivery time
- **Booking system**: request booking, accept/reject/complete/cancel, booking history for both sides
- **Real-time messaging**: Socket.io chat, typing indicator, online-status dot, image-sharing endpoint
- **Reviews & ratings**: star ratings, running average per user, report-review flag
- **Search & filtering**: keyword, category, price range across products and services
- **Notifications**: booking, message, review events, mark as read
- **User dashboard**: listings, services, bookings, earnings (computed from completed bookings)
- **Admin panel**: platform stats, user management (suspend/reinstate), listing moderation endpoints, reported-review queue
- **Security**: JWT auth middleware, role-based authorization middleware, centralized error handler, environment variables for all secrets

> Bonus features from the task brief (Google Maps, AI recommendations, PWA, push notifications, QR codes, multi-language, etc.) are **not implemented** — with a 10-day brief compressed into ~2 days, I prioritized full correctness of the mandatory features over partial bonus coverage. See "What I'd add next" below.

## Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB (local install or a free MongoDB Atlas cluster)
- A free Cloudinary account (for image uploads)

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smart_marketplace
JWT_SECRET=replace_with_a_long_random_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

```bash
npm run dev
```
Backend runs on `http://localhost:5000`. Check `http://localhost:5000/api/health`.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `.env`:
```
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

```bash
npm run dev
```
Frontend runs on `http://localhost:5173`.

### 3. Create an admin user
Register a normal account through the UI, then manually set that user's `role` field to `"admin"` in MongoDB (e.g. via `mongosh` or MongoDB Compass):
```js
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| GET  | /api/auth/me | Current user (protected) |
| POST | /api/auth/forgot-password | Request reset token |
| PUT  | /api/auth/reset-password/:token | Reset password |
| GET  | /api/products | List/search/filter products |
| POST | /api/products | Create product (protected, multipart) |
| GET  | /api/services | List/search/filter services |
| POST | /api/bookings | Request a booking (protected) |
| PUT  | /api/bookings/:id/status | Accept/reject/complete/cancel |
| GET/POST | /api/messages/... | Conversations & messages |
| POST | /api/reviews | Submit a review |
| GET  | /api/notifications | Get notifications |
| GET  | /api/admin/stats | Platform statistics (admin only) |

Full route list is in `backend/routes/`.

## Database Design

- **User** 1—N **Product**, **Service**
- **Service** 1—N **Booking** (linking a `client` and a `provider`, both Users)
- **Conversation** N—N **User** (participants array), 1—N **Message**
- **Review**: `reviewer` → `targetUser`, optionally linked to a `Booking`
- **Notification**: belongs to one `User`, typed by event (`booking`, `message`, `review`, `listing`, `system`)

## What I'd add next (bonus scope)
Google Maps/nearby search, PWA support, push + email notifications, PDF invoices, dark mode, and AI-based recommendations/descriptions — flagged as bonus in the brief and left for a follow-up iteration given the time available.
