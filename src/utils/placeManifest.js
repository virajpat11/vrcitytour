import { fallbackPlaces } from '../tour/fallbackPlaces.js';

function normalizePlace(place, index) {
  if (!place || typeof place !== 'object') {
    return null;
  }

  const id = typeof place.id === 'string' && place.id.trim() ? place.id.trim() : `place-${index + 1}`;
  const name = typeof place.name === 'string' && place.name.trim() ? place.name.trim() : `Place ${index + 1}`;
  const description =
    typeof place.description === 'string' && place.description.trim()
      ? place.description.trim()
      : 'No description provided for this panorama yet.';
  const image = typeof place.image === 'string' && place.image.trim() ? place.image.trim() : '';

  if (!image) {
    return null;
  }

  const previewImage =
    typeof place.previewImage === 'string' && place.previewImage.trim()
      ? place.previewImage.trim()
      : image;

  const rawInfo = place.info && typeof place.info === 'object' ? place.info : {};
  const highlights = Array.isArray(rawInfo.highlights)
    ? rawInfo.highlights.filter((item) => typeof item === 'string' && item.trim())
    : [];
  const rawView = place.view && typeof place.view === 'object' ? place.view : {};
  const hotspots = Array.isArray(place.hotspots)
    ? place.hotspots
        .filter(
          (hotspot) =>
            hotspot &&
            typeof hotspot.targetPlaceId === 'string' &&
            Number.isFinite(hotspot.yaw) &&
            Number.isFinite(hotspot.pitch) &&
            typeof hotspot.label === 'string',
        )
        .map((hotspot) => ({
          targetPlaceId: hotspot.targetPlaceId,
          yaw: hotspot.yaw,
          pitch: hotspot.pitch,
          label: hotspot.label,
        }))
    : [];

  return {
    id,
    name,
    description,
    image,
    previewImage,
    info: {
      location: typeof rawInfo.location === 'string' ? rawInfo.location : 'Not specified',
      category: typeof rawInfo.category === 'string' ? rawInfo.category : 'Site',
      duration: typeof rawInfo.duration === 'string' ? rawInfo.duration : 'Flexible',
      bestTime: typeof rawInfo.bestTime === 'string' ? rawInfo.bestTime : 'Any time',
      highlights,
    },
    view: {
      yaw: Number.isFinite(rawView.yaw) ? rawView.yaw : 0,
      pitch: Number.isFinite(rawView.pitch) ? rawView.pitch : 0,
      fov: Number.isFinite(rawView.fov) ? rawView.fov : 72,
    },
    hotspots,
  };
}

function validatePlaces(places) {
  if (!Array.isArray(places)) {
    return null;
  }

  const normalized = places.map(normalizePlace).filter(Boolean);
  return normalized.length > 0 ? normalized : null;
}

export async function loadPlacesManifest() {
  try {
    const response = await fetch('/data/sites.json', { cache: 'no-store' });

    if (!response.ok) {
      throw new Error(`Manifest request failed with status ${response.status}`);
    }

    const manifest = await response.json();
    const places = validatePlaces(manifest.places);

    if (!places) {
      throw new Error('Manifest does not contain any valid places');
    }

    return places;
  } catch (error) {
    console.warn('[tour-manifest] Falling back to bundled places.', error);
    return fallbackPlaces;
  }
}
