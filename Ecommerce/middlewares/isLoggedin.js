
export function isLoggedin(){
    const status = Boolean(localStorage.getItem("authorization"));
    console.log(status);
    if(!status)
    {
        setTimeout(()=>{
            let str =window.location.href
            if(str!='http://localhost:5500/Auth/login/Login.html' )
            {
                window.location.href="http://localhost:5500/Auth/login/Login.html"
            }
        },3000)
        return false;
    }
    return true ;
}

// http://localhost:5500/Auth/login/Login.html