renderApp();

const cityForm = document.querySelector('.city-form');
const cityInput = document.getElementById('city-input');
const citySuggestions = document.getElementById('city-suggestions');
const cityError = document.getElementById('city-error');
const locations = document.getElementById('locations');

function clearSuggestions() {
  citySuggestions.replaceChildren();
}

let currentPlace = null;
let activePlace = null;
let requestNumber = 0;

function selectLocation(button) {
  const buttons = locations.querySelectorAll('.location');
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove('location--active');
  }
  button.classList.add('location--active');

  if (button.textContent === 'Текущее местоположение') {
    if (currentPlace) {
      loadWeather(currentPlace);
    } else {
      loadCurrentPlace();
    }
    return;
  }

  const city = findCity(button.textContent);
  if (!city) {
    return;
  }

  loadWeather({
    name: city.name,
    latitude: city.latitude,
    longitude: city.longitude,
  });
}

function bindLocation(button) {
  button.addEventListener('click', function () {
    selectLocation(button);
  });
}

const initialButtons = locations.querySelectorAll('.location');
for (let i = 0; i < initialButtons.length; i++) {
  bindLocation(initialButtons[i]);
}

function findCity(name) {
  const query = name.trim().toLowerCase();
  for (let i = 0; i < cities.length; i++) {
    if (cities[i].name.toLowerCase() === query) {
      return cities[i];
    }
  }
  return null;
}

function hasLocation(name) {
  const buttons = locations.querySelectorAll('.location');
  for (let i = 0; i < buttons.length; i++) {
    if (buttons[i].textContent === name) {
      return true;
    }
  }
  return false;
}

function showSuggestions() {
  clearSuggestions();
  const query = cityInput.value.trim().toLowerCase();
  if (!query) {
    return;
  }

  let shown = 0;
  for (let i = 0; i < cities.length; i++) {
    const city = cities[i];
    if (city.name.toLowerCase().indexOf(query) === -1) {
      continue;
    }

    const option = createElement('button', {
      className: 'city-form__option',
      text: city.name,
      attrs: { type: 'button' },
    });
    option.addEventListener('click', function () {
      cityInput.value = city.name;
      cityError.textContent = '';
      clearSuggestions();
    });

    const item = createElement('li', {
      children: [option],
    });
    citySuggestions.append(item);

    shown += 1;
    if (shown === 5) {
      break;
    }
  }
}

cityInput.addEventListener('input', function () {
  cityError.textContent = '';
  showSuggestions();
});

cityForm.addEventListener('submit', function (event) {
  event.preventDefault();
  clearSuggestions();

  const typed = cityInput.value.trim();
  if (!typed) {
    cityError.textContent = 'Введите город';
    return;
  }

  const city = findCity(typed);
  if (!city) {
    cityError.textContent = 'Город не найден';
    return;
  }

  if (hasLocation(city.name)) {
    cityError.textContent = 'Этот город уже добавлен';
    return;
  }

  const button = createElement('button', {
    className: 'location',
    text: city.name,
    attrs: { type: 'button' },
  });
  bindLocation(button);
  locations.append(button);
  selectLocation(button);
  cityInput.value = '';
  cityError.textContent = '';
});

function formatTemp(value) {
  return Math.round(value) + '°';
}

function parseDate(value) {
  const parts = value.split('-');
  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

function sameDay(first, second) {
  return first.getFullYear() === second.getFullYear()
    && first.getMonth() === second.getMonth()
    && first.getDate() === second.getDate();
}

function showLoading() {
  const status = document.getElementById('weather-status');
  status.classList.remove('status--error');
  status.textContent = 'Загрузка прогноза…';
  document.getElementById('refresh-btn').disabled = true;
}

function showError(text) {
  const status = document.getElementById('weather-status');
  status.classList.add('status--error');
  status.textContent = text;
  document.getElementById('refresh-btn').disabled = false;
}

function showForecast(placeName, data) {
  const status = document.getElementById('weather-status');
  status.classList.remove('status--error');
  status.textContent = '';
  document.getElementById('refresh-btn').disabled = false;

  document.getElementById('current-place').textContent = placeName;
  document.getElementById('current-temp').textContent = formatTemp(data.current.temperature_2m);
  document.getElementById('current-summary').textContent = weatherText(data.current.weather_code)
    + ', ветер ' + Math.round(data.current.wind_speed_10m) + ' м/с';

  const cards = document.querySelectorAll('.day');
  const today = new Date();
  for (let i = 0; i < cards.length; i++) {
    const date = parseDate(data.daily.time[i]);
    const title = cards[i].querySelector('.day__title');
    let label = formatDay(date);
    if (sameDay(date, today)) {
      label = 'Сегодня, ' + label;
      title.classList.add('day__title--today');
    } else {
      title.classList.remove('day__title--today');
    }
    title.textContent = label;
    cards[i].querySelector('.day__temp').textContent = 'от ' + formatTemp(data.daily.temperature_2m_min[i])
      + ' до ' + formatTemp(data.daily.temperature_2m_max[i]);
    cards[i].querySelector('.day__summary').textContent = weatherText(data.daily.weather_code[i]);
  }
}

function loadWeather(place) {
  requestNumber += 1;
  const requestId = requestNumber;
  activePlace = place;
  showLoading();

  fetchForecast(place.latitude, place.longitude)
    .then(function (data) {
      if (requestId !== requestNumber) {
        return;
      }
      showForecast(place.name, data);
    })
    .catch(function () {
      if (requestId !== requestNumber) {
        return;
      }
      showError('Не удалось загрузить прогноз');
    });
}

function loadCurrentPlace() {
  if (!navigator.geolocation) {
    showError('Геолокация недоступна. Добавьте город.');
    return;
  }

  showLoading();
  navigator.geolocation.getCurrentPosition(function (position) {
    currentPlace = {
      name: 'Текущее местоположение',
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
    };
    const active = locations.querySelector('.location--active');
    if (!active || active.textContent === 'Текущее местоположение') {
      loadWeather(currentPlace);
    }
  }, function () {
    const active = locations.querySelector('.location--active');
    if (!active || active.textContent === 'Текущее местоположение') {
      showError('Доступ к геолокации запрещён. Добавьте город.');
    }
  });
}

document.getElementById('refresh-btn').addEventListener('click', function () {
  if (activePlace) {
    loadWeather(activePlace);
    return;
  }
  loadCurrentPlace();
});

loadCurrentPlace();
