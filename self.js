// const myarr = new Array(1,2,3,4,5)
// console.log(arr1);

// methods 
// arr1.push(6)
// console.log(arr1);
// arr1.pop()
// arr1.pop()
// arr1.unshift(0)
// arr1.unshift(9)
// console.log(arr1);
// console.log(arr1.includes(9));
// console.log(arr1.indexOf(2));


//slice,splice
// console.log("A",myarr);

// const my1 = myarr.slice(1,3)
// console.log("B",my1);
// console.log(myarr);

//slice doesnot mutates the origianl array it gives the copy of the array but splice mutates the original array

// const my2 = myarr.splice(1,3)
// console.log(my2);
// console.log(myarr);

// const heros = ["thor","ironman","spiderman"]
// const dc = ["superman","flash","batman"]

// const all_new_heros = [...heros,...dc]
// console.log(all_new_heros);

// const another_array = [1,2,3,[4,5,6],7,[6,7,[4,5]]]
// let real_arr = another_array.flat(Infinity)
// console.log(real_arr);

// let b = Array.isArray("saurav")
// console.log(Array.from("1234"));

// let score1 = 100
// let score2 = 200
// let score3 = 300
// console.log(Array.of(score1,score2,score3));


// objects


// const JsUser = {
//     name:"saurav",
//     age:22,
//     location:"Bengaluru",
//     email:"saurav@gmail.com",
//     isLoggedIn:false,
//     lastLoginDays:["Monday","Sunday"]
// }

// console.log(JsUser.email);
// if we want to fetch data from the objec then we can use . but it will not work always , if there is a gap in a key like "full name" then it is going to through error so we should use [""]
// console.log(JsUser["email"]);



// const coding = ["js","ruby","javaa","python","cpp"]
// const values  = coding.forEach((item) => {
// console.log(item);
//     return item
// });
//  console.log(values);


// filter

// const nums = [1,2,3,4,5,6,7,8,9,10]

// const newNums = nums.filter((num)=>{
//     return num>4
// })

// console.log(newNums);


// const userBooks = books.filter((bk)=>{
//     bk.genre ==="History"
// })

// console.log(userBooks)



// const nums = [1,2,3,4,5,6,7,8,9,10]

// const newNums = nums.map((num)=>{
//     return num+10
// })

// console.log(newNums);
// const myNums = nums.map((num)=>{return num*10}).map((num)=>{return num+1}).filter((num)=>{return num >= 40})
// console.log(myNums);



// reduce


// const nums = [1,2,3]
// const sum = nums.reduce((acc,currval)=>{
//     console.log(`acc:${acc} and currval ${currval}`);
    
//     return acc + currval
// },0)

// console.log(sum);


// const nums = [1,2,3,4,5]
// const sum = nums.reduce((acc,currval)=>{
//     console.log(`${acc} and ${currval}`);
    
//     return acc + currval
// },2)
// console.log(sum);

//   console.log(Array.from('1234'))

//Promises:
// it represents the eventual completion or failure of an async operation
// resolved, rejected , pending, settled

//reverse a string:
// str =  "madam"
// let i = str.length-1
// rev = ""
// for(i;i>=0;i--){
//     rev+=str[i]
// }
// console.log(rev);
// if(rev == str){
//     console.log("palindrome");
    
// }

// const arr = [12,32,4,32,321]
// let largest = arr.reduce((max = arr[0],num)=>{
//     num>max?num:max
// })
// arr.map((v)=>{
//     if(v>max){
//         max = v
//     }
// })
// console.log(largest);

// const nums = [1,2,3,4,5]
// const x = nums.map(v=>{
//     return v*2
    
// })

// console.log(x);

// (()=>{})();

// function outer(){
// let outerVar = "this is from outside"
//     function inner(){
//         console.log(outerVar);
//     }
//     return inner
// }
// const closure = outer()
// closure()

// let timeId = setInterval(() => {
//     console.log("hi this is me");
// }, 2000);

// setTimeout(()=>{
//     clearInterval(timeId)
// },7000)

// let promise =new Promise((res,rej)=>{4rf 
//     setTimeout(()=>{
//         rej("hi this is me")        
//     },2000)
// })

// promise.then((v)=>console.log(v)).catch(v=>console.log(v))


// const arr= [1,2,3,4,5]
// let res = arr.reduce((acc,cur)=>{
//    return acc+cur
// })
// console.log(res);


// let arr =[4,8,5,9,5,4]
// for(let i = 0, j = arr.length-1;i<j;){
//    if(arr[i]%2==0){
//       i++;
      
//    }else if(arr[j]%2!==0){
//       j--
//    }
//    else{
//       [arr[i],arr[j]]=[arr[j],arr[i]]
//       i++;
//       j--;
//    }
// }
// console.log(arr);


let arr = [1,2,0,34,0,4,0,0]
let j = 0
for(let i = 0;i<arr.length;i++){
   if(arr[i]!==0){
      [arr[j],arr[i]] = [arr[i],arr[j]]
      j++
   }
}
console.log(arr);


// let arr = [1,0,3,0,5,0,1,0,5,0]
// let i =  0
// let j = arr.length-1
// while(i<j){
//    if(arr[i] == 0){
//       if(arr[j] == 0){
//          j--;
//       }
//       else{
//          [arr[i],arr[j]] = [arr[j],arr[i]]
//       }
//    }
//    else{
//       i++;

//    }

// }
// console.log(arr);

// let arr = [1,0,3,0,5,0,1,0,5,0]
// let i = 0 ,j = 1
// while(j<arr.length){
//    if(arr[i] == 0){
//       if (arr[j]!=0){
//          [arr[i],arr[j]] = [arr[j],arr[i]]
//          i++;
//       }
//    }
//    else{
//       i++
//    }
//    j++

// }
// console.log(arr);

