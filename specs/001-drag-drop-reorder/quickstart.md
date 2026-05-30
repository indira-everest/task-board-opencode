# Quickstart: Drag-and-Drop Card Reordering

## Prerequisites

- Node.js 18+ (with npm)
- A C/C++ compiler toolchain (for building better-sqlite3 native addon)

## Setup

```bash
# From repository root

# Install and start backend
cd backend
npm install
npx tsx src/db/schema.ts   # Create and seed SQLite database
npx tsx src/index.ts        # Start Express server on :3001

# In another terminal — install and start frontend
cd frontend
npm install
npx vite                    # Start Vite dev server on :5173
```

## Configuration

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | `http://localhost:3001` | Backend API base URL |
| `PORT` | `3001` | Express server port |
| `DATABASE_PATH` | `./data/board.db` | SQLite database file path |

## Test

```bash
# Backend tests
cd backend && npx vitest run

# Frontend tests
cd frontend && npx vitest run
```

## Board Seed Data

The schema script (`src/db/schema.ts`) creates 3 default columns:
- To Do (with 2 sample cards)
- In Progress (with 1 sample card)
- Done (empty)

Cards can be reordered via drag-and-drop once the frontend loads column data
from `GET /api/columns`.
