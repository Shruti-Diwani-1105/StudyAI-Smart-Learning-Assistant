# StudyAI – Smart Learning Assistant

StudyAI is a complete, production-ready full-stack AI-powered learning and study platform. Built using React.js (Vite), Node.js, Express.js, MongoDB, Tailwind CSS, and Google Gemini API, it features structured AI summarizations, dynamic revision planners, practice assessments, visual progress trackers, and conversational AI tutoring.

---

## Folder Structure

```
StudyAI – Smart Learning Assistant/
├── backend/
│   ├── src/
│   │   ├── config/             # DB & API Configurations
│   │   ├── controllers/        # Express Route Controllers
│   │   ├── middleware/         # Auth, Upload, Rate Limiter
│   │   ├── models/             # Mongoose schemas
│   │   ├── routes/             # Unified API router
│   │   ├── services/           # AI & Parsing Services
│   │   └── utils/              # Seeders
│   ├── uploads/                # Local Multer file storage
│   ├── .env
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/         # Shared Navbars, Sidebars
    │   ├── context/            # Auth, Theme, Language translations
    │   ├── hooks/              # useVoice (Speech recognition/synthesis)
    │   ├── pages/              # Views (Dashboard, Notes, Flashcards, etc.)
    │   └── services/           # Axios instance configurations
    ├── .env
    └── package.json
```

---

## Tech Stack & Core Libraries

- **Frontend:** React.js (Vite), React Router v6, Axios, Context API, Tailwind CSS, Chart.js, jsPDF (PDF exporter), Canvas Confetti (celebration animations).
- **Backend:** Node.js, Express.js, MongoDB (Mongoose ODM), JWT, bcryptjs, Multer (multipart forms), pdf-parse, mammoth (Word parser), Google Gemini AI API (`@google/generative-ai`).
- **Security:** Helmet headers protection, rate limiting, XSS injection prevention, safe file uploading parameters.

---

## Local Setup Instructions

### Prerequisites
- Node.js installed (v18+ recommended)
- MongoDB running locally (default: `mongodb://localhost:27017/studyai`)

### 1. Database Seeding
Navigate to the `backend` folder and run the seed script to import default user profiles (Student, Teacher, Admin) and default subjects:
```bash
cd backend
npm run data:import
```
**Default Credentials Seeded:**
- **Student Profile:** `student@studyai.com` / `student123`
- **Teacher Profile:** `teacher@studyai.com` / `teacher123`
- **Admin Profile:** `admin@studyai.com` / `admin123`

### 2. Running Backend Server
Ensure `.env` values are configured correctly (see Environment Configuration below). Run:
```bash
npm run dev
```
The server will run on `http://localhost:5001`.

### 3. Running Frontend Client
Open a separate terminal window, navigate to the `frontend` folder, and run:
```bash
cd frontend
npm run dev
```
Vite will start the client, typically on `http://localhost:5173`.

---

## Environment Variables Configuration

### Backend `.env`
Create a `.env` file inside `backend/` with the following variables:
```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/studyai
JWT_SECRET=supersecretjwtkeyforstudyaiplatform2026
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=development
```
*Note: If no GEMINI_API_KEY is supplied, the platform falls back to a mock response generator that returns realistic study summaries, quiz questions, and flashcards so the platform is immediately interactive.*

### Frontend `.env`
Create a `.env` file inside `frontend/` with:
```env
VITE_API_URL=http://localhost:5001/api
```

---

## Production Deployment Guide

### Database (MongoDB Atlas)
1. Register on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a Shared cluster (free tier).
3. Under Database Access, create a database user and record the password.
4. Under Network Access, allow access from anywhere (`0.0.0.0/0` - required for Render endpoints).
5. Retrieve your connection string under cluster connection options, replacing `<password>` with your database user's password.

### Backend Hosting (Render)
1. Register on [Render.com](https://render.com).
2. Create a new **Web Service** and link your GitHub repository.
3. Set the following settings:
   - **Environment:** `Node`
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && npm start`
4. Under **Environment Variables**, add the values from your backend `.env` file:
   - `MONGODB_URI` (pointing to MongoDB Atlas connection string)
   - `JWT_SECRET` (production-grade random secret)
   - `GEMINI_API_KEY` (valid Google Gemini API key)
   - `NODE_ENV` (`production`)
   - `PORT` (`5001` or let Render set it)

### Frontend Hosting (Vercel)
1. Register on [Vercel](https://vercel.com).
2. Click **Add New** -> **Project** and import your Git repository.
3. Configure the following project settings:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `frontend`
4. Under **Environment Variables**, configure:
   - `VITE_API_URL` (set to your Render backend web service URL, ending with `/api`, e.g., `https://studyai-api.onrender.com/api`)
5. Click **Deploy**. Vercel will build and serve your frontend client on a secure HTTPS link.
