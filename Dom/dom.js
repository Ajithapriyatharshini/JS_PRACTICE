
// console.log("dom")

// // ! 1. how to target element 

// // todo: how to target by the id 

// // ?   document.getElementById()


// let h2 = document.getElementById("heading2")

// console.log(h2)

// let h1 = document.getElementById("heading1")

// console.log(h1)


// // todo: how to target by the class name

 
// let cards = document.getElementsByClassName("card")

// console.log(cards)

// console.log(cards[1])

// // todo: how to target by the tagname


// let lists =document.getElementsByTagName("li")
// console.log(lists)

// console.log(lists[2])


// // todo: how to target by the selector


// let button = document.querySelector("button")

// console.log(button)

// let heading1 = document.querySelector("#heading1")

// console.log(heading1)

// let card = document.querySelector(".card")

// console.log(card)

// let li = document.querySelector("li")

// console.log(li)


// // todo: targetting by the selectors but it will select all 


// let box = document.querySelectorAll(".card")

// console.log(box)



// // !  how to change the content / know the content


// // ?  element.innerText

// let heading2 = document.getElementById("heading2")
// // console.log(heading2.innerText) 

// heading2.innerText = "OurLogo"

// //? element.innerHTML


// let ul = document.querySelector("ul")

// console.log(ul)

// console.log(ul.innerText)

// console.log(ul.innerHTML)



// let cardd = document.getElementsByClassName("card")

// cardd[2].innerHTML = `<h1>I am card3 from js file</h1>`


//! how to add styling

//? element.style.cssProperty ="value";

let btn = document.getElementsByTagName("button")
console.log(btn[0]);

btn[0].style.backgroundColor="red";

//! how to add/ remove the class name
 
let foo = document.querySelector("footer");
console.log(foo);


console.log(foo.classList);
foo.classList.add("card")

//! how to create the element

let div = document.createElement("div")

div.classList.add("card");

div.innerText="i am card5";
div.innerHTML=`<h1> i am ..</h1>`

let p1 =document.createElement("p1");
p1.innerText


let card=document.getElementsByClassName("card");

card[2].after(div);


