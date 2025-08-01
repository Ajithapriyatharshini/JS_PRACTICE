let wish=()=>{
    console.log("Happy Birthday 🎂🎂🎂");
}
//! setTimeout()
 //* it is used to execute any function after the specified time .
 //* it will take two parameters (callbackfunction,time).
   setTimeout(wish,5000)

   setTimeout(()=>{
       console.log("i am setTimeout");


       
       
   },4000)

//! setInterval
  //*  it will execute the function again again that specified time.
  //* it will take two parameters(callbackfuntion,time).
   let hello=()=>{
    console.log("hello");
    
   }
   setInterval(hello,1000);

  // todo :example   
//   setInterval(()=>{
//     console.log("i am sorry 😔😓😓😔");
    
//   },1000)
  
//!setTimeout
let timeout=setTimeout(()=>{
    console.log("i am setTimout");
    
},3000)

clearTimeout(timeout)

let intervel=setInterval(()=>{
    console.log("i am setinterval");
    
},1000);
clearInterval(intervel)