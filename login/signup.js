let form=document.querySelector("form")
form.addEventListener("submit",(e)=>{
     e.preventDefault();
     let signupname=document.querySelector("#signupName").value
     let signpwd=document.querySelector("#pwd").value
    
     //! how to store local storage
     localStorage.setItem("signupName",signupname)
     localStorage.setItem("signpwd",signpwd)

     alert("signUp done..")
     window.location.href = "login.html";

})