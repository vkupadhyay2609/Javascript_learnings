console.log("Welcome to Profile Page");
import { isLoggedin } from "../../middlewares/isLoggedin.js";
var btn;
var count;
var cart = localStorage.getItem("cart")
        cart = JSON.parse(cart) || [];
        console.log(cart);
if(isLoggedin()){
    let param = new URLSearchParams(window.location.search)
    console.log(param);
    let pid = param.get("productid")
    console.log(pid);
    let div =document.getElementById("productDiv")
    getproduct(pid,div)
    
}
async function getproduct(id,element) {
    let response = await fetch("http://localhost:3000/products/"+id)
    let data = await response.json();
    let str = `<h3>Name: ${data.name}</h3>
    <p>
        <img src="./../.${data.image}" alt="">
        
    </p>
    <p><b>Description:</b> ${data.description}</p>
    <p>Price : ${data.price}</p>
    <button id="btn${data.id}">Add to Cart</button>
    <button id="rbtn${data.id}">Remove Item</button>`
    element.innerHTML=str;
    btn = document.getElementById("btn"+data.id)
    let rbtn = document.getElementById("rbtn"+data.id) 
    rbtn.onclick=removeItem(data.id,btn)

    cart.map(v=>{
        if(v.id==data.id){

            btn.innerHTML=`Add to Cart <span>${v.quantity}</span>`
        }
    })
    btn.onclick=()=>{
        cart = localStorage.getItem("cart")
        cart = JSON.parse(cart) || [];
        
        console.log(cart.find(v=>v.id == data.id));
        if(cart.find(v=>v.id == data.id))
        {
            // console.log(data.id);
            
            cart = cart.map(v=>{
                if(data.id==v.id)
                {
                    let cq=v.quantity+1
                    count=cq
                    btn.innerHTML=`Add to Cart <span>${cq}</span>`
                    return {...v,quantity:cq}
                }
                else{
                    return v;
                }
            })

            localStorage.setItem("cart",JSON.stringify(cart))
            
        }
        else{
            let arr =[...cart,{...data,quantity:1}]
            localStorage.setItem("cart", JSON.stringify(arr))
            console.log(localStorage.getItem("cart"));
            count=1;
        }
    }
};
// console.log(0||100,0??100)

function removeItem(id,btn){
    return (e)=>{
        console.log(e);
        
        console.log("we  are removeItem BTN");
        if(count>1){
            cart = cart.map((v)=>{
                return v.id == id?{...v,quantity:v.quantity-1}:v;
            })
            count = count-1;
        }else{
            cart = cart.filter(v=>{
                return !v.id == id;
            })
            count = null
        }
        localStorage.setItem("cart", JSON.stringify(cart))
        btn.innerHTML = `Add to Cart <span>${count || ""}</span>`
    }
}