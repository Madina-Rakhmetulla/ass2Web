const express = require('express');
const axios = require('axios');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/api/weather', async (req, res) => {
  try {
    const city = req.query.city || 'Astana';

    const url = 'https://api.openweathermap.org/data/2.5/weather';
    const params = {
      q: city,
      appid: OPENWEATHER_API_KEY,
      units: 'metric',
    };

    const response = await axios.get(url, { params });
    const data = response.data;

    const result = {
      city: data.name,
      temperature: data.main.temp,
      feels_like: data.main.feels_like,
      description: data.weather[0]?.description,
      coordinates: {
        lat: data.coord.lat,
        lon: data.coord.lon,
      },
      wind_speed: data.wind.speed,
      country: data.sys.country,
      rain_3h: data.rain?.['3h'] || 0,
    };

    res.json(result);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: 'Error fetching weather data' });
  }
});

app.get('/api/currency', async (req, res) => {
  try {
    const base = (req.query.base || 'USD').toUpperCase();
    const target = (req.query.target || 'KZT').toUpperCase();

    const url = `https://api.exchangerate-api.com/v4/latest/${base}`;

    const response = await axios.get(url);
    const data = response.data;

    if (!data || !data.rates || !data.rates[target]) {
      return res.status(500).json({ error: 'Rate not found' });
    }

    res.json({
      base: data.base,
      target,
      rate: data.rates[target],
      date: data.time_last_updated,
    });
  } catch (err) {
    console.error('CURRENCY ERROR:', err.response?.data || err.message);
    res.status(500).json({ error: 'Error fetching currency data' });
  }
});


app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
