const container = document.querySelector(".container");
const weatherBody = document.querySelector(".weather-body");
const searchInput = document.querySelector("#input-box");
const searchBtn = document.querySelector("#search-btn");
const weatherImage = document.querySelector(".weather-image");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");
const humidity = document.querySelector("#humidity");
const windSpeed = document.querySelector("#wind-speed");
const locationNotFound = document.querySelector(".location-not-found");



searchBtn.addEventListener("click",()=>{
   const location =  searchInput.value.trim();
   checkWeather(location);
})


const checkWeather = async (location)=>{
    const api_key = `5f996ac22fa8e1d904a1e912c4ed3eaa`;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${api_key}`;
    
    const data = await fetch(url);
    const response = await data.json();
    const intialBodyData = weatherBody.innerHTML;
    if(response.cod === "404"){
        locationNotFound.style.display = "flex";
        weatherBody.style.display = "none";
        return;
    }
   
    changeWeather(response);
}

const changeWeather = (response) =>{
    
        weatherBody.style.display="flex";
        locationNotFound.style.display="none";
        temperature.innerHTML = Math.round((response.main.temp - 273)) + `<sup>°C</sup>`;
        description.innerHTML = response.weather[0].description;
        humidity.innerHTML = response.main.humidity + `%`;
        windSpeed.innerHTML = response.wind.speed + `Km/H`;
        updateWeatherImg(response);
    
}

const updateWeatherImg = (response) =>{
    const currWeather = response.weather[0].description;
   if(currWeather.includes("clear sky")){
    weatherImage.src="clear.png";
   }
   else if(currWeather.includes("clouds")){
        weatherImage.src="cloud.png";
   }
   else if(currWeather.includes("rain")){
        weatherImage.src="rain.png";
   }
   else if(currWeather.includes("mist")){
        weatherImage.src="mist.png";
   }
   else{
        weatherImage.src="snow.png";
   }
}