# Todo List API

A REST API built with Node.js and Express. Todos are stored in an in-memory array, so data resets when the server restarts.

## Setup

```
npm install
npm start
```

The server runs on http://localhost:3000 (set `PORT` to change it).

## Endpoints

| Method | Endpoint     | Description       | Body                                   |
|--------|--------------|-------------------|----------------------------------------|
| POST   | /todos       | Create a todo     | `{ "title": "Learn Express" }`         |
| GET    | /todos       | List all todos    | none                                   |
| GET    | /todos/:id   | Get one todo      | none                                   |
| PUT    | /todos/:id   | Update a todo     | `{ "title": "...", "completed": true }`|
| DELETE | /todos/:id   | Delete a todo     | none                                   |

## Example

Request: `POST /todos` with `{ "title": "Learn Express" }`

Response (201):
```
{ "id": 1, "title": "Learn Express", "completed": false }
```

## Validation

- `title` is required and must be a non-empty string (on create).
- `completed` must be a boolean if provided.
- Invalid input returns `400`; an unknown id returns `404`.

## Testing

Test each endpoint with Postman, including the error cases above.
"# todo-api" 
"# todo-api" 
"# todo-api" 
