const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");
const count = document.getElementById("count");

// Load saved tasks (empty list the first time)
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks, then redraw the list
function update() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) li.className = "done";

    const text = document.createElement("span");
    text.textContent = task.text;
    text.onclick = () => { task.done = !task.done; update(); };

    const edit = document.createElement("button");
    edit.textContent = "Edit";
    edit.onclick = () => {
      const value = prompt("Edit task", task.text);
      if (value && value.trim()) { task.text = value.trim(); update(); }
    };

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => { tasks.splice(index, 1); update(); };

    li.append(text, edit, del);
    list.append(li);
  });

  const left = tasks.filter(task => !task.done).length;
  count.textContent = "Tasks left: " + left;
}

form.addEventListener("submit", event => {
  event.preventDefault(); // stop page reload
  const value = input.value.trim();
  if (!value) return;
  tasks.push({ text: value, done: false });
  input.value = "";
  update();
});

update();
