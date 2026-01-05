
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

function addTask() {

  let taskText = taskInput.value;

  let li = document.createElement("li")
  li.innerText = taskText;

  taskList.appendChild(li);
}
