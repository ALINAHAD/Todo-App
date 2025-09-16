let todoItemsContainer = document.getElementById("todoItemsContainer");
let addTodoButton = document.getElementById("addTodoButton");
let saveTodoButton = document.getElementById("saveTodoButton");
let deleteAllButton = document.getElementById("deleteAllButton");

function getTodoListFromLocalStorage() {
    let stringifiedTodoList = localStorage.getItem("todoList");
    let parsedTodoList = JSON.parse(stringifiedTodoList);
    if (parsedTodoList === null) {
        return [];
    } else {
        return parsedTodoList;
    }
}

let todoList = getTodoListFromLocalStorage(); // first function which is going to run on every reload   (1)
let todosCount = todoList.length;

saveTodoButton.onclick = function() {
    localStorage.setItem("todoList", JSON.stringify(todoList));
};

function onAddTodo() {
    let userInputElement = document.getElementById("todoUserInput");
    let userInputValue = userInputElement.value;

    if (userInputValue === "") {
        alert("Enter Valid Text");
        return;
    }

    todosCount = todosCount + 1;

    let newTodo = {
        text: userInputValue,
        uniqueNo: todosCount,
        isChecked: false,
        priority: ""
    };
    todoList.push(newTodo);
    createAndAppendTodo(newTodo); // this  "createAndAppendTodo(newTodo)" is  for creating todo on "todoitemsContainer" when we add new todo using "add" button
    userInputElement.value = "";
}

addTodoButton.onclick = function() {
    onAddTodo();
};

function onTodoStatusChange(checkboxId, labelId, todoId) {
    let checkboxElement = document.getElementById(checkboxId);
    let labelElement = document.getElementById(labelId);

    /*if(checkboxElement.checked===true){
        labelElement.classList.add("checked");
    }                                                   // this entire code can be repalced by " labelElement.classList.toggle("checked"); "
    else{
        labelElement.classList.remove("checked");
    }*/

    labelElement.classList.toggle("checked");

    let todoObjectIndex = todoList.findIndex(function(eachTodo) {
        let eachTodoId = "todo" + eachTodo.uniqueNo;

        if (eachTodoId === todoId) {
            return true;
        } else {
            return false;
        }
    });

    let todoObject = todoList[todoObjectIndex];

    if (todoObject.isChecked === true) {
        todoObject.isChecked = false;
    } else {
        todoObject.isChecked = true;
    }

}

function onDeleteTodo(todoId) {
    let todoElement = document.getElementById(todoId);
    todoItemsContainer.removeChild(todoElement);

    let deleteElementIndex = todoList.findIndex(function(eachTodo) {
        let eachTodoId = "todo" + eachTodo.uniqueNo;
        if (eachTodoId === todoId) { // we have to find which index todo is deleted so to find that we have to check eachtodId with the todo id passed
            return true;
        } else {
            return false;
        }
    });

    todoList.splice(deleteElementIndex, 1);
}

