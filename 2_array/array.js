let arr=[10,'hello',[30,40]]
console.log(arr);
//ARRAY
//array is a collection of homogeneous and heterogeneous elements
//enclosed within square brackets[]


//how to know the length of the array
//let sname=['dharshini','hari','mnn']
//console.log('the length of the array is'${sname.length})
let fam=['hari','yogi','dharshan']
console.log(`the length of the array is $ `);



//ARRAY METHODS
//=============
//1.PUSH
//it is used to add the element at the end of the array
//it will return the length of the modified array
let arr1=[10,20,30]
console.log(arr1);
let something=arr1.push(50)
console.log("pushhhhhhhh")
console.log(something);//gives the length
console.log(arr1);

//2.POP
//it will remove the last element
//it will return the removed element
let arr2=[25,36,22,15]
console.log(arr2);
console.log("poppppppppp")
console.log(arr2.pop(15))//returns the removed element
console.log(arr2);

//3.SHIFT
//it is used to remove the element from the starting of the array
//it will return the removed element
let odd=[1,3,5,7,9]
console.log(odd);
console.log("shift.......");

odd.shift()
console.log(odd);

//4.UNSHIFT
//it is used to add the element at the start of the array
//it will return the length of the modified array
let arr3=[5,7,2,5]
console.log(arr3);
console.log("unshift");

console.log(arr3.unshift(50));
console.log(arr3);//gives the length of the modified element

//5.INCLUDES
//it is used check whether the given element is present or not
//if it is present it will return true else it will return false
console.log(arr3.includes(7))
console.log(arr3.includes(6))


//6.indexOf()
let subjects=["java","javascript","webtech","html"]
console.log(subjects.indexOf("webtech"));

//lastindexof()


//7.concat()
//it is used to combine two or more arrays
//it will return a new array
let frontend=['html','css','js']
let backend=['node','express','mongodb']
let fullstack=frontend.concat(backend," hi",["sql","hello"])
console.log(fullstack);


//8.REVERSE()
//it is used to reverse the array 
//the original string is reversed
let num1= [5,33,22,56]
console.log(num1);
let rev=num1.reverse()
console.log(num1);
console.log(rev);

//9.JOIN
//it is used to convert array into string
//pass something("")
strr=["nandhu","preethan","gnanam","dharshan"]
console.log(strr.join("love"));

//REVERSE THE STRING USING BUILT IN METHODS
//1st way
let str6="reversee"
let arr7=str6.split("")//converting into array

console.log(arr7);
let tojoin=arr7.reverse()//reversing the array
console.log(tojoin);
let join=tojoin.join("")//converting to string
console.log(join);
//2nd way
let rever=str6.split("").reverse().join("")//METHOD CHAINING(we can write multiple methods next to next)
console.log("revereee....")
console.log(rever)


//*********************************diffrence between slice and splice*********************
/*SLICE                                |      SPLICE
------------------------------------------------------------------------------------------------------------------------------------
*it is used to extract elements        |*it is mainly used to delete the elements from the array,we can also replace or modify
the orginal array it will return one   |it will affect the orginal array
new array                              |*it will 
take three parameter (startindex, DELETE COUNT, replacement value)           |
(start index,end index)                |
*it will not take the end index value  |*it will return the removed element if it is removed and if we remove it will return the empty array
*it will not modify the original array |*it will affect or modify the orginal array
*/

let numbers=[11,22,33,44,55,66,77,88,99]
console.log(numbers);

console.log("splice....")
numbers.splice(2,0,"hello")
console.log(numbers)

//!1.map()
//*--------
//*it is one higher order array method
//*it will take one call back function and this callback function
//*can take three parameters(element,index,array)
//*it is used to traverse the array and also can perform any operation 
//* with *all the elements*
//*it can return one new array

 let arra=[10,20,30,40,50]
 arra.map((element,index,array)=>{
   console.log("...........map...");
   
    console.log(element,index,array);
})
//to add 100 to each element
let mapper=arra.map((element)=>{
   console.log("mapperrr...");
   
   return element + 100

})
console.log(mapper);
//to conactenate ion to alla the elements
let motive=["insprirat","preparat","satisfact"]
let output=motive.map((elem)=>{
   return elem.concat("ion")
})
console.log(output);
//to convert to uppercase
//let subjectts=["html","css","react"]
//let
//to return the number greater than one element
let arr4=[10,20,30,40,50]
let arr5=[]
let maapp=arr4.map((ele)=>{
   
   if(ele>30)
   {arr5.push(ele)}
})
console.log(arr5);


//!2.filter()
//*--------
//*it is one higher order array method
//*it used to check the condition and return the element if it is matching
//*it takes one call back function which can take 
// *three parameters(element,index,array)
let even=[2,4,6,8,10,12]                                
let lessthan=even.filter((eleme)=>{
   return eleme<10

})
console.log(lessthan);

//ex2
let subjectts=["html","css","react","node",'express']
let filtered=subjectts.filter((elemed)=>{
   return elemed!="react"
})
console.log(filtered);

//to sum all the elements
let summ=0
let finsum=arr4.map((elemen)=>{

   summ=summ+elemen
})
console.log(finsum);

//!3.reduce()
//*--------
//*it is one higher order array method
//*the reduce method executes a reducer function (that u provide) on 
// *each element of the array resulting in single output 
// *value 
//*it takes one call back function which can take 
//* FOUR parameters(accumulator,element,index,array)
//*initially accumulator value is value of the first element we can also 
// *assign values to the accumulator
console.log("reduce method");

let sumed=even.reduce((accc,elements)=>{
   return accc+elements
},0)
console.log(sumed);
//to multiply all the elements
let multiple=even.reduce((accc,elements)=>{
   return accc*elements
},1)
console.log(multiple);

//4.sort()
//it is one higher order function
//it is used to sort the array to ascending or descending order
//the orginal array is affected
//it takes two parameters(parameter1,parameter2)

//it is used to sort in ASCENDING order
let arr6=[27,12,55,23,6,3,24]
let asc=arr6.sort((a,b)=>{
   return a-b
})
console.log(asc);
console.log(arr6);//it will affect the orginal array

//to sort in DESCENDING order
let desc=arr6.sort((a,b)=>{
   return b-a
})
console.log(desc);


//5.for each
//only for traversing but cannot change anything
let arr8=[10,20,30,40]
let arrayss=arr8.forEach(element => {
   console.log(element); 
   
});

























