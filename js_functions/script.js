//named function
// function functionname(parameter){function definition}

// function signature
// functionname (parameter)

// function declaration(funcsignature + function definition)

// types of function :
// 1. Name function 
// 2. Anonymous function
// 3. arrow function
// function calculator(a,b){
//     console.log(a+b);
//     console.log(a-b);
//     console.log(a*b);
//     console.log(a/b);
//     console.log(a%b);
// }
// // calculator(5,4)
// function add(a,b){
//     return a+b
// }
// console.log(add(50,40)

// try function overloading 
// same name different parameter
// last declaration is considered only 
//the functions usually takes values from the assignned value that is line number 33 but it that number is not there or it is undefined then it will take default value;

// we can pass N number of arguments in the function 
// all the passed arguments will be stored in arguments object 
// In the function declaration we can pass default value 
// if the function has not received any parameter (undefined) it will take dafault value

// function subs(a=10,b = 50){
//     console.log(arguments);
    
//     return a-b + argumen ts[1]
 
// }
// console.log(subs(undefined,70));

// Try function overloading
// same name different parameter
// last declaration is considered only

// wap to function to check whether a number is armstrong or not 
// function armstrong(n){
//     let temp = n 
//     let count = String(temp).length
//     let sum = 0
//     while(temp>0){
//     let ld = temp %10
//     sum = sum + ld**count
//     temp = Math.floor(temp/10) 
//     }    
//     if(n == sum){
//         console.log("it is armstrong number"); 
//     }
//     else{
//         console.log("it is not an armstrong number");
//     }
    
// }
// armstrong(123)

//Anonynous function
//(function(){});

// IIFE:Immediately Invoked function expression
// (function(){})();
//It will invoke the function as soon as it is created

//features of IIFE:
//Private Scope : Hides variable from the global scope so they do not collide with other scripts.
//No Global pollution : keeps temporary helper variables out of window or global objects
//Immediate execution 
// let a = 50;
// (function(){ 

//     console.log(a);
    
// })();

// arrow function
// let arrowFunction = () =>{
//     console.log("this is a arrow function");
//     //variable declaration = (param1, param2s) => statement

// }


// let calculator = (a,b) =>{
//     alert(a+b);
//     alert(a-b);
//     alert(a*b);
//     alert(a/b);
// }
// calculator(2,4)

// let add = (a,b) => a+b
// console.log(add(10,20));

// let subs = (a,b) => a-b
// console.log(subs(10,5));

// //Implicit return 
// let a = (a1) => a1**3
// console.log(a(8));


// //explicit Return 
// let b = (a,b) =>{return a-b}

// let c = c1 =>{return c1**4}
// console.log(c(8));


// Recursive function:


// function recursive(){
//     console.log("hi");
//     return recursive();
    
// }
// console.log(recursive());

// function fact(n){
//     if(n==1){
//         return 1
//     }
//     return n*fact(n-1)
// }
// console.log(fact(5));
// var n = 100
// console.log(0);
// console.log(1);
// function recursive(i,last){
//     console.log(i);
//     if(i>n){
//         return
//     }
//     ni = last+i
//     recursive(ni,i)
// }
// recursive(1,1) 

// call back function :
// function that is passed to another function as an argument is called as callback function 


// Higher order function :
// Function that is going to accept another function as an argument or returns another function is known as higher order function



// let add = (a,b) => a+b

// let sub = (a,b) => a-b      

// function calculate(func,para1,para2){
//     console.log(func(para1,para2));
// }

// calculate(add,4,5)
// calculate(sub,10,5)

//return keyword

// retrun keyword only returns 1 Element
// the return keyword will only return the value in the same line
// return keyword will track the bracket if its starting in same line
// if there is separator(,) it will take the last value

// function demo(){
//     return 10
//     ,20
//     return (10
//         ,20)     
//     return 
//     10,20
//     return 
//     (10,20)
//     return 10 + 20

// }
// console.log(demo());


//function returning another function is known as higher order function :
// function gmailNotification(){
//     let name2 = "Gabbar is back"
//     console.log(name2);
//     return function openGmail(){
//         return "you have opened the gamil notification"
//     }

// }

// let click = gmailNotification()
// console.log(click());


function DisneyLand(ticket){
    let greetings = "welcome to the disneyland!!!"

    function cafe(){
        console.log(greetings)
        return "welcome to the Madras cafe";
    }

    function mall(){
        console.log(greetings)
        return "welcome to the lulu mall"
    }


    function rides(){
        console.log(greetings)
        return "qspider's ride"
    }

    function pareds(){
        console.log(greetings)
        return "public pareds"
    }

    switch (ticket) {
        case 't1':
            return cafe
        case 't2':
            return mall
        
        case 't3':
            return rides
        case 't4':
            return ()=>{return {cafe,mall,rides,pareds} }
        default:
            return pareds;
    }
}

let ticket = DisneyLand('t4')
console.log(ticket());

