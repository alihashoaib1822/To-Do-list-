const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${taskText}</span>
    <div>
      <button class="edit-btn">Edit</button>
      <button class="delete-btn">Delete</button>
    </div>
  `;

  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
  });

  li.querySelector(".edit-btn").addEventListener("click", () => {
    const newText = prompt("Edit your task:", taskText);
    if (newText) li.querySelector("span").textContent = newText;
  });

  taskList.appendChild(li);
  taskInput.value = "";
}
