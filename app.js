const form = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const result = document.getElementById("result");

const apiKey = "362c27868e8384d3f3d90eef8be9c4e0";

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const city = cityInput.value.trim();
    if (!city) return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === 200) {
            const icon = data.weather[0].icon;
            const mainWeather = data.weather[0].main;
            
            if (mainWeather === "Clear") {
                document.body.style.background = "linear-gradient(to right, #fceabb, #f8b500)";
            } else if (mainWeather === "Rain") {
                document.body.style.background = "linear-gradient(to right, #83a4d4, #b6fbff)";
            } else if (mainWeather === "Clouds") {
                document.body.style.background = "linear-gradient(to right, #bdc3c7, #2c3e50)";
            } else if (mainWeather === "Snow") {
                document.body.style.background = "linear-gradient(to right, #e6dada, #274046)";
            } else {
                document.body.style.background = "linear-gradient(to right, #f2efe4, #e3dcc2)";
            }

            result.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather icon">
        <div class="temp">🌡 ${data.main.temp} °C</div>
        <p class="desc">${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>📊 Pressure: ${data.main.pressure} hPa</p>
        <p>💨 Wind: ${data.wind.speed} m/s</p>
      `;
        } else {
            result.innerHTML = `<p style="color:red;">❌ City not found. Try again!</p>`;
        }
    } catch (error) {
        result.innerHTML = `<p style="color:red;">⚠️ Error fetching data. Please try later.</p>`;
        console.error(error);
    }
});

