const form = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("prioritySelect");
const taskList = document.getElementById("taskList");
const filterSelect = document.getElementById("filterSelect");
const taskHeader = document.querySelector(".tasklist-header"); // ✅ optimized

// 🌙 dark - light mode toggle
document.addEventListener("click", (e) => {
    if (e.target.closest("#themeToggle")) {
        const icon = document.getElementById("themeToggle");

        document.body.classList.toggle("dark-mode");

        const newIcon = document.body.classList.contains("dark-mode")
            ? "sun"
            : "moon";

        icon.setAttribute("data-lucide", newIcon);
        lucide.createIcons();
    }
});

// 🎨 Priority styling update
function updateSelectStyle() {
    prioritySelect.className = "priority-select " + prioritySelect.value;
}
prioritySelect.addEventListener("change", updateSelectStyle);
updateSelectStyle();

// 📦 Tasks Loading from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = localStorage.getItem("filter") || "all";

filterSelect.value = currentFilter;

// 🔽 Filter change
filterSelect.addEventListener("change", () => {
    currentFilter = filterSelect.value;
    localStorage.setItem("filter", currentFilter);
    renderTasks();
});

// ➕ Add task to list
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const text = taskInput.value.trim();
    const priority = prioritySelect.value;

    if (!text) return;

    const task = {
        id: Date.now(),
        text,
        priority,
        completed: false
    };

    tasks.push(task);
    saveTasks();
    renderTasks();

    taskInput.value = ""; 
    taskInput.focus();
});

// 🔁 Render tasks
function renderTasks() {
    taskList.innerHTML = "";

    // 🔹 Remove empty state (IMPORTANT FIX)
    taskList.classList.remove("empty");

    // 🔹 Filter
    let filteredTasks = tasks;

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    } else if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    // 🔹 Sort
    let finalTasks = filteredTasks;

    if (currentFilter === "all") {
        finalTasks = [...filteredTasks].sort((a, b) => a.completed - b.completed);
    }

    // 🔥 No tasks at all
    if (tasks.length === 0) {
        taskList.classList.add("empty");
        taskList.innerHTML = `
            <div class="empty-state">
                <img src="./searching-task.png" alt="No tasks" style="width:200px;height:200px;" />
                <p>No tasks yet. Add your first task 🚀</p>
            </div>
        `;
        taskHeader.style.display = "none";
        return;
    }

    // 🔥 No results for filter
    if (finalTasks.length === 0) {
        taskList.classList.add("empty");
        taskList.innerHTML = `
            <div class="empty-state">
                <img src="./searching-task.png" alt="No tasks" style="width:200px;height:200px;" />
                <p>No ${currentFilter} tasks found</p>
            </div>
        `;
        taskHeader.style.display = "flex";
        return;
    }

    // ✅ Show filter normally
    taskHeader.style.display = "flex";

    // 🔹 Render list
    finalTasks.forEach((task) => {
        const li = document.createElement("li");
        li.className = "task-item";

        li.innerHTML = `
            <div class="task-left">
                <input type="checkbox" ${task.completed ? "checked" : ""} data-id="${task.id}" />
                <span class="${task.completed ? "completed" : ""}">
                    ${task.text}
                </span>
            </div>

            <div class="task-right">
                <span class="priority ${task.priority}">
                    ${task.priority}
                </span>

                <div class="task-actions">
                    <i data-lucide="pencil" class="edit-icon" data-id="${task.id}"></i>
                    <i data-lucide="trash-2" class="delete-icon" data-id="${task.id}"></i>
                </div>
            </div>
        `;

        taskList.appendChild(li);
    });

    lucide.createIcons();
}

// ✅ Checkbox toggle
taskList.addEventListener("change", (e) => {
    if (e.target.type === "checkbox") {
        const id = Number(e.target.dataset.id);
        const task = tasks.find(t => t.id === id);

        if (task) {
            task.completed = e.target.checked;
            saveTasks();
            renderTasks();
        }
    }
});

// ✏️ Edit + 🗑 Delete
taskList.addEventListener("click", (e) => {

    // ✏️ Edit
    const editBtn = e.target.closest(".edit-icon");

    if (editBtn) {
        const id = Number(editBtn.dataset.id);
        const task = tasks.find(t => t.id === id);

        if (task) {
            Swal.fire({
                title: "Edit Task",
                input: "text",
                inputValue: task.text,
                showCancelButton: true,
                confirmButtonText: "Update",
                background: document.body.classList.contains("dark-mode") ? "#1f2937" : "#fff",
                color: document.body.classList.contains("dark-mode") ? "#e5e7eb" : "#111",
            }).then((result) => {
                if (result.isConfirmed && result.value.trim()) {
                    task.text = result.value.trim();
                    saveTasks();
                    renderTasks();
                }
            });
        }
    }

    // 🗑 Delete
    const deleteBtn = e.target.closest(".delete-icon");

    if (deleteBtn) {
        const id = Number(deleteBtn.dataset.id);
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        renderTasks();
    }
});

// 💾 Save
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 🚀 Initial render
renderTasks();