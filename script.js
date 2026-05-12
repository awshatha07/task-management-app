function addTask(){

  const input = document.getElementById("taskInput");

  const taskText = input.value;

  if(taskText === ""){
    alert("Enter a task");
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
  
    <span>${taskText}</span>

    <div class="buttons">

      <button class="complete" onclick="completeTask(this)">
        Done
      </button>

      <button class="delete" onclick="deleteTask(this)">
        Delete
      </button>

    </div>
  `;

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}

function completeTask(button){

  const task = button.parentElement.parentElement.querySelector("span");

  task.classList.toggle("completed");
}

function deleteTask(button){

  button.parentElement.parentElement.remove();
}