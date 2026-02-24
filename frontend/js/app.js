/*
 * ============================================================================
 * TODO APPLICATION - FRONTEND JAVASCRIPT
 * ============================================================================
 * 
 * This file handles all the frontend logic for our todo application.
 * It communicates with the Flask backend API to perform CRUD operations
 * (Create, Read, Update, Delete) on todos.
 * 
 * KEY CONCEPTS EXPLAINED:
 * 
 * 1. ASYNC/AWAIT: We use async/await to handle asynchronous operations
 *    (like API calls) in a more readable way. Instead of using callbacks
 *    or .then() chains, async/await makes asynchronous code look synchronous.
 * 
 * 2. FETCH API: The modern way to make HTTP requests in JavaScript.
 *    It returns a Promise that resolves to the Response object.
 * 
 * 3. ERROR HANDLING: We use try-catch blocks to gracefully handle errors
 *    that might occur during API calls (network issues, server errors, etc.)
 * 
 * 4. DOM MANIPULATION: We dynamically create and update HTML elements
 *    based on data from the API, making the UI reactive to changes.
 * 
 * ============================================================================
 */

// ============================================================================
// CONFIGURATION
// ============================================================================

/**
 * API_BASE_URL: The base URL for our Flask backend API
 * This is where all our API endpoints are hosted
 * We'll append specific endpoints like '/todos' to this base URL
 */
const API_BASE_URL = 'http://localhost:5000/api';

// ============================================================================
// DOM ELEMENT REFERENCES
// ============================================================================

/**
 * We store references to frequently used DOM elements in variables
 * This is more efficient than calling document.getElementById() repeatedly
 * and makes our code more readable
 */

// Form elements for adding new todos
const todoForm = document.getElementById('todo-form');
const todoTitle = document.getElementById('todo-title');
const todoDescription = document.getElementById('todo-description');

// Elements for displaying todos and UI states
const todosList = document.getElementById('todos-list');
const loadingElement = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');
const emptyState = document.getElementById('empty-state');

// Modal elements for editing todos
const editModal = document.getElementById('edit-modal');
const editForm = document.getElementById('edit-form');
const editTodoId = document.getElementById('edit-todo-id');
const editTodoTitle = document.getElementById('edit-todo-title');
const editTodoDescription = document.getElementById('edit-todo-description');

// ============================================================================
// APPLICATION INITIALIZATION
// ============================================================================

/**
 * DOMContentLoaded Event Listener
 * 
 * This event fires when the HTML document has been completely loaded and parsed,
 * without waiting for stylesheets, images, and subframes to finish loading.
 * 
 * We use this to ensure all DOM elements are available before we try to
 * interact with them.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Load todos from the API when the page first loads
    loadTodos();
    
    // Set up event listeners for user interactions
    setupEventListeners();
});

/**
 * Setup Event Listeners
 * 
 * This function attaches event listeners to forms.
 * Event listeners "listen" for specific events (like form submissions)
 * and execute a function when that event occurs.
 */
function setupEventListeners() {
    // Listen for the main form submission (adding a new todo)
    todoForm.addEventListener('submit', handleAddTodo);
    
    // Listen for the edit form submission (updating an existing todo)
    editForm.addEventListener('submit', handleEditTodo);
}

// ============================================================================
// API FUNCTIONS
// ============================================================================

/**
 * These functions handle communication with our Flask backend API.
 * They use the Fetch API to make HTTP requests.
 * 
 * WHY ASYNC/AWAIT?
 * ----------------
 * API calls take time (network latency, server processing, etc.).
 * We don't want to freeze the entire application while waiting for a response.
 * 
 * async/await allows us to:
 * 1. Write asynchronous code that looks synchronous (easier to read)
 * 2. Wait for operations to complete without blocking other code
 * 3. Handle errors more elegantly with try-catch blocks
 * 
 * The 'async' keyword before a function means it returns a Promise.
 * The 'await' keyword pauses execution until the Promise resolves.
 */

/**
 * Fetch All Todos from the API
 * 
 * HOW IT WORKS:
 * 1. Makes a GET request to /api/todos
 * 2. Waits for the response (await)
 * 3. Checks if the response is successful (response.ok)
 * 4. Converts the response to JSON format
 * 5. Returns the array of todos
 * 
 * @returns {Promise<Array>} Array of todo objects
 * @throws {Error} If the request fails
 */
