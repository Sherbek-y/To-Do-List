/**
 * TaskMaster - A simple todo list application
 *
 * This JavaScript file contains the functionality for the TaskMaster app.
 * It allows users to create, mark complete, and delete tasks.
 */

// Global variables for application state
var tasks = [];
var currentFilter = 'all';

// Global variables for DOM elements
var taskForm;
var taskInput;
var taskPriority;
var taskDate;
var taskList;
var itemsLeft;
var filterButtons;

/**
 * Updates the document title with task count
 */
function updateDocumentTitle() {
  document.title = "TaskMaster - " + tasks.length + " Tasks";
}

/**
 * Updates the displayed task count
 */
function updateTaskCount() {
  itemsLeft.textContent = tasks.length;
  updateDocumentTitle();
}

/**
 * Validates task description
 * @param {string} description - The task description to validate
 * @returns {boolean} - Whether the description is valid
 */
function isValidTaskDescription(description) {
  return description !== '' && description.length >= 3;
}

/**
 * Creates a new task object
 * @param {string} description - The task description
 * @param {string} priority - The task priority
 * @param {string} date - The due date
 * @returns {Object} - The new task object
 */
function createTaskObject(description, priority, date) {
  return {
    id: Date.now(),
    description: description,
    priority: priority,
    date: date,
    completed: false
  };
}

/**
 * Handle task form submission
 * @param {Event} e - The form submission event
 */
function handleFormSubmit(e) {
  e.preventDefault();
  
  var description = taskInput.value.trim();
  var priority = taskPriority.value;
  var date = taskDate.value;
  
  if (!isValidTaskDescription(description)) {
    alert('Please enter a task description (at least 3 characters)');
    taskInput.focus();
    return;
  }
  
  var newTask = createTaskObject(description, priority, date);
  
  tasks.push(newTask);
  
  updateTaskCount();
  
  console.log('Task added:', newTask);
  console.log('Total tasks:', tasks.length);
  
  taskForm.reset();
  likursat()
}


function likursat() {
    taskList.innerHTML = '';

    tasks.forEach(function(task) {
        var li = document.createElement('li');

        li.className = 'task-item task-item-' + task.priority;

        li.innerHTML = `
            <input type="checkbox" class="task-checkbox">
            <div class="task-content">
                <p class="task-text">${task.description}</p>
                <small class="task-details">
                    Priority: ${task.priority} | Due: ${task.date}
                </small>
            </div>
            <button class="delete-btn">Delete</button>
        `;

        taskList.appendChild(li);
    });
}

/**
 * Initialize the application
 */
function initApp() {
  console.log('Initializing Task Manager app');
  
  // Select form elements
  taskForm = document.getElementById('task-form');
  taskInput = document.getElementById('task-input');
  taskPriority = document.getElementById('task-priority');
  taskDate = document.getElementById('task-due-date');
  
  // Select task list elements
  taskList = document.getElementById('task-list');
  itemsLeft = document.getElementById('items-left');
  
  // Select all filter buttons
  filterButtons = document.querySelectorAll('.filter-btn');
  
  // Add event listeners
  taskForm.addEventListener('submit', handleFormSubmit);
  
  // Update the document title
  updateDocumentTitle();
  
  console.log('Task Manager app initialized');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);