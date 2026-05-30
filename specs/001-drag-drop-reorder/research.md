# Research: Drag-and-Drop Card Reordering

## @dnd-kit Multi-Container Sortable

**Decision**: Use @dnd-kit/core with DndContext, PointerSensor + KeyboardSensor,
and manual cross-column sorting logic in onDragEnd.

**Rationale**: @dnd-kit is the most maintained and accessible drag-and-drop
library for React. It provides first-class keyboard sensor support (meeting
FR-004 accessibility requirement), works with React 18, and handles pointer
and touch input through the same sensor API. The `SortableContext` with
`verticalListSortingStrategy` handles within-column reordering; cross-column
moves require manual `arrayMove` in the `onDragEnd` handler based on the
`over` target's container ID.

**Alternatives considered**:
- **react-beautiful-dnd**: Deprecated, no React 18 strict mode support
- **react-dnd**: More complex API, no built-in keyboard accessibility
- **Custom HTML5 drag-and-drop**: No touch support, poor keyboard accessibility

**Integration pattern**:
```
Board (DndContext + sensors)
├── Column 1 (SortableContext, items=cardIds)
│   └── Card (useSortable, drag handle)
├── Column 2 (SortableContext, items=cardIds)
│   └── Card (useSortable, drag handle)
└── Column 3 (SortableContext, items=cardIds)
    └── Card (useSortable, drag handle)
```

**onDragEnd logic**:
1. Determine source container and target container from `active` and `over`
2. If same column: reorder within column using `arrayMove`
3. If different column: remove from source, insert at target position
4. Apply optimistic state update
5. Fire PATCH /api/cards/:id/position
6. Revert on error

## Express + better-sqlite3 Position Persistence

**Decision**: Use Express with better-sqlite3 for synchronous SQLite access.

**Rationale**: better-sqlite3 provides synchronous queries which simplifies the
reorder endpoint — no callback/promise overhead for a single-user board. SQLite
requires zero configuration (no separate server process), matching the
single-user scope. The `position` column uses INTEGER with gaps (e.g., 1000,
2000, 3000) to minimise re-indexing on insert; a re-index endpoint is available
for manual maintenance.

**Alternatives considered**:
- **Prisma + SQLite**: Overkill for single-user; adds ORM complexity
- **Knex.js**: Thin query builder, reasonable alternative but extra dependency
- **sql.js**: WASM-based, no native module but slower for writes

**PATCH endpoint design**:
```
PATCH /api/cards/:id/position
Body: { columnId: number, position: number }

1. Begin transaction
2. Update card SET column_id = ?, position = ?
3. Shift adjacent cards in target column to make room
4. Commit
5. Return updated card
```

**Conflict detection**: Use `updated_at` timestamp or row version. If the
client's last-seen version doesn't match the server's, return 409 Conflict
so the client can refresh the board state.

## Keyboard Accessibility with @dnd-kit

**Decision**: Use @dnd-kit's built-in KeyboardSensor with custom key mappings.

**Rationale**: @dnd-kit's KeyboardSensor provides out-of-the-box keyboard
navigation for sortable contexts. Default mappings: Tab to focus drag handle,
Space/Enter to pick up, arrow keys to move, Enter to drop, Escape to cancel.
This satisfies FR-004 and FR-007 (screen reader announcements) when combined
with `aria-live` regions.

**Customisation needed**:
- Left/right arrow keys to move between columns (column boundary detection)
- `aria-live` announcements on pick up, move, and drop
- Focus management: return focus to the moved card after drop

## Vitest + React Testing Library + Supertest

**Decision**: Use Vitest as the test runner for both frontend and backend, with
React Testing Library for component tests and Supertest for API contract tests.

**Rationale**: Vitest is natively compatible with Vite's config (same
transform pipeline), faster than Jest for Vite projects, and uses the same
expect/describe/it API. React Testing Library encourages testing user behavior
rather than implementation details. Supertest allows testing Express route
handlers without a running server.

**Test structure**:
- `frontend/tests/components/`: RTL component tests for Card, Column, Board
- `frontend/tests/integration/`: Drag simulation with mocked DndContext
- `backend/tests/routes/`: Supertest contract tests for PATCH and GET
- `backend/tests/integration/`: Full Express app tests with in-memory SQLite
