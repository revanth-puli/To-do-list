 const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");

addBtn.addEventListener("click", addTask);

function updateCounts() {
    totalCount.textContent = taskList.children.length;

    const completedTasks =
        document.querySelectorAll(".completed").length;

    completedCount.textContent = completedTasks;
}

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});
    const listElement = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            listElement.classList.add("completed");
        } else {
            listElement.classList.remove("completed");
        }

        updateCounts();
    });

    deleteBtn.addEventListener("click", function () {
        listElement.remove();
        updateCounts();
    });

    listElement.append(checkbox);
    listElement.append(taskSpan);
    listElement.append(deleteBtn);

    taskList.append(listElement);

    taskInput.value = "";
   updateCounts();
}
