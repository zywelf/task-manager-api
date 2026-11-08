# Task Manager API

A RESTful API for task management built with Node.js, Express and TypeScript. Features JWT authentication, full CRUD operations for tasks and PostgreSQL as database managed via Prisma ORM. Fully containerized with Docker.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express
- **Language:** TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Auth:** JWT + bcrypt
- **Validation:** Zod
- **Containerization:** Docker + Docker Compose

## Features

- User registration and login with JWT authentication
- Protected routes via auth middleware
- Full CRUD for tasks (create, read, update, delete)
- Input validation with Zod
- Each user can only access their own tasks
- Dockerized for easy setup

## Getting Started

```bash
git clone https://github.com/zywelf/task-manager-api
cd task-manager-api
```

Create a `.env` file in the project root (it is git-ignored, so every machine needs its own):

```env
DATABASE_URL=postgres://postgres:postgres@localhost:5433/task_manager
JWT_SECRET=your_secret_key
```

Generate a strong secret with `openssl rand -hex 32`. Docker Compose reads `JWT_SECRET` from this file; if it is missing you get `The "JWT_SECRET" variable is not set` and tokens are signed with an empty secret.

### With Docker (recommended)

```bash
docker compose up --build -d
docker compose exec api npx prisma migrate deploy   # first run only: creates the tables
```

The image runs `npx prisma generate` before compiling, so the Prisma client does not need to exist locally.

API available at `http://localhost:3000`

### Without Docker

Start only the database with Docker (or use your own PostgreSQL and change `DATABASE_URL`):

```bash
docker compose up -d db
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

### Using it from a phone (Expo app)

`localhost` only works on the computer running the API. A phone on the same Wi-Fi must use the computer's local IP, e.g. `http://192.168.1.212:3000`. Find it with `ip addr` (Linux), `ipconfig` (Windows) or `ipconfig getifaddr en0` (macOS). The IP is different on each machine and can change after reconnecting.

### Troubleshooting

| Problem                                           | Fix                                                                                                                                          |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module '../generated/prisma/client'` | The Prisma client is generated into the git-ignored `src/generated/prisma`. Run `npx prisma generate` (Docker builds do this automatically). |
| `The "JWT_SECRET" variable is not set`            | Create the `.env` file described above.                                                                                                      |
| App shows "Unable to connect to server"           | Check the API is running and the app uses this machine's current local IP.                                                                   |

## API Endpoints

### Auth

| Method | Endpoint           | Description             | Auth |
| ------ | ------------------ | ----------------------- | ---- |
| POST   | /api/auth/register | Register a new user     | No   |
| POST   | /api/auth/login    | Login and get JWT token | No   |

### Tasks

| Method | Endpoint       | Description        | Auth |
| ------ | -------------- | ------------------ | ---- |
| GET    | /api/tasks     | Get all user tasks | Yes  |
| POST   | /api/tasks     | Create a new task  | Yes  |
| PUT    | /api/tasks/:id | Update a task      | Yes  |
| DELETE | /api/tasks/:id | Delete a task      | Yes  |

## Authentication

All task endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

Get the token by calling `POST /api/auth/login`.

## Environment Variables

| Variable     | Description                  |
| ------------ | ---------------------------- |
| DATABASE_URL | PostgreSQL connection string |
| JWT_SECRET   | Secret key for JWT signing   |
| PORT         | Server port (default: 3000)  |
