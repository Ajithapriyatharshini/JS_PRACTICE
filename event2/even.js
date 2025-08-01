let inner= document.querySelector(".inner3");
inner.addEventListener("click",(e)=>{
    e.stopPropagation();
    console.log("inner is click");
})
let mid= document.querySelector(".inner2");
mid.addEventListener("click",(e)=>{
    e.stopPropagation();
    console.log("mid is click");
    
})
let outer = document.querySelector(".inner1");
outer.addEventListener("click",(e)=>{
    e.stopPropagation();
    console.log("outer is click");
})
