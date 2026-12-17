// console.log('This is the first class of java script')
// let a = 5
// b= 10
// console.log(a+b);
// a = 'saurav'
// console.log(a+b);
// a = 'hahahahdfghjkl'
// b=''

// let n =45
// let u = undefined
// let nu = null
// let str1 = "1212"
// let str2 = "sdsd"
// let b1 = true
// let s  = Symbol(524)
// let bn = 454n
// let nan = NaN
// let obj = {}
// let arr1 = [2]
// let arr2 = [45,34]

// console.log(str2 + str1);
// console.log(u+n);//NaN
// console.log(nu+n);//number
// console.log(b1+n);//46
// console.log(arr1+45);//245
// console.log(arr2+56);//45,3456
// console.log(str1-45);//1167
// console.log(str2 - 45);//NaN
// console.log(nu-45);//-45
// console.log(u-45);//NaN
// console.log(b1+51);//52
// console.log(arr2-2);//NaN
// console.log(arr1-5);//-3
// console.log('78'-'50');//28
// console.log(arr1-arr2);//NaN
// console.log(typeof([56]+45));//string
// console.log(true + false);
// console.log(null*8);//0
// console.log(n*8);//360
// console.log(arr1*8);//16
// console.log(bn*45);//error
// console.log([]*100);//0
// console.log(false*false);//0
// console.log(str1*50);//60600
// console.log('45'*4);//180
// console.log(null/2);
// console.log(arr2/5);
// console.log(str1/str1);
// console.log(str2/4);
// console.log(b1/6);
// console.log(s/5);
// console.log(nan/nan);
// console.log(obj/3);
// console.log(obj/obj);
// console.log(10%2);
// console.log(null**2);
// console.log('1' == true);
// console.log('1'===true);
// console.log(typeof '0' !="string");
// console.log("0" != "string");
// console.log("0" == "0");
// console.log("AAAAa" < "AAAZz");
// console.log("0" <= 0);
// 16 8 4 2 1
// logical and gate will look for falsy value
// logical or will look for truthy value
// console.log(!!20);   this !! sign is used to check whether the value is true or false
// console.log(7>>>2);
// console.log(7>>2);
// console.log(7<<2);


// Ternary operator:-

// Boolean value ? true statement : false statement;
// let a = 4500
// let b = 780
// let c = 40000
 
// let ans = a>b?(a>c)?("a is greatest number"):("c is greatest"):(b>c?("b is the greatest"):("c is greatest"))
// console.log(ans);

// let ans = a>b?
//     (a>c?
//         ("A is greatest number")
//         :("c is the greatest"))
//     :(b>c?
//         ("b is greatest number")
//         :("c is the greatest"))


// let ans = a>b ? (a>c ? "a is largest":"c is largest") : (b>c? "b is the greatest":"c is greatest") 
// console.log(ans);

// let a =prompt("enter the data")
// let ans = a % 100==0 && a % 400==0?(a%4==0?"leap year":"not a leap year"):"not a leap year"
// console.log(ans);   

// let answer = a % 4==0
//             ?(a%100==0
//                 ?(a%400==0
//                     ?"leap year":"not a leap year"
//                 )
//                 :"it is a leap year"):"not a leap year"
// console.log(answer);

// let a = prompt("enter your age")
// if(a<18){
//     alert("you r not eligible to vote")
// }

// else if(a>100){
//     alert("you are dead")
// }
// else{
//     alert("do your work")
// }
// console.log(a**2);
// let year = prompt("enter year")
// if(year %4==0 && year % 100!=0){
//     alert("leap year ")
// }
// else{
//     alert("not a leap year")
// } 

//for loop 

// for(i=1;i<20;i*=2){
//     console.log(i);
    
// }

//while loop

// let i = 20
// while(i>10){
//     console.log(i);
//     i--
    
// }

// do while

// let i=1
// do{
//     i++;
//     console.log(i);
//     }while(i<2)

// let i = 10
// console.log("step1",i++);
// console.log("step2",--i);
// console.log("step1",--i);
// console.log("step1",++i);
// console.log("step1",i--);
// console.log("step1",i);

