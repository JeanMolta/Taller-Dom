const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

function createTaskElement(taskText) {
  const li = document.createElement("li");
  li.className = "task-item";

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = taskText;

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Eliminar";
  deleteBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  saveTasks(); 
}

addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText !== "") {
    createTaskElement(taskText);
    taskInput.value = "";
    taskInput.focus();
  }
});

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTaskBtn.click();
  }
});

function saveTasks() {
  const taskSpans = document.querySelectorAll(".task-item .task-text");
  const taskArray = Array.from(taskSpans).map(span => span.textContent);
  localStorage.setItem("tasks", JSON.stringify(taskArray));
}

function loadTasks() {
  const tasksJSON = localStorage.getItem("tasks");
  if (!tasksJSON) return;

  try {
    const taskArray = JSON.parse(tasksJSON);
    if (Array.isArray(taskArray)) {
      taskArray.forEach(taskText => createTaskElement(taskText));
    }
  } catch (err) {
    console.error("Error al leer tareas guardadas ", err);
  }
}

loadTasks();
