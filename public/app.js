const API_URL = "/api/todos";

const todoForm = document.getElementById("todo-form");
const titleInput = document.getElementById("todo-title");
const descriptionInput = document.getElementById("todo-description");
const statusBox = document.getElementById("status-box");
const todoList = document.getElementById("todo-list");
const taskCount = document.getElementById("task-count");
const emptyState = document.getElementById("empty-state");
const submitBtn = document.getElementById("submit-btn");
const cancelEditBtn = document.getElementById("cancel-edit");
const formTitle = document.getElementById("form-title");

let editingTodoId = null;

const setStatus = (type, message) => {
  statusBox.textContent = message;
  statusBox.className = `status ${type}`;
};

const resetForm = () => {
  todoForm.reset();
  editingTodoId = null;
  formTitle.textContent = "Add a task";
  submitBtn.textContent = "Save task";
  cancelEditBtn.classList.add("hidden");
};

const renderTodos = (todos) => {
  todoList.innerHTML = "";
  taskCount.textContent = String(todos.length);

  if (!todos.length) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  todos.forEach((todo) => {
    const item = document.createElement("li");
    item.className = `todo-item ${todo.completed ? "completed" : ""}`;
    item.innerHTML = `
      <input type="checkbox" ${todo.completed ? "checked" : ""} data-action="toggle" data-id="${todo._id}" aria-label="Mark ${todo.title} complete" />
      <div class="todo-copy">
        <h3 class="todo-title">${todo.title}</h3>
        <p class="todo-description">${todo.description ? todo.description : "No description added."}</p>
      </div>
      <div class="todo-actions">
        <button class="edit-btn" type="button" data-action="edit" data-id="${todo._id}">Edit</button>
        <button class="delete-btn" type="button" data-action="delete" data-id="${todo._id}">Delete</button>
      </div>
    `;

    todoList.appendChild(item);
  });
};

const loadTodos = async () => {
  setStatus("loading", "Loading tasks...");

  try {
    const response = await fetch(API_URL);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to load tasks.");
    }

    renderTodos(result.data || []);
    setStatus("success", result.count ? `${result.count} task(s) loaded.` : "No tasks yet.");
  } catch (error) {
    setStatus("error", error.message);
  }
};

const submitTodo = async (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();

  if (!title) {
    setStatus("error", "Please enter a task title.");
    return;
  }

  submitBtn.disabled = true;

  try {
    const method = editingTodoId ? "PUT" : "POST";
    const url = editingTodoId ? `${API_URL}/${editingTodoId}` : API_URL;
    const payload = {
      title,
      description,
    };

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to save the task.");
    }

    setStatus("success", editingTodoId ? "Task updated successfully." : "Task created successfully.");
    resetForm();
    await loadTodos();
  } catch (error) {
    setStatus("error", error.message);
  } finally {
    submitBtn.disabled = false;
  }
};

const editTodo = async (todoId) => {
  try {
    const response = await fetch(`${API_URL}/${todoId}`);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to edit task.");
    }

    editingTodoId = todoId;
    formTitle.textContent = "Edit task";
    submitBtn.textContent = "Update task";
    cancelEditBtn.classList.remove("hidden");
    titleInput.value = result.data.title;
    descriptionInput.value = result.data.description || "";
    titleInput.focus();
    setStatus("neutral", "Editing task details.");
  } catch (error) {
    setStatus("error", error.message);
  }
};

const deleteTodo = async (todoId) => {
  const shouldDelete = window.confirm("Delete this task?");

  if (!shouldDelete) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/${todoId}`, {
      method: "DELETE",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to delete task.");
    }

    setStatus("success", "Task deleted successfully.");
    await loadTodos();
  } catch (error) {
    setStatus("error", error.message);
  }
};

const toggleTodo = async (todoId, isCompleted) => {
  try {
    const response = await fetch(`${API_URL}/${todoId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed: isCompleted }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to update task status.");
    }

    setStatus("success", `Task marked as ${isCompleted ? "completed" : "active"}.`);
    await loadTodos();
  } catch (error) {
    setStatus("error", error.message);
  }
};

todoForm.addEventListener("submit", submitTodo);
cancelEditBtn.addEventListener("click", resetForm);

todoList.addEventListener("click", async (event) => {
  const target = event.target;
  const action = target.dataset.action;
  const todoId = target.dataset.id;

  if (!action || !todoId) {
    return;
  }

  if (action === "edit") {
    await editTodo(todoId);
  }

  if (action === "delete") {
    await deleteTodo(todoId);
  }
});

todoList.addEventListener("change", async (event) => {
  const target = event.target;

  if (target.matches('input[type="checkbox"]')) {
    const todoId = target.dataset.id;
    const isCompleted = target.checked;
    await toggleTodo(todoId, isCompleted);
  }
});

resetForm();
loadTodos();
