// Load tasks on page load
document.addEventListener("DOMContentLoaded", () => {
  loadTasks();
  showQuote();
  updateProgress();
});

// Add Task
function addTask() {
  const taskInput = document.getElementById("task");
  const deadlineInput = document.getElementById("deadline");

  let task = taskInput.value.trim();
  let deadline = deadlineInput.value;

  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  let taskObj = {
    task: task,
    deadline: deadline,
    completed: false
  };

  saveTask(taskObj);
  displayTask(taskObj);

  taskInput.value = "";
  deadlineInput.value = "";
  updateProgress();
}

// Save to localStorage
function saveTask(taskObj) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(taskObj);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display Task
function displayTask(taskObj) {
  const taskList = document.getElementById("task-list");

  const li = document.createElement("li");
  li.className = "task-item";

  const taskText = document.createElement("span");
  taskText.className = "task-text";
  taskText.textContent = taskObj.task;

  // Mark complete on click
  taskText.onclick = function () {
    li.classList.toggle("completed");
    taskObj.completed = !taskObj.completed;
    updateStorage();
    updateProgress();
  };

  const deadlineTag = document.createElement("span");
  deadlineTag.className = "deadline";

  if (taskObj.deadline) {
    let today = new Date().toISOString().split("T")[0];
    if (taskObj.deadline >= today) {
      deadlineTag.classList.add("green");
      deadlineTag.textContent = "Due: " + taskObj.deadline;
    } else {
      deadlineTag.classList.add("red");
      deadlineTag.textContent = "Overdue!";
    }
  }

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = function () {
    li.remove();
    removeTask(taskObj);
    updateProgress();
  };

  li.appendChild(taskText);
  li.appendChild(deadlineTag);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  if (taskObj.completed) li.classList.add("completed");
}

// Load from localStorage
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => displayTask(task));
}

// Remove Task
function removeTask(taskObj) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(t => !(t.task === taskObj.task && t.deadline === taskObj.deadline));
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update Storage
function updateStorage() {
  let items = [];
  document.querySelectorAll(".task-item").forEach(li => {
    items.push({
      task: li.querySelector(".task-text").textContent,
      deadline: li.querySelector(".deadline").textContent.replace("Due: ", ""),
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(items));
}

// Progress Bar
function updateProgress() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  let total = tasks.length;
  let completed = tasks.filter(t => t.completed).length;
  let percent = total ? (completed / total) * 100 : 0;
  document.getElementById("progress-fill").style.width = percent + "%";
}

// Motivational Quotes
function showQuote() {
  const quotes = [
    "Stay productive, stay positive!",
    "One task at a time 💪",
    "Your future depends on what you do today!",
    "Small steps lead to big success 🚀"
  ];
  document.getElementById("quote").textContent =
    quotes[Math.floor(Math.random() * quotes.length)];
}

// Theme Toggle
document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
