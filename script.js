const API_KEY = "09e72cf0b4d631ab14e95688bab47448";  // <-- Add your API key here

async function getWeather() {
    const city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter a city name!");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            showError();
            return;
        }

        const data = await response.json();
        showWeather(data);

    } catch (error) {
        showError();
    }
}

function showWeather(data) {
    document.getElementById("errorMsg").classList.add("hidden");

    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temperature").innerText =
        `Temperature: ${data.main.temp}°C`;
    document.getElementById("humidity").innerText =
        `Humidity: ${data.main.humidity}%`;
    document.getElementById("wind").innerText =
        `Wind Speed: ${data.wind.speed} m/s`;

    // OpenWeatherMap icon
    const iconCode = data.weather[0].icon;
    document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    document.getElementById("weatherResult").classList.remove("hidden");
}

function showError() {
    document.getElementById("weatherResult").classList.add("hidden");
    document.getElementById("errorMsg").classList.remove("hidden");
}
