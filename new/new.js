let inputs= document.querySelectorAll("input")
console.log(inputs)



let form = document.querySelector("form")
form.addEventListener("submit",(e)=>{
    e.preventDefault()
    console.log("submited")
    let sum=0;
    for( i=0; i<inputs.length; i++){
      
        console.log(inputs[i])
        sum+=parseInt(inputs[i].value)
        console.log(sum)

      

    }
      let average=sum/5
        let totalvalue = document.createElement("div")
        totalvalue.innerText=`total value :${sum}`

        let Average = document.createElement("div")
        Average.innerText=`average value :${average}`
        document.body.appendChild(totalvalue)
        document.body.appendChild(Average)

})

