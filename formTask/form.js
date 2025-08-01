let form=document.querySelector("form")
form.addEventListener("submit",(e)=>{
    e.preventDefault()
    let username =document.querySelector("#uname").value
    let password=document.querySelector("#pwd").value
    let email=document.querySelector("#mail").value

    
})
// let username =document.querySelector("#uname")
// uname.addEventListener("keyup",(e)=>{
//     let section=document.querySelector("section")
//     section.innerText=e.target.value
// })
// let password=document.querySelector("#pwd")
// pwd.addEventListener("keyup",(e)=>{
//     let section=document.querySelector("section")
//     section.innerText=e.target.value
// })
// let email=document.querySelector("#mail")
// mail.addEventListener("keyup",(e)=>{
//     let section=document.querySelector("section")
//     section.innerText=e.target.value
// })
let form1 =document.querySelector("form")
form.addEventListener("submit",(e)=>{
    let username =document.querySelector("#uname").value
    let password=document.querySelector("#pwd").value
    let email=document.querySelector("#mail").value
    let section=document.querySelector("section")
    
    let uname=document.createElement("un")
    let pd=document.createElement("h1")
    let eml=document.createElement("h2")

    uname.innerText=`username is ${username}`
    pd.innerText=`password is ${password}`
    eml.innerText=`email is ${email}`

    section.append(uname)
    section.append(pd)
    section.append(eml)
    
})