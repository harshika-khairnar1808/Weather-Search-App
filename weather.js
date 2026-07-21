const API_KEY = "4a2057dc76ba768f9aa41690e207e43c";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchbtn");
const result = document.getElementById("result");

// Search button click
searchBtn.addEventListener("click", getWeather);

// Press Enter to search
cityInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    getWeather();
  }
});

async function getWeather() {
  const city = cityInput.value.trim();

  if (city === "") {
    result.innerHTML = `
      <div class="alert alert-warning">
        Please enter a city name.
      </div>`;
    return;
  }

  const apiUrl = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("City not found.");
    }

    const data = await response.json();

    displayWeather(data);
  } catch (error) {
    result.innerHTML = `
      <div class="alert alert-danger">
        ${error.message}
      </div>`;
  }
}

function displayWeather(data) {
  result.innerHTML = `
    <div class="weather-info">

      <img 
        src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"
        alt="Weather Icon"
      >

      <h3>${data.name}, ${data.sys.country}</h3>

      <h1>${Math.round(data.main.temp)}°C</h1>

      <p><strong>${data.weather[0].main}</strong></p>

      <p class="text-capitalize">${data.weather[0].description}</p>

      <hr>

      <div class="row text-center">

        <div class="col-6 mb-3">
          🌡<br>
          <small>Feels Like</small><br>
          <b>${Math.round(data.main.feels_like)}°C</b>
        </div>

        <div class="col-6 mb-3">
          💧<br>
          <small>Humidity</small><br>
          <b>${data.main.humidity}%</b>
        </div>

        <div class="col-6">
          🌬<br>
          <small>Wind Speed</small><br>
          <b>${data.wind.speed} m/s</b>
        </div>

        <div class="col-6">
          🔽<br>
          <small>Pressure</small><br>
          <b>${data.main.pressure} hPa</b>
        </div>

      </div>

    </div>
  `;
}
