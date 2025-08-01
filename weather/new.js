//https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}
//1794e4385b9b1306ed907bd2edb84dfa

let search = document.querySelector("#search")
     
let getWeather= async (city)=>{
    try{
        let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=4c0443cdef7e9f7b8d30a4d56483c8bf`)
        console.log(res);
        
        let data = await res.json()

        document.querySelector(".loc").innerText= data.name
        document.querySelector(".temp").innerHtml=  Math.round(data.main.temp)
    }
    catch(err){
        console.log(err)

    }
    
}
let remove=()=>{

}

search.addEventListener("click" ,()=>{
    let city = document.querySelector("input").value
    // console.log(city);
    getWeather(city);
    

})

