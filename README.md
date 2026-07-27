# SIMATS Engineering IoT Centre of Excellence — Official Event Management Portal

<div align="center">

![SIMATS IoT Portal](https://img.shields.io/badge/SIMATS-IoT%20CoE-blue?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?style=for-the-badge&logo=mongodb)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-purple?style=for-the-badge&logo=bootstrap)

**Production-ready event management portal for SIMATS Engineering IoT Centre of Excellence**

[Live Site](https://simats-iot-portal.vercel.app) · [Admin Panel](https://simats-iot-portal.vercel.app/admin) · [API Docs](#api-reference)

</div>

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [Deployment](#deployment)
- [API Reference](#api-reference)
- [Admin Panel Guide](#admin-panel-guide)

---

## 🎯 Project Overview

The **SIMATS IoT CoE Event Management Portal** is a full-stack, enterprise-grade web application that serves as the official platform for all events conducted by the SIMATS Engineering IoT Centre of Excellence.

Starting with the **State Level IoT Expothon** — an intercollegiate project exhibition open to Engineering Colleges across Tamil Nadu — the platform is architected to support unlimited future events without any code modifications.

**Everything is managed through the Admin Panel.**

---

## ✨ Features

### Public Portal
- 🏠 **Dynamic Home Page** — Hero with countdown, live stats, upcoming events, gallery
- 📅 **Event Listings** — Filter by status, category, year; search; paginate
- 📄 **Event Details** — Full info: prizes, judges, schedule, downloads, FAQs, sponsors
- 📝 **Multi-Step Registration** — 6-step form with auto-save, real-time validation, file upload
- 🎓 **Student Dashboard** — Registration status, QR pass, certificates, announcements
- 🖼️ **Gallery** — Albums, lightbox, category filter
- 🏆 **Winners** — Hall of Fame with event/year filter
- 📜 **Certificates** — Lookup, verify, download
- ❓ **FAQ** — Searchable, categorized accordion
- 📞 **Contact** — Form, map, coordinator info

### Admin Panel (CMS)
- 📊 **Dashboard** — Real-time stats, charts, recent activity
- 🖥️ **CMS / Page Builder** — Edit every public page section without code
- 📅 **Event Management** — Full CRUD, publish/unpublish, duplicate, archive
- 👥 **Registration Management** — View, approve, reject, bulk actions, Excel export
- 📢 **Announcements** — Banner, scrolling ticker, popup, scheduled, pinned
- 🖼️ **Gallery Manager** — Drag-drop upload, reorder, caption editing
- 📁 **Media Library** — Cloudinary-backed central asset manager
- 📜 **Certificate Generator** — Bulk generate, download, verify
- 🏆 **Winners Management** — Add/edit winners per event
- 👤 **User Management** — Role-based access (Super Admin → Volunteer)
- 📈 **Analytics** — Registrations, colleges, domains, time series charts
- 📋 **Activity Logs** — Full audit trail with restore capability
- ⚙️ **Settings** — Site name, logo, colors, contact info, social links

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, JavaScript ES6, Bootstrap 5.3 |
| Animations | GSAP, AOS, Swiper |
| Backend | Node.js 18+, Express.js |
| Database | MongoDB Atlas (Mongoose) |
| Auth | JWT (access + refresh tokens), bcrypt |
| File Storage | Cloudinary |
| Email | Nodemailer |
| QR Code | qrcode npm |
| PDF | pdfkit |
| Excel | exceljs |
| Validation | express-validator |
| Security | helmet, cors, express-rate-limit, express-mongo-sanitize, xss-clean |
| Frontend Deploy | Vercel |
| Backend Deploy | Render |

---

## 📁 Project Structure

```
simats-iot-portal/
├── frontend/                    ← Static site → Vercel
│   ├── index.html               Home page
│   ├── about.html               About page
│   ├── events.html              Events listing
│   ├── event-details.html       Event detail page
│   ├── registration.html        Multi-step registration
│   ├── dashboard.html           Student dashboard
│   ├── gallery.html             Photo gallery
│   ├── winners.html             Winners hall of fame
│   ├── certificates.html        Certificate lookup
│   ├── faq.html                 FAQ
│   ├── contact.html             Contact page
│   ├── login.html               Login / Register
│   ├── privacy.html             Privacy policy
│   ├── terms.html               Terms & conditions
│   ├── 404.html                 Custom 404
│   ├── admin/
│   │   └── index.html           Admin SPA dashboard
│   └── assets/
│       ├── css/
│       │   ├── main.css         Design system
│       │   ├── dark-mode.css    Dark theme
│       │   └── admin.css        Admin styles
│       ├── js/
│       │   ├── main.js          Core utilities
│       │   ├── api.js           API client
│       │   ├── auth.js          Auth helpers
│       │   └── pages/           Page-specific JS
│       ├── images/
│       └── videos/
├── backend/                     ← Node.js API → Render
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js            MongoDB connection
│   │   │   ├── cloudinary.js    Cloudinary config
│   │   │   └── mailer.js        Nodemailer config
│   │   ├── controllers/         Route handlers
│   │   ├── middleware/
│   │   │   ├── auth.js          JWT verification
│   │   │   ├── roles.js         RBAC middleware
│   │   │   ├── validate.js      Input validation
│   │   │   ├── upload.js        Multer + Cloudinary
│   │   │   └── errorHandler.js  Global error handler
│   │   ├── models/              Mongoose schemas (16 models)
│   │   ├── routes/v1/           API route files
│   │   ├── services/
│   │   │   ├── emailService.js
│   │   │   ├── qrService.js
│   │   │   ├── pdfService.js
│   │   │   ├── cloudinaryService.js
│   │   │   └── certificateService.js
│   │   └── utils/
│   │       ├── apiResponse.js
│   │       ├── logger.js
│   │       ├── idGenerator.js
│   │       ├── pagination.js
│   │       └── seeder.js
│   ├── app.js
│   ├── server.js
│   └── package.json
├── vercel.json                  Vercel deployment config
├── render.yaml                  Render deployment config
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (free tier works)
- Cloudinary account (free tier works)
- Gmail account (for SMTP)

### 1. Clone the repository

```bash
git clone https://github.com/your-org/simats-iot-portal.git
cd simats-iot-portal
```

### 2. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npm run seed    # Create default admin + seed initial data
npm run dev     # Start development server on port 5000
```

### 3. Open Frontend

Open `frontend/index.html` in a browser, or use a local server:

```bash
# Option A: Python
python3 -m http.server 3000 --directory frontend

# Option B: Node.js
npx serve frontend -p 3000

# Option C: VS Code Live Server (recommended for development)
```

> **Note:** The frontend will make API calls to `http://localhost:5000/api/v1` by default.

---

## 🔐 Environment Variables

Copy `backend/.env.example` to `backend/.env` and fill in:

```env
# Server
NODE_ENV=development
PORT=5000

# MongoDB Atlas
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/simats_iot?retryWrites=true&w=majority

# JWT Secrets (use long random strings)
JWT_ACCESS_SECRET=your_very_long_random_access_secret_here
JWT_REFRESH_SECRET=your_very_long_random_refresh_secret_here
JWT_ACCESS_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# SMTP (Gmail example)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_gmail_app_password
SMTP_FROM_NAME=SIMATS IoT Centre of Excellence
SMTP_FROM_EMAIL=iot@simats.ac.in

# CORS
FRONTEND_URL=http://localhost:3000
CORS_ORIGIN=http://localhost:3000
```

### Getting Gmail App Password
1. Go to Google Account → Security → 2-Step Verification (enable if not done)
2. Go to App Passwords
3. Select "Mail" and "Other (Custom name)" → "SIMATS IoT Portal"
4. Copy the 16-character password to `SMTP_PASS`

---

## 🗄️ Database Setup

### 1. Create MongoDB Atlas Cluster
1. Sign up at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a **Free M0 cluster** (Singapore region recommended for Indian users)
3. Create a database user with read/write access
4. Add your IP to the IP Whitelist (or `0.0.0.0/0` for Render)
5. Copy the connection string to `MONGODB_URI` in `.env`

### 2. Seed the Database
```bash
cd backend
npm run seed
```

This creates:
- **Super Admin**: `superadmin@simats.ac.in` / `Admin@SIMATS2025`
- **Default Website Settings**
- **Default Page Content** stubs for all CMS pages

> ⚠️ **Change the default password immediately after first login!**

---

## 🌐 Deployment

### Frontend → Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import repository
3. **Framework**: Other (no framework)
4. **Root Directory**: `frontend`
5. **Build Command**: (leave empty)
6. **Output Directory**: `frontend`
7. Add environment variable: `API_BASE` = your Render backend URL
8. Deploy!

Or use CLI:
```bash
npm install -g vercel
vercel --prod
```

### Backend → Render

1. Push code to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repository
4. **Root Directory**: `backend`
5. **Build Command**: `npm install`
6. **Start Command**: `npm start`
7. Add all environment variables from `.env` (except NODE_ENV — set to `production`)
8. Deploy!

Or use `render.yaml` (Blueprint):
1. Connect GitHub on Render
2. New → Blueprint → Select your repo
3. Render will auto-detect `render.yaml` and create the service

### After Deployment

Update `frontend/assets/js/main.js`:
```javascript
const API_BASE = 'https://simats-iot-backend.onrender.com/api/v1';
```

Or set it via Vercel environment variable injection.

---

## 📡 API Reference

Base URL: `https://simats-iot-backend.onrender.com/api/v1`

All responses follow:
```json
{
  "success": true,
  "message": "...",
  "data": { ... },
  "pagination": { "page": 1, "limit": 10, "total": 100, "pages": 10 }
}
```

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/login` | Login (admin or student) |
| POST | `/auth/register` | Student registration |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/logout` | Logout |
| POST | `/auth/forgot-password` | Send reset email |
| POST | `/auth/reset-password/:token` | Reset password |
| GET | `/auth/me` | Get current user |
| PUT | `/auth/me` | Update profile |

### Events
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/events` | Public | List events |
| GET | `/events/featured` | Public | Get featured event |
| GET | `/events/:slug` | Public | Get event by slug |
| POST | `/events` | Admin | Create event |
| PUT | `/events/:id` | Admin | Update event |
| DELETE | `/events/:id` | Admin | Archive event |
| POST | `/events/:id/publish` | Admin | Publish event |
| POST | `/events/:id/duplicate` | Admin | Duplicate event |

### Registrations
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/registrations` | Auth | Submit registration |
| GET | `/registrations/my` | Auth | My registrations |
| GET | `/registrations/:id/qr` | Auth | Get QR code |
| GET | `/registrations/:id/receipt` | Auth | Download PDF receipt |
| GET | `/registrations` | Admin | List all registrations |
| PUT | `/registrations/:id/status` | Admin | Update status |
| POST | `/registrations/:id/checkin` | Admin | Check in participant |
| POST | `/registrations/export` | Admin | Export to Excel |

*(See full API documentation in `/docs/api.md`)*

---

## 🖥️ Admin Panel Guide

### Default Login
- **URL**: `https://your-domain/admin`
- **Email**: `superadmin@simats.ac.in`
- **Password**: `Admin@SIMATS2025`

### Creating Your First Event

1. Login to Admin Panel
2. Navigate to **Events** in sidebar
3. Click **Create Event**
4. Fill in: Basic Info (title, date, venue, description)
5. Set up: Registration settings, prizes, judges
6. Upload banner image via Media Library
7. **Publish** the event

### Managing Registrations

1. Navigate to **Registrations** in sidebar
2. Filter by event, status, college
3. Click a row to view full registration details
4. Approve/Reject individually or in bulk
5. Export to Excel for offline processing

### Editing Page Content (CMS)

1. Navigate to **Website CMS** in sidebar
2. Select a page (Home, About, Contact, etc.)
3. Click **Edit** on any section
4. Use the WYSIWYG editor to modify content
5. Upload images via **Media Library** button
6. Click **Save Draft** then **Publish**

### Generating Certificates

1. Navigate to **Certificates** in sidebar
2. Upload a certificate template image (A4 landscape)
3. Select an event
4. Click **Bulk Generate** for all approved participants
5. Participants can download from their dashboard

---

## 🔒 Security Features

- **JWT** with short-lived access tokens (15 min) + refresh tokens
- **bcrypt** password hashing (12 rounds)
- **Helmet.js** HTTP security headers
- **CORS** with whitelist
- **Rate limiting** — 5 auth attempts per 15 min
- **MongoDB injection** prevention (express-mongo-sanitize)
- **XSS** protection (xss-clean)
- **Input validation** on all POST/PUT routes (express-validator)
- **Role-based access control** — 6 role levels
- **Secure httpOnly cookies** for refresh tokens

---

## 📊 Database Collections

| Collection | Purpose |
|-----------|---------|
| `admins` | Admin users (all roles) |
| `users` | Student accounts |
| `events` | Event data |
| `registrations` | Event registrations + QR + receipt |
| `announcements` | All announcement types |
| `gallery` | Albums + images + videos |
| `certificates` | Generated certificates |
| `winners` | Event winners |
| `faqs` | Global and per-event FAQs |
| `contact_messages` | Contact form submissions |
| `media_library` | Cloudinary asset catalog |
| `website_settings` | Global site configuration |
| `page_content` | CMS content per page |
| `activity_logs` | Full audit trail |
| `notifications` | In-app notifications |

---

## 🤝 Contributing

This is an internal project for SIMATS Engineering IoT Centre of Excellence.

---

## 📄 License

Copyright © 2025 SIMATS Engineering. All rights reserved.

---

<div align="center">
Built with ❤️ for SIMATS Engineering IoT Centre of Excellence
</div>
