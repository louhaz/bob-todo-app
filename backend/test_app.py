import pytest
import json
from app import app
from database import db
from models import Todo


@pytest.fixture
def client():
    """Create a test client for the Flask app."""
    app.config['TESTING'] = True
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
    
    with app.test_client() as client:
        with app.app_context():
            db.create_all()
        yield client
        with app.app_context():
            db.drop_all()


@pytest.fixture
def sample_todo():
    """Sample todo data for testing."""
    return {
        'title': 'Test Todo',
        'description': 'This is a test todo'
    }


class TestRootEndpoint:
    """Test cases for the root endpoint."""
    
    def test_root_endpoint(self, client):
        """Test GET / returns API information."""
        response = client.get('/')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert 'message' in data
        assert data['message'] == 'Todo API'
        assert 'version' in data
        assert 'endpoints' in data


class TestGetTodos:
    """Test cases for GET /api/todos endpoint."""
    
    def test_get_empty_todos(self, client):
        """Test GET /api/todos returns empty list when no todos exist."""
        response = client.get('/api/todos')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert isinstance(data, list)
        assert len(data) == 0
    
    def test_get_todos_with_data(self, client, sample_todo):
        """Test GET /api/todos returns all todos."""
        # Create a todo first
        client.post('/api/todos', 
                   data=json.dumps(sample_todo),
                   content_type='application/json')
        
        # Get all todos
        response = client.get('/api/todos')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert isinstance(data, list)
        assert len(data) == 1
        assert data[0]['title'] == sample_todo['title']
        assert data[0]['description'] == sample_todo['description']
        assert data[0]['completed'] == False
        assert 'id' in data[0]
        assert 'created_at' in data[0]


class TestGetSingleTodo:
    """Test cases for GET /api/todos/<id> endpoint."""
    
    def test_get_existing_todo(self, client, sample_todo):
        """Test GET /api/todos/<id> returns the correct todo."""
        # Create a todo
        create_response = client.post('/api/todos',
                                     data=json.dumps(sample_todo),
                                     content_type='application/json')
        created_todo = json.loads(create_response.data)
        todo_id = created_todo['id']
        
        # Get the todo
        response = client.get(f'/api/todos/{todo_id}')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['id'] == todo_id
        assert data['title'] == sample_todo['title']
        assert data['description'] == sample_todo['description']
    
    def test_get_nonexistent_todo(self, client):
        """Test GET /api/todos/<id> returns 404 for non-existent todo."""
        response = client.get('/api/todos/999')
        assert response.status_code == 404
        data = json.loads(response.data)
        assert 'error' in data
        assert data['error'] == 'Todo not found'


class TestCreateTodo:
    """Test cases for POST /api/todos endpoint."""
    
    def test_create_todo_success(self, client, sample_todo):
        """Test POST /api/todos creates a new todo successfully."""
        response = client.post('/api/todos',
                              data=json.dumps(sample_todo),
                              content_type='application/json')
        assert response.status_code == 201
        data = json.loads(response.data)
        assert 'id' in data
        assert data['title'] == sample_todo['title']
        assert data['description'] == sample_todo['description']
        assert data['completed'] == False
        assert 'created_at' in data
    
    def test_create_todo_without_title(self, client):
        """Test POST /api/todos returns 400 when title is missing."""
        todo_data = {'description': 'No title'}
        response = client.post('/api/todos',
                              data=json.dumps(todo_data),
                              content_type='application/json')
        assert response.status_code == 400
        data = json.loads(response.data)
        assert 'error' in data
        assert 'Title is required' in data['error']
    
    def test_create_todo_with_empty_title(self, client):
        """Test POST /api/todos returns 400 when title is empty."""
        todo_data = {'title': '', 'description': 'Empty title'}
        response = client.post('/api/todos',
                              data=json.dumps(todo_data),
                              content_type='application/json')
        assert response.status_code == 400
    
    def test_create_todo_without_description(self, client):
        """Test POST /api/todos works without description."""
        todo_data = {'title': 'Only title'}
        response = client.post('/api/todos',
                              data=json.dumps(todo_data),
                              content_type='application/json')
        assert response.status_code == 201
        data = json.loads(response.data)
        assert data['title'] == 'Only title'
        assert data['description'] == ''
    
    def test_create_todo_with_completed_flag(self, client):
        """Test POST /api/todos respects completed flag."""
        todo_data = {'title': 'Completed todo', 'completed': True}
        response = client.post('/api/todos',
                              data=json.dumps(todo_data),
                              content_type='application/json')
        assert response.status_code == 201
        data = json.loads(response.data)
        assert data['completed'] == True
    
    def test_create_todo_with_invalid_json(self, client):
        """Test POST /api/todos returns 400 with invalid JSON."""
        response = client.post('/api/todos',
                              data='invalid json',
                              content_type='application/json')
        assert response.status_code == 400 or response.status_code == 500


