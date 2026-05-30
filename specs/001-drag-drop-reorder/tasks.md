# Tasks: Drag-and-Drop Card Reordering

**Input**: Design documents from `/specs/001-drag-drop-reorder/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are REQUIRED per Constitution Principle II (Test-First NON-NEGOTIABLE). All test tasks must be completed and observed failing before implementation.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `backend/src/`, `frontend/src/`
- Paths shown use web app structure from plan.md

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Init frontend project with Vite + React + TypeScript in `frontend/package.json`, `frontend/vite.config.ts`
- [ ] T002 Init backend project with Express + TypeScript in `backend/package.json`, `backend/tsconfig.json`
- [ ] T003 [P] Install @dnd-kit/core + @dnd-kit/sortable in `frontend/package.json`
- [ ] T004 [P] Install better-sqlite3 + types in `backend/package.json`
- [ ] T005 [P] Configure Vitest + React Testing Library in `frontend/vite.config.ts`
- [ ] T006 [P] Configure Vitest + Supertest in `backend/vite.config.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T007 Create SQLite schema (columns + cards tables) and seed script (3 columns, sample cards) in `backend/src/db/schema.ts`, `backend/src/db/seed.ts`
- [ ] T008 [P] Create Express app entry with CORS + JSON body parser middleware in `backend/src/index.ts`
- [ ] T009 [P] Implement GET /api/columns endpoint returning columns with nested cards in `backend/src/routes/columns.ts`
- [ ] T010 [P] Create frontend type definitions (Card, Column interfaces) in `frontend/src/types/index.ts`
- [ ] T011 [P] Create API client with fetch wrapper for GET /api/columns in `frontend/src/api/client.ts`
- [ ] T012 Wire App.tsx to fetch board data on mount and render initial Board component in `frontend/src/App.tsx`

**Checkpoint**: Foundation ready — user story implementation can now begin

---

## Phase 3: User Story 1 — Drag Card Between Columns with Pointer (Priority: P1) 🎯 MVP

**Goal**: A user can drag a card from one column to another using mouse/touch, and the position persists across page reloads

**Independent Test**: Open the board, drag a card to a different column, refresh page, confirm card is in the new column

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation (Constitution Principle II)**

- [ ] T013 [P] [US1] Integration test for pointer drag between columns in `frontend/tests/integration/pointer-drag.test.tsx`
- [ ] T014 [P] [US1] Contract test for PATCH /api/cards/:id/position (200 success, 409 conflict, 500 error) in `backend/tests/routes/cards.test.ts`

### Implementation for User Story 1

- [ ] T015 [P] [US1] Implement PATCH /api/cards/:id/position endpoint with column+position update, adjacent card shifting, and error handling in `backend/src/routes/cards.ts`
- [ ] T016 [P] [US1] Create Board component with DndContext, PointerSensor, and onDragEnd handler in `frontend/src/components/Board.tsx`
- [ ] T017 [P] [US1] Create Column component with SortableContext and verticalListSortingStrategy in `frontend/src/components/Column.tsx`
- [ ] T018 [P] [US1] Create Card component with useSortable, drag handle, and lifted appearance in `frontend/src/components/Card.tsx`
- [ ] T019 [US1] Implement onDragEnd logic: determine source/target column, apply optimistic state update, fire PATCH, revert on failure in `frontend/src/components/Board.tsx`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 — Keyboard-Only Card Reordering (Priority: P2)

**Goal**: A user can reorder cards between columns using only keyboard navigation, with screen reader announcements

**Independent Test**: Tab to focus a card, activate reorder mode, use arrow keys to move to a different column, press Enter, refresh and verify position

### Tests for User Story 2 ⚠️

- [ ] T020 [P] [US2] Integration test for keyboard reorder between columns in `frontend/tests/integration/keyboard-reorder.test.tsx`

### Implementation for User Story 2

- [ ] T021 [US2] Add KeyboardSensor to DndContext with custom keyboard coordinate getter in `frontend/src/components/Board.tsx`
- [ ] T022 [US2] Implement left/right arrow column boundary navigation in `frontend/src/components/Board.tsx`
- [ ] T023 [US2] Add aria-live announcements for pick up, move, and drop actions in `frontend/src/components/Card.tsx`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 — Visual Feedback During Drag Operations (Priority: P3)

**Goal**: Rich visual cues (elevation, drop highlights, settle animation, invalid-drop state) during all drag operations

**Independent Test**: Drag a card and observe lifted appearance, highlighted drop zone, smooth settle animation; drag to invalid area and see return state

### Tests for User Story 3

- [ ] T024 [P] [US3] Integration test for visual feedback states in `frontend/tests/integration/visual-feedback.test.tsx`

### Implementation for User Story 3

- [ ] T025 [US3] Add CSS transitions for card elevation (shadow/scale), drop animation, and placeholder outline in `frontend/src/components/Card.tsx` + styles
- [ ] T026 [US3] Add drop zone highlighting when card hovers over a valid column in `frontend/src/components/Column.tsx` + styles
- [ ] T027 [US3] Add invalid-drop visual state (card returns to original position with animation) in `frontend/src/components/Board.tsx` + CSS

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T028 [P] Add error toast notification when PATCH persistence fails in `frontend/src/components/Board.tsx`
- [ ] T029 Code cleanup and refactoring across `frontend/` and `backend/`
- [ ] T030 Run quickstart.md validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - US1 → US2 → US3 (sequential in priority order)
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) — No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) — Depends on US1 DndContext setup but uses same sensors
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) — Builds on US1/US2 component structure

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Components before integration
- Core implementation before polish
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Tests and implementation tasks within a story marked [P] can run in parallel
- Different user stories can be worked on by different developers

---

## Parallel Example: User Story 1

```bash
# Launch tests together:
Task: "Write integration test for pointer drag in frontend/tests/integration/pointer-drag.test.tsx"
Task: "Write contract test for PATCH endpoint in backend/tests/routes/cards.test.ts"

# Launch PATCH endpoint + Board creation together:
Task: "Implement PATCH /api/cards/:id/position in backend/src/routes/cards.ts"
Task: "Create Board component with DndContext in frontend/src/components/Board.tsx"

# Launch Column + Card together:
Task: "Create Column component in frontend/src/components/Column.tsx"
Task: "Create Card component in frontend/src/components/Card.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1 (T013–T019)
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing (Constitution Principle II)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
