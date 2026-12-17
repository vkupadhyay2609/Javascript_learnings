//get fetch("url")
//post fetch("url",{method:"POST",header:{"content-Type":"application/json"},body:json.stringyfy(obj)});
let taskDiv = document.getElementById("todoTasks");

async function getTasks(){
    let response =await fetch("http://localhost:3000/tasks")
    let data = await response.json()
    data.forEach((v)=>{
        let div = document.createElement("div")
        div.innerHTML = `<p>Task: ${v.task}</p>
                        <p>Status: <b>${v.status}</b></p> <button value="${v.id}">Delete Task</button>
                        <hr>`
        taskDiv.append(div)
    })  
};

(getTasks)();


async function postTask(task,status){
    let response =await fetch("http://localhost:3000/tasks" ,
        {
            method:"POST",
            headers:{"Content-type":"application/json"},
            body:JSON.stringify({task,status})
        }
    )
    console.log(response);
    
    let data = await response.json()
}


let form = document.getElementById("formId");
form.addEventListener("click",(e)=>{
    // e.preventDefault();
    let task = document.getElementById("task")
    let status = document.getElementById("status")
    console.log(task.value);
    console.log(status.value);
    postTask(task.value,status.value)
})

async function deleteApi(id){
    let response = await fetch("http://localhost:3000/tasks/"+id,
    {method:"DELETE"})
    console.log(response);
    
}

taskDiv.onclick=(e)=>{
    if(e.target.nodeName =="BUTTON")
    {
        console.log(e.target.nodeName);
        deleteApi(e.target.value)
        
    }
}