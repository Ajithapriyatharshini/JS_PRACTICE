//! how to create object
let student ={
    sname : "Dora",
    age : 10,
    isStudent : true,
    skills : ["html,css,js,java"],

    do :()=>{
        console.log("i can sleep");
    },

    address : {
        city :"Rmd",
        pincode :623533
    }
}
console.log(student);

//! how to acess property

console.log(`student name is : ${student.sname}`);
console.log(`student age is : ${student.age}`);
console.log(`student city is : ${student.address.city}`);
 
student.do();

//! how to modify the value
student.age=12
console.log(student.age);

student.city ="pudukottai"
console.log(`student.city is : ${student.city}`);

//! how to add 
student.phno =9876543210
console.log(`student phno is :${student.phno}`);
//! delete object
delete student.isStudent;
console.log(student.isStudent);

//! object methods
  //! 1. object.keys() 
  //* this method returns one array there it store all the keys.
    let key =Object.keys(student)
    console.log(key);
    
//! 2.object.values()
  //* it is used to return all the values of the object in the form of array.
    let value =Object.values(student)
    console.log(value);

//! 3.objects.entries()
    //* it will return one array of keyvalue pairs from the object in the form of array.
    let key_values = Object.entries(student) 
    console.log(key_values);


//! 4.object.freeze()
  //* this method will make the object frozen so that we can't add//modify//delete any keys form the object.
    let obj1 ={
        sname :"pen",
        price :12
    }
    console.log(obj1);
    Object.freeze(obj1);
    
    obj1.sname = "pencil"
    console.log(obj1.sname);
    delete obj1.price
    console.log(obj1.price);
////////! to check the object is forzen or not
    console.log(Object.isFrozen(obj1))   //*true
    console.log(Object.isFrozen(student))  // *false

//! 5.Object.seal()
  //* it is also similar to object to freeze method but here we can modiify the value .
    let obj2 ={
        name : "lap",
        color : "grey",
        price : 2000
    }
    console.log(obj2);
    
    Object.seal(obj2);

    obj2.name="mble"
    console.log(obj2.sname);//*possilbe

    delete obj2.name
    console.log(obj2); //* not possible

    obj2.price=3000
    console.log(obj2.price);//*possible
//! 6.Object.isSealed()
    console.log(Object.isSealed(obj2))

//! 7.Objct.assign()
  //* it is used to combine two or more objects and it will return one new object.
    let obj3=Object.assign({},obj1,obj2)
    console.log(obj3);
    let emp={
        ename :"miller",
        sal : 8977
    }
    let dept={
        loc :"chennai",
        deptno :8
    }
    console.log(emp);
    console.log(dept);
    let both=Object.assign({},emp,dept);
    console.log(both);

//! 8.Objectname.hasOwnProperty
  //* it is used to check whether the key is present or not.
  //* if it is present it will return true otherwise it will return false.
    console.log(dept.hasOwnProperty("loc"));
    console.log(emp.hasOwnProperty("sal"));
     
    