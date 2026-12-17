renderApp();

const cityForm = document.querySelector('.city-form');
const cityInput = document.getElementById('city-input');
const citySuggestions = document.getElementById('city-suggestions');
const cityError = document.getElementById('city-error');
const locations = document.getElementById('locations');

function clearSuggestions() {
  citySuggestions.replaceChildren();
}

function selectLocation(button) {
  const buttons = locations.querySelectorAll('.location');
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove('location--active');
  }
  button.classList.add('location--active');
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
    if (cities[i].toLowerCase() === query) {
      return cities[i];
    }
  }
  return '';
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
    if (city.toLowerCase().indexOf(query) === -1) {
      continue;
    }

    const option = createElement('button', {
      className: 'city-form__option',
      text: city,
      attrs: { type: 'button' },
    });
    option.addEventListener('click', function () {
      cityInput.value = city;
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

  const name = findCity(typed);
  if (!name) {
    cityError.textContent = 'Город не найден';
    return;
  }

  if (hasLocation(name)) {
    cityError.textContent = 'Этот город уже добавлен';
    return;
  }

  const button = createElement('button', {
    className: 'location',
    text: name,
    attrs: { type: 'button' },
  });
  bindLocation(button);
  locations.append(button);
  selectLocation(button);
  cityInput.value = '';
  cityError.textContent = '';
});
