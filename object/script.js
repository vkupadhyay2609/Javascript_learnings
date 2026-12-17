// let obj = {key:"value",2:"saurav",3:"third"}
// let obj1 = new Object()
// obj1.key1 = "value5"
// console.log(obj1);

// obj.key = "value 2"
// console.log(obj);

// console.log(obj.key);

// delete obj.key
// obj.first = "saurav"
// console.log(obj);

// let person = {
//     name:"saurav",
//     age:26,
//     salary :"10rs"
// }
// console.log(Object.keys(person));
// console.log(Object.values(person));
// console.log(Object.entries(person));


// advance array methods:

// let arr = [7,8,9,5,6,3,4,2,3,54,5,24,9]
// for (let i = 0; i < arr.length; i++) {
//     if(arr[i]%2==0){
//         console.log(arr[i]);
//         break
//     }
    
// }

// every method checks for condition and once it is satisfied it break the execution , we dont use break statement here

// console.log(arr.every((v)=>{
//     if(v%2==0){
//         console.log(v);
//         return false
//     }
//     return true
// }));


 


// console.log(king[0]);
// console.log(fruits[0]);
// console.log(vendor[0]);

// let a = 0
// console.log(vendor.a);
// console.log(vendor[a]);

// for(x of king){
//     console.log(x); 
// }
// for(let y in vendor){
//     console.log(y);
// }

let king = "mango"
let fruits = ["jamun","banana","peach","apple"]
let vendor = {
    0:"brothers",
    name:"saurav",
    sells:fruits,
    prizedFruit:king,
    a : "hey there"
}

// let div = document.getElementById("fruit")
// // div.textContent = `<h1>King</h1>`
// // div.innerHTML = `<h1>${king}</h1>`

// let str = ""
// for(x of fruits){
//     str = str + `<h1>${x}</h1>`
// }
// console.log(str);
// div.innerHTML = str

// str = ""
// for(let y in vendor){
//     if(Array.isArray(vendor[y])){
//         str += `<h3>Fruits</h3>
//         <ol>
//         <li>${vendor[y].join("</li><li>")}</li>
//         </ol>`
//     }
//     else{
//         str += `<h3>${vendor[y]}</h3>`
//     }
// }
// console.log(str);
// let div  = document.getElementById("fruit")
// div.innerHTML = str




// let arr2 = ["a","b","c","d"]
// let str2 = "<ol><li>"+arr2.join("</li><li>")+"</li></ol>"

// console.log(str2);
// document.getElementById("fruit").innerHTML= str2
// div.innerHtml = str2

// let marks = [69,81,88,30,25]
// let status1 = []
// for(let z of marks){
//     if(z<35){
//         status1.push("Fail")
//     }
//     else{
//         status1.push("pass")
//     }
// }
// console.log(status1);

// let arr2 = marks.map((v)=>{return v>35?"pass":"fail"})
// console.log(arr2);


//filter method
// let marks = [69,81,88,30,25]
// odd = []
// even = []
// for(let x of marks){
//     if(x%2==0){
//         even.push(x)
//     }
//     else{
//         odd.push(x)
//     }
// }
// console.log(even);
// console.log(odd);

// console.log("the filtered elements are",
//     marks.filter((v)=>{return v%2==0}),
//     marks.filter((v)=>{return v%2!=0})
// );

const comments = [
    "hi how are you",
    "are you an idiot",
    "abe kutte ho kya",
   
]

const badwords = [
    "idiot",
    "bullshit"
]



let commentDiv = document.getElementById("comments")
console.log(commentDiv);

console.log( comments.filter(v=>{
    return !badwords.some((bw)=>v.includes(bw))})
);

comments.filter(v=>{
    return !badwords.some((bw)=>v.includes(bw))
})
.map(v=>{
    let para = document.createElement("p")
    para.innerText = v
    commentDiv.append(para)
    return
})

// comments.map(v=>{
//     let para = document.createElement("p")
//     para.innerText = v
//     commentDiv.append(para)
//     return
// })

// let str = "what the damn bullshit idiot is this?"
// console.log(badwords.some((v)=>str.includes(v)));
// console.log(badwords.filter((v)=>str.includes(v)));

// let list = document.getElementById("badwordList")
// for(x of badwords){
//     let li  = document.createElement("li")
//     li.innerText  = x
//     list.append(li)
// }

  