

// STEP 1: Select HTML Elements

const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const emptyMessage = document.getElementById("empty-message");


// STEP 2: Add a New Task

function addTask() {

    const taskText = taskInput.value.trim();

    // Prevent empty tasks
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create task elements
    const li = document.createElement("li");
    const span = document.createElement("span");
    const deleteBtn = document.createElement("button");

    // Add classes
    li.classList.add("task-item");
    span.classList.add("task-text");
    deleteBtn.classList.add("delete-btn");

    // Add task content
    span.textContent = taskText;
    deleteBtn.textContent = "Delete";

    // Add elements to the task
    li.append(span);
    li.append(deleteBtn);

    // Add task to the list
    taskList.append(li);

    // Clear input
    taskInput.value = "";

    // Update application
    updateTaskCount();

}


// STEP 3: Complete a Task

function completeTask(event) {

    if (event.target.classList.contains("task-text")) {

        const task = event.target.parentElement;

        task.classList.toggle("completed");

        updateTaskCount();

    }

}


// STEP 4: Delete a Task

function deleteTask(event) {

    if (event.target.classList.contains("delete-btn")) {

        const task = event.target.parentElement;

        task.remove();

        updateTaskCount();

    }

}


// STEP 5: Update Task Counter

function updateTaskCount() {

    const allTasks = document.querySelectorAll(".task-item");

    const remainingTasks = document.querySelectorAll(
        ".task-item:not(.completed)"
    );

    taskCount.textContent =
        `${remainingTasks.length} tasks remaining`;

    // Show or hide empty message
    if (allTasks.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }

}
// STEP 6: Add Event Listeners

addTaskBtn.addEventListener("click", addTask);

taskList.addEventListener("click", function(event) {

    completeTask(event);

    deleteTask(event);

});


// Initial application state

updateTaskCount();
