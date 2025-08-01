

// let now= new Date();
// console.log(now)

// console.log("today date is ",now.getDate())
// console.log("year is ",now.getFullYear())
// console.log("time in hour is ",now.getHours());
// console.log("time in minutes is ",now.getMinutes());
// console.log("time in seconds is ",now.getTime());

// let clock=document.querySelector(".clock")
// let h1=document.createElement("h1")
// h1.innerText=`${now.getDate()} :${now.getHours()}: ${now.getMinutes()}`
// clock.append(h1)

let getTime=()=>{
     let now= new Date()

     let hour=now.getHours()
     let min=now.getMinutes1()
     let sec=now.getSeconds()

     let period="AM"

    if(hour>11){
        period="PM"
    }

     let ss= (sec<10)?"0"+sec:sec
     let mm=(min<10)?"0"+min:min

    let clock=document.querySelector(".clock")
    clock.innerText=`${hour}:${mm}:${ss} ${period}`
}
setInterval(getTime,1000)
getTime()
//! prompt
 //* prompt is similar to alert but here we can collect user data it allows user to enter the data or something

 let num1=parseInt(prompt("enter firstnumber :"))
 let num2=parseInt(prompt("enter second number:"))
 let num3=prompt(num1+num2)



