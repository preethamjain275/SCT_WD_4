// 1. Select elements from HTML
let taskInput = document.getElementById('task-input');
let taskDate = document.getElementById('task-date');
let taskList = document.getElementById('task-list');
let themeBtn = document.getElementById('theme-btn');

// 2. Load saved tasks from browser storage (or start with empty list)
let tasks = [];
let savedTasks = localStorage.getItem('tasks');

if (savedTasks) {
    tasks = JSON.parse(savedTasks);
}

// 3. Start the app
showTasks();
loadTheme();

// Function to Add a new Task
function addTask() {
    let text = taskInput.value;
    let date = taskDate.value;

    // Check if input is empty
    if (text === "") {
        alert("Please write a task first!");
        return;
    }

    // Create a task object
    let newTask = {
        id: Date.now(), // Unique ID based on time
        text: text,
        date: date,
        isCompleted: false
    };

    // Add to our list
    tasks.unshift(newTask);

    // Save and update screen
    saveData();
    showTasks();

    // Clear the input box
    taskInput.value = "";
}

// Function to Delete a Task
function deleteTask(id) {
    // Keep only tasks that do NOT match the given id
    tasks = tasks.filter(function (task) {
        return task.id !== id;
    });

    saveData();
    showTasks();
}

// Function to Mark Task as Done
function toggleTask(id) {
    // Find the task and flip its status
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === id) {
            if (tasks[i].isCompleted === true) {
                tasks[i].isCompleted = false;
            } else {
                tasks[i].isCompleted = true;
            }
        }
    }

    saveData();
    showTasks();
}

// Function to Save to LocalStorage
function saveData() {
    let jsonString = JSON.stringify(tasks);
    localStorage.setItem('tasks', jsonString);
}

// Function to Show Tasks on Screen
function showTasks() {
    taskList.innerHTML = ""; // Clear current list

    // Loop through all tasks
    for (let i = 0; i < tasks.length; i++) {
        let task = tasks[i];

        // Create a new list item
        let li = document.createElement('li');
        li.className = "task-item";

        // Add 'completed' class if task is done
        if (task.isCompleted) {
            li.classList.add("completed");
        }

        // Format the date nicely
        let dateDisplay = "";
        if (task.date) {
            let d = new Date(task.date);
            dateDisplay = d.toLocaleDateString() + " " + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }

        // Set the HTML content
        li.innerHTML = `
            <div class="task-info">
                <input type="checkbox" onclick="toggleTask(${task.id})" ${task.isCompleted ? 'checked' : ''}>
                <div class="details">
                    <span class="text">${task.text}</span>
                    <small class="date">${dateDisplay}</small>
                </div>
            </div>
            <button class="delete-btn" onclick="deleteTask(${task.id})">
                <i class="fas fa-trash"></i>
            </button>
        `;

        taskList.appendChild(li);
    }
}

// Function to Change Theme (Light/Dark)
function changeTheme() {
    document.body.classList.toggle('dark-mode');

    // Save preference
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        localStorage.setItem('theme', 'light');
        themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }
}

// Function to Load Theme on start
function loadTheme() {
    let theme = localStorage.getItem('theme');
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }
}
