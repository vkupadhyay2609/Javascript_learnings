//destructuring
// Array destructuring
// let a = [1,2,42,42,2]
//object destructuring
// let person = {name:"SRK",age:62,status:"Married"}
// let {name,age,status} = person
// console.log(name,age,status);

//...rest parameter and ...spread operator
//rest parameter
// there can be no other , variable after rest operator
//it will return the array

// let add= (a,b,...c)=>{
//     console.log(a+b+c);
//     console.log(a,b,c);
//     }
//     add(4,6,5,4)




//shallow copy

//spread operator

// let arr = [1,2,3,4,5,["a","b"]]
// let varArray = ["a","b","c","d","e"]
// let arr2 = [...arr]
// console.log(arr2);
// console.log(arr);
// arr2.push("this is new element")
// console.log(arr,"old");
// console.log(arr2,"new");


// let person = {name:"srk",age:62,status:"Married"}
// person.name = "salman"
// person.status = "sanyas"
// console.log(person);

// JS=>JSON object
// console.log(JSON.stringify(person));

// let jsonobj = `{"name":"salman","age":62,"status":"sanyas"}`
// json obj=>js obj
// console.log(JSON.parse(jsonobj));






