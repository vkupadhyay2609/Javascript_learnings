//promise 
//resolved, rejected, pending, settled(resolved or rejected)
//what is promise?
//promise is an asynchronous object that will eventually gets settled



// let promise = new Promise((res,rej)=>{
//     setTimeout(()=>{
//         // res("this is the result response")
//         rej("this is the result of rejection")
//     },1000)
// })
// console.log(promise);

//create the promise that will resolve after 2 sec
// let promise = new Promise((res,rej)=>{
//     setTimeout(()=>{
//         res("promise resolved")
//     },2000)
// })

// console.log(promise);


//create the promise that will get rejected after 2 sec

// let promise = new Promise((res,rej)=>{
//     setTimeout(()=>{
//         rej("promise rejected")
//     },2000)
// })

// console.log(promise);


//create the promise and observe the last state by executing res and rej simultaneously

// let promise = new Promise((res,rej)=>{
//     setTimeout(()=>{
//         rej("hi this is rejected")
//         res("this is resolved")
//     },1000)
// })

// console.log(promise);

//! there are two ways to handle the promise

//Async Await

// let promise = new Promise((res,rej)=>{
//     setTimeout(()=>{
//         console.log("this is async");
//         res("this is the result")
        
//     },1000)
// })
// console.log(promise);

// async function demo(){
//   let rsponse = await fetch("")
//   let data = await response.json()
// }

// async function CallApi() {
//     let result = await promise
//     console.log("this is from async function",result);
// }
// console.log(CallApi());

// async function fun() { 
//     console.log("this is without await");
// }
// console.log(fun());

//! then and catch and finally

// let pro1 = new Promise((res,rej)=>{
//     res("this is resolved")
//     rej("this is rejected")
// })
// pro1
// .then(v=>{console.log(v);return "hi"})
// .catch(v=>{console.log(v); return "hi hi"})
// .finally(()=>{console.log("promise is settled");})




// let response = fetch("https://dummyjson.com/products")
// console.log(response);
// response
// .then(c=>{
//     console.log(c);
//     return c.json()
// }).then(v=>console.log(v.products))
// .catch(err=>console.log(err))


// let msg = document.getElementById("demo");
// let response = fetch("https://dummyjson.com/products");

// console.log(response);

// response
//   .then((c) => {
//     console.log(c);
//     return c.json();
//   })
//   .then((v) => {
//     console.log(v.products);
//     v.products.forEach((product) => {
//       let head = document.createElement("h1")
//       let para = document.createElement("p");
//       head.innerHTML = product.title;
//       para.innerText = product.description; // Access a specific property like title
//       msg.append(head)
//       msg.append(para);
//     });
//   })
//   .catch((err) => console.log(err));


let msg = document.getElementById("demo")
let response = fetch("https://google.com")
response.then((v)=>{
  console.log(v);
  return v.json()
}).then((v)=>{console.log(v.products);
v.products.forEach(v => {
  let head = document.createElement("h1")
  let body = document.createElement("p")
  head.innerText = v.title
  body.innerText = v.description
  msg.append(head)
  msg.append(body)
});
})

//? how to handle the fetch?
// 2 then 1 catch
// 1 async 2 await 
//