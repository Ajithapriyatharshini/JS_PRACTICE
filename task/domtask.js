let form=document.querySelector("form")
console.log(form)

form.addEventListener("submit",(e)=>{
    e.preventDefault();
    let input1=document.querySelector("#inp1").value
    let input2=document.querySelector("#inp2").value
    let sum=input1+input2

    Selection.append(sum)

})
