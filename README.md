# Smart Appointment Scheduling System
**Tech Stack:** Java 17, Spring Boot 3.2, MySQL, React.js, REST APIs, Spring Mail

---

## Prerequisites — Install These First

| Tool | Version | Download |
|------|---------|----------|
| Java JDK | 17+ | https://adoptium.net |
| Maven | 3.8+ | https://maven.apache.org/download.cgi |
| MySQL | 8.0+ | https://dev.mysql.com/downloads/installer/ |
| Node.js | 18+ | https://nodejs.org |
| IDE | IntelliJ IDEA (recommended) | https://www.jetbrains.com/idea/ |

---

## Project Structure

```
smart-appointment/
├── backend/                  ← Spring Boot (Java)
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/appointment/
│       │   ├── SmartAppointmentApplication.java   ← Main class
│       │   ├── model/        Appointment.java, Doctor.java
│       │   ├── repository/   AppointmentRepository, DoctorRepository
│       │   ├── service/      AppointmentService, EmailService
│       │   ├── controller/   AppointmentController, DoctorController
│       │   └── config/       SecurityConfig.java
│       └── resources/
│           └── application.properties             ← DB + email config
├── frontend/                 ← React.js
│   ├── package.json
│   └── src/
│       ├── App.js
│       ├── index.css
│       ├── services/api.js
│       └── components/
│           ├── BookAppointment.js
│           ├── MyAppointments.js
│           └── AdminDashboard.js
└── database_setup.sql        ← Run this in MySQL
```

---

## STEP 1 — Set Up MySQL Database

### Option A: MySQL Workbench
1. Open MySQL Workbench
2. Connect to your local server
3. Open `database_setup.sql`
4. Click the ⚡ Execute button

### Option B: Command Line
```bash
mysql -u root -p
# Enter your password
source C:/path/to/smart-appointment/database_setup.sql
```

This creates the `smart_appointment` database and inserts 6 sample doctors.

---

## STEP 2 — Configure the Backend

Open `backend/src/main/resources/application.properties`

**Update these two things:**

```properties
# 1. Your MySQL password
spring.datasource.password=YOUR_MYSQL_PASSWORD_HERE

# 2. Your Gmail for sending confirmation emails
spring.mail.username=your_email@gmail.com
spring.mail.password=your_16_char_app_password
```

### How to get Gmail App Password (for email feature):
1. Go to https://myaccount.google.com/security
2. Enable 2-Step Verification if not already on
3. Search "App passwords" → Generate one for "Mail"
4. Copy the 16-character password → paste into `application.properties`

> **Note:** If you skip email setup, the app still works — booking/cancellation just won't send emails. You'll see a console error but nothing will crash.

---

## STEP 3 — Run the Backend (Spring Boot)

### Option A: IntelliJ IDEA (Recommended)
1. Open IntelliJ IDEA
2. File → Open → select the `backend/` folder
3. Wait for Maven to download dependencies (first time takes 2–3 min)
4. Open `SmartAppointmentApplication.java`
5. Click the green ▶ Run button
6. Watch the console — look for:
   ```
   Started SmartAppointmentApplication in 3.2 seconds
   ```

### Option B: Command Line
```bash
cd smart-appointment/backend
mvn spring-boot:run
```

Backend runs on: **http://localhost:8080**

---

## STEP 4 — Run the Frontend (React)

Open a **new terminal** (keep the backend terminal running):

```bash
cd smart-appointment/frontend
npm install          # First time only — downloads node_modules
npm start            # Starts React dev server
```

React app opens automatically at: **http://localhost:3000**

---

## STEP 5 — Test the App

| Page | URL | What to do |
|------|-----|------------|
| Home | http://localhost:3000 | See features overview |
| Book | http://localhost:3000/book | Fill form, select doctor + slot, submit |
| My Appointments | http://localhost:3000/my-appointments | Enter email to see bookings |
| Admin | http://localhost:3000/admin | View all appointments, change status |

### Quick Test:
1. Go to **Book** page
2. Fill in your name + email
3. Select "General Medicine" → "Dr. Priya Singh"
4. Pick tomorrow's date → available slots will load
5. Click a slot → submit
6. Check your email for confirmation ✉️
7. Go to **Admin** → see your booking in the table

---

## REST API Reference (for Postman testing)

```
POST   /api/appointments              → Book appointment
GET    /api/appointments              → Get all (admin)
GET    /api/appointments/{id}         → Get by ID
GET    /api/appointments/patient/{email} → Get by patient email
PUT    /api/appointments/{id}/cancel  → Cancel
PUT    /api/appointments/{id}/status?status=COMPLETED → Update status
GET    /api/appointments/slots?doctorName=Dr. Priya Singh&date=2026-06-15 → Available slots
GET    /api/appointments/analytics    → Admin stats
GET    /api/doctors                   → All doctors
GET    /api/doctors/department/Cardiology → By department
```

---

## Common Errors & Fixes

| Error | Fix |
|-------|-----|
| `Access denied for user 'root'` | Wrong MySQL password in `application.properties` |
| `Unknown database 'smart_appointment'` | Run `database_setup.sql` first |
| `Port 8080 already in use` | Change `server.port=8081` in `application.properties` |
| `npm command not found` | Install Node.js from nodejs.org |
| Slots not loading | Make sure backend is running on port 8080 |
| Email not sending | Double-check App Password; Gmail 2FA must be ON |

---

## Features Implemented

- Real-time slot availability per doctor per date
- Priority-based scheduling (Emergency auto-assigned earliest slot)
- Doctor daily appointment limit enforcement
- Email confirmation on booking
- Email notification on cancellation
- Admin dashboard with status management
- Analytics by department and status
- Cancel appointment from patient view
- Responsive design

---

*Built with Java 17 · Spring Boot 3.2 · MySQL · React.js · Spring Mail*
