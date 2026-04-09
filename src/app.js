import { createRenderer } from './core/renderer.js';
import { createSceneManager } from './core/sceneManager.js';
import { createPanoramaCamera } from './core/camera.js';
import { setupWebXR } from './core/webxr.js';
import { createPanoramaSphere } from './tour/panoramaSphere.js';
import { createHotspotManager } from './tour/hotspotManager.js';
import { createUIManager } from './tour/uiManager.js';
import { createTourState } from './tour/state.js';
import { loadTexture } from './utils/loaders.js';
import { loadPlacesManifest } from './utils/placeManifest.js';

export class App {
  constructor(root) {
    this.root = root;
    this.placeIndex = 0;
    this.places = [];
    this.isViewerOpen = false;
  }

  async init() {
    this.root.innerHTML = `
      <div class="app-shell">
        <div class="home-screen" data-home-screen></div>
        <div class="tour-screen is-hidden" data-tour-screen>
          <div class="scene-frame" data-scene-frame></div>
          <div class="focus-guide" aria-hidden="true">
            <div class="focus-guide-ring"></div>
            <div class="focus-guide-label">Framed View</div>
          </div>
          <div class="debug-badge" data-debug-badge></div>
          <div class="transition-overlay is-hidden" data-transition-overlay>
            <div class="transition-spinner"></div>
            <p data-loading-text>Loading panorama...</p>
          </div>
        </div>
      </div>
    `;

    this.homeScreen = this.root.querySelector('[data-home-screen]');
    this.tourScreen = this.root.querySelector('[data-tour-screen]');
    this.sceneFrame = this.root.querySelector('[data-scene-frame]');
    this.debugBadge = this.root.querySelector('[data-debug-badge]');
    this.transitionOverlay = this.root.querySelector('[data-transition-overlay]');
    this.loadingText = this.root.querySelector('[data-loading-text]');

    this.places = await loadPlacesManifest();
    this.state = createTourState(this.places);
    this.renderer = createRenderer(this.sceneFrame);
    this.sceneManager = createSceneManager();
    this.camera = createPanoramaCamera(this.sceneFrame, this.debugBadge);
    this.panoramaSphere = createPanoramaSphere();
    this.hotspotManager = createHotspotManager({
      scene: this.sceneManager.scene,
      camera: this.camera.camera,
      domElement: this.renderer.domElement,
      onSelect: (hotspot) => this.navigateToPlace(hotspot.targetPlaceId),
    });
    this.ui = createUIManager({
      root: this.root,
      homeScreen: this.homeScreen,
      tourScreen: this.tourScreen,
      places: this.places,
      onPlaceSelect: (placeId) => this.selectPlace(placeId),
      onEnterViewer: (placeId) => this.enterViewer(placeId),
      onNext: () => this.stepPlace(1),
      onPrevious: () => this.stepPlace(-1),
      onBackHome: () => this.exitViewer(),
    });

    this.sceneManager.scene.add(this.panoramaSphere.mesh);
    this.sceneManager.scene.add(this.camera.camera);

    this.unsubscribe = this.state.subscribe((snapshot) => {
      this.placeIndex = snapshot.placeIndex;
      this.ui.updatePlaceDetails(snapshot.currentPlace, snapshot.placeIndex);
      this.ui.updateCards(snapshot.places, snapshot.currentPlace.id);
    });

    this.xr = setupWebXR({
      renderer: this.renderer,
      mountNode: this.ui.getVrButtonMount(),
      onUnsupported: (message) => this.ui.setVrSupportMessage(message),
      onSessionChange: (isPresenting) => this.camera.setXRPresenting(isPresenting),
    });

    this.renderer.setAnimationLoop(() => this.renderFrame());
    window.addEventListener('resize', this.handleResize);

    this.ui.renderHome();
    this.state.setCurrentPlace(this.places[0].id);
  }

  handleResize = () => {
    this.renderer.resize();
    this.camera.resize(this.sceneFrame.clientWidth, this.sceneFrame.clientHeight);
  };

  // Select a place on the home page (updates cards + detail, does NOT open viewer)
  selectPlace(placeId) {
    this.state.setCurrentPlace(placeId);
  }

  // Open the 360 viewer for a specific place
  async enterViewer(placeId) {
    this.isViewerOpen = true;
    document.body.classList.add('is-viewer-mode');
    this.homeScreen.classList.add('is-hidden');
    this.tourScreen.classList.remove('is-hidden');
    this.handleResize();
    await this.loadPlace(placeId, { withTransition: false });
  }

  // Return to the website home
  exitViewer() {
    this.isViewerOpen = false;
    document.body.classList.remove('is-viewer-mode');
    this.tourScreen.classList.add('is-hidden');
    this.homeScreen.classList.remove('is-hidden');
  }

  // Navigate within the viewer (from hotspot click)
  async navigateToPlace(placeId) {
    const current = this.state.getCurrentPlace();
    if (current?.id === placeId) return;
    await this.loadPlace(placeId, { withTransition: true });
  }

  // Step prev/next: loads panorama in viewer mode, just selects on home page
  async stepPlace(direction) {
    const nextIndex = (this.placeIndex + direction + this.places.length) % this.places.length;
    const nextId = this.places[nextIndex].id;
    if (this.isViewerOpen) {
      await this.loadPlace(nextId, { withTransition: true });
    } else {
      this.state.setCurrentPlace(nextId);
    }
  }

  async loadPlace(placeId, { withTransition }) {
    const targetPlace = this.state.getPlaceById(placeId);
    if (!targetPlace) return;

    this.showLoading(withTransition, `Loading ${targetPlace.name}...`);

    try {
      const texture = await loadTexture(targetPlace.image);
      this.panoramaSphere.setTexture(texture);
      this.camera.setView(targetPlace.view);
      this.hotspotManager.setHotspots(targetPlace.hotspots);
      this.state.setCurrentPlace(placeId);
    } catch (error) {
      this.ui.setVrSupportMessage(`Unable to load panorama: ${targetPlace.name}`);
      console.error(error);
    } finally {
      this.hideLoading();
    }
  }

  showLoading(withTransition, message) {
    this.loadingText.textContent = message;
    this.ui.setLoading(true);

    if (withTransition) {
      this.transitionOverlay.classList.remove('is-hidden');
      requestAnimationFrame(() => {
        this.transitionOverlay.classList.add('is-visible');
      });
      return;
    }

    this.transitionOverlay.classList.remove('is-hidden');
    this.transitionOverlay.classList.add('is-visible');
  }

  hideLoading() {
    this.ui.setLoading(false);
    this.transitionOverlay.classList.remove('is-visible');
    window.setTimeout(() => {
      this.transitionOverlay.classList.add('is-hidden');
    }, 240);
  }

  renderFrame() {
    this.camera.update();
    this.hotspotManager.update();
    this.ui.updateCompass(this.camera.getHeadingDegrees());
    this.renderer.render(this.sceneManager.scene, this.camera.camera);
  }

  destroy() {
    window.removeEventListener('resize', this.handleResize);
    this.unsubscribe?.();
    this.hotspotManager.destroy();
    this.camera.destroy();
    this.panoramaSphere.dispose();
    this.xr.destroy();
    this.renderer.dispose();
  }
}
