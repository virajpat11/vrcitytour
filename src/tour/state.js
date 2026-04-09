export function createTourState(initialPlaces) {
  const listeners = new Set();
  const state = {
    places: initialPlaces,
    placeIndex: 0,
    currentPlace: initialPlaces[0],
  };

  function emit() {
    const snapshot = {
      places: [...state.places],
      placeIndex: state.placeIndex,
      currentPlace: state.currentPlace,
    };

    listeners.forEach((listener) => listener(snapshot));
  }

  return {
    subscribe(listener) {
      listeners.add(listener);
      listener({
        places: [...state.places],
        placeIndex: state.placeIndex,
        currentPlace: state.currentPlace,
      });
      return () => listeners.delete(listener);
    },
    getPlaces() {
      return [...state.places];
    },
    getCurrentPlace() {
      return state.currentPlace;
    },
    getPlaceById(placeId) {
      return state.places.find((place) => place.id === placeId);
    },
    setCurrentPlace(placeId) {
      const nextIndex = state.places.findIndex((place) => place.id === placeId);

      if (nextIndex < 0) {
        return;
      }

      state.placeIndex = nextIndex;
      state.currentPlace = state.places[nextIndex];
      emit();
    },
  };
}
