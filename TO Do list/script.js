const inputBox = document.getElementById('inputBox');
const addBtn = document.getElementById('addBtn');
const todolist = document.getElementById('todolist');

const addTodo =()=>{
   // alert('Hello');
   const inputText = inputBox.ariaValueMax.trim();
   if(inputText.length <=0){
    alert("You must write something in your to do ");
    return false;
   }


//creating p tag
   const li = document.createElement("li");
   const p = document.createElement("p");
   p.innerHTML = inputText;
   li.appendChild(p);

// creating delete button
   const deleteBtn = document.createElement("button");
   deleteBtn.innerText = "Remove";
   deleteBrn.classList.add("btn", "deleteBtn");
   li.appendChild(deleteBtn);

// creating edit button

    const editBtn = document.createElement("button");
    deleteBtn.innerText = "Edit";
    li.appendChild(editBtn);
  

   todolist.appendChild(li);
   inputBox.value = "";
   
}




addBtn.addEventListener('click', addTodo);


