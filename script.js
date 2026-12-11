
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");
const message = document.getElementById("message");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const weatherIcon = document.getElementById("weatherIcon");
const weatherDescription = document.getElementById("weatherDescription");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");

// Search city
async function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name!";
        weatherCard.hidden = true;
        return;
    }

    message.textContent = "Loading weather...";
    weatherCard.hidden = true;

    try {
        // Get city coordinates
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        if (!geoResponse.ok) {
            throw new Error("Unable to search city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Try another city.");
        }

        const location = geoData.results[0];

        // Get weather data
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
        );

        if (!weatherResponse.ok) {
            throw new Error("Unable to get weather data.");
        }

        const weatherData = await weatherResponse.json();
        const current = weatherData.current;

        // Display weather
        cityName.textContent = `${location.name}, ${location.country}`;
        temperature.textContent = `${current.temperature_2m}°C`;
        humidity.textContent = `${current.relative_humidity_2m}%`;
        windSpeed.textContent = `${current.wind_speed_10m} km/h`;

        // Weather conditions
        const code = current.weather_code;

        if (code === 0) {
            weatherIcon.textContent = "☀️";
            weatherDescription.textContent = "Clear Sky";
        } else if ([1, 2, 3].includes(code)) {
            weatherIcon.textContent = "⛅";
            weatherDescription.textContent = "Partly Cloudy";
        } else if ([45, 48].includes(code)) {
            weatherIcon.textContent = "🌫️";
            weatherDescription.textContent = "Foggy";
        } else if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
            weatherIcon.textContent = "🌧️";
            weatherDescription.textContent = "Rainy";
        } else if ([71, 73, 75, 77, 85, 86].includes(code)) {
            weatherIcon.textContent = "❄️";
            weatherDescription.textContent = "Snowy";
        } else if ([95, 96, 99].includes(code)) {
            weatherIcon.textContent = "⛈️";
            weatherDescription.textContent = "Thunderstorm";
        } else {
            weatherIcon.textContent = "🌤️";
            weatherDescription.textContent = "Weather Update";
        }

        message.textContent = "Weather information updated successfully!";
        weatherCard.hidden = false;

    } catch (error) {
        message.textContent = error.message;
        weatherCard.hidden = true;
    }
}

// Button click
searchBtn.addEventListener("click", getWeather);

// Enter key
cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});
