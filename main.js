'use strict'
let tasks = ["Выучить основы JS", "Помыть посуду", "Купить продукты"];  
  
function addTask(list, taskName) {  
 
    if (list.includes(taskName)) {  
        console.log("Задача уже существует");  
    } else {  

        list.push(taskName);  
    }  
}  
  

function completeTask(list, taskName) {  

    const index = list.indexOf(taskName);  
      
    if (index !== -1) {  
        list.splice(index, 1);  
        console.log("Задача выполнена и удалена");  
    } else {  
        console.log("Такой задачи нет в списке");  
    }  
}  

addTask(tasks, "Постирать одежду"); 
addTask(tasks, "Выучить основы JS");
completeTask(tasks, "Помыть посуду");