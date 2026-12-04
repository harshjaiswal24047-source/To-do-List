
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");
    let priority = document.getElementById("priority").value;
    let deadline = document.getElementById("deadline").value;

    if (input.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: input.value.trim(),
        priority: priority,
        deadline: deadline,
        completed: false
    });

    input.value = "";
    document.getElementById("deadline").value = "";

    saveTasks();
    displayTasks();
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        let details = document.createElement("span");
        details.textContent =
            task.name + " | " + task.priority +
            " | " + (task.deadline || "No deadline");

        if (task.completed) {
            details.classList.add("completed");
        }

        let completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Done";

        completeBtn.onclick = function () {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete");

        deleteBtn.onclick = function () {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        };

        li.append(details, completeBtn, deleteBtn);
        list.appendChild(li);
    });

    let completed = tasks.filter(t => t.completed).length;

    document.getElementById("taskCount").textContent =
        "Total: " + tasks.length +
        " | Completed: " + completed +
        " | Pending: " + (tasks.length - completed);
}

displayTasks();
