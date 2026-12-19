# 🏠 Roommate Manager System

**CSE251 Software Engineering — Project Bonus**

A full-stack web application to manage shared dormitory life: supplies, routines, visitor approvals, and safety incidents.

---

## 👥 Team Members

- **Aya** (ID 24100509) — SS7 Daily Management & SS12 Visitors and Safety

---

## 🎯 Subsystems Covered

### SS7: Daily Management
- **SupplyService**: Manage supplies, low-stock alerts
- **RoutineService**: Manage daily/weekly/monthly routines with rotation
- **RecurrenceStrategy**: Daily / Weekly / Monthly (OCP)
- **Scheduler**: Auto-flags overdue tasks

### SS12: Visitors and Safety
- **VisitorRequestManager**: Submit & decide visitor requests
- **VisitLogManager**: Check-in / Check-out / Overstay detection
- **IncidentManager**: Report incidents & SOS
- **EmergencyContactManager**: Manage emergency contacts
- **AlertDispatcher**: Dispatch alerts via AlertStrategy (OCP)

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite + Tailwind CSS |
| Backend | Node.js + Express |
| Database | SQLite + Sequelize ORM |
| Auth | JWT + bcrypt |

---

## 📁 Project Structure
Roommate-Manager/
├── backend/
│ ├── models/ (Sequelize models)
│ ├── routes/ (auth, daily, visitor, safety)
│ ├── database.js
│ ├── server.js
│ └── seed.js
└── frontend/
└── src/
├── pages/
│ ├── Login.jsx
│ ├── student/ (6 pages)
│ └── admin/ (3 pages)
└── services/api.js

---

## 🚀 How to Run

### Backend
```bash
cd backend
npm install
node seed.js
npm run dev      # http://localhost:5000

cd frontend
npm install
npm run dev      # http://localhost:5173

Role	Email	Password
Dorm Admin	admin@test.com	123456
Student	aya@test.com	123456

🧪 Testing the Full Flow
Login as Student → /student

Submit a Visitor Request → Pending

Logout → Login as Admin → /admin → Visitor Approvals → Approve

Logout → Login as Student → Visitors → Check-In → Check-Out

🎨 SOLID Principles Applied
S — Each service has one responsibility

O — New frequency = new RecurrenceStrategy; new alert = new AlertStrategy

L — All strategy subclasses are interchangeable

I — Separate interfaces for Supply and Routine services

D — Services depend on abstractions

🌐 Live Demo
Frontend: (to be added)

Backend: (to be added)

📹 Demo Video
(to be added)
## 🎨 UI Prototype

[Figma Prototype](https://www.figma.com/design/ffzNVBdVsgL1Phrky8pjy7?node-id=6-2&fuid=1716218980804366624) 
