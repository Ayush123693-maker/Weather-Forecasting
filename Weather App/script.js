const inputBox = document.querySelector('.input-box');
const searchBtn = document.getElementById('searchBtn');
const weather_img = document.querySelector('.weather-img');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('wind-speed');
const location_not_found = document.querySelector('.location-not-found');
const weather_body = document.querySelector('.weather-body');
const loading = document.getElementById('loading');

async function checkWeather(city) {
    const api_key = "1ee145eb105a5c2d9cd76c73ef8562d4";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;

    // Show loading spinner
    loading.style.display = 'block';
    location_not_found.style.display = 'none';
    weather_body.style.display = 'none';

    try {
        const response = await fetch(url);
        const weather_data = await response.json();

        if (weather_data.cod === `404`) {
            location_not_found.style.display = "flex";
            loading.style.display = 'none';
            return;
        }

        weather_body.style.display = "flex";
        weather_body.style.opacity = "0";
        setTimeout(() => { weather_body.style.opacity = "1"; }, 100);

        temperature.innerHTML = `${Math.round(weather_data.main.temp - 273.15)}°C`;
        description.innerHTML = `${weather_data.weather[0].description}`;
        humidity.innerHTML = `${weather_data.main.humidity}%`;
        wind_speed.innerHTML = `${weather_data.wind.speed}Km/H`;

        switch(weather_data.weather[0].main) {
            case 'Clouds': weather_img.src = "/assets/cloud.png"; break;
            case 'Clear': weather_img.src = "/assets/clear.png"; break;
            case 'Rain': weather_img.src = "/assets/rain.png"; break;
            case 'Mist': weather_img.src = "/assets/mist.png"; break;
            case 'Snow': weather_img.src = "/assets/snow.png"; break;
        }
    } catch (error) {
        location_not_found.style.display = "flex";
    } finally {
        // Hide spinner after fetch completes
        loading.style.display = 'none';
    }
}

searchBtn.addEventListener('click', () => {
    checkWeather(inputBox.value);
});