// while(true){
//     let grade = prompt("enter grade")
//     if(grade.length>1){
//         alert("grade is of single alphabet");
//         continue
//     }
//     else if(grade.length<1){
//         alert("you have to enter the grade")
//     }
//     else{
//         grade = grade.toUpperCase()
//         let flag = true;
//         console.log(grade);
//         switch (grade) {
//             case 'A':alert("you have passed exams, go to break");             
//                 break;
//             case 'B':alert("you have passed exams, go study");break;
//             case 'C':alert("you have passed exams, go sleep");break;
//             case 'D':alert("you have failed exam, go die");break;
//             default:flag=false; alert("you have entered wrong grades");
//                 break;
//         }
//         if(flag){
//             break;
//         }
        
//     }
// }

// num = prompt("enter a number")
// temp=num
// i=0
// rev=0
// while(num>0){
//     ld = num%10
//     rev = rev*10+ld
//     num = Math.floor(num/10)
//     i++
//     console.log(num);
    
// }
// if(rev==temp){
//     alert("palindrome")
// }
// else{
//     alert("it is not a palindrome")
// }

// num = prompt("enter a number")
// temp=numx
// x=num.length
// res=0
//   while(num>0){
//     ld = num%10
//     res=res+ld**x
//     num=Math.floor(num/10)
// }
// if(temp==res){
//     alert("armstrong")
// }
// else{
//     alert("not a armstrong")
// }

// let num = 2
// let flag = true
// if(num<2) flag = false
// else if(num<4){}
// else{
//     if(num%2==0){
//         flag = false
//     }
//     else{
//         for(let i = 3;i<(num/2)+1;i+=2){
//             if(num%i==0){
//                 console.log(i);
//                 flag = false
//                 break;
                
//             }
//             console.log("we are executing");
            
//         }
//     }
// }
// if(flag){
//     console.log("it is a prime number");
// }
// else{
//     console.log("it is not a prime number");
    
// }

// let flag = true
// let num = 2
// if(num<2){
//     flag = false
// }
// else if(num==2){}
// else{
//     for(let i = 2;i<Math.sqrt(num)+1;i++){
//         if(num%i==0){
//             flag = false
//             break;

//         }
//     }
// }
// console.log("it is a "+(flag?"":"not ")+"prime number");

// 1.fibonacci series:
// num = prompt("enter the number")
// fib0 = 0
// fib1 = 1
// res=0
// console.log(fib0);
// console.log(fib1);
// for(i=0;i<=num-2;i++){

//     res = fib0+fib1
//     fib0=fib1
//     fib1=res
//     console.log(res);
// }
// num = prompt("enter a number")
// while(num>0){
//     ld = num%10
//     if(ld==0){
//        console.log("it is a duck number");
//     }
//     num = Math.floor(num/10)
    
// }

// num = prompt("enter a number")
// sq = num**2
// temp=sq
// res=0
// while(sq>0){
//     ld = sq%10
//     res = res+ld
//     sq = Math.floor(sq/10)
// }
// if(res == num){
//     console.log("it is neon number");
// }
// else{
//     console.log("it is not a neon number");
// }
// let var and const:-
// var a =100
// console.log(a);
// var a 
// console.log(a);
// temporal dead zone(TDZ)
// taking the variable declaration top of the execution scope that is called hoisting
// let const var all variables are  hoisted but let and const are in TDZ
// lexical scope : depending where you created the variable you can access
// the time span from variable declaration to variable initialization is known as TDZ
// year = prompt("enter a year")
// if(year%4==0 && year%100!=0){
//     alert("leap year")
// }
// else if(year%400 ==0){
//     alert("leap year");
    
// }
// else{
//     alert("not a leap year");
    
// }

// n= prompt("enter the data")

// switch(n){
//     case "sunday": alert("this is fun day"); break
//     case "monday":alert("this is working day"); break;
//     case "tuesday":alert("this is tuesday"); break;
//     case "wednesday":alert("this is wed day");break
//     case "thursday": alert("this is thursday");break
//     case "friday" : alert("this is friday");break
//     case "saturday":alert("this is satuday");break
//     default : alert("hi all over ")
// }

// n = prompt("enter the number")
// temp = n
// count = n.length
// sum = 0
// while(n>0){
//     ld = n%10
//     sum = sum+ld**count
//     n = Math.floor(n/10)
// }
// if(temp == sum){
//     alert("armstromg")
// }
// else{
//     alert("not")
// }

// n = prompt("enter a number")

// while(n>0){
//     ld = n%10
//     if(ld == 0) alert("it is a duck number")
//     n = Math.floor(n/10)
// }
// alert("not a duck number")