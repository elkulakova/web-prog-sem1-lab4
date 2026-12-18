const cities = [
  { name: 'Москва', latitude: 55.7558, longitude: 37.6173 },
  { name: 'Санкт-Петербург', latitude: 59.9343, longitude: 30.3351 },
  { name: 'Казань', latitude: 55.7963, longitude: 49.1088 },
  { name: 'Новосибирск', latitude: 55.0084, longitude: 82.9357 },
  { name: 'Екатеринбург', latitude: 56.8389, longitude: 60.6057 },
  { name: 'Нижний Новгород', latitude: 56.2965, longitude: 43.9361 },
  { name: 'Самара', latitude: 53.1959, longitude: 50.1002 },
  { name: 'Краснодар', latitude: 45.0355, longitude: 38.9753 },
  { name: 'Сочи', latitude: 43.6028, longitude: 39.7342 },
  { name: 'Владивосток', latitude: 43.1155, longitude: 131.8855 },
];

function weatherText(code) {
  if (code === 0) {
    return 'Ясно';
  }
  if (code <= 3) {
    return 'Облачно';
  }
  if (code <= 48) {
    return 'Туман';
  }
  if (code <= 57) {
    return 'Морось';
  }
  if (code <= 67) {
    return 'Дождь';
  }
  if (code <= 77) {
    return 'Снег';
  }
  if (code <= 82) {
    return 'Ливень';
  }
  if (code <= 86) {
    return 'Снег';
  }
  return 'Гроза';
}
