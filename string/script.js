// str1 = new String(" Ravan ")
// console.log(str1);
//template literals will allow us to write multiline strings
//template literal will allow the string interpolation
//it will allow the double quotes and single quotes
// str1 = `Sleep was 
// not sleeping
// yesterday`
// console.log(str1);
// let a = 10
// let b = 20
// console.log(`the sum of ${a} and ${b} is ${a+b}`);
// console.log(str1[1])
// array notation - [] and object notation .

// let fruit = "apple"
// for(let i = 0;i<fruit.length;i++){
//     let char = fruit[i]
//     let count = 0
//     for(let j = 0 ; j<fruit.length;j++){
//         if(char==fruit[j]){
//             count ++;
//         }
//     }
//     console.log(char,count);
// }


// let str = "aaabbbccbbbb"
// i = 0
// count = 1
// res = ""
// for(i = 0; i<str.length;i++){
//     if(str[i+1] === str[i]){
//         count++
//     }
//     else{
//     res = res+str[i]+count
//     count = 1
// }
// }
// console.log(res);

// class Doctor{
//     checkup(name1){
//         console.log("doc came to checkup"+name1);    
//     }
// }

// let obj = new Doctor()
// obj.checkup("sanju")
// Doctor.checkup("Raju")

//static vs Instance Methods:
//static methods
//methods created with static keyword and has to accessed with the class name 
//Instance methods:
//methods which are accessed by instance, not an objects (no need invoking constructor)

// let str = "this is the first string"
// str = "hi there!"
// str = `this is instance `
// console.log(str.toUpperCase());

// str = prompt("enter the string").toUpperCase()
// console.log(str);

//toUpperCase(): it returns the string in uppercase characters

//toLowerCase(): it returns the new string in lowercase characters

//at()
//it will return the string character from specific indexedDB, it will also support negative index mapping starting from -1
str = "apple"
// console.log(str[-1]);//undefined
// console.log(str.at(str.length-1));
// console.log(str.at[-1]);//undefined

// charAt()
// it will return the string character from specific index , it will return empty string in case of the negative indexes
// console.log(str.charAt(-1));

//substring(start,end):it will return the part of string , it will not change the original string
//in the case of negative index it will be converted to zero
//in  the case of big greater start index and smaller end index it will swap the indexes


// str = "apple"
// console.log(str.substring(0,4))
// console.log(str.substring(2,0));
// console.log(str.substring(-3,1));

// slice(start,end)
//in case of negative index it will map the string from back -1,-2,... and will return part of string
// console.log(str.slice(0,4));
// console.log(str.slice(-3));

// In the case of greater start index and smaller end index it will return empty string ""
// console.log(str.slice(3,0))
// console.log(str.slice(-5,4));

//WAP for the pan card in which
// //user has to enter first name , middle name , and last name in one prompt
// //you have to accept phone number that has to be 10 digit 
// //pancard is created as 
// let FN = prompt("enter name")
// console.log(FN.toUpperCase());

// let MN = prompt("enter middle name")
// console.log(MN.toUpperCase());
// let LN = prompt("enter last name")
// console.log(LN.toUpperCase());
// let phone = prompt("enter phone number")
// if(phone.length==10){
//     console.log(phone);
// }
// else{
//     alert("enter valid phone number")
// }
// let temp = MN.length/2
// a = Math.floor(temp)


// let pan = FN.slice(0,2) + phone.slice(0,2)+phone.slice(-2)+LN.slice(0,2)+MN.slice(a-1,a+1)
// console.log(pan.toUpperCase());



// first 2 characters of first name + starting 2 character of Number + ending two characters of number + first two character of last name + middle two characters of middlename

//ex: Raju Rahul Rastogi
//987865456
// RA9830RSHU
// console.log(str.includes('o')) 

// let sentence = "javascript is a very funny language, u don't know, me don't know ,it s"
// let vowel = "aeiou"
// for(let i = 0;i<sentence.length;i++){
//     // console.log(sentence[i]);
//     if(vowel.includes(sentence[i])){
//        console.log(i);
//     }
    
// }

//indexOf()
//it will return the first occurance index
//it will return -1 in case no occurance
// console.log(("Gulab Jamun").toLowerCase().indexOf('u'));

//lastIndexOf():
//it will return the last occurance index
//it will return -1 in case of no occurance
// console.log(("Gulab Jamun").toLowerCase().lastIndexOf('u'));

// includes()
// it will return true if the string is present else it will return false
// console.log(("saurav").includes("aur"));


//trim()
//remove the extra spaces from prefix and suffix

//trimStart()
//trimEnd()

//concat("string1","string2")
//it combines multiple strings
// console.log(("Hahahha").concat("Hehehe","Hohohooo"));

// split()

//replace()
//replaceAll()



// let name1 = " raju rajendra raghvendra   "
// name1="Raju Rahul Rstogi"
// console.log(name1.length);
// let phone = "9575584568"
// phone="9874561230"
// formatedName = name1.trim()

// console.log(name1.trim().length);
// // RA9568RAEN

// // console.log(name1.includes("raju"));
// // console.log(name1.trim().indexOf(" "));
// let firstSpace = formatedName.indexOf(" ")// first Occurance
// let lastSpace = formatedName.lastIndexOf(" ") // last Occurance
// console.log(lastSpace);

// // console.log(formatedName.slice(0,firstSpace));
// // console.log(formatedName.slice(firstSpace+1,lastSpace));
// // console.log(formatedName.slice(lastSpace+1));
// let firstName = formatedName.slice(0,firstSpace)
// let middlename = formatedName.slice(firstSpace+1,lastSpace)
// let lastName = formatedName.slice(lastSpace+1)

// // if(phone.length!=10 || phone.includes(" ") ||phone.includes("+") )
// // {
// //     console.log("Enter the Valid Phone Number");
    
// // }
// // phone.includes(" ") && console.log("You r having space in Number");
// // phone.includes("+") && console.log("You r having + in Number");

// // phone.length!=10 && console.log("You have not entered valid Phone Number");

// // Even    
// // starting middle-1, middle+1
// // 5
// // 4
// // 6
// // Odd middle , middle+2
// // 2
// // 4

// let middleIndex = middlename.length%2==0? (middlename.length/2)-1:Math.floor((middlename.length/2))

// console.log((middlename.length/2))





// console.log(
//    ( firstName.slice(0,2) + phone.slice(0,2)+phone.slice(-2)+lastName.slice(0,2)+
//     middlename.slice(middleIndex,middleIndex+2)).toUpperCase()
// );

// let obj = {}
// str = "abcdaefghi"
// for (let i = 0; i < str.length; i++) {
//     obj[str[i]] =obj[str[i]]?(obj[str[i]])+1:1

//     console.log(obj,i,str[i]);
    
// }
// console.log(obj);



// Anagram


// str1 = "omg"
// str2 = "dog"

// if(str1.length === str2.length){
//     for(let i = 0;i<str1.length;i++){
//         if(str2.includes(str1[i])){}
//         else{console.log("not an anagram");
//             break
//         }
//         if(i == str1.length-1)console.log("its an anagram");
        
//     }
// }
// else{
//     console.log("it is not an anagram");
    
// }









// obj = {}
// obj.a = "hi there"
// console.log(obj.a);
// obj['b'] = "bye there"
// console.log(obj.b);
// console.log(undefined?"this is life":"life is struggle");

// obj['c'] = obj['c']?"this is a cat":"this is a dog"
// console.log(obj.c);

// console.log("hi there"?"good morning":"good day");

// obj["c"] = obj["c"]?"this is cat":"this is dog";
// console.log(obj.c);



