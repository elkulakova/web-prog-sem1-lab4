function fetchCities(query) {
  const url = 'https://geocoding-api.open-meteo.com/v1/search'
    + '?name=' + encodeURIComponent(query)
    + '&count=5&language=ru&format=json';

  return fetch(url).then(function (response) {
    if (!response.ok) {
      throw new Error('request failed');
    }
    return response.json();
  }).then(function (data) {
    if (!data.results) {
      return [];
    }
    return data.results;
  });
}

function fetchForecast(latitude, longitude) {
  const url = 'https://api.open-meteo.com/v1/forecast'
    + '?latitude=' + latitude
    + '&longitude=' + longitude
    + '&current=temperature_2m,weather_code,wind_speed_10m'
    + '&daily=weather_code,temperature_2m_max,temperature_2m_min'
    + '&forecast_days=3&timezone=auto&wind_speed_unit=ms';

  return fetch(url).then(function (response) {
    if (!response.ok) {
      throw new Error('request failed');
    }
    return response.json();
  });
}
