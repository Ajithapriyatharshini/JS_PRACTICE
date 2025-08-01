let form= document.querySelector("form")

form.addEventListener("submit",(e)=>{
     e.preventDefault()
     let loginname=document.getElementById("loginName").value
     let loginPwd=document.getElementById("loginpwd").value

     let signupName=localStorage.getItem("signupname")
     let signpwd=localStorage.getItem("signpwd")

     if(signupName==loginname && signpwd==loginPwd){
        alert("login successfull...");
        window.location.href = "home.html";
     }
     else{
      alert("wrong credential");
     }
     console.log("login done");
     

})