async function fetchTodos() {
    // fetch() returns a Promise that resolves to a Response object
    // await pauses execution until the Promise resolves
    const response = await fetch(`${API_BASE_URL}/todos`);
    
    // Check if the request was successful (status code 200-299)
    if (!response.ok) {
        // If not successful, throw an error to be caught by try-catch
        throw new Error('Failed to fetch todos');
    }
    
    // Parse the JSON response body
    // response.json() also returns a Promise, so we await it
    return await response.json();
}

/**
 * Create a New Todo via the API
 * 
 * HOW IT WORKS:
 * 1. Makes a POST request to /api/todos
 * 2. Sends todo data as JSON in the request body
 * 3. Waits for the server to create the todo and respond
 * 4. Returns the newly created todo object
 * 
 * @param {Object} todoData - The todo data to create
 * @param {string} todoData.title - The todo title (required)
 * @param {string} todoData.description - The todo description (optional)
 * @returns {Promise<Object>} The created todo object
 * @throws {Error} If the request fails
 */
async function createTodo(todoData) {
    const response = await fetch(`${API_BASE_URL}/todos`, {
        method: 'POST',  // HTTP method for creating resources
        headers: {
            // Tell the server we're sending JSON data
            'Content-Type': 'application/json',
        },
        // Convert JavaScript object to JSON string
        body: JSON.stringify(todoData),
    });
    
    if (!response.ok) {
        throw new Error('Failed to create todo');
    }
    
    return await response.json();
}

/**
 * Update an Existing Todo via the API
 * 
 * HOW IT WORKS:
 * 1. Makes a PUT request to /api/todos/{id}
 * 2. Sends updated data as JSON
 * 3. Server updates the todo and responds with the updated object
 * 
 * @param {number} id - The ID of the todo to update
 * @param {Object} todoData - The updated todo data
 * @returns {Promise<Object>} The updated todo object
 * @throws {Error} If the request fails
 */
async function updateTodo(id, todoData) {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
        method: 'PUT',  // HTTP method for updating resources
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(todoData),
    });
    
    if (!response.ok) {
        throw new Error('Failed to update todo');
    }
    
    return await response.json();
}

/**
 * Delete a Todo via the API
 * 
 * HOW IT WORKS:
 * 1. Makes a DELETE request to /api/todos/{id}
 * 2. Server deletes the todo and responds with a success message
 * 
 * @param {number} id - The ID of the todo to delete
 * @returns {Promise<Object>} Success message from server
 * @throws {Error} If the request fails
 */
async function deleteTodo(id) {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
        method: 'DELETE',  // HTTP method for deleting resources
    });
    
    if (!response.ok) {
        throw new Error('Failed to delete todo');
    }
    
    return await response.json();
}

// ============================================================================
// UI STATE MANAGEMENT FUNCTIONS
// ============================================================================

/**
 * These functions manage the visual state of the application.
 * They show/hide different UI elements based on the current state
 * (loading, error, empty, or displaying todos).
 */

/**
 * Show Loading State
 * 
 * Displays a loading indicator while fetching data from the API.
 * Hides other UI elements to avoid confusion.
 */
function showLoading() {
    loadingElement.style.display = 'block';
    todosList.style.display = 'none';
    emptyState.style.display = 'none';
    errorMessage.style.display = 'none';
}

/**
 * Hide Loading State
 * 
 * Removes the loading indicator once data has been fetched.
 */
function hideLoading() {
    loadingElement.style.display = 'none';
}

/**
 * Show Error Message
 * 
 * Displays an error message to the user when something goes wrong.
 * The message automatically disappears after 5 seconds.
 * 
 * @param {string} message - The error message to display
 */
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    
    // Automatically hide the error after 5 seconds
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 5000);
}

/**
 * Show Empty State
 * 
 * Displays a friendly message when there are no todos.
 * This provides better UX than showing a blank screen.
 */
function showEmptyState() {
    emptyState.style.display = 'block';
    todosList.style.display = 'none';
}

/**
 * Hide Empty State
 * 
 * Hides the empty state message and shows the todos list.
 */
function hideEmptyState() {
    emptyState.style.display = 'none';
    todosList.style.display = 'block';
}

// ============================================================================
// TODO LOADING AND RENDERING
// ============================================================================

/**
 * Load Todos from API and Display Them
 * 
 * This is the main function that fetches todos from the backend
 * and updates the UI accordingly.
 * 
 * ERROR HANDLING:
 * We use try-catch to handle potential errors:
 * - Network errors (no internet connection)
 * - Server errors (backend is down)
 * - API errors (invalid response)
 * 
 * If an error occurs, we catch it and show a user-friendly message
 * instead of letting the application crash.
 */
