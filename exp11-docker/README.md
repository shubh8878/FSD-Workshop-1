# Experiment 11: Dockerizing a Node.js and MongoDB Application (Value Added)

- **Course Outcome:** CO5
- **Knowledge Level:** K6

## Aim

Write a `Dockerfile` for a Node.js and Express API application, build a Docker image (`fsd-student-api`), run the container locally with environment variables (`PORT`, `MONGODB_URI`), and connect it to MongoDB.

## Files

- `Dockerfile` – Multi-layer build using `node:22-alpine` and `npm ci --omit=dev`
- `.dockerignore` – Excludes `node_modules`, `.env`, `.git`, and logs from build context
- `docker-compose.yml` – Optional Compose setup to start both `mongo:7` and `fsd-student-api`
- `server.js`, `models/Student.js`, `package.json`, `package-lock.json` – Student REST API (from Exp 9)
- `.env.example` – Example environment variables (no real credentials)

## Steps to Run (Standalone Docker)

```bash
cd exp11-docker

# 1. Build the Docker image
docker build -t fsd-student-api .

# 2. Run MongoDB container on a shared network
docker network create fsd-net
docker run -d --name mongo --network fsd-net mongo:7

# 3. Run the API container connected to MongoDB
docker run -d --name student-api --network fsd-net -p 3000:3000 \
  -e PORT=3000 \
  -e MONGODB_URI=mongodb://mongo:27017/studentDB \
  fsd-student-api

# 4. Inspect container and logs
docker ps
docker logs student-api

# 5. Test endpoints
curl http://localhost:3000/
curl http://localhost:3000/health

# 6. Cleanup after testing
docker stop student-api mongo && docker rm student-api mongo && docker network rm fsd-net
```

## Steps to Run (Docker Compose)

```bash
docker compose up --build -d
docker compose logs -f
docker compose down
```

## Result

The `fsd-student-api` Docker image built cleanly using `node:22-alpine` and `npm ci --omit=dev`. The running container connected to MongoDB via runtime environment variables, showed healthy status in `docker ps` and `docker logs`, and served `Student API is running` on `http://localhost:3000/`.

Output screenshot: [`../output/exp11.png`](../output/exp11.png)
