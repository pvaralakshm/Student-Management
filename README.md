# Campusly Student Management System

A responsive React dashboard for student administration, with a Spring Boot REST API and MySQL persistence. The frontend starts in demo mode and saves changes in the browser, so you can explore the complete UI without starting a database.

## Requirements

- Node.js 20.19+ (or 22.12+) and npm
- Java 17+
- Maven 3.8+
- MySQL 8+ (only needed for live API mode)

## Run the frontend in demo mode

From the project root:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). Demo records and CRUD changes are stored in browser local storage.

## Run with Spring Boot and MySQL

1. Start MySQL and create the database:

   ```sql
   CREATE DATABASE student_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

   `database/schema.sql` contains the same setup. Hibernate creates the `students` table and the API seeds three example rows if the table is empty.

2. Set database credentials in PowerShell (replace the values for your local setup):

   ```powershell
   $env:DB_USERNAME = "root"
   $env:DB_PASSWORD = "your-mysql-password"
   ```

   The default JDBC URL is `jdbc:mysql://localhost:3306/student_management`. Override it with `DB_URL` if needed.

3. Start the API:

   ```powershell
   cd backend
   mvn spring-boot:run
   ```

   The API listens on `http://localhost:8080`; CORS defaults to `http://localhost:5173`.

4. In a second terminal, set up live frontend mode at the project root:

   ```powershell
   Copy-Item frontend\.env.example frontend\.env
   ```

   Set `VITE_DEMO_MODE=false` in `frontend/.env` and leave `VITE_API_BASE_URL=http://localhost:8080/api`. Restart Vite after changing environment variables.

### REST endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/students` | List students |
| `GET` | `/api/students/{id}` | Get a student |
| `POST` | `/api/students` | Create a student |
| `PUT` | `/api/students/{id}` | Update a student |
| `DELETE` | `/api/students/{id}` | Delete a student |

Student email addresses must be unique. Invalid requests return `400`, missing IDs return `404`, and duplicate emails return `409`.

## Deploy the frontend to Vercel

Vercel hosts the React/Vite frontend; it does not run this Spring Boot service or provide MySQL. Deploy the backend and database separately (for example, on a Java/container host and a managed MySQL provider) before switching to live mode.

1. Push this repository to GitHub and import it in Vercel.
2. Keep the project root set to the repository root. `vercel.json` specifies `npm install`, `npm run build`, and `frontend/dist`.
3. Add these Vercel project environment variables:
   - `VITE_DEMO_MODE` = `false`
   - `VITE_API_BASE_URL` = `https://<your-api-host>/api`
4. Configure the backend environment variables `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, and `CORS_ALLOWED_ORIGINS`. Set the CORS value to your Vercel site origin (no trailing slash).
5. Redeploy after setting environment variables.

For a frontend-only preview, leave `VITE_DEMO_MODE=true`; no backend is needed. The included `backend/Dockerfile` can be used to build the Java API container. Keep database credentials in hosting-provider secrets, never in the frontend or source control.

## Project layout

```text
frontend/    React, Vite, Router, Axios, responsive UI
backend/     Spring Boot REST API, validation, JPA, MySQL
database/    MySQL database initialization
vercel.json  Vercel SPA build and route configuration
```

## Useful commands

```powershell
npm run build
cd backend
mvn test
mvn package
```
