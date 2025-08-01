//promise in js
//promise is one javascript object 
//it is used for handling asynchronous operation
//it can be created using new keyword
//it will take one call back function
//there are three states
//if a promise is created it is pending state
let p=new Promise((resolve,reject)=>{
  })
console.log(p);

let p2=new Promise((resolve,reject)=>{
    resolve("the work is done")
})
console.log(p2);

let p3=new Promise((resolve,reject)=>{
    reject("the work is not completed yet..")
})
console.log(p3);
//1.".then"----->used to handle resolve
//2.".catch----->used to handle the reject"
//3."finally---->it is used to execute when there  to run code after the promise is settled, regardless of whether it was fulfilled or rejected."
let p4=new Promise((resolve,reject)=>{
    //resolve("the work is completed")
    reject("the work is incomplete")

})
console.log(p4);

//to handle the promise 
p4
.then((data)=>{
    console.log(data);
})
.catch((err)=>{
    console.log(err);
    
})

