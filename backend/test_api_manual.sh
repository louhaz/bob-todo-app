#!/bin/bash

# Manual API Testing Script
# This script tests all API endpoints with curl commands
# Make sure the Flask server is running on http://localhost:5000

echo "=========================================="
echo "Todo API Manual Testing Script"
echo "=========================================="
echo ""
echo "Prerequisites: Flask server must be running"
echo "Run in another terminal: cd backend && python app.py"
echo ""
read -p "Press Enter when server is ready..."
echo ""

BASE_URL="http://localhost:5000"

# Test 1: Root endpoint
echo "1. Testing Root Endpoint (GET /)"
echo "Command: curl -s $BASE_URL/"
curl -s $BASE_URL/ | python3 -m json.tool
echo ""
echo "---"
echo ""

# Test 2: Get all todos (should be empty initially)
echo "2. Testing GET /api/todos (empty list)"
echo "Command: curl -s $BASE_URL/api/todos"
curl -s $BASE_URL/api/todos | python3 -m json.tool
echo ""
echo "---"
echo ""

# Test 3: Create first todo
echo "3. Testing POST /api/todos (create first todo)"
echo "Command: curl -X POST $BASE_URL/api/todos -H 'Content-Type: application/json' -d '{\"title\": \"Buy groceries\", \"description\": \"Milk, eggs, bread\"}'"
RESPONSE1=$(curl -s -X POST $BASE_URL/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}')
echo "$RESPONSE1" | python3 -m json.tool
TODO_ID_1=$(echo "$RESPONSE1" | python3 -c "import sys, json; print(json.load(sys.stdin)['id'])")
echo ""
echo "Created todo with ID: $TODO_ID_1"
echo "---"
echo ""

# Test 4: Create second todo
echo "4. Testing POST /api/todos (create second todo)"
echo "Command: curl -X POST $BASE_URL/api/todos -H 'Content-Type: application/json' -d '{\"title\": \"Learn Flask\", \"description\": \"Complete Flask tutorial\"}'"
RESPONSE2=$(curl -s -X POST $BASE_URL/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Flask", "description": "Complete Flask tutorial"}')
echo "$RESPONSE2" | python3 -m json.tool
TODO_ID_2=$(echo "$RESPONSE2" | python3 -c "import sys, json; print(json.load(sys.stdin)['id'])")
echo ""
echo "Created todo with ID: $TODO_ID_2"
echo "---"
echo ""

# Test 5: Get all todos (should have 2 todos now)
echo "5. Testing GET /api/todos (list with 2 todos)"
echo "Command: curl -s $BASE_URL/api/todos"
curl -s $BASE_URL/api/todos | python3 -m json.tool
echo ""
echo "---"
echo ""

# Test 6: Get single todo
echo "6. Testing GET /api/todos/$TODO_ID_1 (get single todo)"
echo "Command: curl -s $BASE_URL/api/todos/$TODO_ID_1"
curl -s $BASE_URL/api/todos/$TODO_ID_1 | python3 -m json.tool
echo ""
echo "---"
echo ""

# Test 7: Update todo (mark as completed)
echo "7. Testing PUT /api/todos/$TODO_ID_1 (mark as completed)"
echo "Command: curl -X PUT $BASE_URL/api/todos/$TODO_ID_1 -H 'Content-Type: application/json' -d '{\"completed\": true}'"
curl -s -X PUT $BASE_URL/api/todos/$TODO_ID_1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}' | python3 -m json.tool
echo ""
echo "---"
echo ""

# Test 8: Update todo (change title and description)
echo "8. Testing PUT /api/todos/$TODO_ID_2 (update title and description)"
echo "Command: curl -X PUT $BASE_URL/api/todos/$TODO_ID_2 -H 'Content-Type: application/json' -d '{\"title\": \"Master Flask\", \"description\": \"Build a complete application\"}'"
curl -s -X PUT $BASE_URL/api/todos/$TODO_ID_2 \
  -H "Content-Type: application/json" \
  -d '{"title": "Master Flask", "description": "Build a complete application"}' | python3 -m json.tool
echo ""
echo "---"
echo ""

# Test 9: Get all todos (verify updates)
echo "9. Testing GET /api/todos (verify updates)"
echo "Command: curl -s $BASE_URL/api/todos"
curl -s $BASE_URL/api/todos | python3 -m json.tool
echo ""
echo "---"
echo ""

# Test 10: Delete first todo
echo "10. Testing DELETE /api/todos/$TODO_ID_1 (delete first todo)"
echo "Command: curl -X DELETE $BASE_URL/api/todos/$TODO_ID_1"
curl -s -X DELETE $BASE_URL/api/todos/$TODO_ID_1 | python3 -m json.tool
echo ""
echo "---"
echo ""

# Test 11: Get all todos (should have 1 todo left)
echo "11. Testing GET /api/todos (verify deletion - 1 todo left)"
echo "Command: curl -s $BASE_URL/api/todos"
curl -s $BASE_URL/api/todos | python3 -m json.tool
echo ""
echo "---"
echo ""

# Test 12: Try to get deleted todo (should return 404)
echo "12. Testing GET /api/todos/$TODO_ID_1 (should return 404)"
echo "Command: curl -s $BASE_URL/api/todos/$TODO_ID_1"
curl -s $BASE_URL/api/todos/$TODO_ID_1 | python3 -m json.tool
echo ""
echo "---"
echo ""

# Test 13: Delete second todo
echo "13. Testing DELETE /api/todos/$TODO_ID_2 (delete second todo)"
echo "Command: curl -X DELETE $BASE_URL/api/todos/$TODO_ID_2"
curl -s -X DELETE $BASE_URL/api/todos/$TODO_ID_2 | python3 -m json.tool
echo ""
echo "---"
echo ""

# Test 14: Get all todos (should be empty again)
echo "14. Testing GET /api/todos (empty list after cleanup)"
echo "Command: curl -s $BASE_URL/api/todos"
curl -s $BASE_URL/api/todos | python3 -m json.tool
echo ""
echo "---"
echo ""

# Test 15: Error handling - create todo without title
echo "15. Testing POST /api/todos (error: missing title)"
echo "Command: curl -X POST $BASE_URL/api/todos -H 'Content-Type: application/json' -d '{\"description\": \"No title\"}'"
curl -s -X POST $BASE_URL/api/todos \
  -H "Content-Type: application/json" \
  -d '{"description": "No title"}' | python3 -m json.tool
echo ""
echo "---"
echo ""

echo "=========================================="
echo "All API endpoint tests completed!"
echo "=========================================="

# Made with Bob
