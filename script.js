// When page loads, show saved tasks
window.onload = function() {
  let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach(function(taskText) {
    createTaskItem(taskText);
  });
};

// Save all current tasks to localStorage
function saveTasks() {
  let items = document.querySelectorAll("#taskList li");
  let tasks = [];
  items.forEach(function(item) {
    tasks.push(item.firstChild.textContent);
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Create a task item on the page
function createTaskItem(taskText) {
  let newItem = document.createElement("li");

  let taskSpan = document.createElement("span");
  taskSpan.textContent = taskText;
  taskSpan.style.cursor = "pointer";

  taskSpan.onclick = function() {
    if (taskSpan.style.textDecoration === "line-through") {
      taskSpan.style.textDecoration = "none";
      taskSpan.style.color = "black";
    } else {
      taskSpan.style.textDecoration = "line-through";
      taskSpan.style.color = "gray";
    }
  };

  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.style.marginLeft = "10px";
  deleteBtn.style.backgroundColor = "red";
  deleteBtn.style.color = "white";
  deleteBtn.style.border = "none";
  deleteBtn.style.borderRadius = "4px";
  deleteBtn.style.padding = "2px 8px";
  deleteBtn.style.cursor = "pointer";

  deleteBtn.onclick = function() {
    newItem.remove();
    saveTasks();
  };

  newItem.appendChild(taskSpan);
  newItem.appendChild(deleteBtn);
  document.getElementById("taskList").appendChild(newItem);
}

// Add task button click
function addTask() {
  let taskText = document.getElementById("taskInput").value;

  if (taskText === "") {
    alert("Please type a task first!");
    return;
  }

  createTaskItem(taskText);
  saveTasks();

  document.getElementById("taskInput").value = "";
}