# Contract: Columns API

## GET /api/columns

Returns all columns with their cards, sorted by position.

**Response 200**:
```json
{
  "columns": [
    {
      "id": 1,
      "name": "To Do",
      "position": 1000,
      "cards": [
        { "id": 1, "title": "Set up project", "description": "", "position": 1000 },
        { "id": 2, "title": "Design wireframes", "description": "", "position": 2000 }
      ]
    },
    {
      "id": 2,
      "name": "In Progress",
      "position": 2000,
      "cards": [
        { "id": 3, "title": "Implement auth", "description": "", "position": 1000 }
      ]
    },
    {
      "id": 3,
      "name": "Done",
      "position": 3000,
      "cards": []
    }
  ]
}
```

**Response 500**:
```json
{ "error": "Failed to load board data" }
```