class TestUpdateTodo:
    """Test cases for PUT /api/todos/<id> endpoint."""
    
    def test_update_todo_title(self, client, sample_todo):
        """Test PUT /api/todos/<id> updates todo title."""
        # Create a todo
        create_response = client.post('/api/todos',
                                     data=json.dumps(sample_todo),
                                     content_type='application/json')
        todo_id = json.loads(create_response.data)['id']
        
        # Update the title
        update_data = {'title': 'Updated Title'}
        response = client.put(f'/api/todos/{todo_id}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['title'] == 'Updated Title'
        assert data['description'] == sample_todo['description']
    
    def test_update_todo_description(self, client, sample_todo):
        """Test PUT /api/todos/<id> updates todo description."""
        # Create a todo
        create_response = client.post('/api/todos',
                                     data=json.dumps(sample_todo),
                                     content_type='application/json')
        todo_id = json.loads(create_response.data)['id']
        
        # Update the description
        update_data = {'description': 'Updated Description'}
        response = client.put(f'/api/todos/{todo_id}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['description'] == 'Updated Description'
        assert data['title'] == sample_todo['title']
    
    def test_update_todo_completed(self, client, sample_todo):
        """Test PUT /api/todos/<id> updates todo completed status."""
        # Create a todo
        create_response = client.post('/api/todos',
                                     data=json.dumps(sample_todo),
                                     content_type='application/json')
        todo_id = json.loads(create_response.data)['id']
        
        # Mark as completed
        update_data = {'completed': True}
        response = client.put(f'/api/todos/{todo_id}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['completed'] == True
    
    def test_update_multiple_fields(self, client, sample_todo):
        """Test PUT /api/todos/<id> updates multiple fields."""
        # Create a todo
        create_response = client.post('/api/todos',
                                     data=json.dumps(sample_todo),
                                     content_type='application/json')
        todo_id = json.loads(create_response.data)['id']
        
        # Update multiple fields
        update_data = {
            'title': 'New Title',
            'description': 'New Description',
            'completed': True
        }
        response = client.put(f'/api/todos/{todo_id}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['title'] == 'New Title'
        assert data['description'] == 'New Description'
        assert data['completed'] == True
    
    def test_update_nonexistent_todo(self, client):
        """Test PUT /api/todos/<id> returns 404 for non-existent todo."""
        update_data = {'title': 'Updated'}
        response = client.put('/api/todos/999',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 404
        data = json.loads(response.data)
        assert 'error' in data
        assert data['error'] == 'Todo not found'


class TestDeleteTodo:
    """Test cases for DELETE /api/todos/<id> endpoint."""
    
    def test_delete_existing_todo(self, client, sample_todo):
        """Test DELETE /api/todos/<id> deletes a todo successfully."""
        # Create a todo
        create_response = client.post('/api/todos',
                                     data=json.dumps(sample_todo),
                                     content_type='application/json')
        todo_id = json.loads(create_response.data)['id']
        
        # Delete the todo
        response = client.delete(f'/api/todos/{todo_id}')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert 'message' in data
        assert 'deleted successfully' in data['message']
        
        # Verify it's deleted
        get_response = client.get(f'/api/todos/{todo_id}')
        assert get_response.status_code == 404
    
    def test_delete_nonexistent_todo(self, client):
        """Test DELETE /api/todos/<id> returns 404 for non-existent todo."""
        response = client.delete('/api/todos/999')
        assert response.status_code == 404
        data = json.loads(response.data)
        assert 'error' in data
        assert data['error'] == 'Todo not found'
    
    def test_delete_todo_removes_from_list(self, client, sample_todo):
        """Test DELETE /api/todos/<id> removes todo from list."""
        # Create two todos
        client.post('/api/todos',
                   data=json.dumps(sample_todo),
                   content_type='application/json')
        create_response = client.post('/api/todos',
                                     data=json.dumps({'title': 'Second Todo'}),
                                     content_type='application/json')
        todo_id = json.loads(create_response.data)['id']
        
        # Verify we have 2 todos
        response = client.get('/api/todos')
        assert len(json.loads(response.data)) == 2
        
        # Delete one todo
        client.delete(f'/api/todos/{todo_id}')
        
        # Verify we have 1 todo left
        response = client.get('/api/todos')
        data = json.loads(response.data)
        assert len(data) == 1
        assert data[0]['title'] == sample_todo['title']


class TestTodoModel:
    """Test cases for the Todo model."""
    
    def test_todo_to_dict(self, client, sample_todo):
        """Test Todo.to_dict() method returns correct dictionary."""
        # Create a todo
        response = client.post('/api/todos',
                              data=json.dumps(sample_todo),
                              content_type='application/json')
        data = json.loads(response.data)
        
        # Verify all required fields are present
        assert 'id' in data
        assert 'title' in data
        assert 'description' in data
        assert 'completed' in data
        assert 'created_at' in data
        
        # Verify data types
        assert isinstance(data['id'], int)
        assert isinstance(data['title'], str)
        assert isinstance(data['description'], str)
        assert isinstance(data['completed'], bool)
        assert isinstance(data['created_at'], str)


class TestErrorHandling:
    """Test cases for error handling."""
    
    def test_404_error_handler(self, client):
        """Test 404 error handler for non-existent routes."""
        response = client.get('/api/nonexistent')
        assert response.status_code == 404
        data = json.loads(response.data)
        assert 'error' in data
    
    def test_invalid_todo_id_type(self, client):
        """Test invalid todo ID type returns 404."""
        response = client.get('/api/todos/invalid')
        assert response.status_code == 404


class TestCORSHeaders:
    """Test cases for CORS headers."""
    
    def test_cors_headers_present(self, client):
        """Test CORS headers are present in responses."""
        response = client.get('/api/todos')
        assert 'Access-Control-Allow-Origin' in response.headers

# Made with Bob
