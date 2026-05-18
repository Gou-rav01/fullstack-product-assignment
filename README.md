# Product Store — Fullstack Assignment

A RESTful product management API with a React frontend.

- **Backend:** Node.js + Express + MongoDB + JWT
- **Frontend:** React + Vite + Tailwind CSS
- **Docs:** Swagger UI at `http://localhost:5000/api/docs`

---

## Option A — Docker (recommended)

**Prerequisites:** Docker and Docker Compose installed.

```bash
# 1. Clone / unzip the project
cd fullstack-product-assignment

# 2. Start all services (MongoDB, backend, frontend)
docker compose up --build

# 3. Open the app
#    Frontend → http://localhost:3000
#    API docs  → http://localhost:5000/api/docs
```

To stop:
```bash
docker compose down
```

To also remove the database volume:
```bash
docker compose down -v
```

---

## Option B — Run locally

**Prerequisites:** Node.js 20+, MongoDB running locally or a MongoDB Atlas URI.

### 1. Install dependencies

```bash
# From project root
npm install

# Backend
cd apps/backend && npm install

# Frontend
cd ../frontend && npm install
```

### 2. Configure the backend

```bash
cd apps/backend
cp .env.example .env
```

Edit `.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/productstore   # or your Atlas URI
JWT_SECRET=your_strong_secret_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

### 3. Start the backend

```bash
cd apps/backend
npm run dev
# API running at http://localhost:5000
# Swagger UI  at http://localhost:5000/api/docs
```

Seed demo products and categories:

```bash
cd apps/backend
npm run seed
```

### 4. Start the frontend

```bash
cd apps/frontend
npm run dev
# App running at http://localhost:3000
```

---

## Running tests

### Backend tests

```bash
cd apps/backend
npm install
npm test
```

### Frontend tests

```bash
cd apps/frontend
npm install
npm test
```

---

## First-time login

Register a new account via the UI at `http://localhost:3000` or via cURL:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Your Name","email":"you@example.com","password":"yourpassword"}'
```

Use the returned token to authenticate API requests:

```bash
curl http://localhost:5000/api/products \
  -H "Authorization: Bearer <token>"
```
