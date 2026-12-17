// let arr = [2,4,5,9]
// arr[2] = 100
// console.log(typeof arr);

// console.log(arr);



// let arr2 = new Array(7,5,3,2,5,6,3,5,3);
// delete arr2[arr2.length-1]
// console.log(arr2);


// let arr = []
// arr.push(100,0,3,4,5,6)
// console.log(arr);
// console.log(arr.pop());
//it is an array instance method that will return the length and after that add the element at the last index

// arr = [8,8,5,9,5]
// let odd= []
// let even = []
// for (let i = 0; i < arr.length; i++) {
//     if(arr[i]%2==0){
//          even.push(arr[i])
//     }
//     else{
//         odd.push(arr[i])
//     }    
// }

// console.log(odd);
//  console.log(even);

//shift and unshift
// shift method will remove elements from the starting index whereas unshift  will add elements to the starting index


//splice method
//splice(starting index,deldeteCount,elements to add)
// let fruit = ["apple","orange","banana","mangoes"];
//the splice method of an array accepts three arguments , starting index , delete count, elements to add and returns the removed element array
// console.log(fruit);
// console.log(fruit.splice(2,0,"chiku"));
// console.log(fruit.splice(2,0,"chiku"));

// console.log(fruit);


// let arr = [0,1,2,3,0,4]
// let i = 0
// let j = arr.length -1
// while(i<j){   
//     if(arr[i] == 0 && arr[j]!=0 ){
//         let temp = arr[i]
//         arr[i] = arr[j]
//         arr[j] = temp
//         j--;
//     }
//     i++
// }
// console.log(arr);

// let arr = [2,1,0,5,0,8,0,5]
// for (let i = 0; i < arr.length; i++) {
//     if(arr[i]==0){
//         arr.splice(i,1)
//         arr.push(0)
//     }
    
// }
// console.log(arr);




// arr = [0,1,2,0,5,0]
// let left = 0
// let right = arr.length-1
// while(left<right){
//     if(arr[left] == 0 && arr[right]!=0){
//         let temp = arr[left]
//         arr[left] = arr[right]
//         arr[right] = temp
//         right--;
//         left++;
//     }
//     else if (arr[right] ==0){
//         right--
//     }
//     else{
//         left++
//     }
// }
// console.log(arr);



arr  = [0,1,8,2,0,5,0,10,11]
// arr.sort()
// let alphaArray = ["a","c","e","aad","aab","d"]


 
// alphaArray.sort()
// console.log(alphaArray);
// console.log(arr);

// arr.sort((a,b)=>{return a-b})
// console.log(arr);

// arr.sort((a,b)=>{return b-a})
// console.log(arr);

// let arr1 = [1,2,3,4,3,43,5,6]
// console.log(arr1.splice(1,2,4));
// console.log(arr1.splice());
// console.log(arr1);