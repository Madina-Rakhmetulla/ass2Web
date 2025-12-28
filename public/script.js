// Обработка формы погоды
const weatherForm = document.getElementById('weather-form');
const weatherResult = document.getElementById('weather-result');

weatherForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const cityInput = document.getElementById('city');
  const city = cityInput.value.trim() || 'Astana';

  weatherResult.innerHTML = '<p>Loading...</p>';

  try {
    const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
    const data = await res.json();

    if (data.error) {
      weatherResult.innerHTML = `<p class="error">${data.error}</p>`;
      return;
    }

    weatherResult.innerHTML = `
      <p><strong>City:</strong> ${data.city}, ${data.country}</p>
      <p><strong>Temp:</strong> ${data.temperature} °C (feels like ${data.feels_like} °C)</p>
      <p><strong>Description:</strong> ${data.description}</p>
      <p><strong>Coordinates:</strong> ${data.coordinates.lat}, ${data.coordinates.lon}</p>
      <p><strong>Wind speed:</strong> ${data.wind_speed} m/s</p>
      <p><strong>Rain (3h):</strong> ${data.rain_3h} mm</p>
    `;
  } catch (err) {
    console.error(err);
    weatherResult.innerHTML = '<p class="error">Failed to load weather data</p>';
  }
});

// Обработка формы валют
const currencyForm = document.getElementById('currency-form');
const currencyResult = document.getElementById('currency-result');

currencyForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const base = document.getElementById('base').value.trim() || 'USD';
  const target = document.getElementById('target').value.trim() || 'KZT';

  currencyResult.innerHTML = '<p>Loading...</p>';

  try {
    const res = await fetch(
      `/api/currency?base=${encodeURIComponent(base)}&target=${encodeURIComponent(target)}`
    );
    const data = await res.json();

    if (data.error || !data.rate) {
      currencyResult.innerHTML = '<p class="error">Failed to load currency data</p>';
      return;
    }

    currencyResult.innerHTML = `
      <p><strong>${data.base} → ${data.target}:</strong> ${data.rate}</p>
      <p><strong>Date:</strong> ${data.date}</p>
    `;
  } catch (err) {
    console.error(err);
    currencyResult.innerHTML = '<p class="error">Failed to load currency data</p>';
  }
});
