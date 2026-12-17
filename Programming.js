// 1.reverse a string
// function rev(str){
//     return str.split("").reverse().join()
// }
// console.log(rev("saurav"));

// function rev(str){
//     i = str.length-1
//     rev = ""
//     while(i>=0){
//             rev+=str[i]
//             i--
//     }
// console.log(rev);
// }

// rev("saurav")

// function Palindrome(str){
//     let temp = str
//     let i = temp.length-1
//     rev = ""
//     while(i>=0){
//             rev+=str[i]
//             i--
//     }
//     if(rev == str){
//         console.log("palindrome");
//     }
//     else{
//         console.log("not palindrome");

//     }
// }

// Palindrome("hihello")

// let arr = [1,2,3,43,32,45,90]
// max = arr[0]
// let i =0
// while(i<arr.length){
//     if(arr[i]>max){
//         max = arr[i]
//     }
//      i++

// }
// console.log(max);

// let arr = [1,2,3,43,32,45,90]
// let max = arr[0]
// arr.map((v)=>{
//     if(v>max){
//         max = v
//     }
// })

// console.log(max);

// function freq(str){
//     let out = {}
//     let i = 0
//     while(i<str.length){
//         if(str[i] in out){
//             out[str[i]] +=1
//         }
//         else{
//             out[str[i]] = 1
//         }
//         i++
//     }
//     console.log(out);
// }

// freq("apple")

// function dupli(arr){
//     let unique = []
//     let i = 0
//     while(i<arr.length){
//        if(!unique.includes(arr[i])){
//             unique.push(arr[i])
//        }
//        i++
//     }
//     console.log(unique);
// }

// dupli([11,11,2,3,4,2,5,6])

// function sum(arr){
//     let sum = 0
//     let i = 0
//     while (i<arr.length){
//         sum+=arr[i]
//         i++
//     }
//     console.log(sum);
// }

// sum([1,2,3,4,5])

// let arr1 = [1,2,3,4]
// let arr2 = [5,6,7,8]

// console.log(arr1.concat(arr2));

// let arr = [5,3,8,1,2]
// arr.sort((a,b)=>a-b)
// console.log(arr);
// arr.sort((a,b)=>b-a)
// console.log(arr);

// function anagram(str, str1) {
//    if(str.length !=str1.length){
//     console.log("not an anagram");
//    }
//    let out = {}
//    let i = 0

//    while(i<str.length){
//     if(str[i] in out){
//         out[str[i]] +=1
//     }
//     else{
//         out[str[i]] = 1
//     }
//     i++
//    }

//    i = 0
//    while(i<str1.length){
//     if(str1[i] in out){
//         out[str1[i]] -=1
//     }
//     else{
//         console.log("not an anagram");
//     }
//     i++
//    }

//    console.log("anagram");
// }

// anagram("silent","listen")

// let str = " * "
// let num = 5
// for(let i = 0;i<=num;i++)
//     {
//     let ans = "";
//     .
//     for(var j= 0;j<=i;j++){
//         ans+=((j==0||j==i) || (i==(num)))?str:"   ";
//     }
//     console.log(ans);
// }

// let num = 5
// for(let i =1;i<=num;i++){
//     let ans = ""
//     for(let k= num-i;k>0;k--){
//         ans+="   "
//     }
//     for(let j = 1;j<=i;j++){
//         ans+=" * "
//     }
//     console.log(ans);

// }

// for(let i =5;i>0;i--){
//     let ans = ""
//     for(let k= num-i;k>=0;k--){
//         ans+="   "
//     }
//     for(let j = 1;j<i;j++){
//         ans+=" * "
//     }
//     console.log(ans);

// }

// console.log(10+"11");
// console.log(true+5);
// console.log(Number("101"));
// console.log(String(101));
// console.log(Boolean(0));

// let day = 2
// switch (day) {
//     case 1: console.log("monday");
//         break;
//     case 2:console.log("Tuesday");
//     default:
//         break;
// }


