# Experiment 9: Developing a REST API Using Express and MongoDB

- **Course Outcome:** CO5
- **Knowledge Level:** K6

## Aim

Create a REST API using Express.js and MongoDB (via Mongoose) supporting `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id` with validation, environment variables, and proper HTTP status codes.

## Files

- `server.js` – Express REST API connected to MongoDB using Mongoose
- `models/Student.js` – Mongoose schema and model (`rollNo`, `name`, `age`, `branch`, `timestamps`)
- `.env.example` – Required environment variable names (`PORT`, `MONGODB_URI`)
- `package.json` – Dependencies (`express`, `mongoose`, `dotenv`)

## Setup & Steps to Run

```bash
cd exp09-student-api
npm install
cp .env.example .env
# Update MONGODB_URI in .env if using MongoDB Atlas
npm start
```

## API Endpoints

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :---: |
| `GET` | `/` | Service status message | `200 OK` |
| `GET` | `/health` | Health check (`{ "status": "ok" }`) | `200 OK` |
| `POST` | `/students` | Create a new student | `201 Created` |
| `GET` | `/students` | Get all students | `200 OK` |
| `GET` | `/students/:id` | Get a single student by MongoDB `_id` | `200 OK` |
| `PUT` | `/students/:id` | Update a student (with schema validation) | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student by MongoDB `_id` | `200 OK` |

## Testing with `curl` / Postman

```bash
# Create
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"rollNo":"CSE201","name":"Anaya","age":20,"branch":"CSE"}'

# Read all
curl http://localhost:3000/students

# Update (replace <ID> with returned _id)
curl -X PUT http://localhost:3000/students/<ID> \
  -H "Content-Type: application/json" \
  -d '{"age":21}'

# Delete
curl -X DELETE http://localhost:3000/students/<ID>
```

## Result

The Express + MongoDB REST API connected successfully using `dotenv` and Mongoose, handled all CRUD operations (`POST`, `GET`, `PUT`, `DELETE`), validated inputs, and returned appropriate HTTP status codes (`200`, `201`, `400`, `404`).

Output screenshot: [`../output/exp09.png`](../output/exp09.png)
