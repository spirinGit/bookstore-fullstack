# Backend: Bookstore API

Simple Express + TypeScript backend using Postgres.

Environment (copy `.env.example` to `.env`):
- `DATABASE_URL` — Postgres connection string
- `JWT_SECRET` — secret for signing tokens
- `PORT` — optional, default 4000

Run locally:

```bash
cd backend
npm install
cp .env.example .env
# edit .env (DATABASE_URL, JWT_SECRET)
npm run dev
```

Run Postgres via Docker Compose (recommended for local dev):

```bash
cd backend
docker compose up -d
# then set DATABASE_URL in .env to:
# postgresql://postgres:postgres@localhost:5432/plawdb
```

API overview:
- `POST /auth/register` { email, password, username?, role? }
- `POST /auth/login` { email, password } -> { token }
- `GET /books`
- `POST /books` (admin)
- `DELETE /books/:id` (admin)
- `POST /reservations/books/:id/reserve` (auth)
- `GET /reservations` (admin) / `GET /reservations/my` (user)
