const API_BASE = "http://127.0.0.1:8000";

const taskForm = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const taskList = document.getElementById("task-list");
const message = document.getElementById("message");
const filterButtons = document.querySelectorAll(".filters button");

let currentStatus = "";

function showMessage(text) {
  message.textContent = text;
  setTimeout(() => {
    message.textContent = "";
  }, 2000);
}

async function fetchTasks() {
  let url = `${API_BASE}/tasks`;
  if (currentStatus) {
    url += `?status=${currentStatus}`;
  }

  const res = await fetch(url);
  const tasks = await res.json();
  renderTasks(tasks);
}

function renderTasks(tasks) {
  taskList.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = `task-item ${task.is_completed ? "completed" : ""}`;

    li.innerHTML = `
      <div>
        <strong class="task-title">${task.title}</strong>
        <p>${task.description ?? ""}</p>
        <small>作成日時: ${new Date(task.created_at).toLocaleString()}</small>
      </div>
      <div class="task-actions">
        <button onclick="toggleTask(${task.id})">
          ${task.is_completed ? "未完了に戻す" : "完了にする"}
        </button>
        <button onclick="editTask(${task.id}, '${escapeHtml(task.title)}', '${escapeHtml(task.description ?? "")}', ${task.is_completed})">
          編集
        </button>
        <button onclick="deleteTask(${task.id})">削除</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/'/g, "&#39;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

taskForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();

  if (!title) {
    showMessage("タイトルは必須です");
    return;
  }

  await fetch(`${API_BASE}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title, description })
  });

  titleInput.value = "";
  descriptionInput.value = "";
  showMessage("タスクを追加しました");
  fetchTasks();
});

async function toggleTask(id) {
  await fetch(`${API_BASE}/tasks/${id}/toggle`, {
    method: "PATCH"
  });
  showMessage("状態を更新しました");
  fetchTasks();
}

async function deleteTask(id) {
  const confirmed = confirm("本当に削除しますか？");
  if (!confirmed) return;

  await fetch(`${API_BASE}/tasks/${id}`, {
    method: "DELETE"
  });

  showMessage("削除しました");
  fetchTasks();
}

async function editTask(id, currentTitle, currentDescription, isCompleted) {
  const newTitle = prompt("新しいタイトルを入力してください", currentTitle);
  if (newTitle === null) return;

  const newDescription = prompt("新しい詳細を入力してください", currentDescription);
  if (newDescription === null) return;

  if (!newTitle.trim()) {
    showMessage("タイトルは必須です");
    return;
  }

  await fetch(`${API_BASE}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: newTitle.trim(),
      description: newDescription.trim(),
      is_completed: isCompleted
    })
  });

  showMessage("更新しました");
  fetchTasks();
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentStatus = button.dataset.status;
    fetchTasks();
  });
});

fetchTasks();