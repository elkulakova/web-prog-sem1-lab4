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

  const app = createElement('div', {
    className: 'app',
    children: [header],
  });

  document.body.append(app);
}
