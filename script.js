function addTask() {
  const input = document.getElementById('taskInput');
  const taskText = input.value.trim();

  if (taskText !== "") {
    const li = document.createElement('li');
  
    const span = document.createElement('span');
    span.innerText = taskText;
    li.appendChild(span);


    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete-btn";
    
    
    deleteBtn.onclick = function() {
      li.remove(); 
    };

    li.appendChild(deleteBtn);
    document.getElementById('taskList').appendChild(li);
    input.value = "";
  }
}