// for (let i = 0; i < 10; i++) {
//     console.log(i);
// }

// let multiply = function(a,b){
//     return a*b
// }
// console.log(multiply(2,3));

// (function(){
//     console.log("hi this is me");

// })();

// let sq = (x)=>{return x*x}
// console.log(sq(5))

// function add(a,b){
// return a+b
// }

// function calculate(call,a,b){
//     return call(a,b)
// }

// console.log(calculate(add,10,10));

// function outer(){
//     let x = "hi"
//     function inner(){
//         console.log(x);
//     }
//     return inner
// }

// let call = outer()
// call()

// string interpolation
// let name = "saurav"
// console.log(`this is me ${name}`);

// let x = new String("hello")

// let x = "this is js "
// let y= "and tomorrow is mock"
// console.log(x.charAt(3));
// console.log(x.at(-2));
// console.log(x.concat(y));
// console.log(x.includes("i"));

// str = "hello this is me"
// console.log(str.split(" "));

// let obj ={
//     "name":"Saurav",
//     "age":22,
//     "skills":["python","js"],
//     "address":{"city":"garhwa"}
// }
// // console.log(obj);
// let ans = JSON.stringify(obj)
// console.log(JSON.parse(ans));
// console.log(JSON.stringify(obj));

// console.log(JSON.parse(obj));

// const user={
//     name:"saurav",
//     age:22,
//     home:"garhwa"
// }

// function total(...args){
//     return args.reduce((sum,val)=>sum+val,0)

// }
// console.log(total(10,20,30))
// let nums = [1,2,3,4]
// let res =nums.reduce((acc,curr)=>{
//     return acc+curr
// },10)


// console.log(res);
// const colors = ["red","green","blue"]
// const[first,sec] = colors
// const [head,...remainig] = colors

// console.log(first,sec);

// const timeId = setTimeout(()=>{
//     console.log("hi this is settimout");

// },2000)
// clearTimeout(timeId)

// const interval = setInterval(()=>{
//     console.log("hi this is me");
// },2000)

// clearInterval(interval)

// let promise = new Promise((rej,res)=>{
//     let success = true
//     if(success){
//         res("this is success")
//     }else{
//         rej("not succeed")
//     }
// })

// promise.then(v=>console.log(v)).catch(v=>console.log(v)).finally(()=>console.log("finally"))

// let response = fetch("/api/users")
// response.then(v=>v.json()).then(data=>console.log(data))

// fetch("/users").then(Response=>{
//     if(!Response.ok) throw new Error("failed to load");
//     return Response.json()
// }).then(data=>console.log(data)).catch(error=>console.log(error))

// async function getUsers(){
//    try{
//     let response = await fetch("/api/users")
//     if(!response.ok) throw new Error("request failed");
//     const data = await response.json()
//     console.log(data);
//    }
//    catch(error){
//     console.log(error);
//    }
// }
// getUsers()

// async function loadData(){
//     try {
//         const result = await SVGGeometryElement()
//         console.log(result);

//     } catch (error) {
//         console.log(error);

//     }

// }

// async function get() {
//     try {
//         let res = await fetch("")
//         if (!res.ok) throw new Error("loading failed");
//         let data = await res.json()
//         console.log(data);

//     } catch (error) {
//         console.log(error);
//     }
// }

// let student = [
//     {id:3,name:"rahul",loc:"delhi"},
//     {id:1,name:"amit",loc:"patna"},
//     {id:4,name:"saurav",loc:"garhwa"},
//     {id:2,name:"raj",loc:"sahijana"}
// ]

// let res = student.sort((a,b)=>{
//     if(a.name<b.name){return -1}
//     if(a.name>b.name){return 1}
//     return 0
// })
// let res = student.sort((a,b)=>a.name>b.name?1: -1)
// console.log(res);
// for(let i=1;i<=5;i++){
//     for(let j = 1;j<=1;j++){
//     console.log("*");
//     }
//     console.log(" ");
// }
