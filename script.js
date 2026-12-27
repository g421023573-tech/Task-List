const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const remaining = document.getElementById("remaining");
const filters = document.querySelectorAll(".filter");
const clearCompleted = document.getElementById("clearCompleted");

let tasks = [];
let currentFilter = "all";

function renderTasks() {
    taskList.innerHTML = "";

    const visibleTasks = tasks.filter(function (task) {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    visibleTasks.forEach(function (task) {
        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        const span = document.createElement("span");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", task.text);
        span.textContent = task.text;

        if (task.completed) {
            li.classList.add("completed");
        }

        checkbox.addEventListener("change", function () {
            task.completed = checkbox.checked;
            renderTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        taskList.appendChild(li);
    });

    emptyMessage.style.display =
        visibleTasks.length === 0 ? "block" : "none";

    emptyMessage.querySelector("p").textContent =
        tasks.length === 0
            ? "لا توجد مهام بعد. أضف مهمة من الأعلى!"
            : "لا توجد مهام في هذه القائمة.";

    remaining.textContent = tasks.filter(function (task) {
        return !task.completed;
    }).length;
}

taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const text = taskInput.value.trim();
    if (text === "") return;

    tasks.push({ text: text, completed: false });
    taskInput.value = "";
    taskInput.focus();
    renderTasks();
});

filters.forEach(function (button) {
    button.addEventListener("click", function () {
        currentFilter = button.dataset.filter;

        filters.forEach(function (filter) {
            filter.classList.remove("active");
        });

        button.classList.add("active");
        renderTasks();
    });
});

clearCompleted.addEventListener("click", function () {
    tasks = tasks.filter(function (task) {
        return !task.completed;
    });

    renderTasks();
});

renderTasks();