let num = 10
for(let i= 1;i<=num;i++){
    let str = ""
    for(let j = 1;j<=i;j++){
        if (i<=num && j==1 || i==j || i==num){
        str += j
        }
            else if(i==num && j==num){
                    str+=2
            }
        else{
            str+=" "
        }
    }
   
    console.log(str);
    
}