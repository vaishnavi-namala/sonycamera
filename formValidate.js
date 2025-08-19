const validation=()=>{
    const username=document.contact.username.value;
    const nameError=document.getElementById("nameError");
    const alpExp=/^[a-zA-Z]+$/;
    let namevalidate=false;
    //name validation
    if (username===""){
        nameError.textContent="name is mandatory";
    }else{
        if(username.match(alpExp)){
            nameError.textContent="";
            namevalidate=true;
        }
        else{
            nameError.textContent="enter a valid name";
        }   
    }
    //mobile number validation
    const mobile=document.contact.mobile.value;
    const mobileError=document.getElementById("mobileError");
    const digExp=/^[0-9]+$/;
    let mobilevalidate=false;

    if (mobile===""){
        mobileError.textContent="mobile number is mandatory";
    }else{
        if(mobile.match(digExp)){
            if (mobile.length==10){
                mobileError.textContent="";
                mobilevalidate=true;
            }else{
                mobileError.textContent=`enter ${mobilelength} digits number`
            }         
        }
        else{
            mobileError.textContent="enter a valid number";
        }   
    }    


    //mail id validation
    const mail=document.contact.mail.value;
    const mailError=document.getElementById("mailError");
    const mailExp= /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let mailvalidate=false;

    if (mail===""){
        mailError.textContent="mail is mandatory";
    }else{
        if(mail.match(mailExp)){
            mailError.textContent="";
            mailvalidate=true;     
        }
        else{
            mailError.textContent="invalid mail id";
        }   
    }    
    return namevalidate && mobilevalidate && mailvalidate
}