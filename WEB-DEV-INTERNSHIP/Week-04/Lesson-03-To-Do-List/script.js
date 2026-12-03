
// Display saved student name (practice)
localStorage.setItem("student", "Tahira Ayaz");
console.log(localStorage.getItem("student"));


// Array of Objects - Load saved tasks or default tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [
    { text: "Learn HTML", done: false },
    { text: "Learn CSS", done: true },
    { text: "Learn JavaScript", done: false },
    { text: "Practice JavaScript", done: false }
];


// Save tasks in localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// Display tasks on webpage
function render() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        let taskText = document.createElement("span");
        taskText.textContent = task.text;

        // Check if task is completed
        if (task.done === true) {
            taskText.style.textDecoration = "line-through";
        }

        // Complete button
        let completeButton = document.createElement("button");
       completeButton.textContent = task.done ? "Undo" : "Complete";

        completeButton.addEventListener("click", function() {

            tasks[index].done = !tasks[index].done;
      saveTasks();
    render();

        });


        // Delete button
        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {

            tasks.splice(index, 1);

            saveTasks();
            render();

        });


        // Add elements to webpage
        li.appendChild(taskText);
        li.appendChild(completeButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

}


// Add new task
let input = document.getElementById("taskInput");
let addButton = document.getElementById("addButton");

addButton.addEventListener("click", function() {

    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        done: false
    });

    saveTasks();

    input.value = "";

    render();

});


// Save initial tasks if no saved list exists
saveTasks();

// Show initial tasks
render();
