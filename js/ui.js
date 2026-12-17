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
    children: [label, place, temp, summary],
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

  const main = createElement('main', {
    children: [renderCurrentWeather()],
  });

  const app = createElement('div', {
    className: 'app',
    children: [header, main],
  });

  document.body.append(app);
}
