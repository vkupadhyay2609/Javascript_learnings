
// Timer functions:
// setTimeout(callback,time in ms) (1000ms = 1s)

// var b = 0


// setTimeout(()=>{console.log("hi there");
// },2000)


// for(let i = 1;i<=10;i++){
//     setTimeout(()=>{
//         console.log("now its:"+i+" seconds");
        
//     },i*1000)
//    console.log(i);    
// }


// setTimeout(()=>{console.log("this is set timeout");
// },0)
// console.log("hi there ");
// here in this case sync function will execute first that is console.log()


// setTimeout(()=>{
//     div.innerHTML = `<h1>this is wrong page</h1>`
//     console.log(document.body);
//     document.body.style.backgroundColor = "navy"
//     document.body.style.color = "red"
    
// },2000) 


// disco project

// let div = document.getElementById("div1")
// function random(){
//     return Math.floor(Math.random()*256)
// }

// function changeBackground(){
//     document.body.style.background = `rgb(${random()},${random()},${random()})`
//      document.body.style.background =`linear-gradient(rgb(${random()},${random()},${random()}),rgb(${random()},${random()},${random()}))`
// }
// // changeBackground()
// for(let i = 0;i<=100;i++){
// setTimeout(()=>{
//     changeBackground()
// },i*100)
// }



// setInterval

// let id = setInterval(()=>{
//     changeBackground()
// },1000)


// setTimeout(()=>{
//     clearInterval(id)
// },10000);


// debouncing 
// let arr1 = ["cat","hat","mat"]
// let arr2 = ["cat","rat","fat"]
// arr3 = [...arr1]
// for(let i = 0;i<arr2.length;i++){
//     if(arr3.includes(arr2[i])){}
//     else{
//         arr3.push(arr2[i])
//     }
// }
// console.log(arr3);

