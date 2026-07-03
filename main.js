const taskForm = document.forms['taskForm'];
let tasks = [];

if (localStorage.getItem("tasks") != null) {
  tasks = JSON.parse(localStorage.getItem("tasks"));
}

taskForm.onsubmit = (e) => {
  e.preventDefault();

  // const task = {
  //   title: taskForm.title.value,
  //   date: taskForm.date.value,
  //   priority: taskForm.priority.value,
  // };

  // console.log(task);
  // tasks.push(task);
  // localStorage.setItem("tasks", JSON.stringify(tasks));

  const task = {
    title: taskForm.elements["title"].value,
    date: taskForm.elements["date"].value,
    priority: taskForm.elements["priority"].value,
  };

  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  displayTasks();
  taskForm.reset();
};

const displayTasks = () => {
  const result = tasks.map((task, index) => {
    return `<tr>
      <td>${index}</td>
      <td>${task.title}</td>
      <td>${task.date}</td>
      <td>${task.priority}</td>
      <td><button class="btn btn-danger" onclick="removeTask(${index})">delete</button></td>
    </tr>`;
  });

  document.querySelector(".data").innerHTML = result.join("");
};

const removeTask = (index) => {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
};

displayTasks();