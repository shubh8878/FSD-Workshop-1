# Experiment 12: Student Management System Using MERN, Docker and Render (Value Added)

- **Course Outcome:** CO5
- **Knowledge Level:** K6

## Aim

Create a full-stack Student Management System using **React (Vite)**, **Express.js**, and **MongoDB (Mongoose)**, containerize it with **Docker**, and configure deployment on **Render**.

## Project Structure

```text
exp12-mern-student-system/
├── backend/
│   ├── models/Student.js
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   ├── .dockerignore
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── StudentForm.jsx
│   │   │   └── StudentList.jsx
│   │   ├── services/studentService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   ├── .env.example
│   ├── .dockerignore
│   ├── nginx.conf
│   └── Dockerfile
├── docker-compose.yml
├── render.yaml
└── README.md
```

## Features

- Add, list, edit, and delete student records (`rollNo`, `name`, `age`, `branch`)
- Persistent storage in MongoDB via Mongoose with schema validation and unique `rollNo`
- CORS configured via `CLIENT_ORIGIN` environment variable
- Frontend API client using `import.meta.env.VITE_API_BASE_URL`
- Multi-stage Docker builds (`node:22-alpine` backend, `node:22-alpine` → `nginx:alpine` frontend)
- Render blueprint (`render.yaml`) for separate backend web service + frontend static site

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Health check (`{ "status": "ok" }`) |
| `GET` | `/api/students` | List all students |
| `POST` | `/api/students` | Add a new student |
| `PUT` | `/api/students/:id` | Update a student |
| `DELETE` | `/api/students/:id` | Delete a student |

## Run Locally

### Option A: Development Mode

```bash
# Terminal 1 – Backend
cd exp12-mern-student-system/backend
npm install
cp .env.example .env
npm run dev

# Terminal 2 – Frontend
cd exp12-mern-student-system/frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

### Option B: Docker Compose

```bash
cd exp12-mern-student-system
docker compose up --build -d
# Frontend: http://localhost:5173 | Backend: http://localhost:5000
docker compose down
```

## Deploy on Render

1. Push the repository to GitHub.
2. On Render, click **New → Blueprint** and select this repository (reads `render.yaml`), **or** create two services manually:
   - **Web Service (Backend):** Root Directory `exp12-mern-student-system/backend`, Environment Variables: `MONGODB_URI`, `CLIENT_ORIGIN` (your frontend Render URL), `PORT=5000`.
   - **Static Site (Frontend):** Root Directory `exp12-mern-student-system/frontend`, Build Command `npm ci && npm run build`, Publish Directory `dist`, Environment Variable: `VITE_API_BASE_URL` (your deployed backend Render URL).
3. Never commit `.env` or real database credentials to GitHub, and never put secrets in `VITE_` variables.

## Result

The full-stack MERN Student Management System builds cleanly, persists student records in MongoDB across page reloads, supports full CRUD operations through the React UI, and includes Docker and Render deployment configurations.

Output screenshots:
- Live React UI: [`../output/exp12.png`](../output/exp12.png)
- API verification: [`../output/exp12-api.png`](../output/exp12-api.png)
