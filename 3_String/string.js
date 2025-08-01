console.log("string file");
//how to declare a string
//1.DOUBLE QUOTES
let msg="tomorrow u have to give the mock"
console.log(msg);
console.log(typeof msg);
//2.SINGLE QUOTES
let reply='we will not give sir'
console.log(reply);
console.log(typeof reply)
//3.BACKTICK
let msg2=`then this will be ur last webtech class`
console.log(msg2);
console.log(typeof msg2);


//HOW TO KNOW THE LENGTH OF THE STRING:
let greet='hello '
console.log(greet.length);


//STRING INTERPOLATION:
// whenever we have declare a string inside print statement we use string interpolation
let dharshini='yogesh'
let len=dharshini.length
console.log(`the length of the string is ${len}`);
let a=5
let b=6
console.log(`the addition of ${a} and ${b} is ${a+b}`);

//STRING METHODS
//1.touppercase()
//this method is used to covert the string into uppercase and it will return a NEW STRING(NOT MODIFIED)
let sname="yogii"
let upper=sname.toUpperCase()
console.log(upper);
console.log(sname);

//2.toLowerCase()
//this method is used to convert the string into lower case and it will return a new string
let wname="DHARSHINI"
let lower=wname.toLowerCase()
    console.log(lower);
    
//3.includes
//it is used to know whether the given string is present or not.
//if it is present it will return true else it will return false.
console.log(lower.includes("a"));
console.log(lower.includes("A"));

//!4.charAt()
//*it is used to know the character at the given position(index)
console.log(sname.charAt(3));

//!5.indexof()
//it used to know the index of the given string
//always it will take the FIRST occurence(from left) on the string
//if the number is not present it will return -1.
console.log(wname.indexOf("H"));
console.log(wname.indexOf("E"));

//6.lastindexof()
//it used to know the index of the given string
//always it will take the LAST occurence on the string
//if the number is not present it will return -1.
console.log(wname.lastIndexOf('H'));

//7.concat()
//this method is used to combine two or more strings together and it will return one new string
let couple=dharshini.concat("<3 ",wname)
console.log(couple);

//8.trim()
//it is used to remove the spaces from the start to end of the string and it returns a new string
let str="  hari dev  "
console.log(str);
console.log(str.length);
console.log(str.trim());
console.log(str.trim().length);
console.log("split...");

//9.split()
//it is used to convert string into array
let str2="i love biriyani"
console.log(str2.split(" "));
console.log(str2.split(""));
console.log(str2.split("i"));


//10.slice(start index,end index)
//it is used to extract one string from another string 
//it will take two parameters (start index,end index)
//it will not include end index value
//it will take negative values also
//we cannot traverse from right to left
//ex:(-1,-3)--->no output
//   (-3,-1)--->gives output 
let str3="naga nandhini"
console.log(str3);

console.log(str3.slice(0,6));
console.log(str3.slice(0,6));//no output
console.log(str3.slice(2));
console.log(str3.slice(-6,-1));
console.log(str3.slice(1,-1));

//SUBSTRING
//it is used to extract string from original string
//it will take two parameters(start index and end index)
//it will not include endindex value
//negative value is considered as 0

console.log(str3.substring(4,1))
console.log(str3.substring(1,4))
console.log(str3.substring(-2,-8))


//  SLICE    



























