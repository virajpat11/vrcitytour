# AR/VR City Tour

Browser-based 360 panorama tour built with Vite, Three.js, and WebXR. The project currently includes the original Yerevan sample locations plus two MIT-WPU campus panoramas.

## Features

- 360 panorama viewer using an inverted Three.js sphere
- Desktop drag navigation with mouse / touch
- Mobile gyroscope-based camera movement on supported devices
- Live compass overlay that updates as the camera rotates
- Clickable hotspot navigation between places
- Previous / next arrow navigation inside the viewer
- Home page cards and detail panels for each location
- WebXR VR entry through Three.js `VRButton`
- Manifest-driven content from `public/data/sites.json`
- Fallback bundled data if the manifest fails to load

## Current Locations

- Republic Square
- National Gallery
- Tsitsernakaberd
- MIT-WPU Vyas Building
- MIT-WPU Parking Area

## Tech Stack

- Vite
- Three.js
- WebXR
- Plain JavaScript
- CSS

## Project Structure

```text
public/
  assets/panoramas/
  data/sites.json
src/
  app.js
  main.js
  styles.css
  core/
    camera.js
    renderer.js
    sceneManager.js
    webxr.js
  tour/
    fallbackPlaces.js
    hotspotManager.js
    panoramaSphere.js
    state.js
    uiManager.js
  utils/
    loaders.js
    placeManifest.js
index.html
package.json
```

## Local Development

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Add Or Edit Places

All location data lives in:

```text
public/data/sites.json
```

Each place object supports:

- `id`
- `name`
- `description`
- `image`
- `previewImage`
- `info.location`
- `info.category`
- `info.duration`
- `info.bestTime`
- `info.highlights`
- `view.yaw`
- `view.pitch`
- `view.fov`
- `hotspots`

Example:

```json
{
  "id": "campus-building",
  "name": "Campus Building",
  "description": "Front entrance and exterior context.",
  "image": "/assets/panoramas/campus-building.jpg",
  "previewImage": "/assets/panoramas/campus-building.jpg",
  "info": {
    "location": "Campus Road",
    "category": "Academic Building",
    "duration": "5 minutes",
    "bestTime": "Morning",
    "highlights": ["Entrance", "Facade", "Walkway"]
  },
  "view": {
    "yaw": 0,
    "pitch": -4,
    "fov": 68
  },
  "hotspots": [
    {
      "targetPlaceId": "campus-parking",
      "yaw": 110,
      "pitch": -4,
      "label": "Parking"
    }
  ]
}
```

Panorama images should be true equirectangular images, ideally close to a 2:1 ratio such as `4096x2048` or `8192x4096`.

Put new panorama files in:

```text
public/assets/panoramas/
```

## Mobile Gyroscope Notes

- On supported mobile devices, the viewer can follow phone movement using device orientation.
- On iPhone / iPad, Safari may require a user interaction before motion permission is granted.
- Gyroscope access usually requires HTTPS in production. Vercel provides HTTPS automatically.
- If a device or browser does not expose orientation data, the viewer still works with touch drag.

## VR Notes

VR support is checked in the browser using:

- `navigator.xr`
- `navigator.xr.isSessionSupported('immersive-vr')`

If immersive VR is not available, the app falls back to normal desktop / mobile viewing.

## Deploy To Vercel

### Option 1: Deploy from GitHub

1. Push this project to a GitHub repository.
2. Go to Vercel and choose `Add New Project`.
3. Import the GitHub repository.
4. Use the default Vite settings.

Recommended Vercel settings:

- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

Then click `Deploy`.

### Option 2: Deploy with Vercel CLI

Install the CLI:

```bash
npm i -g vercel
```

Deploy:

```bash
vercel
```

For production deployment:

```bash
vercel --prod
```

## GitHub Push

Typical first-time setup:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

## Verification

Current local verification completed:

- `npm run build` passes

## Known Notes

- Vite currently reports a chunk-size warning for the production bundle. The build still succeeds.
- Device orientation behavior can vary slightly by browser and operating system.
# VR-Citytour
