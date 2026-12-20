function createElement(tag, { className, text, attrs = {}, dataset = {}, children = [] } = {}) {
  const el = document.createElement(tag);

  if (className) {
    el.className = className;
  }

  if (text !== undefined) {
    el.textContent = text;
  }

  Object.entries(attrs).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });

  Object.entries(dataset).forEach(([key, value]) => {
    el.dataset[key] = value;
  });

  children.forEach((child) => {
    if (child) el.append(child);
  });

  return el;
}

function renderCurrentWeather() {
  const status = createElement('p', {
    className: 'status',
    attrs: { id: 'weather-status' },
  });

  const label = createElement('p', {
    className: 'current__label',
    text: 'Сейчас',
  });

  const place = createElement('p', {
    className: 'current__place',
    text: '—',
    attrs: { id: 'current-place' },
  });

  const temp = createElement('p', {
    className: 'current__temp',
    text: '—',
    attrs: { id: 'current-temp' },
  });

  const summary = createElement('p', {
    className: 'current__summary',
    text: '—',
    attrs: { id: 'current-summary' },
  });

  return createElement('section', {
    className: 'current',
    attrs: { 'aria-label': 'Текущая погода' },
    children: [status, label, place, temp, summary],
  });
}

function weatherText(code) {
  if (!Number.isInteger(code) || code < 0) {
    return '—';
  }
  const match = WEATHER_DESCRIPTIONS.find((item) => code <= item.maxCode);
  return match ? match.text : '—';
}

function formatDay(date) {
  return date.getDate() + ' ' + MONTHS[date.getMonth()];
}

function renderDayCard(title, isToday) {
  let titleClass = 'day__title';
  if (isToday) {
    titleClass = 'day__title day__title--today';
  }

  const heading = createElement('h2', {
    className: titleClass,
    text: title,
  });

  const temp = createElement('p', {
    className: 'day__temp',
    text: '—',
  });

  const summary = createElement('p', {
    className: 'day__summary',
    text: '—',
  });

  return createElement('article', {
    className: 'day',
    children: [heading, temp, summary],
  });
}

function renderForecast() {
  const today = new Date();
  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  const afterTomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2);

  return createElement('section', {
    className: 'forecast',
    attrs: { 'aria-label': 'Прогноз на три дня' },
    children: [
      renderDayCard('Сегодня, ' + formatDay(today), true),
      renderDayCard(formatDay(tomorrow), false),
      renderDayCard(formatDay(afterTomorrow), false),
    ],
  });
}

function renderLocations() {
  const currentButton = createElement('button', {
    className: 'location location--active',
    text: CURRENT_LOCATION_LABEL,
    attrs: { type: 'button', id: 'current-location' },
  });

  return createElement('nav', {
    className: 'locations',
    attrs: { id: 'locations', 'aria-label': 'Локации' },
    children: [currentButton],
  });
}

function renderCityForm() {
  const title = createElement('h2', {
    className: 'city-form__title',
    text: 'Добавить город',
  });

  const label = createElement('label', {
    className: 'city-form__label',
    text: 'Город',
    attrs: { for: 'city-input' },
  });

  const input = createElement('input', {
    className: 'city-form__input',
    attrs: {
      id: 'city-input',
      type: 'text',
      name: 'city',
      placeholder: 'Начните вводить название',
      autocomplete: 'off',
    },
  });

  const suggestions = createElement('ul', {
    className: 'city-form__suggestions',
    attrs: { id: 'city-suggestions' },
  });

  const error = createElement('p', {
    className: 'city-form__error',
    attrs: { id: 'city-error' },
  });

  const button = createElement('button', {
    className: 'city-form__button',
    text: 'Добавить',
    attrs: { type: 'submit' },
  });

  return createElement('form', {
    className: 'city-form',
    children: [title, label, input, suggestions, error, button],
  });
}

function renderApp() {
  const title = createElement('h1', {
    className: 'header__title',
    text: 'Прогноз погоды',
  });

  const refreshBtn = createElement('button', {
    className: 'refresh-btn',
    text: 'Обновить',
    attrs: { type: 'button', id: 'refresh-btn' },
  });

  const header = createElement('header', {
    className: 'header',
    children: [title, refreshBtn],
  });

  const storageStatus = createElement('p', {
    className: 'status status--error',
    attrs: { id: 'storage-status', role: 'status' },
  });

  const main = createElement('main', {
    children: [renderLocations(), storageStatus, renderCurrentWeather(), renderForecast(), renderCityForm()],
  });

  const app = createElement('div', {
    className: 'app',
    children: [header, main],
  });

  document.body.append(app);
}
