const CITY_SEARCH_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const PLACES_STORAGE_KEY = 'weather-places';
const CURRENT_LOCATION_LABEL = 'Текущее местоположение';

// Коды GeoNames для населённых пунктов, административных центров и столиц.
const CITY_FEATURE_CODES = new Set([
  'PPL', 'PPLA', 'PPLA2', 'PPLA3', 'PPLA4', 'PPLA5', 'PPLC', 'PPLCD', 'PPLG',
]);

const MONTHS = [
  'января',
  'февраля',
  'марта',
  'апреля',
  'мая',
  'июня',
  'июля',
  'августа',
  'сентября',
  'октября',
  'ноября',
  'декабря',
];

const WEATHER_DESCRIPTIONS = [
  { maxCode: 0, text: 'Ясно' },
  { maxCode: 3, text: 'Облачно' },
  { maxCode: 48, text: 'Туман' },
  { maxCode: 57, text: 'Морось' },
  { maxCode: 67, text: 'Дождь' },
  { maxCode: 77, text: 'Снег' },
  { maxCode: 82, text: 'Ливень' },
  { maxCode: 86, text: 'Снег' },
  { maxCode: 99, text: 'Гроза' },
];
