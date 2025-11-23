# HRMS – Human Resource Management System

A full-stack Human Resource Management System with authentication, employee management, team management, and audit logs.

```
hrms/
 ├── frontend/   (React + Vite + Tailwind)
 └── backend/    (Node.js + Express + Sequelize + PostgreSQL)
```

## 🚀 Features

### 🔐 Authentication

- Register organisation + admin user
- Login with JWT
- Secure protected routes

### 🧑‍💼 Employees

- Create, update, delete employees
- List all employees
- Assign employees to teams

### 👥 Teams

- Create, update, delete teams
- Assign/unassign employees
- Get all employees in a team
- Employee count in team list API

### 🏢 Organisation

- View organisation details
- Update organisation

### 📜 Logs

- Audit trail for user actions

---

## 📂 Project Structure

```
hrms/
 ├── backend/
 │    ├── migrations/
 │    ├── seeders/
 │    ├── models/
 │    ├── src/
 │    │    ├── routes/
 │    │    ├── controllers/
 │    │    ├── middlewares/
 │    │    └── index.js
 │    └── .env
 └── frontend/
      ├── src/
      ├── index.html
      └── .env
```

---

## ⚙️ Backend Setup (Node.js + Express + PostgreSQL)

### 1️⃣ Install dependencies

```bash
cd backend
npm install
```

### 2️⃣ Configure Environment Variables

Create `.env` inside **backend/**:

```
PORT=5000
JWT_SECRET=your_jwt_secret

# DB (Local or Supabase)
DB_USER=postgres
DB_PASS=yourpassword
DB_NAME=hrms_db_dev
DB_HOST=localhost
DB_PORT=5432

# Full DB URL (optional for production)
DATABASE_URL=your-supabase-connection-pooler-url
```

### 3️⃣ Run Migrations

```bash
npx sequelize-cli db:migrate
```

### 4️⃣ Run Seeders (optional)

```bash
npx sequelize-cli db:seed:all
```

### 5️⃣ Start Backend Server

```bash
npm run start
```

---

## 🎨 Frontend Setup (React + Vite + Tailwind)

### 1️⃣ Install dependencies

```bash
cd frontend
npm install
```

### 2️⃣ Create Vite .env

Inside `frontend/.env`:

```
VITE_API_URL=http://localhost:5000/api
```

### 3️⃣ Start development server

```bash
npm run dev
```

---

## 📘 Backend API Endpoints

### 🔐 Auth Routes

| Method | Endpoint           | Description                        |
| ------ | ------------------ | ---------------------------------- |
| POST   | /api/auth/register | Register organisation + admin user |
| POST   | /api/auth/login    | Login user                         |

### 🏢 Organisation Routes

| Method | Endpoint                 | Description              |
| ------ | ------------------------ | ------------------------ |
| GET    | /api/organisation/me     | Get organisation details |
| PUT    | /api/organisation/update | Update organisation      |

### 🧑‍💼 Employee Routes

| Method | Endpoint          | Description        |
| ------ | ----------------- | ------------------ |
| GET    | /api/employee     | Get all employees  |
| GET    | /api/employee/:id | Get employee by ID |
| POST   | /api/employee     | Create employee    |
| PUT    | /api/employee/:id | Update employee    |
| DELETE | /api/employee/:id | Delete employee    |

### 👥 Team Routes

| Method | Endpoint                | Description              |
| ------ | ----------------------- | ------------------------ |
| GET    | /api/team               | List all teams           |
| GET    | /api/team/:id/employees | List employees in a team |
| POST   | /api/team               | Create team              |
| PUT    | /api/team/:id           | Update team              |
| DELETE | /api/team/:id           | Delete team              |
| POST   | /api/team/:id/assign    | Assign employee          |
| POST   | /api/team/:id/unassign  | Unassign employee        |

### 📜 Log Routes

| Method | Endpoint      | Description   |
| ------ | ------------- | ------------- |
| GET    | /api/logs     | Get all logs  |
| GET    | /api/logs/:id | Get log by ID |

---

## 🚀 Production Build

### Frontend

```bash
cd frontend
npm run build
```

### Backend

```bash
cd backend
npm run start
```

Ensure `VITE_API_URL` points to your deployed backend.

---

## 🧪 Testing with Postman

- Import the provided Postman collection
- Login → copy JWT token
- Add header: `Authorization: Bearer <token>`
- Test all modules (Employee, User, Team, Organisation, Logs)

---

## 📌 Notes

- Employees **cannot** log in (only users).
- Each user belongs to one organisation.
- Employees belong to organisations and can be assigned to teams.
- Migrations + seeders should be version controlled.
