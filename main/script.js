let tasks = JSON.parse(localStorage.getItem("lilyTasks")) || [];

const stages = ["🌱","🌿","🪴","🌸","🌺"];

function saveTasks() {
  localStorage.setItem("lilyTasks", JSON.stringify(tasks));
}

function createTask() {
  const name = document.getElementById("taskName").value;
  const deadline = document.getElementById("taskDeadline").value;
  if (!name || !deadline) return;

  const newTask = {
    id: Date.now(),
    name,
    deadline,
    subtasks: [],
    plantLevel: 0,
    failed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
}

function addSubtask(taskId, text) {
  const task = tasks.find(t => t.id === taskId);
  task.subtasks.push({ text, done: false });
  saveTasks();
  renderTasks();
}

function completeSubtask(taskId, index) {
  const task = tasks.find(t => t.id === taskId);
  if (!task.subtasks[index].done) {
    task.subtasks[index].done = true;
    if (task.plantLevel < stages.length - 1) {
      task.plantLevel++;
    }
  }
  saveTasks();
  renderTasks();
}

function checkDeadlines() {
  const now = new Date();
  tasks.forEach(task => {
    if (new Date(task.deadline) < now && !task.failed) {
      task.failed = true;
    }
  });
  saveTasks();
  renderTasks();
}

function renderTasks() {
  const container = document.getElementById("tasksContainer");
  container.innerHTML = "";

  tasks.forEach(task => {
    const div = document.createElement("div");
    div.className = "taskCard";

    const plantEmoji = task.failed ? "🥀" : stages[task.plantLevel];

    div.innerHTML = `
      <h2>${task.name}</h2>
      <p>⏰ ${new Date(task.deadline).toLocaleString()}</p>
      <div class="plant">${plantEmoji}</div>

      <input placeholder="Add sub quest..." id="sub-${task.id}" />
      <button onclick="handleAddSub(${task.id})">Add</button>

      <ul>
        ${task.subtasks.map((s, i) => `
          <li onclick="completeSubtask(${task.id}, ${i})"
              style="text-decoration:${s.done ? 'line-through' : 'none'}">
            ${s.text}
          </li>
        `).join("")}
      </ul>
    `;

    container.appendChild(div);
  });
}

function handleAddSub(taskId) {
  const input = document.getElementById(`sub-${taskId}`);
  if (!input.value) return;
  addSubtask(taskId, input.value);
}

setInterval(checkDeadlines, 10000);
renderTasks();
