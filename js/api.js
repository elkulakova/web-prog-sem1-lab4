function fetchCities(query) {
  const url = CITY_SEARCH_URL
    + '?name=' + encodeURIComponent(query)
    + '&count=10&language=ru&format=json';

  return fetch(url).then(function (response) {
    if (!response.ok) {
      throw new Error('request failed');
    }
    return response.json();
  }).then(function (data) {
    if (!data.results) {
      return [];
    }
    return data.results.filter(function (city) {
      return CITY_FEATURE_CODES.has(city.feature_code)
        && Number.isFinite(city.latitude) && Number.isFinite(city.longitude);
    }).slice(0, 5);
  });
}

function fetchForecast(latitude, longitude) {
  const url = FORECAST_URL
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
