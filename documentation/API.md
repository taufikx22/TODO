# API Documentation

Base URL: `http://localhost:3001/api`

All responses use `Content-Type: application/json`.
Error shape: `{ "error": "message" }`

---

## Data Model

```json
{
  "id": "uuid-v4",
  "title": "string",
  "genre": "Fiction | Non-Fiction | Mystery | Self-Help | Science | History | Uncategorized",
  "priority": "low | medium | high",
  "status": "to-read | reading | finished",
  "dueDate": "ISO date string or null",
  "tags": ["string"],
  "notes": "string",
  "createdAt": "ISO date string",
  "updatedAt": "ISO date string",
  "completedAt": "ISO date string or null"
}
```

---

## Endpoints

### GET /api/todos

List all todos. Supports query params for filtering.

**Query Parameters:**
| Param    | Description                          |
|----------|--------------------------------------|
| `genre`  | Filter by genre (exact match)        |
| `status` | Filter by status (exact match)       |
| `q`      | Search in title and tags             |

**Response:** `200 OK` — Array of todo objects

```bash
GET /api/todos?genre=Fiction&status=to-read
```

---

### GET /api/todos/:id

Get a single todo by ID.

**Response:** `200 OK` — Todo object
**Error:** `404 Not Found` — `{ "error": "Book not found" }`

---

### POST /api/todos

Create a new todo.

**Request Body:**
```json
{
  "title": "The Great Gatsby",
  "genre": "Fiction",
  "priority": "medium",
  "dueDate": "2026-07-15",
  "notes": "Classic American literature",
  "tags": ["classic", "novel"]
}
```

**Required:** `title`
**Defaults:** genre = "Uncategorized", priority = "medium", status = "to-read"

**Response:** `201 Created` — Created todo object

---

### PUT /api/todos/:id

Full update of a todo.

**Request Body:** Same shape as POST (all fields).

**Response:** `200 OK` — Updated todo object

---

### PATCH /api/todos/:id

Partial update. Only provided fields are changed.

**Request Body (example):**
```json
{
  "status": "finished"
}
```

**Note:** When setting status to `"reading"`, any other book currently marked as `"reading"` is automatically moved back to `"to-read"`.

**Response:** `200 OK` — Updated todo object

---

### DELETE /api/todos/:id

Delete a todo.

**Response:** `200 OK` — Deleted todo object
**Error:** `404 Not Found` — `{ "error": "Book not found" }`

---

### GET /api/health

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-06-29T12:00:00.000Z"
}
```
