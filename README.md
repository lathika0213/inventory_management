# College Student Management System

## 1. Project introduction

The College Student Management System is a small web application for viewing and managing student records. It has a browser-based dashboard and an Express.js server. The server stores student records in a MySQL database.

## 2. Project objectives

1. Keep student records in a database so they remain available after a page refresh.
2. Provide a simple dashboard for adding, viewing, editing, searching, and removing student records.
3. Show useful counts for students, departments, and first- and second-year students.
4. Demonstrate how a browser interface communicates with a REST API.

## 3. Main features

1. Add, view, update, and delete student records.
2. Search by student name, register number, or email.
3. Filter the student list by department and year.
4. Show dashboard statistics based on the student records returned by the API.
5. Validate required fields and email addresses.
6. Report duplicate register numbers and missing records with clear API errors.
7. Display a health endpoint that checks the MySQL connection.
8. Use a responsive layout for desktop and smaller screens.

## 4. Technology stack and purpose

1. **HTML** builds the page structure and forms.
2. **CSS** styles the dashboard and adapts it to different screen sizes.
3. **Browser JavaScript** handles search, filters, form actions, and API requests.
4. **Node.js** runs the backend JavaScript.
5. **Express.js** serves the frontend and defines the API routes.
6. **dotenv** reads settings from the local `.env` file.
7. **MySQL** stores student records.
8. **mysql2/promise** connects the Express server to MySQL using async/await.
9. **XAMPP** can provide a local MySQL server and phpMyAdmin for database setup.

## 5. Folder structure

```text
StudentManagementWorkshop/
|-- config/
|   `-- db.js                 # MySQL connection pool and configuration checks
|-- database/                 # Reserved for database files; no SQL import file is included
|-- public/
|   |-- css/
|   |   `-- style.css         # Page styles and responsive layout
|   |-- js/
|   |   `-- app.js            # Frontend behavior and API requests
|   `-- index.html            # Main dashboard page
|-- routes/
|   `-- studentRoutes.js      # Student REST API endpoints
|-- .env.example              # Example environment variable names
|-- .gitignore                # Excludes local dependencies and .env
|-- package.json              # Project metadata, scripts, and dependencies
|-- README.md                 # This guide
`-- server.js                 # Express app and server entry point
```

## 6. Important files

1. **`server.js`** loads environment variables, enables JSON request bodies, checks the database in `/api/health`, mounts student routes, serves files from `public/`, and handles errors.
2. **`config/db.js`** checks that the database settings exist and creates a reusable MySQL connection pool.
3. **`routes/studentRoutes.js`** validates student requests and runs parameterized SQL queries for the REST API.
4. **`public/index.html`** contains the dashboard, student table, search and filter controls, form, and details dialog.
5. **`public/js/app.js`** loads and updates records with `fetch()`, and refreshes the table and statistics from API data.
6. **`public/css/style.css`** controls the visual design, focus styles, and desktop and mobile layouts.
7. **`.env.example`** shows which local settings are needed. Copy it to `.env` and edit the copy for your computer.
8. **`package.json`** lists the required Node.js packages and the `npm start` command.

## 7. Software prerequisites

1. Install a current Node.js LTS release. Node.js includes `npm`.
2. Install XAMPP if you want to run MySQL locally.
3. Use a web browser such as Chrome, Edge, Firefox, or Safari.
4. Open a terminal in the `StudentManagementWorkshop` project folder.

## 8. Start MySQL with XAMPP

1. Open the XAMPP Control Panel.
2. Click **Start** next to **MySQL**.
3. Wait until XAMPP shows that MySQL is running.
4. Apache is only needed if you want to use phpMyAdmin. The Express server serves the application itself.

## 9. Create or import the database

The `database/` folder currently has no `.sql` import file. Use phpMyAdmin to create the database and table with the SQL below.

1. Start Apache in XAMPP if it is not already running.
2. Open `http://localhost/phpmyadmin` in your browser.
3. Open the **SQL** tab.
4. Paste and run this script:

```sql
CREATE DATABASE IF NOT EXISTS student_management
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE student_management;

CREATE TABLE IF NOT EXISTS students (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  registerNumber VARCHAR(50) NOT NULL,
  fullName VARCHAR(150) NOT NULL,
  email VARCHAR(254) NOT NULL,
  phone VARCHAR(40) NULL,
  gender VARCHAR(40) NULL,
  department VARCHAR(120) NOT NULL,
  `year` VARCHAR(20) NOT NULL,
  address TEXT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY unique_register_number (registerNumber)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

5. In phpMyAdmin, select `student_management` and confirm it contains a `students` table.
6. If you already have a database with student records, make a backup before changing its structure. This project expects the column names shown above.

## 10. Configure environment variables

1. In the project folder, copy `.env.example` and name the copy `.env`.
   - In PowerShell, run: `Copy-Item .env.example .env`
2. Open `.env` in a text editor.
3. Set `DB_HOST`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME` to match your local MySQL setup.
4. Set `PORT` to the port you want the web server to use. If you omit it, the server uses port `3000`.
5. XAMPP often uses the MySQL user `root` with an intentionally blank password on a local development computer. Leave `DB_PASSWORD` blank only if that matches your own MySQL setup. Do not put real credentials in this README or commit `.env`.
6. Save the file. `.env` is listed in `.gitignore`, and the server only exposes the `public/` directory as static files.