function createAndAppendTodo(todo) {
    let todoId = "todo" + todo.uniqueNo;
    let checkboxId = "checkbox" + todo.uniqueNo;
    let labelId = "label" + todo.uniqueNo;
   

    let todoElement = document.createElement("li");
    todoElement.classList.add("todo-item-container", "d-flex", "flex-row", "align-items-center");
    todoElement.id = todoId;
    todoItemsContainer.appendChild(todoElement);

    let inputElement = document.createElement("input");
    inputElement.type = "checkbox";
    inputElement.id = checkboxId;
    inputElement.checked = todo.isChecked; // save chythappol checkbox nte status

    inputElement.onclick = function() {
        onTodoStatusChange(checkboxId, labelId, todoId);
    };

    inputElement.classList.add("checkbox-input");
    todoElement.appendChild(inputElement);

    let labelContainer = document.createElement("div");
    labelContainer.classList.add("label-container", "d-flex", "flex-column");
    todoElement.appendChild(labelContainer);

    

    let labelElement = document.createElement("label");
    labelElement.setAttribute("for", checkboxId);
    labelElement.id = labelId;
    labelElement.classList.add("checkbox-label");
    labelElement.textContent = todo.text;
    if (todo.isChecked === true) {
        labelElement.classList.add("checked"); //checkbox status true aanu enkil class list add cheyyunnnu, false aaanu enkil add cheyyande avisyam illallo..
    }
    labelContainer.appendChild(labelElement);

    let delEditPriorityContainer = document.createElement("div");
    delEditPriorityContainer.classList.add("del-edit-priority-container", "d-flex", "flex-row", "justify-content-end", "align-items-center");
    labelContainer.appendChild(delEditPriorityContainer);

    let editbutton = document.createElement("button");
    editbutton.classList.add("btn", "btn-warning", "edit-button");
    editbutton.textContent = "Edit";
    delEditPriorityContainer.appendChild(editbutton);
    editbutton.onclick = function() {
        let newTodoText = prompt("Enter updated todo", todo.text);
        if (newTodoText === null || newTodoText === "") {
            return;
        }
         labelElement.textContent = newTodoText; // Update the label text

    // update the todoList array as well (so that when we save, updated value gets saved and also when we reload the page updated value gets displayed)
    let todoIndex = todoList.findIndex(each => each.uniqueNo === todo.uniqueNo);
    if (todoIndex !== -1) {
        todoList[todoIndex].text = newTodoText;
    }
    }
    let  deleteButton = document.createElement("button");
    deleteButton.classList.add("btn", "btn-danger", "delete-button");
    deleteButton.textContent = "Delete";
    delEditPriorityContainer.appendChild(deleteButton);
    deleteButton.onclick = function() {
        onDeleteTodo(todoId);
    };


    let prioritySelect = document.createElement("select");
prioritySelect.classList.add("priority-select");
delEditPriorityContainer.appendChild(prioritySelect);

// default option
let defaultOption = document.createElement("option");
defaultOption.textContent = "Set Priority";
defaultOption.value = "";
prioritySelect.appendChild(defaultOption);

// priority options
["High", "Medium", "Low"].forEach(p => {
  let opt = document.createElement("option");
  opt.textContent = p;
  opt.value = p;
  prioritySelect.appendChild(opt);
});

// **this line makes the select show the saved priority**
prioritySelect.value = todo.priority;


// update todo + outline immediately when changed
prioritySelect.onchange = function () {
  // find the todo object in todoList
  let todoIndex = todoList.findIndex(each => each.uniqueNo === todo.uniqueNo);
  todoList[todoIndex].priority = prioritySelect.value;
 
  // update outline immediately
 
  if (prioritySelect.value === "High") {
    labelContainer.style.outline = "2px solid red";
  } else if (prioritySelect.value === "Medium") {
    labelContainer.style.outline = "2px solid orange";
  } else if (prioritySelect.value === "Low") {
    labelContainer.style.outline = "2px solid green";
  } else {
    labelContainer.style.outline = "none";
  }
};

//also run once when creating (so it shows on reload)
if (prioritySelect.value === "High") {
  labelContainer.style.outline = "2px solid red";
} else if (prioritySelect.value === "Medium") {
  labelContainer.style.outline = "2px solid orange";
} else if (prioritySelect.value === "Low") {
  labelContainer.style.outline = "2px solid green";
} else {
  labelContainer.style.outline = "none";
};
}

for (let todo of todoList) {
    createAndAppendTodo(todo); //  this "createAndAppendTodo(todo);" for displaying all the "todo" contained in "todo list"  when each reload. Second funtion on every relaod (2)
}
deleteAllButton.onclick = function() {
    let confirmDeletion = confirm("Are you sure you want to delete all todos?");
    if (confirmDeletion === false) {
        return;
    }
    localStorage.removeItem("todoList");
    todoItemsContainer.textContent = "";
    todoList = [];
}