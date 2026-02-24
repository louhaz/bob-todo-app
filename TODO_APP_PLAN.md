# Todo Application - Project Plan

## Overview
A simple todo application with Flask backend and vanilla JavaScript frontend, using SQLite database for persistence.

---

## 1. Project Directory Structure

```
todo-app/
├── backend/
│   ├── app.py                 # Main Flask application
│   ├── models.py              # Database models
│   ├── config.py              # Configuration settings
│   ├── requirements.txt       # Python dependencies
│   └── todos.db              # SQLite database (auto-generated)
├── frontend/
│   ├── index.html            # Main HTML page
│   ├── css/
│   │   └── style.css         # Styling
│   └── js/
│       └── app.js            # Frontend JavaScript logic
└── README.md                 # Project documentation
```

---

## 2. Database Schema

### Todo Table
```sql
CREATE TABLE todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Fields:**
- `id`: Unique identifier (auto-increment)
- `title`: Todo title (required, max 200 chars)
- `description`: Optional detailed description
- `completed`: Boolean flag (0=incomplete, 1=complete)
- `created_at`: Timestamp when todo was created
- `updated_at`: Timestamp when todo was last modified

---

## 3. REST API Endpoints

### Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| GET | `/todos` | Get all todos | None | `[{todo}, {todo}, ...]` |
| GET | `/todos/<id>` | Get single todo | None | `{todo}` |
| POST | `/todos` | Create new todo | `{title, description?}` | `{todo}` |
| PUT | `/todos/<id>` | Update todo | `{title?, description?, completed?}` | `{todo}` |
| DELETE | `/todos/<id>` | Delete todo | None | `{message}` |

### Request/Response Examples

**GET /api/todos**
```json
Response: 200 OK
[
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "created_at": "2026-02-24T10:00:00Z",
    "updated_at": "2026-02-24T10:00:00Z"
  }
]
```

**POST /api/todos**
```json
Request:
{
  "title": "Learn Flask",
  "description": "Complete Flask tutorial"
}

Response: 201 Created
{
  "id": 2,
  "title": "Learn Flask",
  "description": "Complete Flask tutorial",
  "completed": false,
  "created_at": "2026-02-24T10:15:00Z",
  "updated_at": "2026-02-24T10:15:00Z"
}
```

**PUT /api/todos/2**
```json
Request:
{
  "completed": true
}

Response: 200 OK
{
  "id": 2,
  "title": "Learn Flask",
  "description": "Complete Flask tutorial",
  "completed": true,
  "created_at": "2026-02-24T10:15:00Z",
  "updated_at": "2026-02-24T10:20:00Z"
}
```

**DELETE /api/todos/2**
```json
Response: 200 OK
{
  "message": "Todo deleted successfully"
}
```

---

## 4. Technology Stack

### Backend
- **Python 3.8+**: Programming language
- **Flask 3.0+**: Web framework
- **Flask-CORS**: Handle Cross-Origin Resource Sharing
- **SQLite3**: Database (built-in with Python)

### Frontend
- **HTML5**: Structure
- **CSS3**: Styling
- **Vanilla JavaScript (ES6+)**: Logic and API interaction
- **Fetch API**: HTTP requests to backend

### Development Tools
- **pip**: Python package manager
- **venv**: Virtual environment
- **VS Code**: Code editor

---

## 5. Key Features

### Backend Features
- RESTful API design
- CRUD operations for todos
- SQLite database with ORM-like interface
- CORS enabled for frontend communication
- Error handling and validation
- JSON response format

### Frontend Features
- Single-page application (SPA)
- Add new todos with title and description
- View all todos in a list
- Mark todos as complete/incomplete
- Edit existing todos
- Delete todos
- Responsive design
- Real-time UI updates

---

## 6. Implementation Plan

### Phase 1: Backend Setup
1. Create virtual environment and install dependencies
2. Set up Flask application structure
3. Create database models and initialization
4. Implement API endpoints with error handling
5. Test API endpoints using curl or Postman

### Phase 2: Frontend Development
1. Create HTML structure with semantic markup
2. Style the application with CSS
3. Implement JavaScript API client
4. Add event handlers for user interactions
5. Implement UI update logic

### Phase 3: Integration & Testing
1. Connect frontend to backend API
2. Test all CRUD operations
3. Handle edge cases and errors
4. Add loading states and user feedback

---

## 7. File-by-File Implementation Details

### Backend Files

#### [`backend/requirements.txt`](backend/requirements.txt)
```
Flask==3.0.0
Flask-CORS==4.0.0
```

#### [`backend/config.py`](backend/config.py)
- Database configuration
- Flask app settings
- CORS settings

#### [`backend/models.py`](backend/models.py)
- Database connection setup
- Todo model with CRUD methods
- Database initialization function

#### [`backend/app.py`](backend/app.py)
- Flask app initialization
- API route definitions
- Error handlers
- CORS configuration

### Frontend Files

#### [`frontend/index.html`](frontend/index.html)
- Document structure
- Todo form (title, description inputs)
- Todo list container
- Link to CSS and JavaScript files

#### [`frontend/css/style.css`](frontend/css/style.css)
- Layout and positioning
- Color scheme and typography
- Responsive design
- Button and form styling
- Todo item styling

#### [`frontend/js/app.js`](frontend/js/app.js)
- API client functions (GET, POST, PUT, DELETE)
- DOM manipulation functions
- Event listeners
- UI update logic
- Error handling

---

## 8. Architecture Diagram

```mermaid
graph TB
    subgraph Frontend
        A[HTML/CSS/JS<br/>index.html]
    end
    
    subgraph Backend
        B[Flask API<br/>app.py]
        C[Models<br/>models.py]
        D[SQLite DB<br/>todos.db]
    end
    
    A -->|HTTP Requests<br/>Fetch API| B
    B -->|JSON Responses| A
    B -->|CRUD Operations| C
    C -->|SQL Queries| D
    D -->|Data| C
```

---

## 9. API Flow Diagram

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Flask API
    participant Database
    
    User->>Frontend: Open application
    Frontend->>Flask API: GET /api/todos
    Flask API->>Database: SELECT * FROM todos
    Database-->>Flask API: Todo records
    Flask API-->>Frontend: JSON response
    Frontend-->>User: Display todos
    
    User->>Frontend: Create new todo
    Frontend->>Flask API: POST /api/todos
    Flask API->>Database: INSERT INTO todos
    Database-->>Flask API: New todo ID
    Flask API-->>Frontend: Created todo
    Frontend-->>User: Update UI
    
    User->>Frontend: Mark as complete
    Frontend->>Flask API: PUT /api/todos/id
    Flask API->>Database: UPDATE todos
    Database-->>Flask API: Success
    Flask API-->>Frontend: Updated todo
    Frontend-->>User: Update UI
```

---

## 10. Running the Application

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
Server runs on: `http://localhost:5000`

### Frontend
```bash
cd frontend
# Open index.html in browser or use a simple HTTP server:
python -m http.server 8000
```
Frontend runs on: `http://localhost:8000`

---

## 11. Next Steps

After approval of this plan:
1. Switch to Code mode to implement the backend
2. Implement the frontend
3. Test the complete application
4. Create README with setup instructions

---

## Notes
- No authentication required (single-user application)
- SQLite database file will be created automatically on first run
- CORS is enabled to allow frontend-backend communication
- All data persists in the SQLite database file