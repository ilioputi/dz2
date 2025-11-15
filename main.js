'use strict'
function formatNames(namesArray) {  
    return namesArray.map(name => {  
        return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();  
    });  
}  
  
const names = ["иван", "АННА", "петр", "ОЛЬГА"];  
const formattedNames = formatNames(names);  
  
console.log(formattedNames); 