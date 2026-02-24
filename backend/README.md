# Todo App Backend

Flask-based REST API for the Todo application.

## Setup Instructions

### 1. Create Virtual Environment
```bash
cd backend
python3 -m venv venv
```

### 2. Activate Virtual Environment
**macOS/Linux:**
```bash
source venv/bin/activate
```

**Windows:**
```bash
venv\Scripts\activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Run the Application
```bash
python app.py
```

The server will start on `http://localhost:5000`

## API Endpoints

### Get All Todos
```
GET /api/todos
```

### Get Single Todo
```
GET /api/todos/<id>
```

### Create Todo
```
POST /api/todos
Content-Type: application/json

{
  "title": "Todo title",
  "description": "Optional description"
}
```

### Update Todo
```
PUT /api/todos/<id>
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true
}
```

### Delete Todo
```
DELETE /api/todos/<id>
```

## Testing with curl

### Create a todo:
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Test Todo", "description": "This is a test"}'
```

### Get all todos:
```bash
curl http://localhost:5000/api/todos
```

### Update a todo:
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

### Delete a todo:
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```
## Testing

The backend includes comprehensive unit tests with 90%+ code coverage.

### Run Tests

```bash
# Make sure you're in the backend directory with venv activated
pytest
```

### Run Tests with Coverage Report

```bash
pytest --cov=. --cov-report=term-missing
```

### Run Tests with HTML Coverage Report

```bash
pytest --cov=. --cov-report=html
# Open htmlcov/index.html in your browser
```

For detailed testing documentation, see [TESTING.md](TESTING.md).

### Test Coverage

The test suite includes:
- ✅ All API endpoints (GET, POST, PUT, DELETE)
- ✅ Error handling and validation
- ✅ Model methods
- ✅ CORS headers
- ✅ 35+ test cases
- ✅ 90%+ code coverage


## Database

The application uses SQLite database (`todos.db`) which is created automatically on first run.

## Project Structure

```
backend/
├── app.py              # Main Flask application
├── models.py           # SQLAlchemy Todo model
├── database.py         # Database initialization
├── requirements.txt    # Python dependencies (includes pytest)
├── test_app.py         # Comprehensive unit tests
├── pytest.ini          # Pytest configuration
├── TESTING.md          # Detailed testing guide
├── todos.db           # SQLite database (auto-generated)
└── README.md          # This file