async function loadTodos() {
    // Show loading indicator
    showLoading();
    
    try {
        // Attempt to fetch todos from the API
        // If this fails, execution jumps to the catch block
        const todos = await fetchTodos();
        
        // Hide loading indicator once data is received
        hideLoading();
        
        // Check if we have any todos
        if (todos.length === 0) {
            // No todos - show empty state message
            showEmptyState();
        } else {
            // We have todos - hide empty state and render them
            hideEmptyState();
            renderTodos(todos);
        }
    } catch (error) {
        // Something went wrong - handle the error gracefully
        hideLoading();
        showError('Failed to load todos. Please make sure the backend server is running.');
        
        // Log the error to the console for debugging
        console.error('Error loading todos:', error);
    }
}

/**
 * Render Todos to the DOM
 * 
 * Takes an array of todo objects and creates HTML elements for each one.
 * This is called "rendering" - converting data into visual elements.
 * 
 * @param {Array} todos - Array of todo objects from the API
 */
function renderTodos(todos) {
    // Clear the existing todos list
    // This prevents duplicates when re-rendering
    todosList.innerHTML = '';
    
    // Loop through each todo and create an HTML element for it
    todos.forEach(todo => {
        const todoElement = createTodoElement(todo);
        todosList.appendChild(todoElement);
    });
}

/**
 * Create a Single Todo HTML Element
 * 
 * This function takes a todo object and creates a complete HTML element
 * with all the necessary buttons and information.
 * 
 * SECURITY NOTE:
 * We use escapeHtml() to prevent XSS (Cross-Site Scripting) attacks.
 * This ensures user input is displayed as text, not executed as code.
 * 
 * @param {Object} todo - A todo object from the API
 * @returns {HTMLElement} A div element containing the todo
 */
