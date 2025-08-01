let display = async()=>{
      let res = await fetch("https://fakestoreapi.com/products/")
    //   console.log(res);
      let data = await res.json();
    //   console.log(data);
    let container = document.querySelector(".container")

    
      data.map((ele,index,Arr)=>{
        console.log(ele);
        
            let div = document.createElement("div");
            div.classList.add("card");
            div.innerHTML=`
                    <img src="${ele.image}">   
                    <h3>${ele.title.slice(0,20)}</h3>
                    <h3>Price :${ele.price} </h3>
                    <h3>Rating :${ele.rating.rate}</h3>  
            `
            container.append(div)
        
      })
      
}
let product = async()=>{
    let res = await fetch("https://fakestoreapi.com/products/");
    console.log(res);
    let data =  await res.json() 
    console.log(data);

    let container=document.querySelector(".container")
    
    data.map((ele,index,arr)=>{
        let div=document.createElement("div")
        div.classList.add("card")
        div.innerHTML=`
            <img src="${ele.image}">
            <h3> ${ele.title.slice(0,20)}</h3>
            <h3> price :${ele.price}</h3>
            <h3> Rating :${ele.rating.rate}</h3> `;

        container.append(div);
        
    })
}
product();