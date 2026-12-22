<div align="center">

# StudyAI — Smart Learning Assistant

**An AI-powered full-stack learning platform for smarter note-taking, instant summaries, adaptive quizzes, flashcards, and conversational tutoring.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-22.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-AI-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)

---

## Overview

**StudyAI** transforms study materials (PDFs, Word documents, and text notes) into structured summaries, practice quizzes, flashcards, and interactive AI tutoring sessions. It supports **Student**, **Teacher**, and **Admin** roles, real-time progress tracking with XP/streaks/badges, voice-assisted study, dark mode, and secure authentication via **Email + OTP** and **Continue with Google**.

---

## Key Features

### AI-Powered Study Tools
- **Smart Notes & Document Parsing** — Upload PDF, DOCX, and office documents (`pdf-parse`, `mammoth`, `officeparser`) organized by subject with bookmarking.
- **AI Summaries** — Generate structured, exam-ready summaries from uploaded notes with PDF export (`jsPDF`).
- **Interactive Quizzes** — Auto-generate topic quizzes, submit answers for instant scoring, and celebrate milestones (`canvas-confetti`).
- **Flashcards** — Generate and review active-recall flashcards with *Learned* and *Favorite* tracking.
- **Conversational AI Tutor & Voice** — Ask questions in context (`AIChat`) with speech recognition and synthesis (`useVoice`).

### Progress, Gamification & Collaboration
- **Progress Dashboard & Analytics** — Visualize study activity and quiz performance with `Chart.js`.
- **XP, Streaks & Badges** — Earn XP, maintain daily study streaks, unlock badges, and climb the leaderboard.
- **Revision Planner** — Build structured revision schedules tailored to your subjects.
- **Student–Teacher Connections** — Students can discover teachers and send connection requests; teachers can manage requests and view student progress.

### Authentication & Security
- **Email + OTP Verification** — 6-digit OTP codes sent via Nodemailer (Gmail SMTP) for login verification and password reset.
- **Continue with Google** — One-click Google OAuth 2.0 sign-in and account creation.
- **Role-Based Access Control** — Dedicated views and API guards for `student`, `teacher`, and `admin` roles.
- **API Hardening** — `helmet`, `express-rate-limit`, `xss-clean`, `bcryptjs` password hashing, and JWT authentication.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite, React Router, Tailwind CSS, Axios, Chart.js, KaTeX, jsPDF, Lucide Icons, Canvas Confetti |
| **Backend** | Node.js, Express.js, Mongoose (MongoDB), JWT, bcryptjs, Multer, Nodemailer |
| **AI & Parsing** | Google Gemini API (`@google/generative-ai`), `pdf-parse`, `mammoth`, `officeparser` |
| **Auth & Security** | Google Identity Services (OAuth 2.0), Gmail SMTP OTP, Helmet, Rate Limiting, XSS Clean |

---

## Project Structure

```text
StudyAI-Smart-Learning-Assistant/
├── api/                        # Serverless entry point (Vercel)
├── backend/
│   ├── src/
│   │   ├── config/             # MongoDB connection (db.js)
│   │   ├── controllers/        # Auth, Notes, Quizzes, Flashcards, AI Chat, Admin
│   │   ├── middleware/         # JWT auth, role guards, Multer upload
│   │   ├── models/             # Mongoose schemas (User, Subject, Note, Quiz, etc.)
│   │   ├── routes/             # Unified API router (/api)
│   │   ├── services/           # AI generation & document parsing services
│   │   └── utils/              # Email sender (sendEmail.js) & database seeder
│   ├── uploads/                # Local uploaded files
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/         # Navbar, Sidebar, UI components
│   │   ├── context/            # AuthContext, ThemeContext, LanguageContext
│   │   ├── hooks/              # useVoice (speech-to-text & text-to-speech)
│   │   ├── pages/              # Dashboard, Notes, Summaries, Quizzes, Flashcards, etc.
│   │   └── services/           # Axios API client
│   ├── .env.example
│   └── package.json
├── vercel.json                 # Vercel routing configuration
└── package.json                # Root workspace scripts
```

---

## Getting Started

### Prerequisites
- **Node.js** v18+ (v22.x recommended)
- **MongoDB** (MongoDB Atlas or local MongoDB instance)
- **Google Gemini API Key** *(optional — falls back to realistic mock responses if omitted)*

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/Shruti-Diwani-1105/StudyAI-Smart-Learning-Assistant.git
cd StudyAI-Smart-Learning-Assistant
npm run install:all
```

### 2. Configure Environment Variables
Create `backend/.env` and `frontend/.env` using the templates in [Environment Variables](#environment-variables) (or copy from `.env.example`).

### 3. Seed Sample Data *(Optional)*
Populate default Student, Teacher, and Admin accounts and starter subjects:
```bash
cd backend
npm run data:import
```

| Role | Email | Password |
| :--- | :--- | :--- |
| **Student** | `student@studyai.com` | `student123` |
| **Teacher** | `teacher@studyai.com` | `teacher123` |
| **Admin** | `admin@studyai.com` | `admin123` |

### 4. Run the Application
From the **root** directory, start both backend (`http://localhost:5001`) and frontend (`http://localhost:5173`) concurrently:
```bash
npm run dev
```

Or run them separately:
```bash
# Terminal 1 — Backend
npm run dev:backend

# Terminal 2 — Frontend
npm run dev:frontend
```

---

## Environment Variables

### Backend (`backend/.env`)
```env
PORT=5001
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/studyai?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_gemini_api_key
OPENAI_API_KEY=your_openai_api_key_optional
NODE_ENV=development

# Gmail SMTP for OTP & Password Reset Emails
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_EMAIL=your_gmail@gmail.com
SMTP_PASSWORD=your_16_char_app_password
SMTP_SECURE=false
FROM_NAME=StudyAI
FROM_EMAIL=your_gmail@gmail.com
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5001/api
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id.apps.googleusercontent.com
```

---

## Deployment

1. **Database (MongoDB Atlas)**
   - Create a cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
   - Under **Network Access**, allow `0.0.0.0/0` so your hosted backend can connect.
2. **Backend (Render)**
   - Create a **Web Service** on [Render](https://render.com/) with **Root Directory** set to `backend`.
   - **Build Command:** `npm install` | **Start Command:** `npm run start:backend`
   - Add all keys from `backend/.env` under **Environment Variables** (with `NODE_ENV=production`).
3. **Frontend (Vercel)**
   - Import the repo on [Vercel](https://vercel.com/) with **Root Directory** set to `frontend` and **Framework Preset** set to `Vite`.
   - Add `VITE_API_URL` (pointing to your Render URL + `/api`) and `VITE_GOOGLE_CLIENT_ID`.
4. **Google OAuth Production Origins**
   - Add your live Vercel URL under **Authorized JavaScript origins** in [Google Cloud Console](https://console.cloud.google.com/auth/clients).
