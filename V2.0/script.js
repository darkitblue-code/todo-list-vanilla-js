const todoForm = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

const savedTasks = localStorage.getItem("tasks");
let tasks = savedTasks ? JSON.parse(savedTasks) : [];
function renderTasks() {
taskList.innerHTML = "";    
tasks.forEach(function(task) {
const li = document.createElement("li");
li.textContent = task.text;
const deleteButton = document.createElement("button");
deleteButton.textContent = "Usuń";
li.appendChild(deleteButton);
deleteButton.addEventListener("click", function(event) {
    event.stopPropagation();
    li.remove();
    tasks = tasks.filter(function(taskItem) {
    return taskItem.id !== task.id;
    
});
localStorage.setItem("tasks", JSON.stringify(tasks));
renderTasks();
});
const editButton = document.createElement("button");
editButton.textContent = "Edytuj";
li.appendChild(editButton);
editButton.addEventListener("click", function(event) {
    event.stopPropagation();
    const newText = prompt("Wpisz nową treść zadania:");
    if (newText === null) {
    return;
}
if (newText.trim().length < 3) {
    return;
}
task.text = newText.trim();
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
});
if (task.completed) {
    li.classList.add("completed");
}
li.addEventListener("click", function() {
    task.completed = !task.completed;
    li.classList.toggle("completed");
localStorage.setItem("tasks", JSON.stringify(tasks));
});
taskList.appendChild(li); });
}

renderTasks();

todoForm.addEventListener("submit", function(event) {

    event.preventDefault();
const taskText = taskInput.value.trim();
if (taskText.length < 3) {
    return;
}
const newTask = {
    id: Date.now(),
    text: taskText,
    completed: false
};
    
taskInput.value = "";
tasks.push(newTask);
localStorage.setItem("tasks", JSON.stringify(tasks));
renderTasks();
}) 