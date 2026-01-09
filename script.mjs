function getWeatherIcon(description) {
    const desc = description.toLowerCase();
    if (desc.includes("clear")) return "fas fa-sun";
    if (desc.includes("cloud")) return "fas fa-cloud";
    if (desc.includes("rain")) return "fas fa-cloud-rain";
    if (desc.includes("snow")) return "fas fa-snowflake";
    if (desc.includes("thunder")) return "fas fa-bolt";
    return "fas fa-cloud";
}

async function Weather(event) {
    event.preventDefault();

    const cityName = document.getElementById("cityInput").value;
    const apikey = "7787ef8b6d1b7405db7841bac34c2691";

    // Clear previous error
    document.getElementById("error").innerText = "";
    document.getElementById("error").style.display = "none";
    document.getElementById("loading").style.display = "block";
    document.getElementById("weatherResult").style.display = "none";

    if (cityName === "") {
        document.getElementById("error").innerText = "Please enter a city name";
        document.getElementById("error").style.display = "block";
        document.getElementById("loading").style.display = "none";
        return;
    }

    try {
        const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${apikey}&units=metric`
        );

        const data = response.data.list[0];
        const descIcon = getWeatherIcon(data.weather[0].description);

        document.getElementById("cityName").innerText = "City: " + response.data.city.name + ", " + response.data.city.country;
        document.getElementById("temp").innerHTML = `<i class="fas fa-thermometer-half"></i> Temperature: ${data.main.temp.toFixed(1)} °C`;
        document.getElementById("humidity").innerHTML = `<i class="fas fa-tint"></i> Humidity: ${data.main.humidity} %`;
        document.getElementById("wind").innerHTML = `<i class="fas fa-wind"></i> Wind Speed: ${data.wind.speed} m/s`;
        document.getElementById("desc").innerHTML = `<i class="${descIcon}"></i> Description: ${data.weather[0].description}`;
        document.getElementById("feelsLike").innerHTML = `<i class="fas fa-thermometer"></i> Feels Like: ${data.main.feels_like.toFixed(1)} °C`;
        document.getElementById("pressure").innerHTML = `<i class="fas fa-tachometer-alt"></i> Pressure: ${data.main.pressure} hPa`;

        document.getElementById("loading").style.display = "none";
        document.getElementById("weatherResult").style.display = "block";

    } catch (error) {
        document.getElementById("error").innerText = "City not found or network error";
        document.getElementById("error").style.display = "block";
        document.getElementById("loading").style.display = "none";
    }
}

document.getElementById("searchBtn").addEventListener("click", Weather);
