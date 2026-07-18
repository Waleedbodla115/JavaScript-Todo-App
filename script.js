const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");


// Load saved tasks
document.addEventListener("DOMContentLoaded", loadTasks);


addBtn.addEventListener("click", addTask);


function addTask(){

    const taskText = taskInput.value.trim();


    if(taskText === ""){
        alert("Please enter a task");
        return;
    }


    createTask(taskText);

    saveTask(taskText);

    taskInput.value = "";

}



// Create task element

function createTask(taskText){


    const li = document.createElement("li");


    li.innerHTML = `

    <span>${taskText}</span>

    <button class="delete-btn">
    Delete
    </button>

    `;


    li.querySelector(".delete-btn").addEventListener("click",()=>{

        li.remove();

        deleteTask(taskText);

    });



    taskList.appendChild(li);


}



// Save task in Local Storage

function saveTask(task){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem("tasks",JSON.stringify(tasks));

}



// Load tasks

function loadTasks(){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


    tasks.forEach(task=>{

        createTask(task);

    });

}



// Delete task

function deleteTask(task){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


    tasks = tasks.filter(item => item !== task);


    localStorage.setItem("tasks",JSON.stringify(tasks));

}