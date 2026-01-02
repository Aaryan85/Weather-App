let apiKey="410ce7321e01335222209b0e10fc64f6";
let apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
let input=document.querySelector("#cityInput");
let searchBtn=document.querySelector("#searchBtn");
let icons=document.querySelector("#weatherIcon");



async function checkWeather(city){
    
        const response= await fetch(apiUrl +city+`&appid=${apiKey}`);
        if(response.status==404){
            document.querySelector("#errorMsg").classList.remove("hidden");
            document.querySelector("#weatherCard").classList.add("hidden");
        }
        else{
            document.querySelector("#errorMsg").classList.add("hidden");
        }
        let data = await response.json();
    console.log(data);
    
    



document.querySelector("#cityName").textContent=data.name;
document.querySelector("#temp").textContent=Math.round(data.main.temp)+"°C";
// document.querySelector("#condition").textContent=
document.querySelector("#humidity").textContent=data.main.humidity+"%";
document.querySelector("#wind").textContent=data.wind.speed+"km/h";


 console.log(icons.src);

if (data.weather[0].main === "Clear") {
    icons.src = "images/clear.png";
}
else if (data.weather[0].main === "Mist") {
    icons.src = "images/mist.png";
}
else if (data.weather[0].main === "Clouds") {
    icons.src = "images/clouds.png";
}
else if (data.weather[0].main === "Drizzle") {
    icons.src = "images/drizzle.png";
}
else if (data.weather[0].main === "Rain") {
    icons.src = "images/rain.png";
}
else if (data.weather[0].main === "Snow") {
    icons.src = "images/snow.png";
}
else {
    icons.src = "images/wind.png";
}


}


searchBtn.addEventListener("click",function(){
checkWeather(input.value);
document.querySelector("#weatherCard").classList.remove("hidden");

});

