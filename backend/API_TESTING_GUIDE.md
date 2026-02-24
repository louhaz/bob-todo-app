# API Testing Guide

This guide provides manual testing instructions for all API endpoints using curl commands.

## Prerequisites

1. **Start the Flask server:**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # Windows: venv\Scripts\activate
   pip install -r requirements.txt
   python app.py
   ```

2. **Server should be running on:** `http://localhost:5000`

## Automated Testing Script

Run all tests automatically:
```bash
cd backend
./test_api_manual.sh
```

## Manual Testing Commands

### 1. Root Endpoint - GET /

**Test API information:**
```bash
curl http://localhost:5000/
```

**Expected Response:**
```json
{
  "message": "Todo API",
  "version": "1.0.0",
  "endpoints": {
    "GET /api/todos": "Get all todos",
    "GET /api/todos/<id>": "Get a single todo",
    "POST /api/todos": "Create a new todo",
    "PUT /api/todos/<id>": "Update a todo",
    "DELETE /api/todos/<id>": "Delete a todo"
  }
}
```

---

### 2. GET /api/todos - List All Todos

**Test getting empty list:**
```bash
curl http://localhost:5000/api/todos
```

**Expected Response:**
```json
[]
```

---

### 3. POST /api/todos - Create Todo

**Test creating first todo:**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

**Expected Response:**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "created_at": "2026-02-24T12:00:00.000000"
}
```

**Test creating second todo:**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Flask", "description": "Complete Flask tutorial"}'
```

**Test creating todo without description:**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Simple todo"}'
```

**Test error - missing title:**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"description": "No title"}'
```

**Expected Error Response:**
```json
{
  "error": "Title is required"
}
```

---

### 4. GET /api/todos - List All Todos (with data)

**Test getting list with todos:**
```bash
curl http://localhost:5000/api/todos
```

**Expected Response:**
```json
[
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "created_at": "2026-02-24T12:00:00.000000"
  },
  {
    "id": 2,
    "title": "Learn Flask",
    "description": "Complete Flask tutorial",
    "completed": false,
    "created_at": "2026-02-24T12:01:00.000000"
  }
]
```

---

### 5. GET /api/todos/<id> - Get Single Todo

**Test getting existing todo:**
```bash
curl http://localhost:5000/api/todos/1
```

**Expected Response:**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "created_at": "2026-02-24T12:00:00.000000"
}
```

**Test error - non-existent todo:**
```bash
curl http://localhost:5000/api/todos/999
```

**Expected Error Response:**
```json
{
  "error": "Todo not found"
}
```

---

### 6. PUT /api/todos/<id> - Update Todo

**Test marking todo as completed:**
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Expected Response:**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": true,
  "created_at": "2026-02-24T12:00:00.000000"
}
```

**Test updating title:**
```bash
curl -X PUT http://localhost:5000/api/todos/2 \
  -H "Content-Type: application/json" \
  -d '{"title": "Master Flask"}'
```

**Test updating multiple fields:**
```bash
curl -X PUT http://localhost:5000/api/todos/2 \
  -H "Content-Type: application/json" \
  -d '{"title": "Master Flask", "description": "Build a complete application", "completed": true}'
```

**Test error - non-existent todo:**
```bash
curl -X PUT http://localhost:5000/api/todos/999 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Expected Error Response:**
```json
{
  "error": "Todo not found"
}
```

---

### 7. DELETE /api/todos/<id> - Delete Todo

**Test deleting a todo:**
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

**Expected Response:**
```json
{
  "message": "Todo deleted successfully"
}
```

**Test error - non-existent todo:**
```bash
curl -X DELETE http://localhost:5000/api/todos/999
```

**Expected Error Response:**
```json
{
  "error": "Todo not found"
}
```

---

## Complete Test Sequence

Here's a complete sequence to test all functionality:

```bash
# 1. Check API is running
curl http://localhost:5000/

# 2. Get empty list
curl http://localhost:5000/api/todos

# 3. Create first todo
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'

# 4. Create second todo
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Flask", "description": "Complete Flask tutorial"}'

# 5. Get all todos (should have 2)
curl http://localhost:5000/api/todos

# 6. Get single todo
curl http://localhost:5000/api/todos/1

# 7. Update todo (mark as completed)
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# 8. Update todo (change title)
curl -X PUT http://localhost:5000/api/todos/2 \
  -H "Content-Type: application/json" \
  -d '{"title": "Master Flask"}'

# 9. Get all todos (verify updates)
curl http://localhost:5000/api/todos

# 10. Delete first todo
curl -X DELETE http://localhost:5000/api/todos/1

# 11. Get all todos (should have 1 left)
curl http://localhost:5000/api/todos

# 12. Delete second todo
curl -X DELETE http://localhost:5000/api/todos/2

# 13. Get all todos (should be empty)
curl http://localhost:5000/api/todos
```

## Testing with Pretty JSON Output

Add `| python3 -m json.tool` to format JSON responses:

```bash
curl http://localhost:5000/api/todos | python3 -m json.tool
```

## Testing with Verbose Output

Add `-v` flag to see request/response headers:

```bash
curl -v http://localhost:5000/api/todos
```

## Common Issues

### Connection Refused
- Make sure Flask server is running
- Check the server is on port 5000
- Verify no firewall is blocking the connection

### 404 Not Found
- Check the endpoint URL is correct
- Verify the todo ID exists

### 400 Bad Request
- Ensure JSON is properly formatted
- Check required fields are included
- Verify Content-Type header is set

### CORS Errors (from browser)
- Flask-CORS is enabled in the backend
- Should work from any origin