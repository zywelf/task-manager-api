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

### With Docker (recommended)

```bash
git clone https://github.com/zywelf/task-manager-api
cd task-manager-api
```

Create a `.env` file:
JWT_SECRET=your_secret_key

Then run:

```bash
docker compose up --build
docker compose exec api npx prisma migrate deploy
```

API available at `http://localhost:3000`

### Without Docker

```bash
npm install
npx prisma migrate dev
npm run dev
```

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
Authorization: Bearer <your_jwt_token>

Get the token by calling `POST /api/auth/login`.

## Environment Variables

| Variable     | Description                  |
| ------------ | ---------------------------- |
| DATABASE_URL | PostgreSQL connection string |
| JWT_SECRET   | Secret key for JWT signing   |
| PORT         | Server port (default: 3000)  |
