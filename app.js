/**
 * TaskMaster - A simple todo list application
 */

// Global variables for application state
var tasks = [];
var currentFilter = "all";

// Global variables for DOM elements
var taskForm;
var taskInput;
var taskPriority;
var taskDate;
var taskList;
var itemsLeft;
var filterButtons;
var clearCompletedBtn;
var formError;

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
  var activeTasks = tasks.filter(function (task) {
    return !task.completed;
  });

  itemsLeft.textContent = activeTasks.length;

  updateDocumentTitle();
}

/**
 * Validates task description
 */
function isValidTaskDescription(description) {
  return description !== "" && description.length >= 3;
}

/**
 * Creates a new task object
 */
function createTaskObject(description, priority, date) {
  return {
    id: Date.now(),
    description: description,
    priority: priority,
    date: date,
    completed: false,
  };
}

/**
 * Renders a single task element
 */
function renderTaskElement(taskData) {
  // Create list item
  var li = document.createElement("li");

  li.className = "task-item task-item-" + taskData.priority;

  li.dataset.id = taskData.id;

  if (taskData.completed) {
    li.classList.add("task-completed");
  }

  var checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox";
  checkbox.checked = taskData.completed;

  li.appendChild(checkbox);

  var content = document.createElement("div");
  content.className = "   ";
  var title = document.createElement("p");
  title.className = "task-text";
  title.textContent = taskData.description;
  content.appendChild(title);
  var details = document.createElement("small");
  details.className = "task-details";
  details.textContent =
    "Priority: " + taskData.priority + " | Due: " + taskData.date;
  content.appendChild(details);
  li.appendChild(content);
  var deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Delete";
  deleteBtn.type = "button";
  li.appendChild(deleteBtn);
  return li;
}

/**
 * Renders all tasks
 */
function renderTasks() {
  taskList.innerHTML = "";

  for (var i = 0; i < tasks.length; i++) {
    var task = tasks[i];

    // Filter tasks
    if (currentFilter === "active" && task.completed) {
      continue;
    }

    if (currentFilter === "completed" && !task.completed) {
      continue;
    }

    var taskElement = renderTaskElement(task);

    taskList.appendChild(taskElement);
  }

  updateTaskCount();
}

/**
 * Handle filter button clicks
 */
function handleFilterClick(e) {
  if (e.target.classList.contains("filter-btn")) {
    var filterType = e.target.getAttribute("data-filter");

    currentFilter = filterType;

    // Remove active class from all buttons
    for (var i = 0; i < filterButtons.length; i++) {
      filterButtons[i].classList.remove("active");
    }

    // Add active class to clicked button
    e.target.classList.add("active");

    renderTasks();
  }
}

/**
 * Handle form submission
 */
function handleFormSubmit(e) {
  e.preventDefault();

  var description = taskInput.value.trim();
  var priority = taskPriority.value;
  var date = taskDate.value;

  // Validate description
  if (!isValidTaskDescription(description)) {
    alert("Please enter a task description (at least 3 characters)");

    taskInput.focus();

    return;
  }

  // Create new task
  var newTask = createTaskObject(description, priority, date);

  // Add task to array
  tasks.push(newTask);

  // Render tasks
  renderTasks();

  console.log("Task added:", newTask);
  console.log("Total tasks:", tasks.length);

  // Reset form
  taskForm.reset();
}

/**
 * Handle checkbox and delete button clicks
 */
function handleTaskListClick(e) {
  var taskItem = e.target.closest(".task-item");

  if (!taskItem) {
    return;
  }

  var taskId = parseInt(taskItem.getAttribute("data-id"));
  console.log("Clicked task ID:", taskId);

  if (e.target.classList.contains("task-checkbox")) {
    console.log("Clicked: A checkbox");
    toggleTaskComplete(taskId);
  } else if (e.target.classList.contains("delete-btn")) {
    console.log("Clicked: A delete button");
  } else if (e.target.closest(".task-content")) {
    console.log("Clicked: The task content area");
  }

  // Delete task
  if (e.target.classList.contains("delete-btn")) {
    tasks = tasks.filter(function (task) {
      return task.id !== taskId;
    });

    renderTasks();
  }

  // Complete task
  if (e.target.classList.contains("task-checkbox")) {
    var selectedTask = tasks.find(function (task) {
      return task.id === taskId;
    });

    if (selectedTask) {
      selectedTask.completed = e.target.checked;
      renderTasks();
    }
  }
}


/**
 * Finds a task by its ID
 * @param {number} taskId - The ID to search for
 * @returns {Object|null} - The found task or null
 */
function findTaskById(taskId) {
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].id === taskId) {
      return tasks[i];
    }
  }
  return null;
}

/**
 * Toggles a task's completion status
 * @param {number} taskId - The ID of the task to toggle
 */
function toggleTaskComplete(taskId) {
  // Find task by ID
  var task = findTaskById(taskId);
  
  if (task) {
    // Toggle completion status
    task.completed = !task.completed;
    
    // Log the change
    console.log(task.completed ? 'Task marked complete!' : 'Task marked incomplete!');
    
    // Re-render tasks to update the UI
    renderTasks();
  }
}
// Update the updateTaskCount function to only count incomplete tasks


/**
 * Clear completed tasks
 */
function clearCompletedTasks() {
  tasks = tasks.filter(function (task) {
    return !task.completed;
  });

  renderTasks();
}

/**
 * Initialize the application
 */
function initApp() {
  console.log("Initializing TaskMaster app");

  taskForm = document.getElementById("task-form");
  taskInput = document.getElementById("task-input");
  taskPriority = document.getElementById("task-priority");
  taskDate = document.getElementById("task-date");
  taskList = document.getElementById("task-list");
  itemsLeft = document.getElementById("items-left");
  filterButtons = document.querySelectorAll(".filter-btn");
  clearCompletedBtn = document.getElementById("clear-completed-btn");
  formError = document.getElementById("form-error");
  taskForm.addEventListener("submit", handleFormSubmit);
  document.querySelector("nav").addEventListener("click", handleFilterClick);

  taskList.addEventListener("click", handleTaskListClick);
  clearCompletedBtn.addEventListener("click", clearCompletedTasks);

  renderTasks();
  updateDocumentTitle();

  console.log("TaskMaster app initialized");
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", initApp);
