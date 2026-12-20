function loadPlaces() {
  try {
    const raw = localStorage.getItem(PLACES_STORAGE_KEY);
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
    localStorage.setItem(PLACES_STORAGE_KEY, JSON.stringify(places));
    return true;
  } catch (error) {
    return false;
  }
}
