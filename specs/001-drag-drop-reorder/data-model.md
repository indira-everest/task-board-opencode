# Data Model: Drag-and-Drop Card Reordering

## Entities

### Column

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | INTEGER | PK, AUTOINCREMENT | Unique column identifier |
| name | TEXT | NOT NULL | Display name (e.g., "To Do", "In Progress", "Done") |
| position | INTEGER | NOT NULL, DEFAULT 0 | Ordinal position on the board |

**Unique constraints**: None

**Relationships**: A Column contains zero or more Cards

### Card

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | INTEGER | PK, AUTOINCREMENT | Unique card identifier |
| title | TEXT | NOT NULL | Card heading text |
| description | TEXT | DEFAULT '' | Optional body text |
| column_id | INTEGER | NOT NULL, FK → columns(id) | Which column the card belongs to |
| position | INTEGER | NOT NULL, DEFAULT 0 | Ordinal position within the column |

**Unique constraints**: `UNIQUE(column_id, position)` — no two cards in the same
column can share the same position

**Relationships**: Each Card belongs to exactly one Column

## State Transitions

A card moves through these states during a drag operation:

```
IDLE → DRAGGING → DROPPING → PERSISTED
                    │            │
                    └── FAILED ──┘ (revert to original position)
```

- **IDLE**: Card is stationary, no interaction in progress
- **DRAGGING**: Card is picked up and moving (pointer or keyboard)
- **DROPPING**: Card released over a valid target, persistence in flight
- **PERSISTED**: Server confirmed the new position, state is stable
- **FAILED**: Server returned error or network failed; card reverts to IDLE
  at its original position

## Position Management

Positions use INTEGER with gaps (multiples of 1000) to reduce re-indexing:

```sql
-- Example: cards in column 1 (To Do)
-- Card A: position = 1000
-- Card B: position = 2000
-- Card C: position = 3000

-- Moving Card C between A and B:
-- Set position = 1500

-- Re-index (manual maintenance when gaps are exhausted):
-- UPDATE cards SET position = (row_number() OVER (...)) * 1000 WHERE column_id = ?
```

This approach minimises the number of rows that must be updated on each reorder
— only the moved card's row changes in most cases, rather than every card in
the column.
