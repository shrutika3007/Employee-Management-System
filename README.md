# PeopleDesk — Employee Management System

A responsive Employee Management System built using **Node.js, Express.js, EJS, and MySQL**. It is suitable as a learning/portfolio project and runs locally with XAMPP or another MySQL server.

## Features
- Admin login with hashed password and session authentication
- Dashboard with employee, department, pending-leave and attendance summaries
- Employee CRUD (create, view, update, delete) and search
- Department management
- Daily attendance entry and history
- Leave request creation and approval/rejection workflow
- Monthly salary records with allowances, deductions and net salary calculation
- Responsive admin interface

## Technology stack
- Frontend: HTML, CSS, EJS templates
- Backend: Node.js, Express.js
- Database: MySQL
- Authentication: express-session and bcryptjs

## Requirements
- Node.js 18+
- MySQL 8+ or XAMPP (MySQL)
- npm

## Setup on Windows with XAMPP
1. Start **MySQL** in XAMPP Control Panel.
2. Open phpMyAdmin at `http://localhost/phpmyadmin`.
3. Select **Import**, choose `database/schema.sql`, and import it. The script creates the database and tables.
4. Open this project folder in VS Code / terminal.
5. Install dependencies:
   ```bash
   npm install
   ```
6. Copy `.env.example` to `.env` and check your MySQL settings. For a standard XAMPP setup, `DB_USER=root` and `DB_PASSWORD=` (blank).
7. Create the first admin account:
   ```bash
   npm run seed
   ```
8. Start the app:
   ```bash
   npm start
   ```
9. Open `http://localhost:3000`.

## Default admin login
- Email: `admin@example.com`
- Password: `Admin@123`

Change this password and set a strong `SESSION_SECRET` before deploying or using real employee data. The default account is for local demonstration only.

## Project structure
```text
Employee-Management-System/
├── database/schema.sql
├── public/css/style.css
├── scripts/seed-admin.js
├── src/
│   ├── config/db.js
│   ├── middleware/auth.js
│   ├── routes/
│   └── views/
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Important notes
- This is a starter/portfolio application, not a production HR/payroll platform.
- Use test data only. Before public deployment, add CSRF protection, rate limiting, secure production cookies, role-based access, audit logs, validation, backups and a proper password-reset process.
- Never commit `.env`, database passwords, real employee information, or other secrets to GitHub.

## Suggested project description
**PeopleDesk Employee Management System** is a web-based application that helps an organisation manage employee records, departments, attendance, leave requests and monthly salary records from a central admin dashboard. It reduces manual record keeping and provides a single place to maintain basic HR information.
