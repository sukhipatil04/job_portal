# 💼 Job Portal Management System

A full-stack job portal web application with role-based dashboards for Job Seekers, Employers, and Admins. Built with React.js, Node.js, Express, and MySQL.

---

## ✨ Features

### 👤 Job Seeker
- Register & login securely
- Browse and search job listings
- Apply for jobs with resume upload
- View application status

### 🏢 Employer
- Post and manage job listings
- View applicants for each job
- Download applicant resumes

### 🛡️ Admin
- Manage all users (seekers & employers)
- Monitor all job postings
- Full platform control

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React.js | UI library |
| React Router DOM | Client-side routing |
| Tailwind CSS v3.3.0 | Styling |
| Axios | HTTP requests |

### Backend
| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express.js | Web framework |
| MySQL (XAMPP) | Database |
| JWT | Authentication |
| Bcrypt | Password hashing |
| Multer | Resume file uploads |
| CORS | Cross-origin requests |
| Dotenv | Environment variables |

---

## 📁 Project Structure


job-portal/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       │   ├── SeekerDashboard.jsx
│       │   ├── EmployerDashboard.jsx
│       │   └── AdminDashboard.jsx
│       ├── context/
│       └── App.jsx
│
├── backend/
│   ├── routes/
│   │   ├── auth.js
│   │   ├── jobs.js
│   │   └── users.js
│   ├── middleware/
│   │   └── verifyToken.js
│   ├── controllers/
│   ├── uploads/
│   ├── db.js
│   ├── server.js
│   └── .env


---

## ⚙️ Getting Started

### Prerequisites
- Node.js installed
- XAMPP installed and running (MySQL on port 3307)
- npm or yarn

---

### 1. Clone the Repository

bash
git clone https://github.com/sukhipatil04/job_portal.git
cd job_portal


---

### 2. Backend Setup

bash
cd backend
npm install


Create a .env file in the backend/ folder:

env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=job_portal
DB_PORT=3307
JWT_SECRET=your_secret_key


Start the backend server:

bash
node server.js


---

### 3. Frontend Setup

bash
cd frontend
npm install
npm start


Frontend runs on: http://localhost:3000  
Backend runs on: http://localhost:5000

---

### 4. Database Setup

- Open XAMPP and start *Apache* and *MySQL*
- Open *phpMyAdmin* at http://localhost/phpmyadmin
- Create a database named job_portal
  

---

## 🔐 Authentication Flow


User registers → Password hashed with Bcrypt
User logs in → JWT token generated with role
Token stored in frontend → Sent with every request
Backend verifyToken middleware → Decodes role
Correct dashboard rendered based on role


---

## 📂 Resume Upload

- Resumes are uploaded using *Multer*
- Stored in backend/uploads/ folder
- Employers can view and download resumes from their dashboard
---
  ## 🎨 UI Design

- Dark navy *glassmorphism* design
- Built with *inline styles* and *Tailwind CSS*
- Fully responsive layout

---
## 👨‍💻 Author
Sukhi Patil
