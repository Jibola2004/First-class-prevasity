# 🎓 Student Learning Dashboard

A full-stack web application that helps students track courses, study time, goals, and learning progress through analytics and visual dashboards.

---

## 🚀 Project Overview

Students often struggle to stay consistent and measure real learning progress.  
This application turns learning into **structured data + insights**, helping students:

- Track study sessions across courses
- Set and achieve weekly learning goals
- Visualize progress and consistency
- Stay accountable with clear analytics

---

## 🛠️ Tech Stack

**Frontend**
- React
- React Router
- Tailwind CSS
- Chart.js / Recharts

**Backend**
- Node.js
- Express.js
- JWT Authentication

**Database**
- PostgreSQL (preferred) or MongoDB

**Deployment**
- Frontend: Vercel
- Backend: Render / Railway
- Database: Supabase / Neon

---

## 🔐 Authentication & Authorization

- User registration and login
- JWT-based authentication (access & refresh tokens)
- Protected API routes
- User-specific data isolation

---

## 📚 Core Features

### 1. User Dashboard
- Weekly study summary
- Total hours studied
- Active courses overview
- Progress toward goals

### 2. Courses & Subjects
- Create, edit, and delete courses
- Set weekly study goals per course
- Track progress per subject

### 3. Study Session Tracker
- Log study sessions with:
  - Course
  - Duration (minutes)
  - Date
  - Optional notes
- Input validation and error handling

### 4. Progress Analytics
- Daily and weekly study analytics
- Course-wise breakdown
- Visual charts for trends and insights
- Progress bars for goal completion

### 5. Goals & Consistency
- Weekly learning goals
- Study streak tracking
- Visual indicators for consistency

---

## 🗄️ Database Schema (Simplified)

### Users
- `id`
- `email`
- `password_hash`
- `name`
- `created_at`

### Courses
- `id`
- `user_id`
- `title`
- `weekly_goal_hours`
- `created_at`

### StudySessions
- `id`
- `user_id`
- `course_id`
- `duration_minutes`
- `studied_at`
- `notes`

---

## 🧠 Backend Engineering Highlights

- RESTful API design
- Centralized error handling
- Input validation using Joi / Zod
- Pagination for large datasets
- Secure environment variables
- Proper HTTP status codes
- Middleware-based authentication

---

## 📈 Future Improvements

- Email or notification reminders
- AI-generated study summaries
- Data export (CSV)
- Dark mode
- Admin dashboard for analytics

---

## 🌐 Live Demo

- Frontend: [Live URL]
- Backend API: [API URL]

---

## 🧪 What This Project Demonstrates

- Full-stack application architecture
- Secure authentication and authorization
- Real-world backend logic
- Clean, responsive UI
- Production deployment workflow
- Problem-solving and product thinking

---

## 👤 Author

Built by a full-stack student developer using React and Express.