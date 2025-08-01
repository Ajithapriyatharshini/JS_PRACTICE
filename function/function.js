unction studentDetails(sname, sage)
{
    console.log("the name of the student is :" ${sname});
    console.log("the age of the student is : "${sage});  
}

studentDetails("Kaviya",22)

// ! add program

function add(first_number,second_number)
{
    console.log(first_number is : ${first_number});
    console.log(second_number is : ${second_number}); 
    console.log(sum is:${first_number+second_number});
}

add(20,30)

// ! prime number

function isPrime(num) {
    if (num <= 1) return false; 
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false; 
        }
    }
    return true; 
}
const userInput = 22;
console.log(`Is ${userInput} a prime number? `, isPrime(userInput));

// ! function with return statement

function addition(num1,num2)
{
    let sum=num1+num2
    return sum;
}

let result=addition(23,34)
console.log(result)

// ! 2.anonymous function

let anonymous=function()
{
    console.log("I am anonymous function..."); 
}
anonymous()

// ! power program

let power= function(base,exponent)
{
    let res=1
for (let i = 0; i < exponent; ++i) 
{
    res = res * base
}
console.log(res);
}

power(3,4)

// ! 3.Arrow function

let multiply=(a,b)=>
{
    console.log(the multiplication of ${a} and ${b} is ${a*b}); 
}

multiply(123,456)

// ! 4.palindrome

function isPalindrome(str) {
    let j = str.length - 1
    for (let i = 0; i < str.length / 2; i++) {
        if (str[i] != str[j]) {
            return false;
        }
        j--;
    }
    return true;
}

let str1 = "racecar";
let str2 = "nitin";

console.log(isPalindrome(str1));
console.log(isPalindrome(str2));
console.log(isPalindrome(str3));