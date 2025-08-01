//!HOW TO CREATE A FUNCTION
//it is a block of code
//used to perform a particular
//only when it called  
//!1.NAMED FUNCTION
function display() {
    console.log("Iam display function");
}
display();
display();

//!2.PARAMETRIZED FUNCTION:
//?it takes some values as paramter
function studentdetails(sname,sage){
    console.log(`Student name is:${sname}`);
    console.log(`Student age is:${sage}`);
    
}
studentdetails("rohit",20)
//!3.ANONYMOUS FUNCTION
let anonymous=function(){
    console.log("hii");
    
}
anonymous()
//!ARROW FUNCTION 
let arrow=()=>{console.log("hi iam arrow function");
}
arrow()

function add(num1,num2){
    console.log(`number one is:${num1}`);
    console.log(`number two is${num2}`);
    console.log(`sum is`,num1+num2);
}
add(3,9)

function subtract(num1,num2){
    console.log(`number one is:${num1}`);
    console.log(`number two is${num2}`);
    console.log(`diffrence is`,num1-num2);
}
subtract(12,4)
function isprime(num)
{
    let count=0;
    for(let i=2;i<=num;i++){
        if(num%1==0 && num%i==0)
        {count++}
    }
    if(count==1){
        console.log(`${num}is the prime number`);
        
    }
    else{
        console.log(`${num}is not a prime`);
        
    }

}
isprime(17)
isprime(6)


//6.NESTED FUNCTION
let parent=()=>{
    console.log("iam parent function");
    let child=()=>{
        console.log("iam child function");
        
    }
    child();
}
parent();

//important
//*******Lexical scopping****
//when we have nested function,the inner function can call all the properties of outer function but the outer function cannot take the properties of inner function.it is called lexical scopping

let outer=()=>{
    let a=20;
    let inner=()=>{
        let b=20;
        console.log(a);
        
    }
    inner();
}
outer();


//*********HIGHER ORDER FUNCTION*******
//The function which takes another function as parameter is called as higher order function

//the function we're sending as a parameter to the higher order function is called call back function
let hello=(a)=>{
    console.log("helloo,Iam higher order function");
    a();
    
}
hello(()=>{
    console.log("hi,iam call back function");
    
});

//example for higher order function and call back function
let calc=(a,s,m)=>{
    console.log("**hi iam calculator**");
    
    
    a(10,20);
    s(5,6);
    m(2,3);
    
}
calc(add=(a,b)=>{
    console.log(a+b);
    
},
sub=(a,b)=>{
    console.log(a-b);
    
},
mul=(a,b)=>{
    console.log(a*b);
    
}
);

//7.IIFE-(Immediate Invoke Function expression)
//before this all should be enclosed within semicolon
//whenever we create this function it executes immediately
//it executes only one time
(function (){
    console.log("Iam iife")
    
})()

//arrow function
