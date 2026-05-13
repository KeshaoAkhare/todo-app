document.getElementById("dateInput").min =
new Date().toISOString().split("T")[0];

function addTask(){

    const taskInput =
    document.getElementById("taskInput");

    const taskValue =
    taskInput.value.trim();
    saveTasks();

    const taskDate =
    document.getElementById("dateInput").value;

    if(taskValue === ""){

        alert("Please enter a task");

        return;

    }

    const li =
    document.createElement("li");

    li.innerHTML = `
       <span onclick="toggleTask(this)">
       ${taskValue} -${taskDate}
       </span>

       <button onclick="deleteTask(this)">
           Delete
       </button>
    `;  
    
    document
    .getElementById("taskList")
    .appendChild(li);

    taskInput.value = "";

    saveTasks();

}

function deleteTask(button){

    button.parentElement.remove();

    saveTasks();

}

function toggleTask(task){

    task.classList.toggle("completed");

    saveTasks();
}

const taskInput =
document.getElementById("taskInput");

taskInput.addEventListener("keyup", function(event){

    if(event.key === "Enter"){

        addTask();

    }
});

function saveTasks(){

    localStorage.setItem(
        "tasks",
        document.getElementById("taskList").innerHTML
    );
}

document.getElementById("taskList").innerHTML =
localStorage.getItem("tasks") || "";

const today =
new Date().toISOString().split("T")[0];

document
.getElementById("dateInput")
.setAttribute("min", today)