const apiKey = "b9084698cb245a29a15a98229cd9e8fb"; // Replace with your API key
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');

const cityName = document.getElementById('cityName');
const description = document.getElementById('description');
const temperature = document.getElementById('temperature');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if(city) fetchWeather(city);
});

function fetchWeather(city){
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => {
        if(!response.ok) throw new Error('City not found');
        return response.json();
    })
    .then(data => displayWeather(data))
    .catch(err => alert(err.message));
}

function displayWeather(data){
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    description.textContent = data.weather[0].description.toUpperCase();
    temperature.textContent = `Temperature: ${data.main.temp} °C`;
    humidity.textContent = `Humidity: ${data.main.humidity}%`;
    wind.textContent = `Wind: ${data.wind.speed} m/s`;
}

// Optional: fetch weather based on user location
if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(data => displayWeather(data))
        .catch(err => console.log(err));
    });
}
