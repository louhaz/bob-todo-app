# Todo Application

A simple and elegant todo application built with Flask backend and vanilla JavaScript frontend.

## Features

- ✅ Create, read, update, and delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Edit todo details
- ✅ Clean and responsive UI
- ✅ RESTful API
- ✅ SQLite database for data persistence
- ✅ Comprehensive unit tests with 90%+ code coverage

## Project Structure

```
todo-app/
├── backend/
│   ├── app.py              # Flask application with REST API
│   ├── models.py           # SQLAlchemy Todo model
│   ├── database.py         # Database initialization
│   ├── requirements.txt    # Python dependencies (includes pytest)
│   ├── test_app.py         # Comprehensive unit tests
│   ├── pytest.ini          # Pytest configuration
│   ├── TESTING.md          # Testing documentation
│   └── README.md          # Backend documentation
├── frontend/
│   ├── index.html         # Main HTML page
│   ├── css/
│   │   └── style.css      # Styling
│   └── js/
│       └── app.js         # Frontend JavaScript
├── TODO_APP_PLAN.md       # Detailed project plan
└── README.md              # This file
```

## Technology Stack

### Backend
- **Python 3.8+**
- **Flask 3.0** - Web framework
- **Flask-CORS** - Cross-Origin Resource Sharing
- **Flask-SQLAlchemy** - ORM for database operations
- **SQLite** - Database
- **pytest** - Testing framework
- **pytest-cov** - Code coverage reporting

### Frontend
- **HTML5**
- **CSS3** - Modern styling with gradients and animations
- **Vanilla JavaScript (ES6+)** - No frameworks needed
- **Fetch API** - HTTP requests

## Getting Started

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- A modern web browser

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment:**
   ```bash
   python3 -m venv venv
   ```

3. **Activate the virtual environment:**
   
   **macOS/Linux:**
   ```bash
   source venv/bin/activate
   ```
   
   **Windows:**
   ```bash
   venv\Scripts\activate
   ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Run the Flask server:**
   ```bash
   python app.py
   ```

   The backend server will start at `http://localhost:5000`

### Frontend Setup

1. **Open a new terminal and navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Option 1: Open directly in browser**
   - Simply open `index.html` in your web browser

3. **Option 2: Use a local server (recommended)**
   ```bash
   python3 -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/<id>` | Get a single todo |
| POST | `/api/todos` | Create a new todo |
| PUT | `/api/todos/<id>` | Update a todo |
| DELETE | `/api/todos/<id>` | Delete a todo |

### Example API Usage

**Create a todo:**
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Flask", "description": "Complete Flask tutorial"}'
```

**Get all todos:**
```bash
curl http://localhost:5000/api/todos
```

**Update a todo:**
```bash
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Delete a todo:**
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

## Usage

1. **Start the backend server** (see Backend Setup above)
2. **Open the frontend** in your browser
3. **Add a new todo** by filling in the title and optional description
4. **Mark todos as complete** by clicking the "Mark Complete" button
5. **Edit todos** by clicking the "Edit" button
6. **Delete todos** by clicking the "Delete" button

## Database

The application uses SQLite database (`backend/todos.db`) which is created automatically when you first run the backend server. The database includes:

- **todos table** with fields:
  - `id` - Primary key
  - `title` - Todo title (required)
  - `description` - Optional description
  - `completed` - Boolean completion status
  - `created_at` - Timestamp

## Development

### Backend Development

The backend uses Flask with SQLAlchemy ORM. Key files:

- `app.py` - Main application with API routes
- `models.py` - Todo model definition
- `database.py` - Database initialization

### Frontend Development

The frontend is built with vanilla JavaScript. Key files:

- `index.html` - HTML structure
- `css/style.css` - Styling with modern CSS
- `js/app.js` - JavaScript logic for API calls and UI updates

## Troubleshooting

### Backend Issues

**Import errors:**
- Make sure you've activated the virtual environment
- Run `pip install -r requirements.txt` again

**Port already in use:**
- Change the port in `app.py`: `app.run(debug=True, port=5001)`


## Testing

The backend includes comprehensive unit tests with 90%+ code coverage.

### Running Tests

```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
pytest
```

### Test Coverage Report

```bash
# Terminal report with missing lines
pytest --cov=. --cov-report=term-missing

# HTML report (open htmlcov/index.html)
pytest --cov=. --cov-report=html
```

### Test Suite Overview

The test suite includes **35+ test cases** covering:

- ✅ **GET /api/todos** - List all todos, empty list handling
- ✅ **GET /api/todos/<id>** - Single todo retrieval, 404 errors
- ✅ **POST /api/todos** - Todo creation, validation, error handling
- ✅ **PUT /api/todos/<id>** - Todo updates, partial updates, 404 errors
- ✅ **DELETE /api/todos/<id>** - Todo deletion, 404 errors
- ✅ **Model tests** - to_dict() method, field validation
- ✅ **Error handling** - 404 handler, invalid inputs
- ✅ **CORS headers** - Cross-origin support

For detailed testing documentation, see [backend/TESTING.md](backend/TESTING.md).

### Frontend Issues

**CORS errors:**
- Make sure the backend server is running
- Check that Flask-CORS is installed

**API connection failed:**
- Verify the backend is running on `http://localhost:5000`
- Check the `API_BASE_URL` in `frontend/js/app.js`

## Future Enhancements

Potential features to add:
- User authentication
- Todo categories/tags
- Due dates and reminders
- Search and filter functionality
- Priority levels
- Dark mode toggle
- Export/import todos

## License

This project is open source and available for educational purposes.

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

---

**Made with ❤️ using Flask and JavaScript**