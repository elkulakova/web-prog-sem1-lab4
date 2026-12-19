function loadPlaces() {
  try {
    const raw = localStorage.getItem('weather-places');
    if (!raw) {
      return null;
    }
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') {
      return null;
    }
    return data;
  } catch (error) {
    return null;
  }
}

function savePlaces(places) {
  try {
    localStorage.setItem('weather-places', JSON.stringify(places));
    return true;
  } catch (error) {
    return false;
  }
}
