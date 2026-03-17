const weatherForm = document.querySelector('.weatherform');
const cityInput = document.querySelector('#city');
const card = document.querySelector('.card');
const apikey="ec971a3863aa519802ec21c0ead247b9";
weatherForm.addEventListener('submit', async event => {
 event.preventDefault();
const city = cityInput.value.trim();

if (city) {const weatherForm = document.querySelector('.weatherform');
const cityInput = document.querySelector('#city');
const card = document.querySelector('.card');

const apikey = "ec971a3863aa519802ec21c0ead247b9";
weatherForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city) {
        try {
            const weatherData = await getWeather(city);
            displayWeatherInfo(weatherData);
        } catch (error) {
            displayError("An error occurred while fetching weather data.");
        }
    } else {
        displayError("Please enter a city name.");
    }
});

async function getWeather(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;

    const response = await fetch(apiUrl);

    if (!response.ok) {
        throw new Error("City not found");
    }

    return await response.json();
}

function displayWeatherInfo(data) {

    const { name, main, weather } = data;
    const { temp, humidity } = main;
    const { description, id } = weather[0];

    card.innerHTML = "";
    card.style.display = "flex";

    const cityDisplay = document.createElement("h1");
    
    
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const emojiDisplay = document.createElement("p");

    cityDisplay.textContent = name;
    emojiDisplay.textContent = getWeatherEmoji(id);
    tempDisplay.textContent = `${temp}°C`;
    humidityDisplay.textContent = `Humidity: ${humidity}%`;
    descDisplay.textContent = description;

    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    descDisplay.classList.add("descDisplay");
    emojiDisplay.classList.add("weatherEmoji");

    card.appendChild(cityDisplay);
    card.appendChild(emojiDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
}

function getWeatherEmoji(weatherId) {
    if (weatherId >= 200 && weatherId < 300) return "⛈️";
    if (weatherId >= 300 && weatherId < 400) return "🌦️";
    if (weatherId >= 500 && weatherId < 600) return "🌧️";
    if (weatherId >= 600 && weatherId < 700) return "❄️";
    if (weatherId >= 700 && weatherId < 800) return "🌫️";
    if (weatherId === 800) return "☀️";
    return "☁️";
}

function displayError(message) {
    card.innerHTML = "";
    card.style.display = "flex";

    const errorElement = document.createElement("p");
    errorElement.textContent = message;
    errorElement.style.color = "red";

    card.appendChild(errorElement);
}
try{
const weatherData = await getWeather(city); 
displayWeatherInfo(weatherData);
}

catch(error){
    displayError("An error occurred while fetching the weather data. Please try again later.");


}  }
else{
    displayError("Please enter a city name.");
}}
);
async function getWeather(city){
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;
  const response = await fetch(apiUrl); 
 if(!response.ok){
    throw new Error("couldnt find weather data");
 }
 return await response.json();
 
 }    

 function displayWeatherInfo(data){
    const {name:city,main:{temp,humidity},weather:[{description ,id}]}=data;
    card.textContent="";
    card.style.display="flex";
    const cityDisplay=document.createElement("h1");
    const tempDisplay=document.createElement("p");
    const humidityDisplay=document.createElement("p");
    const descDisplay=document.createElement("p");
    const weatherEmoji=document.createElement("p");
    cityDisplay.textContent=city;
    tempDisplay.textContent=`${temp}°C`;
    humidityDisplay.textContent=`Humidity:${humidity}%`;
    descDisplay.textContent=description;
  weatherDisplay.textContent=getWeatherEmoji(id);

    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    descDisplay.classList.add("descDisplay");
     weatherEmoji.classList.add("weatherEmoji");
    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild( weatherEmoji);


 }
 function getWeatherEmoji(data){
   switch(true){
      case (weatherId>=200&&weatherId<300): return "⛈️";
      case (weatherId>=300&&weatherId<400): return "🌩️";
      case (weatherId>=500&&weatherId<600): return "🌧️";
      case (weatherId>=600&&weatherId<700): return "❄️";
      case (weatherId>=700&&weatherId<800): return "🌫️";
      case(weatherId===800): return "☀️";
      case (weatherId>=801&&weatherId<810): return "☁️";
      default:return "❓";



   }
 }
 function displayError(message){
   const errorElement = document.createElement('p');
   errorElement.textContent = message;
   errorElement.style.color = 'red';
   card.textContent= "";
   card.style.display = 'flex';
   card.appendChild(errorElement);
   
}