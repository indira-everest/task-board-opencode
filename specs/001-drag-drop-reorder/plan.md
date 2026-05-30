# Implementation Plan: Drag-and-Drop Card Reordering

**Branch**: `001-drag-drop-reorder` | **Date**: 2026-05-30 | **Spec**: `specs/001-drag-drop-reorder/spec.md`

**Input**: Feature specification from `/specs/001-drag-drop-reorder/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Implement drag-and-drop card reordering between columns on a kanban-style task
board. Users can reorder cards via pointer (mouse/touch) or keyboard, with
visual feedback throughout the interaction and position persistence via a REST
API backed by SQLite. Frontend uses React + Vite with @dnd-kit for the
drag-and-drop engine; backend uses Express with better-sqlite3.

## Technical Context

**Language/Version**: TypeScript, Node.js 18+, React 18+

**Primary Dependencies**: React, Vite, Express, @dnd-kit/core,
@dnd-kit/sortable, better-sqlite3

**Storage**: SQLite via better-sqlite3

**Testing**: Vitest + React Testing Library (frontend), Vitest + Supertest
(backend)

**Target Platform**: Modern web browsers (Chrome, Firefox, Safari, Edge)

**Project Type**: Web application (SPA frontend + REST API backend)

**Performance Goals**: Complete drag-drop reorder within 3 seconds (SC-001);
complete keyboard reorder within 5 seconds (SC-002)

**Constraints**: Up to 100 cards across up to 5 columns per board; optimistic UI
with revert on persistence failure (FR-008)

**Scale/Scope**: Single-user board (no authentication)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Rationale |
|-----------|--------|-----------|
| I. Spec-Driven Development | ✅ Pass | spec.md complete: 3 user stories, 9 FRs, 4 SCs, edge cases |
| II. Test-First (NON-NEGOTIABLE) | ✅ Gate | Vitest + RTL + Supertest chosen; tests written before code |
| III. Independent User Stories | ✅ Pass | P1 (pointer drag), P2 (keyboard), P3 (polish) — all independently testable per spec acceptance criteria |
| IV. Design Before Code | ✅ Pass | plan.md, data-model.md, contracts/ created before implementation |
| V. Continuous Validation | ✅ Pass | Compliance verified at each phase gate; no unjustified complexity |

## Project Structure

### Documentation (this feature)

```text
specs/001-drag-drop-reorder/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   ├── cards.md
│   └── columns.md
├── checklists/
│   └── requirements.md  # Spec quality checklist
└── tasks.md             # Phase 2 output (/speckit.tasks)
```

### Source Code (repository root)

```text
frontend/
├── src/
│   ├── components/
│   │   ├── Board.tsx       # DndContext + sensors
│   │   ├── Column.tsx      # SortableContext
│   │   └── Card.tsx        # useSortable item
│   ├── api/
│   │   └── client.ts       # HTTP client for REST API
│   ├── types/
│   │   └── index.ts        # Card, Column interfaces
│   ├── App.tsx
│   └── main.tsx
├── tests/
│   ├── components/
│   └── integration/
├── package.json
└── vite.config.ts

backend/
├── src/
│   ├── routes/
│   │   ├── cards.ts         # PATCH /api/cards/:id/position
│   │   └── columns.ts       # GET /api/columns
│   ├── db/
│   │   ├── schema.ts        # CREATE TABLE + migrations
│   │   └── seed.ts          # 3 default columns + sample cards
│   ├── types/
│   │   └── index.ts
│   └── index.ts             # Express entry point
├── tests/
│   ├── routes/
│   └── integration/
├── package.json
└── tsconfig.json
```

**Structure Decision**: Web application layout with separate `frontend/` and
`backend/` directories. Frontend is a Vite React SPA; backend is an Express REST
API. This separation allows independent testing and deployment of each layer.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations — constitution check passes. Complexity is appropriate for a
single-user kanban board with 2 projects (frontend + backend) justified by the
SPA + REST API architecture pattern.
