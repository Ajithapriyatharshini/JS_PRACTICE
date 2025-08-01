//! JSON
//*JSON (javsscript object notation) is a lightweighted data-interchange formate.

//*that is easy for humanbeings to write and read ,and easy for machines to parse and generate.

//! ADVANTAGES
 //*?HUMAN-READABLE
   //*JSON'S strucuture is very easy for developers to understand and write.

 //? LIGHT-WEIGHTED
   //* JSON'S is a minimal format 
   // \
   // that reduces the size of the data being transformitted.

 //?-LANGUAGE INDEPENDENTED
   //* JSON can be used with any programming languages, including javacsript, python, ruby ,java etc.
  let ob1={
    name : "ai",
    price :20,
    use :"news"
   }
   console.log(ob1);
//! JSON.stingfy()
 //* it is used to convert any javascript object into json.
   let jsonData =JSON.stringify(ob1);
   console.log(jsonData);
   console.log(typeof jsonData) //*string
   

//!JSON.parse()
  //* it is used to convert the json data into javascript object.
   let ob2=JSON.parse(jsonData);
   console.log(ob2);
  
   