let display = ()=>{
    console.log(" i am a display function()...");
    
}

let changecolor=()=>{
    let header =document.querySelector("header")
    let button=document.querySelector("button")

    button.style.backgroundColor="crimson"
    header.style.backgroundColor="skyblue"
    header.style.color="white"
}

let changecolor2=()=>{

    let header=document.querySelector("header")
    let button=document.querySelector("button")

    button.style.backgroundColor="green"
    header.style.backgroundColor="black"
    header.style.color="coral"

}

// ! Event listener
    let btn1=document.getElementById("btn1")
    console.log(btn1);
    
    btn1.addEventListener("dblclick",()=>{
         console.log(" i am dblclick");
         
    })

    let btn2=document.getElementById("btn2")
    console.log(btn2);

    btn2.addEventListener("click",()=>{
        console.log(" i m click")
    })
    
    let box2 =document.getElementById("box2");
 box2.addEventListener("click",()=>{
    let box1 = document.getElementById("box1").innerHTML;
    console.log(box1);
    box2.innerHTML = box1;
 })   

let form = document.querySelector("form")
form.addEventListener("submit",(e)=>{
    e.preventDefault()
    let username=document.getElementById("username")
    console.log(username)
    console.log("form submitted");
})