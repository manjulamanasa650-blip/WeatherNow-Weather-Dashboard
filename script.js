async function getWeather() {
    const cityInput = document.getElementById("cityInput");
    const cityName = cityInput.value.trim();

    if (cityName === "") {
        alert("Please enter a city name!");
        return;
    }

    try {
        // Get city coordinates
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=10&language=en&format=json&countryCode=IN`;

        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();
let city;

if (geoData.results && geoData.results.length > 0) {
    city = geoData.results[0];
} 
else if (cityName.toLowerCase().includes("sangareddy")) {
    city = {
        name: "Sangareddy",
        country: "India",
        latitude: 17.6248,
        longitude: 78.0867
    };
} 
else {
    alert("City not found! Try another city.");
    return;
}

        // Get live weather information
        const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);
        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        // Display weather details
        document.getElementById("city").innerText =
            city.name + ", " + city.country;

        document.getElementById("temperature").innerText =
            current.temperature_2m + "°C";

        document.getElementById("humidity").innerText =
            current.relative_humidity_2m;

        document.getElementById("wind").innerText =
            current.wind_speed_10m;

        const weatherCodes = {
            0: "Clear Sky ☀️",
            1: "Mainly Clear 🌤️",
            2: "Partly Cloudy ⛅",
            3: "Cloudy ☁️",
            45: "Foggy 🌫️",
            48: "Foggy 🌫️",
            51: "Light Drizzle 🌦️",
            61: "Rain 🌧️",
            63: "Moderate Rain 🌧️",
            65: "Heavy Rain ⛈️",
            71: "Snow ❄️",
            80: "Rain Showers 🌦️",
            95: "Thunderstorm ⛈️"
        };

        document.getElementById("condition").innerText =
            weatherCodes[current.weather_code] || "Weather Updated";

    } catch (error) {
        alert("Unable to get weather data. Please try again.");
        console.error(error);
    }
}

// Search when Enter key is pressed
document.getElementById("cityInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});