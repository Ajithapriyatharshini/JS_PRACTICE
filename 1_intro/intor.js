console.log("I am External javascript file");
// ! how many to write a javascript code
  // * we can write in two ways :  
     //*internal javascript
     //* external javascript

// ! how to declare variable  in javascript
    //* we need 3 keywords  => *var   *let    *const
//**********************  VAR *********************************************************************//
var a                          // *variable decalaration                                           *
a = 10                         // *variable initialization                                              
console.log(a);
var a = 30                     // * in var re-declaration is possible

//?*********************** LET *****************************************************************//
let subject =" javascript"      //? in let re-declaration is not possible
console.log(subject);

subject ="java"                 //?  in let re-initialization is possible 
console.log(subject);

//********************** CONST *********************************************************************//
const pi =8                      //! const make the value constant.we can't change the value. 
console.log(pi)                  //! here decalaration and initialization we have to do in the sameline.


//! DATATYPES
//*************************** DATATYPE**************************************************************//

    //! 1.PRIMITIVE DATATYPE
    //?  1. number
    //?  2. boolean
    //?  3. string
    //?  4. undefined
    //?  5. null
    //?  6. bigint

    //! 2.NON PRIMITIVE DATATYPE
    //? 1. object 
    //? 2. Array
    //? 3. function

                       //* 1.PRIMITIVE DATATYPE
//! how to find the datatype in javascript
//* 1.Number
  let age=21;
  console.log(age);
  console.log(typeof age);

  let sal=900.10
  console.log(sal);
  console.log(typeof sal);

//*2.boolean
  let isStudent = true;
  console.log(typeof isStudent);
  console.log(isStudent);

//*3.string
  let msg="hi";
  console.log(typeof msg);
  console.log(msg);

  let msg2='hi'
  console.log(msg2);
  console.log(typeof msg2);

  let msg3=`hi`
  console.log(msg3);
  console.log(typeof msg3);

  //*4.Undefined
   let phno
   console.log(phno); //*Undefined -->when the variable is declared and not initialized is called a Undefined.

  //*5.Null
    let salary=null
    console.log(salary);///*Null
    console.log(typeof salary)//*object

  //*6 bigint
    let bigNum=2;
    console.log(bigNum)//*2
    console.log(typeof bigNum)//*number
//! difference between null and undefiend
    //*undefined is nothing but when the variable is declared and not initialized is called a Undefined.
    //* Null is nothing but when the variable is declared and  initialized  with null is called a Null.

                            // !.NON PRIMITIVE DATATYPE
  //! 1.FUNCTION
    function display(){
      console.log("I am display function");
    }
    display();

//! 2.ARRAY
    let arr=[10,20,30,"hello",'aji',true];
    console.log(arr)

//! 3.OBJECT
    let student={name : "success", id :13, dept :"IT", yop :2024, favColor :"blue", }  
    console.log(student)

// ! output methos in javascript

console.log(" today is your first javascript class");
document.writeln("hello how are you")//not consider ; as a error eventhough you are giving or not is not a issue
alert(" warning");
