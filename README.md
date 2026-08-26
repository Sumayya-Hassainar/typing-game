# Typing Speed Game

Full-stack typing speed game. Users type 20 randomly generated letters as fast
as possible; each wrong keypress adds a 0.5s penalty. Scores are saved per user
and ranked on a leaderboard (lower time = better).

## Stack

- **Frontend**: React + Vite + TypeScript, `graphql-request`, React Router
- **Backend**: Bun + TypeScript, GraphQL Yoga, Prisma, PostgreSQL, JWT + bcrypt
- **Infra**: Docker Compose (Postgres + backend)

## Project structure

```
backend/    GraphQL API, Prisma schema/migrations, tests
frontend/   React app (game, auth, leaderboard)
docker-compose.yml
```

## Running locally (recommended: Docker Compose)

1. Copy the root env file:
   ```bash
   cp .env.example .env
   ```
2. Start Postgres + backend:
   ```bash
   docker compose up --build
   ```
   This runs `prisma migrate deploy` automatically before starting the server.
   GraphQL playground: http://localhost:4000/graphql

3. Run the frontend separately (Vite dev server isn't containerized by default):
   ```bash
   cd frontend
   cp .env.example .env
   npm install
   npm run dev
   ```
   App: http://localhost:5173

## Running without Docker

**Backend**
```bash
cd backend
cp .env.example .env       # point DATABASE_URL at your local Postgres
bun install
bunx prisma migrate dev
bun run dev
```

**Frontend**
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Tests

```bash
cd backend
bun test
```

Tests expect `DATABASE_URL` to point at a disposable database (not production
data) — they wipe tables between test cases.

## Key technical decisions

- **Score formula**: `totalTimeMs = rawTimeMs + penaltyMs`, where
  `penaltyMs = wrongAttempts * 500`. This is validated server-side in
  `saveGameResultSchema` — a submission where `penaltyMs` doesn't match
  `wrongAttempts * 500`, or where `correctCount !== 20`, is rejected. This
  stops a modified client from faking a win.
- **Leaderboard** shows each player's personal best (not every game), ranked
  ascending, matching the spec's example table.
- **Local high score** (`localStorage`) is a fast-path UI fallback so a guest
  (not logged in) still sees "new best" feedback instantly. Once logged in,
  the backend's `myBestScore` query is the source of truth.
- **Auth**: JWT issued on register/login, sent as `Authorization: Bearer <token>`.
  `saveGameResult`, `myGameHistory`, and `myBestScore` all require a valid
  token and are scoped to `ctx.user.userId` — one user can't read or write
  another user's results.
- **Resolvers stay thin**: input validation (zod) and business logic live in
  `validation/` and `services/`, resolvers just wire them together. Keeps the
  GraphQL layer testable without spinning up a server.

## Known limitations / not implemented

- No refresh tokens — JWT expires per `JWT_EXPIRES_IN` and the user must log
  in again.
- No rate limiting on auth mutations.
- Frontend uses a hidden input + window keydown listener for focus handling
  rather than a fully custom on-screen keyboard.
