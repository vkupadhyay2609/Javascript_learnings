import { isLoggedin } from "../../middlewares/isLoggedin.js";

let form = document.getElementById("formId")

if(!isLoggedin()){
form.onsubmit=(e)=>{
    e.preventDefault();
    let [email,password] = [
                    e.target[0].value,
                    e.target[1].value,
                ]
    let response = fetch("http://localhost:3000/users?email="+email)
    response.then(v=>{
        console.log(v);
        
        return v.json()}).then(v2=>{
        console.log(v2);
        let [data] =v2;
        data.password ===password?
        (()=>{localStorage.setItem("authorization","true")
        localStorage.setItem("id",data.id);
           window.location.href = 'http://localhost:5500/'
        })()
        :alert("Wrong Credentials");
    })
}
}
else{
    window.location.href = 'http://localhost:5500/'
}