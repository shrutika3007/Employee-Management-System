# PeopleDesk – Employee Management System

A full-stack Employee Management System built to simplify employee data management and daily HR operations. The application provides an admin dashboard to manage employees, departments, attendance, leave requests, and salary records.

## Project Overview

PeopleDesk is a web-based HR management application developed using Node.js, Express.js, EJS, and MySQL. It provides a centralized platform for administrators to manage employee information and maintain organizational records.

## Features

### 1. Admin Authentication
- Secure admin login.
- Session-based authentication.
- Protected application routes.
- Logout functionality.

### 2. Dashboard
- Overview of total employees.
- Department statistics.
- Attendance summary.
- Pending leave requests.

### 3. Employee Management
- Add new employees.
- View employee records.
- Update employee details.
- Delete employee records.
- Search employees.
- Manage employee status.

### 4. Department Management
- View departments.
- Add departments.
- Manage department records.

### 5. Attendance Management
- View attendance records.
- Mark employee attendance.
- Manage attendance information.

### 6. Leave Management
- View leave requests.
- Manage employee leave applications.
- Approve or reject leave requests.
- Track leave request status.

### 7. Salary Management
- Maintain employee salary records.
- View salary information.
- Manage salary details.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure |
| CSS3 | Styling and layout |
| JavaScript | Client-side functionality |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| EJS | Server-side templating |
| MySQL | Relational database |
| MySQL Workbench | Database management |
| npm | Package management |
| Git & GitHub | Version control |

## Project Structure

```text
Employee-Management-System/
│
├── database/
│   └── schema.sql
│
├── public/
│   └── css/
│       └── style.css
│
├── scripts/
│   └── seed-admin.js
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── middleware/
│   │   └── auth.js
│   │
│   ├── routes/
│   │   ├── auth.js
│   │   ├── dashboard.js
│   │   ├── employees.js
│   │   ├── departments.js
│   │   ├── attendance.js
│   │   ├── leaves.js
│   │   └── salaries.js
│   │
│   └── views/
│       ├── employees/
│       ├── partials/
│       ├── dashboard.ejs
│       ├── departments.ejs
│       ├── attendance.ejs
│       ├── leaves.ejs
│       ├── salaries.ejs
│       └── login.ejs
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Requirements

Before running this project, install:

- Node.js (LTS version)
- MySQL Server
- MySQL Workbench
- Visual Studio Code
- Git (optional)

## Installation and Setup

Follow these steps to run the project locally on Windows.

### Step 1: Clone the Repository

```bash
git clone https://github.com/shrutika3007/Employee-Management-System.git
```

Navigate to the project folder:

```bash
cd Employee-Management-System
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure MySQL Database

1. Start your MySQL Server.
2. Open MySQL Workbench.
3. Connect to your local MySQL Server instance.
4. Open the `database/schema.sql` file from this project.
5. Execute the complete SQL script using the Execute button.
6. Verify that the `employee_management_system` database and its tables have been created.

### Step 4: Configure Environment Variables

Create a new file named `.env` in the root project directory.

Use `.env.example` as a reference and add the following configuration:

```env
PORT=3000
SESSION_SECRET=your_secret_key
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=employee_management_system
```

Replace `your_mysql_password` with your own MySQL Server password.

**Important:** Never upload your `.env` file or database password to GitHub.

### Step 5: Create Admin Account

Run the following command:

```bash
npm run seed
```

This creates the default administrator account.

### Step 6: Start the Application

```bash
npm start
```

The application will run at:

http://localhost:3000

## Default Admin Login

Use the following credentials for the initial local demo account:

| Field | Value |
|---|---|
| Email | admin@example.com |
| Password | Admin@123 |

Change the default password before using the application in a real environment.

## Database

The application uses MySQL as its relational database.

The database schema is available in:

`database/schema.sql`

The database stores information related to:

- Administrators
- Employees
- Departments
- Attendance
- Leave requests
- Salary records

## Security Notes

- Database credentials are stored in environment variables.
- The `.env` file is excluded from Git tracking.
- Authentication middleware protects restricted routes.
- Do not use default demo credentials in production.
- Configure a strong session secret before deployment.

## Future Improvements

- Role-based access for different HR users.
- Employee profile management.
- Automated attendance reports.
- Payroll calculations and payslip generation.
- Export employee records to Excel or PDF.
- Responsive improvements for mobile devices.

## Author

**Shrutika Jaware**

GitHub: [@shrutika3007](https://github.com/shrutika3007)

## Repository

[Employee Management System – GitHub](https://github.com/shrutika3007/Employee-Management-System)