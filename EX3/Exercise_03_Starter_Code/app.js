// FED CT Revision Exercise 3: Interactive Task Manager
// Complete the TODOs below. HTML and CSS are provided.

// TASK 1: Select the form, task input, task list and status.
const taskForm = document.querySelector("#task-form");
// TODO: Select #task-input, #task-list and #task-status.
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskStatus = document.querySelector("#task-status");


// TASK 2: Update the status message.
// Count all .complete-btn buttons and how many are disabled.
// Display: "N tasks · M completed" using textContent.
function updateStatus() {
  // TODO
  totalTasks = document.querySelectorAll(".complete-btn").length;
  completedTasks = document.querySelectorAll(".complete-btn:disabled").length;
  taskStatus.textContent = `${totalTasks} tasks · ${completedTasks} completed`;
}

// TASK 3: Mark a task completed.
// Change only the clicked button: text to "Completed" and disabled to true.
// Then update the status. Do NOT change the parent task item or its CSS class.
function markComplete(button) {
  // TODO
  if (button && button.tagName === "BUTTON") {
    button.textContent = "Completed";
    button.disabled = true;
    updateStatus();
  }
}

// TASK 4: Connect the existing buttons.
// Use querySelectorAll(".complete-btn") and forEach().
// Add a click listener to each button that calls markComplete(button).
// TODO
document.querySelectorAll(".complete-btn").forEach((button) => {
  button.addEventListener("click", () => {
    markComplete(button);
  });
});

// TASK 5: Add a new task using the form.
// Attach a submit listener to taskForm and prevent the page reload.
taskForm.addEventListener("submit", (event) => {
  event.preventDefault(); 
  // Read taskInput.value.trim(). If blank, do nothing.
  taskInput.value = taskInput.value.trim();
  if (taskInput.value !== "") {}
  // Create one <li> with class task-item, a <span> with class task-label,
  const taskItem = document.createElement("li");
  taskItem.classList.add("task-item");
  const taskLabel = document.createElement("span");
  // and a <button> with class complete-btn and type="button".
  const button = document.createElement("button");
  button.classList.add("complete-btn");
  button.setAttribute("type", "button");
  // Set the span text to the entered task name using textContent.
  taskLabel.textContent = taskInput.value;
  // Set the button text to "Mark complete".
  button.textContent = "Mark complete";
  // Connect a click listener to the NEW button using markComplete(button).
  button.addEventListener("click", () => {
    markComplete(button);
  });
  // Append span and button to li; append li to taskList.
  taskItem.appendChild(taskLabel);
  taskItem.appendChild(button);
  taskList.appendChild(taskItem);
  // Clear the input and call updateStatus().
  taskInput.value = "";
  updateStatus();
});


// TODO
// TASK 6: Show the initial status on page load.
// TODO: Call updateStatus().
updateStatus();
