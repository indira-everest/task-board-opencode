# Contract: Cards API

## PATCH /api/cards/:id/position

Updates a card's column and/or position. Called after every successful drop.

**Request**:
```json
{
  "columnId": 2,
  "position": 1500
}
```

**Response 200** — Position updated successfully:
```json
{
  "id": 5,
  "columnId": 2,
  "position": 1500
}
```

**Response 409** — Stale data (card was moved by another session):
```json
{ "error": "Stale data — please refresh the board" }
```
The client should reload the board state from GET /api/columns.

**Response 500** — Server or database error:
```json
{ "error": "Failed to persist card position" }
```
The client should revert the optimistic UI update per FR-008.

### Notes

- The server shifts adjacent cards in the target column as needed to maintain
  the `UNIQUE(column_id, position)` constraint
- Uses SQLite transactions to ensure atomicity of the position update
- No authentication headers required (single-user mode)