The `.env` file uses this format (replace the values with your own local settings):

```dotenv
DB_HOST=localhost
DB_USER=YOUR_MYSQL_USER
DB_PASSWORD=
DB_NAME=student_management
PORT=3000
```

Replace `YOUR_MYSQL_USER` with your local MySQL user. For a local XAMPP account with no password, leave `DB_PASSWORD` blank as shown. If your account has a password, enter it only in your private `.env` file.

## 11. Install Node.js packages

1. Make sure the terminal is in the project folder (the folder containing `package.json`).
2. Run:

```bash
npm install
```

3. Wait for `dotenv`, `express`, and `mysql2` to install.

## 12. Start the server

1. Confirm MySQL is running and `.env` is configured.
2. Run:

```bash
npm start
```

3. Keep this terminal window open while using the application.
4. To stop the server, press **Ctrl+C** in that terminal.

## 13. Open the application

1. Open `http://localhost:3000` in a browser. If you configured a different `PORT`, use that port instead.
2. The page is served by Express from the `public/` directory.
3. Check the server connection with `http://localhost:3000/api/health`. A successful response reports that the database is connected.

## 14. API endpoint documentation

The API base path is `/api/students`. Send JSON for `POST` and `PUT` requests. Required fields are `registerNumber`, `fullName`, `email`, `department`, and `year`. `phone`, `gender`, and `address` are optional.

Example student JSON:

```json
{
  "registerNumber": "CS2025001",
  "fullName": "Example Student",
  "email": "student@example.edu",
  "phone": "",
  "gender": "",
  "department": "Computer Science",
  "year": "1",
  "address": ""
}
```

1. `GET /api/health` checks MySQL. It returns `200` when connected and `503` when the database is unavailable.
2. `GET /api/students` returns all student records with status `200`.
3. `GET /api/students/:id` returns one record with status `200`. It returns `400` for an invalid ID and `404` when no record has that ID.
4. `POST /api/students` adds a record and returns status `201`. Invalid required fields or email return `400`; a duplicate register number returns `409`.
5. `PUT /api/students/:id` updates an existing record and returns status `200`. It requires the editable fields listed above. Invalid input returns `400`, a duplicate register number returns `409`, and a missing record returns `404`.
6. `DELETE /api/students/:id` removes a record and returns status `200`. An invalid ID returns `400`; a missing record returns `404`.

Successful responses include `success: true` and a `data` value. Error responses include `success: false` and a readable `error` message.

## 15. How CRUD works

CRUD means **Create, Read, Update, and Delete**.

1. **Create:** The Add Student form sends its data to `POST /api/students`. The server validates it and inserts a row in MySQL.
2. **Read:** The page loads the directory from `GET /api/students`. The View action requests one record from `GET /api/students/:id`.
3. **Update:** The Edit action fills the form. Saving sends the changed values to `PUT /api/students/:id`.
4. **Delete:** The Delete action asks for confirmation, then sends `DELETE /api/students/:id`.
5. After a successful change, the page loads the list again. Search and filters operate on the loaded API records, and the dashboard counts are recalculated from those records.

## 16. Common errors and troubleshooting

1. **`Cannot find module 'dotenv'`, `express`, or `mysql2`:** Run `npm install` in the project folder.
2. **Missing database configuration:** Confirm that `.env` exists in the same folder as `server.js` and includes all required variable names. A blank `DB_PASSWORD` is allowed, but the variable still needs to be present.
3. **Database connection refused:** Start MySQL in XAMPP and check that `DB_HOST` points to the computer running MySQL.
4. **Access denied for the database user:** Check `DB_USER` and `DB_PASSWORD` against your local MySQL account. Do not share your password in screenshots or messages.
5. **Unknown database:** Create `student_management` in phpMyAdmin or update `DB_NAME` to the database you created.
6. **Table or column not found:** Create the `students` table with the SQL in section 9. Check the spelling and capitalization of its column names.
7. **Port already in use:** Change `PORT` in `.env` to a free port, restart the server, and open the application using the new port.
8. **Student list cannot load:** Check that the server is running, MySQL is connected, and `/api/health` reports a successful connection.
9. **Duplicate register number:** Register numbers must be unique. Choose another number or edit the existing record.
10. **Changes disappear after refresh:** The browser must be using this Express server and MySQL must be available. The application does not save records in browser storage.

## 17. Limitations and future improvements

1. The project does not include an authentication or permission system.
2. The `database/` folder does not include a ready-made SQL import file; the required setup script is included in this README.
3. The API returns the full student list. Pagination may be useful for larger colleges.
4. Dashboard year statistics currently show first- and second-year counts.
5. The project does not define an automated test script in `package.json`.
6. Future improvements could include authentication, pagination, configurable study years, export tools, and automated API and browser tests.
