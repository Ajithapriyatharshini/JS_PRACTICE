//promise methods
//1.any
//2.all
//3.race
//4.all setled
// 1.all
let p1=new Promise((resolve,reject)=>{
    resolve("p1 resolved")
    reject("p1 rejected")
})
let p2=new Promise((resolve,reject)=>{
    resolve("p2 resolved")
    reject("p2 rejected")
})
let p3=new Promise((resolve,reject)=>{
    resolve("p3 resolved")
    reject("p3 rejected")
})
let p4=new Promise((resolve,reject)=>{
    resolve("p4 resolved")
    reject("p4 rejected")
})
Promise.any([p1,p2,p3,p4])
.then((data)=>{
    console.log(data);
})
.catch((err)=>{
    console.log(err);
})
Promise.all([p1,p2,p3,p4])
.then((data)=>{
    console.log(data);
})
.catch((err)=>{
    console.log(err);
})
Promise.race([p1,p2,p3,p4])
.then((data)=>{
    console.log(data);
})
.catch((err)=>{
    console.log(err);
})
Promise.allSettled([p1,p2,p3,p4])
.then((data)=>{
    console.log(data);
})
.catch((err)=>{
    console.log(err);
})