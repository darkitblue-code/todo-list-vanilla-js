const todoForm = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

const savedTasks = localStorage.getItem("tasks");
const tasks = savedTasks ? JSON.parse(savedTasks) : [];
tasks.forEach(function(taskText) {const li = document.createElement("li");
li.textContent = taskText;
taskList.appendChild(li)});

todoForm.addEventListener("submit", function(event) {

    event.preventDefault();
const taskText = taskInput.value.trim();
if (taskText === "") {
    return;
}
const li = document.createElement("li");
li.textContent = taskText;
li.addEventListener("click", function() {
    li.classList.toggle("completed");
});
taskList.appendChild(li);
taskInput.value = "";
const deleteButton = document.createElement("button");
deleteButton.textContent = "Usuń";
li.appendChild(deleteButton);
deleteButton.addEventListener("click", function() {
    li.remove();
});

tasks.push(taskText);
localStorage.setItem("tasks", JSON.stringify(tasks));
});