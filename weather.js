const form = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');
const statusMsg = document.getElementById('status-msg');
const resultSection = document.getElementById('weather-result');

const cityNameEl = document.getElementById('city-name');
const tempEl = document.getElementById('temperature');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind-speed');

async function getWeatherByCity(city) {
  statusMsg.textContent = 'Loading weather data...';
  statusMsg.style.color = '#2563eb';
  resultSection.classList.add('hidden');

  try {
    // 1. Convert city name to latitude & longitude
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    );
    if (!geoRes.ok) throw new Error('Failed to reach location service.');

    const geoData = await geoRes.json();
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error(`City "${city}" not found. Please check the spelling.`);
    }

    const { name, country, latitude, longitude } = geoData.results[0];

    // 2. Fetch live weather metrics using coordinates
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
    );
    if (!weatherRes.ok) throw new Error('Failed to fetch weather forecast.');

    const weatherData = await weatherRes.json();
    const current = weatherData.current;

    // 3. Render nested JSON values into the DOM
    cityNameEl.textContent = `${name}, ${country}`;
    tempEl.textContent = Math.round(current.temperature_2m);
    humidityEl.textContent = `${current.relative_humidity_2m}%`;
    windEl.textContent = `${current.wind_speed_10m} km/h`;

    statusMsg.textContent = '';
    resultSection.classList.remove('hidden');
  } catch (error) {
    statusMsg.style.color = '#dc2626';
    statusMsg.textContent = error.message || 'Something went wrong. Please try again.';
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) getWeatherByCity(city);
});
