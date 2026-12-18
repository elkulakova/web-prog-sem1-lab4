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
