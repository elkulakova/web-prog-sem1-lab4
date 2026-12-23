renderApp();

const cityForm = document.querySelector('.city-form');
const cityInput = document.getElementById('city-input');
const citySuggestions = document.getElementById('city-suggestions');
const cityError = document.getElementById('city-error');
const locations = document.getElementById('locations');
const currentButton = document.getElementById('current-location');

function clearSuggestions() {
  citySuggestions.replaceChildren();
}

let currentPlace = null;
let activePlace = null;
let selectedCity = null;
let requestNumber = 0;
let searchNumber = 0;
let searchTimer = null;

function selectLocation(button) {
  const buttons = locations.querySelectorAll('.location');
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove('location--active');
  }
  button.classList.add('location--active');
  remember();

  if (button === currentButton) {
    loadCurrentPlace();
    return;
  }

  const latitude = Number(button.dataset.latitude);
  const longitude = Number(button.dataset.longitude);
  if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
    return;
  }

  loadWeather({
    name: button.dataset.name,
    latitude: latitude,
    longitude: longitude,
  });
}

function cityKey(city) {
  return city.latitude + ',' + city.longitude;
}

function remember() {
  const savedCities = [];
  const buttons = locations.querySelectorAll('.location');
  let activeCityKey = null;

  for (let i = 0; i < buttons.length; i++) {
    const button = buttons[i];
    if (button === currentButton) {
      continue;
    }
    const latitude = Number(button.dataset.latitude);
    const longitude = Number(button.dataset.longitude);
    if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
      continue;
    }
    if (button.classList.contains('location--active')) {
      activeCityKey = cityKey(button.dataset);
    }
    savedCities.push({
      name: button.dataset.name,
      latitude: latitude,
      longitude: longitude,
    });
  }

  const saved = savePlaces({
    current: currentPlace ? {
      latitude: currentPlace.latitude,
      longitude: currentPlace.longitude,
    } : null,
    cities: savedCities,
    activeCityKey: activeCityKey,
  });
  document.getElementById('storage-status').textContent = saved
    ? ''
    : 'Не удалось сохранить локации. После перезагрузки изменения могут пропасть.';
}

function addLocationButton(city) {
  const label = city.label || city.name;
  const button = createElement('button', {
    className: 'location',
    text: label,
    attrs: { type: 'button' },
    dataset: {
      name: label,
      latitude: city.latitude,
      longitude: city.longitude,
    },
  });
  bindLocation(button);

  const removeButton = createElement('button', {
    className: 'location-remove',
    text: '×',
    attrs: {
      type: 'button',
      'aria-label': 'Удалить ' + label,
    },
  });

  const item = createElement('div', {
    className: 'location-item',
    children: [button, removeButton],
  });

  removeButton.addEventListener('click', function () {
    const wasActive = button.classList.contains('location--active');
    item.remove();
    if (wasActive) {
      selectLocation(currentButton);
      return;
    }
    remember();
  });

  locations.append(item);
  return button;
}

function bindLocation(button) {
  button.addEventListener('click', function () {
    selectLocation(button);
  });
}

bindLocation(currentButton);

function cityLabel(city) {
  if (city.admin1 && city.admin1 !== city.name) {
    return city.name + ', ' + city.admin1;
  }
  if (city.country) {
    return city.name + ', ' + city.country;
  }
  return city.name;
}

function hasLocation(city) {
  const buttons = locations.querySelectorAll('.location');
  const latitude = String(city.latitude);
  const longitude = String(city.longitude);
  for (let i = 0; i < buttons.length; i++) {
    if (buttons[i].dataset.latitude === latitude && buttons[i].dataset.longitude === longitude) {
      return true;
    }
  }
  return false;
}

function showSuggestions() {
  const query = cityInput.value.trim();
  if (query.length < 2) {
    return;
  }

  const searchId = searchNumber;

  fetchCities(query).then(function (results) {
    if (searchId !== searchNumber || cityInput.value.trim() !== query) {
      return;
    }
    cityError.textContent = '';
    if (!results.length) {
      cityError.textContent = 'Город не найден';
      return;
    }

    for (let i = 0; i < results.length; i++) {
      const city = results[i];
      const label = cityLabel(city);
      const option = createElement('button', {
        className: 'city-form__option',
        text: label,
        attrs: { type: 'button' },
      });
      option.addEventListener('click', function () {
        selectedCity = {
          label: label,
          latitude: city.latitude,
          longitude: city.longitude,
        };
        cityInput.value = label;
        cityError.textContent = '';
        clearSuggestions();
      });
      citySuggestions.append(createElement('li', {
        children: [option],
      }));
    }
  }).catch(function () {
    if (searchId !== searchNumber) {
      return;
    }
    cityError.textContent = 'Не удалось загрузить список городов';
  });
}

cityInput.addEventListener('input', function () {
  searchNumber += 1;
  selectedCity = null;
  cityError.textContent = '';
  clearSuggestions();
  clearTimeout(searchTimer);
  searchTimer = setTimeout(showSuggestions, 300);
});

cityForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const typed = cityInput.value.trim();
  if (!typed) {
    cityError.textContent = 'Введите город';
    return;
  }

  if (!selectedCity || selectedCity.label !== typed) {
    cityError.textContent = 'Выберите город из списка';
    return;
  }

  if (hasLocation(selectedCity)) {
    cityError.textContent = 'Этот город уже добавлен';
    return;
  }

  const button = addLocationButton(selectedCity);
  selectLocation(button);
  selectedCity = null;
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

function showLoading(message = 'Загрузка прогноза…') {
  const status = document.getElementById('weather-status');
  status.classList.remove('status--error');
  status.textContent = message;
  document.getElementById('refresh-btn').disabled = true;
}

function showError(text) {
  const status = document.getElementById('weather-status');
  status.classList.add('status--error');
  status.textContent = text;
  document.getElementById('refresh-btn').disabled = false;
}

function showForecast(data) {
  const status = document.getElementById('weather-status');
  status.classList.remove('status--error');
  status.textContent = '';
  document.getElementById('refresh-btn').disabled = false;

  document.getElementById('current-temp').textContent = formatTemp(data.current.temperature_2m);
  document.getElementById('current-summary').textContent = weatherText(data.current.weather_code)
    + ', ветер ' + Math.round(data.current.wind_speed_10m) + ' м/с';

  const cards = document.querySelectorAll('.day');
  for (let i = 0; i < cards.length; i++) {
    const date = parseDate(data.daily.time[i]);
    const title = cards[i].querySelector('.day__title');
    title.textContent = (i === 0 ? 'Сегодня, ' : '') + formatDay(date);
    cards[i].querySelector('.day__temp').textContent = 'от ' + formatTemp(data.daily.temperature_2m_min[i])
      + ' до ' + formatTemp(data.daily.temperature_2m_max[i]);
    cards[i].querySelector('.day__summary').textContent = weatherText(data.daily.weather_code[i]);
  }
}

function loadWeather(place) {
  requestNumber += 1;
  const requestId = requestNumber;
  activePlace = place;
  clearForecast(place.name);
  showLoading();

  fetchForecast(place.latitude, place.longitude)
    .then(function (data) {
      if (requestId !== requestNumber) {
        return;
      }
      showForecast(data);
    })
    .catch(function () {
      if (requestId !== requestNumber) {
        return;
      }
      showError('Не удалось загрузить прогноз');
    });
}

function clearForecast(placeName = '—') {
  document.getElementById('current-place').textContent = placeName;
  document.getElementById('current-temp').textContent = '—';
  document.getElementById('current-summary').textContent = '—';
  document.querySelector('.forecast').replaceWith(renderForecast());
}

function loadCurrentPlace() {
  requestNumber += 1;
  const requestId = requestNumber;
  activePlace = null;
  clearForecast(CURRENT_LOCATION_LABEL);

  if (!navigator.geolocation) {
    showError('Геолокация недоступна. Добавьте город.');
    return;
  }

  showLoading('Определяем местоположение…');
  navigator.geolocation.getCurrentPosition(function (position) {
    if (requestId !== requestNumber) {
      return;
    }
    currentPlace = {
      name: CURRENT_LOCATION_LABEL,
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
    };
    remember();
    loadWeather(currentPlace);
  }, function (error) {
    if (requestId !== requestNumber) {
      return;
    }
    if (error.code === error.PERMISSION_DENIED) {
      currentPlace = null;
      remember();
      showError('Доступ к геолокации запрещён. Добавьте город.');
    } else if (currentPlace) {
      loadWeather({ ...currentPlace, name: 'Последнее известное местоположение' });
    } else {
      showError('Не удалось определить местоположение. Попробуйте ещё раз или добавьте город.');
    }
  }, { timeout: 10000, maximumAge: 0 });
}

document.getElementById('refresh-btn').addEventListener('click', function () {
  if (currentButton.classList.contains('location--active')) {
    loadCurrentPlace();
  } else {
    loadWeather(activePlace);
  }
});

function restorePlaces(saved) {
  if (saved.current && typeof saved.current.latitude === 'number' && typeof saved.current.longitude === 'number') {
    currentPlace = {
      name: CURRENT_LOCATION_LABEL,
      latitude: saved.current.latitude,
      longitude: saved.current.longitude,
    };
  }

  let activeButton = currentButton;
  const savedCities = saved.cities || [];
  for (let i = 0; i < savedCities.length; i++) {
    const city = savedCities[i];
    if (!city || !city.name || typeof city.latitude !== 'number' || typeof city.longitude !== 'number' || hasLocation(city)) {
      continue;
    }
    const button = addLocationButton(city);
    // В старых сохранениях активный город записан по названию.
    if (cityKey(city) === saved.activeCityKey || city.name === saved.active) {
      activeButton = button;
    }
  }

  selectLocation(activeButton);
}

function start() {
  const saved = loadPlaces();
  const hasCities = saved && saved.cities && saved.cities.length;
  if (saved && (saved.current || hasCities)) {
    restorePlaces(saved);
    return;
  }
  loadCurrentPlace();
}

start();