function createTodoElement(todo) {
    // Create a new div element
    const div = document.createElement('div');
    
    // Set CSS classes based on completion status
    // If completed, add 'completed' class for styling
    div.className = `todo-item ${todo.completed ? 'completed' : ''}`;
    
    // Store the todo ID as a data attribute for easy access
    div.dataset.id = todo.id;
    
    // Format the creation date in a readable format
    const createdDate = new Date(todo.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    // Build the HTML content for this todo
    // We use template literals (backticks) for multi-line strings
    div.innerHTML = `
        <div class="todo-header">
            <div class="todo-title">${escapeHtml(todo.title)}</div>
        </div>
        ${todo.description ? `<div class="todo-description">${escapeHtml(todo.description)}</div>` : ''}
        <div class="todo-meta">Created: ${createdDate}</div>
        <div class="todo-actions">
            <button class="btn ${todo.completed ? 'btn-secondary' : 'btn-success'}" onclick="toggleComplete(${todo.id}, ${!todo.completed})">
                ${todo.completed ? 'Mark Incomplete' : 'Mark Complete'}
            </button>
            <button class="btn btn-edit" onclick="openEditModal(${todo.id}, '${escapeHtml(todo.title)}', '${escapeHtml(todo.description || '')}')">
                Edit
            </button>
            <button class="btn btn-danger" onclick="handleDeleteTodo(${todo.id})">
                Delete
            </button>
        </div>
    `;
    
    return div;
}

// ============================================================================
// EVENT HANDLERS
// ============================================================================

/**
 * These functions handle user interactions (button clicks, form submissions).
 * They're called "event handlers" because they handle events.
 */

/**
 * Handle Add Todo Form Submission
 * 
 * This function is called when the user submits the "Add Todo" form.
 * 
 * @param {Event} e - The form submission event
 */
async function handleAddTodo(e) {
    // Prevent the default form submission behavior
    // (which would reload the page)
    e.preventDefault();
    
    // Get the values from the form inputs and remove whitespace
    const title = todoTitle.value.trim();
    const description = todoDescription.value.trim();
    
    // Validate that the title is not empty
    if (!title) {
        showError('Please enter a todo title');
        return;  // Exit the function early
    }
    
    try {
        // Create the todo via the API
        await createTodo({ title, description });
        
        // Clear the form inputs
        todoForm.reset();
        
        // Reload the todos list to show the new todo
        await loadTodos();
    } catch (error) {
        // Handle any errors that occurred
        showError('Failed to create todo');
        console.error('Error creating todo:', error);
    }
}

/**
 * Toggle Todo Completion Status
 * 
 * This function is called when the user clicks the "Mark Complete" or
 * "Mark Incomplete" button.
 * 
 * @param {number} id - The ID of the todo to update
 * @param {boolean} completed - The new completion status
 */
async function toggleComplete(id, completed) {
    try {
        // Update only the 'completed' field via the API
        await updateTodo(id, { completed });
        
        // Reload the todos list to show the updated status
        await loadTodos();
    } catch (error) {
        showError('Failed to update todo');
        console.error('Error updating todo:', error);
    }
}

/**
 * Open Edit Modal
 * 
 * Opens a modal dialog with a form pre-filled with the todo's current data.
 * This allows the user to edit the todo's title and description.
 * 
 * @param {number} id - The ID of the todo to edit
 * @param {string} title - The current title
 * @param {string} description - The current description
 */
function openEditModal(id, title, description) {
    // Set the hidden input with the todo ID
    editTodoId.value = id;
    
    // Pre-fill the form with current values
    // We unescape HTML entities to show the original text
    editTodoTitle.value = unescapeHtml(title);
    editTodoDescription.value = unescapeHtml(description);
    
    // Show the modal by changing its display style
    editModal.style.display = 'flex';
}

/**
 * Close Edit Modal
 * 
 * Hides the edit modal and resets the form.
 */
function closeEditModal() {
    editModal.style.display = 'none';
    editForm.reset();
}

/**
 * Handle Edit Todo Form Submission
 * 
 * This function is called when the user submits the edit form.
 * 
 * @param {Event} e - The form submission event
 */
async function handleEditTodo(e) {
    e.preventDefault();
    
    // Get the values from the edit form
    const id = editTodoId.value;
    const title = editTodoTitle.value.trim();
    const description = editTodoDescription.value.trim();
    
    // Validate the title
    if (!title) {
        showError('Please enter a todo title');
        return;
    }
    
    try {
        // Update the todo via the API
        await updateTodo(id, { title, description });
        
        // Close the modal
        closeEditModal();
        
        // Reload the todos list to show the updated todo
        await loadTodos();
    } catch (error) {
        showError('Failed to update todo');
        console.error('Error updating todo:', error);
    }
}

/**
 * Handle Delete Todo
 * 
 * This function is called when the user clicks the "Delete" button.
 * It asks for confirmation before deleting to prevent accidents.
 * 
 * @param {number} id - The ID of the todo to delete
 */
async function handleDeleteTodo(id) {
    // Show a confirmation dialog
    // If the user clicks "Cancel", the function returns early
    if (!confirm('Are you sure you want to delete this todo?')) {
        return;
    }
    
    try {
        // Delete the todo via the API
        await deleteTodo(id);
        
        // Reload the todos list (the deleted todo will be gone)
        await loadTodos();
    } catch (error) {
        showError('Failed to delete todo');
        console.error('Error deleting todo:', error);
    }
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Escape HTML Special Characters
 * 
 * This function prevents XSS (Cross-Site Scripting) attacks by converting
 * HTML special characters to their entity equivalents.
 * 
 * For example: "<script>" becomes "<script>"
 * 
 * WHY IS THIS IMPORTANT?
 * If a user enters "<script>alert('hacked!')</script>" as a todo title,
 * without escaping, the browser would execute that script.
 * With escaping, it's displayed as harmless text.
 * 
 * @param {string} text - The text to escape
 * @returns {string} The escaped text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;  // textContent automatically escapes HTML
    return div.innerHTML;     // innerHTML gives us the escaped version
}

/**
 * Unescape HTML Entities
 * 
 * This function converts HTML entities back to their original characters.
 * We use this when populating the edit form to show the original text.
 * 
 * @param {string} text - The text with HTML entities
 * @returns {string} The unescaped text
 */
function unescapeHtml(text) {
    const div = document.createElement('div');
    div.innerHTML = text;     // innerHTML interprets HTML entities
    return div.textContent;   // textContent gives us the plain text
}

// ============================================================================
// MODAL INTERACTION
// ============================================================================

/**
 * Close Modal When Clicking Outside
 * 
 * This provides a better user experience by allowing users to close
 * the modal by clicking on the dark overlay (not just the X button).
 */
editModal.addEventListener('click', (e) => {
    // Check if the click was on the modal overlay (not the modal content)
    if (e.target === editModal) {
        closeEditModal();
    }
});

// ============================================================================
// END OF FILE
// ============================================================================

// Made with Bob
