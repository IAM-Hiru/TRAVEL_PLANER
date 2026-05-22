export async function getWeather(destination) {
  const apiKey = process.env.WEATHER_API_KEY;

  if (!apiKey) {
    return getMockWeather(destination);
  }

  try {
    const geoRes = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(destination)}&limit=1&appid=${apiKey}`
    );
    const geoData = await geoRes.json();
    if (!geoData?.length) return getMockWeather(destination);

    const { lat, lon, name, country } = geoData[0];
    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
    );
    const w = await weatherRes.json();
    if (w.cod !== 200) return getMockWeather(destination);

    const temp = Math.round(w.main.temp);
    const condition = w.weather[0]?.main || 'Clear';
    const suggestion = getTravelSuggestion(temp, condition);

    return {
      destination: `${name}, ${country}`,
      temperature: temp,
      feelsLike: Math.round(w.main.feels_like),
      condition,
      description: w.weather[0]?.description,
      humidity: w.main.humidity,
      windSpeed: Math.round((w.wind?.speed || 0) * 3.6),
      icon: w.weather[0]?.icon,
      travelSuggestion: suggestion,
      source: 'openweathermap',
    };
  } catch {
    return getMockWeather(destination);
  }
}

function getTravelSuggestion(temp, condition) {
  if (condition === 'Rain' || condition === 'Thunderstorm') {
    return 'Carry an umbrella and plan indoor activities. Public transport is recommended.';
  }
  if (temp > 35) return 'Stay hydrated, avoid midday sun. Plan outdoor activities early morning or evening.';
  if (temp < 10) return 'Pack warm layers. Great weather for museums and indoor attractions.';
  if (temp >= 20 && temp <= 30) return 'Perfect weather for sightseeing! Ideal for walking tours and outdoor dining.';
  return 'Pleasant conditions for travel. Mix of outdoor and cultural activities recommended.';
}

function getMockWeather(destination) {
  const temp = 22 + Math.floor(Math.random() * 10);
  const conditions = ['Clear', 'Clouds', 'Rain'];
  const condition = conditions[Math.floor(Math.random() * conditions.length)];

  return {
    destination,
    temperature: temp,
    feelsLike: temp + 2,
    condition,
    description: `${condition.toLowerCase()} skies`,
    humidity: 55 + Math.floor(Math.random() * 30),
    windSpeed: 8 + Math.floor(Math.random() * 15),
    icon: '01d',
    travelSuggestion: getTravelSuggestion(temp, condition),
    source: 'demo',
  };
}
