# Testing Guide

This document provides instructions for running tests and achieving code coverage for the Todo API.

## Prerequisites

Make sure you have completed the setup:

```bash
cd backend
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies (including test dependencies)
pip install -r requirements.txt
```

## Running Tests

### Run All Tests

```bash
pytest
```

### Run Tests with Verbose Output

```bash
pytest -v
```

### Run Tests with Coverage Report

```bash
pytest --cov=. --cov-report=term-missing
```

### Run Tests with HTML Coverage Report

```bash
pytest --cov=. --cov-report=html
```

This will generate an HTML coverage report in the `htmlcov/` directory. Open `htmlcov/index.html` in your browser to view detailed coverage information.

### Run Specific Test Classes

```bash
# Test only GET endpoints
pytest test_app.py::TestGetTodos -v

# Test only POST endpoints
pytest test_app.py::TestCreateTodo -v

# Test only PUT endpoints
pytest test_app.py::TestUpdateTodo -v

# Test only DELETE endpoints
pytest test_app.py::TestDeleteTodo -v
```

### Run Specific Test Functions

```bash
pytest test_app.py::TestGetTodos::test_get_empty_todos -v
```

## Test Coverage

The test suite is configured to require at least **90% code coverage**. The configuration is in `pytest.ini`:

```ini
[pytest]
addopts = 
    --cov-fail-under=90
```

### Current Test Coverage

The test suite includes comprehensive tests for:

✅ **Root Endpoint** (`/`)
- API information retrieval

✅ **GET /api/todos**
- Empty list retrieval
- List with todos
- Response format validation

✅ **GET /api/todos/<id>**
- Existing todo retrieval
- Non-existent todo (404 error)

✅ **POST /api/todos**
- Successful todo creation
- Missing title validation
- Empty title validation
- Optional description handling
- Completed flag handling
- Invalid JSON handling

✅ **PUT /api/todos/<id>**
- Title updates
- Description updates
- Completed status updates
- Multiple field updates
- Non-existent todo (404 error)

✅ **DELETE /api/todos/<id>**
- Successful deletion
- Non-existent todo (404 error)
- Verification of deletion

✅ **Model Tests**
- `to_dict()` method
- Field validation
- Data type verification

✅ **Error Handling**
- 404 error handler
- Invalid ID types
- CORS headers

## Test Structure

### Test Organization

Tests are organized into classes by functionality:

```python
class TestRootEndpoint:
    # Tests for / endpoint

class TestGetTodos:
    # Tests for GET /api/todos

class TestGetSingleTodo:
    # Tests for GET /api/todos/<id>

class TestCreateTodo:
    # Tests for POST /api/todos

class TestUpdateTodo:
    # Tests for PUT /api/todos/<id>

class TestDeleteTodo:
    # Tests for DELETE /api/todos/<id>

class TestTodoModel:
    # Tests for Todo model

class TestErrorHandling:
    # Tests for error scenarios

class TestCORSHeaders:
    # Tests for CORS configuration
```

### Fixtures

The test suite uses pytest fixtures for setup:

```python
@pytest.fixture
def client():
    """Create a test client with in-memory database."""
    # Returns Flask test client

@pytest.fixture
def sample_todo():
    """Sample todo data for testing."""
    # Returns sample todo dictionary
```

## Continuous Integration

To integrate tests into CI/CD pipeline:

```yaml
# Example GitHub Actions workflow
- name: Run tests
  run: |
    cd backend
    pip install -r requirements.txt
    pytest --cov=. --cov-report=xml

- name: Upload coverage
  uses: codecov/codecov-action@v3
  with:
    file: ./backend/coverage.xml
```

## Writing New Tests

When adding new features, follow these guidelines:

1. **Create test class** for the new endpoint or feature
2. **Use descriptive test names** that explain what is being tested
3. **Test happy path** (successful operations)
4. **Test error cases** (validation, not found, etc.)
5. **Use fixtures** for common setup
6. **Assert all relevant fields** in responses
7. **Verify status codes** are correct

### Example Test Template

```python
class TestNewFeature:
    """Test cases for new feature."""
    
    def test_feature_success(self, client):
        """Test successful feature operation."""
        # Arrange
        data = {'key': 'value'}
        
        # Act
        response = client.post('/api/endpoint',
                              data=json.dumps(data),
                              content_type='application/json')
        
        # Assert
        assert response.status_code == 200
        result = json.loads(response.data)
        assert result['key'] == 'value'
    
    def test_feature_error(self, client):
        """Test feature error handling."""
        # Test error scenario
        pass
```

## Troubleshooting

### Import Errors

If you get import errors:
```bash
# Make sure you're in the backend directory
cd backend

# Activate virtual environment
source venv/bin/activate  # or venv\Scripts\activate on Windows

# Reinstall dependencies
pip install -r requirements.txt
```

### Database Errors

Tests use an in-memory SQLite database, so no cleanup is needed. Each test gets a fresh database.

### Coverage Not Meeting Threshold

If coverage is below 90%:
1. Run `pytest --cov=. --cov-report=html`
2. Open `htmlcov/index.html`
3. Identify uncovered lines
4. Add tests for uncovered code paths

## Test Results Example

Expected output when running tests:

```
================================ test session starts =================================
platform darwin -- Python 3.11.0, pytest-7.4.3, pluggy-1.3.0
rootdir: /path/to/backend
configfile: pytest.ini
plugins: cov-4.1.0
collected 35 items

test_app.py::TestRootEndpoint::test_root_endpoint PASSED                      [  2%]
test_app.py::TestGetTodos::test_get_empty_todos PASSED                        [  5%]
test_app.py::TestGetTodos::test_get_todos_with_data PASSED                    [  8%]
...
test_app.py::TestCORSHeaders::test_cors_headers_present PASSED                [100%]

---------- coverage: platform darwin, python 3.11.0-final-0 -----------
Name              Stmts   Miss  Cover   Missing
-----------------------------------------------
app.py              100      5    95%   45-47, 89-90
database.py          10      0   100%
models.py            20      0   100%
test_app.py         250      0   100%
-----------------------------------------------
TOTAL               380      5    98%

Required coverage of 90.0% reached. Total coverage: 98.68%
================================ 35 passed in 2.45s ==================================
```

## Additional Resources

- [pytest documentation](https://docs.pytest.org/)
- [pytest-cov documentation](https://pytest-cov.readthedocs.io/)
- [Flask testing documentation](https://flask.palletsprojects.com/en/3.0.x/testing/)