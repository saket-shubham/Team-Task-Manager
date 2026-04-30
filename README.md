# Team Task Manager

A complete production-ready Team Task Manager web application with role-based access control, project and task management, authentication, dashboard reporting, and responsive UI.

## 🚀 Project Overview

This repository contains a full-stack task management app built with:

- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express.js + MongoDB + Mongoose
- Auth: JWT authentication + bcrypt password hashing
- Deployment-ready configuration for Railway and Vercel

Users can sign up, log in, create and manage projects, assign tasks to team members, update task status, and track progress from a dashboard.

## ✨ Features

- Signup / Login with JWT authentication
- Role-based access control: `admin` and `member`
- Project creation and team management
- Task creation, assignment, and status updates
- Dashboard statistics: total, pending, completed, overdue tasks
- REST API architecture
- MongoDB relationships with Mongoose populate
- Mobile-responsive UI

## 📁 Project Structure

```
backend/
  ├── config/
  ├── controllers/
  ├── middleware/
  ├── models/
  ├── routes/
  ├── utils/
  ├── server.js
  ├── package.json
  ├── .env.example
frontend/
  ├── public/
  ├── src/
  ├── package.json
  ├── tailwind.config.js
  ├── postcss.config.js
  ├── .env.example
README.md
.gitignore
```

## 🔧 Tech Stack

- React
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcryptjs
- dotenv
- cors

## ⚙️ Installation

### Backend Setup

1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
4. Update `.env` with your MongoDB connection and JWT secret.

### Frontend Setup

1. Open a separate terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
4. Update `VITE_API_BASE_URL` with your backend URL, for example:
   ```bash
   VITE_API_BASE_URL=http://localhost:5000
   ```

## ▶️ Running Locally

### Start Backend

```bash
cd backend
npm run dev
```

### Start Frontend

```bash
cd frontend
npm run dev
```

Then open the Vite development URL shown in the terminal (usually `http://localhost:5173`).

## 🧩 Environment Variables

### Backend `.env`

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/team-task-manager?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_here
TOKEN_EXPIRES_IN=7d
```

### Frontend `.env`

```env
VITE_API_BASE_URL=http://localhost:5000
```

## 📡 API Routes

### Auth
- `POST /api/auth/signup` – Register a new user
- `POST /api/auth/login` – Authenticate and receive a token

### Projects
- `POST /api/projects` – Create a new project (admin only)
- `GET /api/projects` – Get project list
- `GET /api/projects/:id` – Get project details
- `PUT /api/projects/:id` – Update a project (admin only)
- `DELETE /api/projects/:id` – Delete a project (admin only)

### Tasks
- `POST /api/tasks` – Create a task (admin only)
- `GET /api/tasks` – Get tasks for admin or member
- `GET /api/tasks/:id` – Get a specific task
- `PUT /api/tasks/:id` – Update a task
- `DELETE /api/tasks/:id` – Delete a task (admin only)

### Dashboard
- `GET /api/dashboard` – Get task statistics for the authenticated user

### Users
- `GET /api/users` – List all users (admin only)

## Demo Accounts

Use these credentials to log in immediately:

- Admin user:
  - Email: `admin@teammanager.com`
  - Password: `Admin123`
- Member user:
  - Email: `member@teammanager.com`
  - Password: `Member123`

## ☁️ Deployment

### Backend Deployment on Railway

1. Create a Railway project and connect your GitHub repository.
2. Set the root path to `backend`.
3. Add environment variables on Railway:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `TOKEN_EXPIRES_IN`
   - `PORT` (optional)
4. Deploy the service.

### Frontend Deployment on Vercel

1. Create a Vercel project and connect your GitHub repository.
2. Set the root path to `frontend`.
3. Add environment variables on Vercel:
   - `VITE_API_BASE_URL` set to your Railway backend URL.
4. Deploy the app.

## 📌 Notes

- The first user to sign up becomes an admin.
- Admins can create projects, create tasks, assign tasks, and view all team data.
- Members can view assigned tasks and update task status.

## 📸 Screenshots

Add screenshots here when available.

## 🎥 Demo Video

Add a project demo URL or video link here when ready.
