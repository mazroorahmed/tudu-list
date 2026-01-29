
let datas = [];

function addTask() {
  const input = document.getElementById("typingBar");
  const task = input.value.trim();

  if (!task) {
    alert("Please Enter Task 😄");
    return;
  }

 
  datas.push(task);

 
  renderTasks();

  
  input.value = "";
}

function renderTasks() {
  const tBody = document.getElementById("tbody");
  tBody.innerHTML = ""; 

  datas.forEach((task, index) => {
    tBody.innerHTML += `
      <tr>
        <td>${task}</td>
        <td>
          <button id="edit-btn" onclick="editTask(${index})">Edit</button>
          <button id="delete-btn"onclick="deleteTask(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function deleteTask(index) {
  datas.splice(index, 1); 
  renderTasks();          
}

function editTask(index) {
  const newTask = prompt("Edit task:", datas[index]);

  if (newTask && newTask.trim()) {
    datas[index] = newTask.trim();
    renderTasks();
  }
}

function clearInput() {
  const input = document.getElementById("typingBar");

  if (!input.value) {
    alert("nothing to clear 😄");
  } else {
    input.value = "";
  }
}
