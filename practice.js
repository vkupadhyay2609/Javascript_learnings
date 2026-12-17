// let arr = [1,2,3,4,5]
// let arr1 = new Array(1,2,3,4,5,5,6)
// console.log(arr);

// delete arr[0]
// console.log(arr);

// let arr = []
// arr.unshift(1,2,3,4,5)
// arr.shift()
// arr.shift()
// arr.shift()
// arr.push(1,2,3,4,5)
// console.log(arr);

// console.log(arr.pop());
// console.log(arr);

// let fruit = ["apple","orange","banana","mangoes"];
// console.log(fruit.splice(1,2,"saurav"));
// console.log(fruit);

// let obj1 = new Object()
// obj1.key = "value"
// console.log(obj1);

// let person = {
//     name:"saurav",
//     age:26,
//     salary :"10rs"
// }

// console.log(Object.keys(person));
// console.log(Object.values(person));
// console.log(Object.entries(person));

let king = "mango"
let fruits = ["jamun","banana","peach","apple"]
let vendor = {
    0:"brothers",
    name:"saurav",
    sells:fruits,
    prizedFruit:king,
    a : "hey there"
}

// for(x in king){
//     console.log(x);
    
// }

// let div = document.getElementById("fruits")
// let str = ""
// for(y in vendor){
//     if(Array.isArray(vendor[y])){
//         str+=`<h3>fruits</h3>
        
//         <ol><h3>${vendor[y].join("<br>")}</h3></ol>
//         `
//     }
//     else{
//         str+=`<h2>${vendor[y]}</h2>`
//     }
// }
// div.innerHTML = str

// let marks = [69,81,88,30,25]
// let arr2 = marks.map((v)=>
//     v>35?"pass":"fail"
// )
// console.log(arr2);

let marks = [69,81,88,30,25]
let arr2 = marks.filter((v)=>{
    return v%2==0
})
console.log(arr2);
console.log(marks.filter((v)=>{
    return v%2!=0
}));

