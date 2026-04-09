export function createUIManager({
  root,
  homeScreen,
  tourScreen,
  places,
  onPlaceSelect,
  onEnterViewer,
  onNext,
  onPrevious,
  onBackHome,
}) {
  const featuredPlace = places[0];

  homeScreen.innerHTML = `
    <header class="site-header">
      <div class="header-inner">
        <div class="header-brand">
          <span class="brand-icon">◈</span>
          <span>City Explorer</span>
        </div>
        <div class="header-meta">
          <span>Yerevan · Armenia</span>
          <span class="header-sep">·</span>
          <span data-site-count></span>
        </div>
      </div>
    </header>

    <section class="city-hero">
      <div class="section-container">
        <div class="hero-layout">
          <div class="hero-copy">
            <div class="eyebrow">Immersive Tour Collection</div>
            <h1 class="city-name">City Explorer</h1>
            <p class="city-tagline">
              A guided 360° collection spanning Yerevan landmarks and MIT-WPU campus views, designed
              to make orientation, place discovery, and immersive browsing feel immediate.
            </p>
            <div class="hero-actions">
              <button class="button button-primary" type="button" data-enter-featured-view>
                Enter Featured Panorama
              </button>
              <button class="button button-ghost" type="button" data-scroll-places>
                Browse Tour Stops
              </button>
            </div>
            <div class="hero-story-strip">
              <div class="hero-story-card">
                <span>Mode</span>
                <strong>Desktop + WebXR</strong>
              </div>
              <div class="hero-story-card">
                <span>Navigation</span>
                <strong>Hotspots + Arrow Flow</strong>
              </div>
              <div class="hero-story-card">
                <span>Focus</span>
                <strong>Landmarks + Campus Spaces</strong>
              </div>
            </div>
          </div>

          <aside class="hero-feature-card">
            <div class="hero-feature-media">
              <img
                src="${featuredPlace.previewImage || featuredPlace.image}"
                alt="${featuredPlace.name}"
                loading="eager"
              />
              <div class="hero-feature-badge">Featured Stop</div>
            </div>
            <div class="hero-feature-body">
              <div class="hero-feature-kicker">Start Here</div>
              <h2 class="hero-feature-title">${featuredPlace.name}</h2>
              <p class="hero-feature-text">${featuredPlace.description}</p>
              <div class="hero-feature-meta">
                <span>${featuredPlace.info.location}</span>
                <span>${featuredPlace.info.duration}</span>
              </div>
            </div>
          </aside>
        </div>

        <div class="city-facts-grid">
          <div class="city-fact">
            <span>Collections</span>
            <strong>Yerevan + MIT-WPU</strong>
          </div>
          <div class="city-fact">
            <span>Format</span>
            <strong>360° immersive tour</strong>
          </div>
          <div class="city-fact">
            <span>Tour Stops</span>
            <strong>${places.length} immersive scenes</strong>
          </div>
          <div class="city-fact">
            <span>Best Flow</span>
            <strong>Follow hotspot markers</strong>
          </div>
        </div>
      </div>
    </section>

    <section class="places-section" data-places-section>
      <div class="section-container">
        <div class="section-header-row">
          <div class="section-title-block">
            <h2 class="section-title">Places to Explore</h2>
            <p class="section-subtitle">Select a location to inspect it in detail, then open the guided 360° view.</p>
          </div>
          <div class="place-nav-controls">
            <button class="nav-arrow-btn" type="button" data-previous-place aria-label="Previous place">←</button>
            <span class="place-counter" data-place-counter>1 / ${places.length}</span>
            <button class="nav-arrow-btn" type="button" data-next-place aria-label="Next place">→</button>
          </div>
        </div>
        <div class="cards-grid" data-cards-grid></div>
      </div>
    </section>

    <section class="detail-section" data-detail-section>
      <div class="section-container">
        <div class="detail-inner">
          <div class="detail-left">
            <div class="detail-eyebrow">Selected Location</div>
            <div class="detail-number" data-detail-number>01</div>
            <h2 class="detail-title" data-place-title></h2>
            <p class="detail-description" data-place-description></p>

            <div class="detail-quick-band">
              <div class="detail-band-item">
                <span>Area</span>
                <strong data-place-location></strong>
              </div>
              <div class="detail-band-item">
                <span>Type</span>
                <strong data-place-category></strong>
              </div>
              <div class="detail-band-item">
                <span>Visit Time</span>
                <strong data-place-duration></strong>
              </div>
              <div class="detail-band-item">
                <span>Best Time</span>
                <strong data-place-best-time></strong>
              </div>
            </div>

            <div class="detail-story-grid">
              <div class="highlight-block">
                <div class="meta-label">Highlights</div>
                <div class="highlight-list" data-place-highlights></div>
              </div>
              <div class="route-panel">
                <div class="meta-label">Viewer Flow</div>
                <p class="route-panel-copy">
                  Open the viewer with the main landmark centered, then use glowing navigation markers
                  or the arrow controls to move across the route.
                </p>
                <div class="route-panel-stats">
                  <span class="route-stat">
                    <strong data-place-hotspot-count>0</strong>
                    <span>linked stops</span>
                  </span>
                  <span class="route-stat">
                    <strong data-place-progress>01 / ${places.length}</strong>
                    <span>tour position</span>
                  </span>
                </div>
              </div>
            </div>

            <div class="detail-actions">
              <button class="button button-primary" type="button" data-enter-360>
                Explore 360° View
              </button>
            </div>
            <p class="detail-note">
              The viewer opens already framed on the main monument. Inside the 360 scene, use the glowing markers to continue the route.
            </p>
          </div>

          <div class="detail-right">
            <div class="detail-preview">
              <img
                class="detail-preview-img"
                data-detail-preview-img
                src=""
                alt=""
                loading="lazy"
              />
              <div class="detail-preview-overlay">
                <span class="detail-preview-badge">Immersive Panorama</span>
                <div class="detail-preview-card">
                  <span class="detail-preview-kicker">Current Stop</span>
                  <strong data-preview-title></strong>
                  <span data-preview-location></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <footer class="site-footer">
      <span>City Explorer</span>
      <span class="footer-sep">·</span>
      <span>360° Immersive Tour</span>
      <span class="footer-sep">·</span>
      <span>Yerevan + MIT-WPU</span>
    </footer>
  `;

  const viewerUI = document.createElement('div');
  viewerUI.className = 'viewer-ui';
  viewerUI.innerHTML = `
    <div class="viewer-top-bar">
      <button class="viewer-back-btn" type="button" data-back-home>← Back to City</button>
      <div class="viewer-place-label">
        <span class="viewer-place-kicker">360° View</span>
        <span class="viewer-place-name" data-viewer-place-name></span>
      </div>
      <div class="viewer-vr-slot">
        <div data-vr-button></div>
        <span class="viewer-vr-msg" data-vr-message></span>
      </div>
    </div>

    <div class="viewer-compass" aria-hidden="true">
      <div class="viewer-compass-rose" data-viewer-compass-rose>
        <span class="viewer-compass-mark viewer-compass-mark-n">N</span>
        <span class="viewer-compass-mark viewer-compass-mark-e">E</span>
        <span class="viewer-compass-mark viewer-compass-mark-s">S</span>
        <span class="viewer-compass-mark viewer-compass-mark-w">W</span>
      </div>
      <div class="viewer-compass-needle"></div>
      <div class="viewer-compass-heading" data-viewer-compass-heading>0° N</div>
    </div>

    <div class="viewer-status-cluster">
      <div class="loading-pill is-hidden" data-loading-pill>
        <span class="loading-dot"></span>
        <span data-loading-pill-text>Loading</span>
      </div>
      <div class="viewer-status-card">
        <span class="viewer-status-label">Tour Progress</span>
        <strong data-viewer-progress>01 / ${places.length}</strong>
      </div>
      <div class="viewer-status-card">
        <span class="viewer-status-label">Linked Stops</span>
        <strong data-viewer-hotspots>0</strong>
      </div>
      <div class="viewer-status-card viewer-status-card-compact">
        <span class="viewer-status-label">Guide</span>
        <strong>Look for the glowing route markers</strong>
      </div>
    </div>

    <aside class="viewer-info-panel">
      <div class="viewer-info-top">
        <div class="viewer-info-head">
          <span class="viewer-info-kicker">Current Place</span>
          <strong class="viewer-info-title" data-viewer-info-title></strong>
        </div>
        <button class="viewer-panel-toggle" type="button" data-viewer-panel-toggle aria-expanded="true">
          Collapse
        </button>
      </div>
      <div class="viewer-info-content" data-viewer-info-content>
        <p class="viewer-info-description" data-viewer-info-description></p>
        <div class="viewer-info-grid">
          <div class="viewer-info-tile">
            <span>Area</span>
            <strong data-viewer-info-location></strong>
          </div>
          <div class="viewer-info-tile">
            <span>Type</span>
            <strong data-viewer-info-category></strong>
          </div>
          <div class="viewer-info-tile">
            <span>Visit Time</span>
            <strong data-viewer-info-duration></strong>
          </div>
          <div class="viewer-info-tile">
            <span>Best Time</span>
            <strong data-viewer-info-best-time></strong>
          </div>
        </div>
        <div class="viewer-info-highlights">
          <span class="viewer-info-kicker">Highlights</span>
          <div class="viewer-info-highlight-list" data-viewer-info-highlights></div>
        </div>
      </div>
    </aside>

    <div class="viewer-bottom-bar">
      <button class="viewer-arrow-btn" type="button" data-previous-place aria-label="Previous location">←</button>
      <button class="viewer-arrow-btn" type="button" data-next-place aria-label="Next location">→</button>
    </div>
  `;
  tourScreen.appendChild(viewerUI);

  const siteCountNode = homeScreen.querySelector('[data-site-count]');
  const placeCounter = homeScreen.querySelector('[data-place-counter]');
  const cardsGrid = homeScreen.querySelector('[data-cards-grid]');
  const detailNumber = homeScreen.querySelector('[data-detail-number]');
  const titleNode = homeScreen.querySelector('[data-place-title]');
  const descNode = homeScreen.querySelector('[data-place-description]');
  const locationNode = homeScreen.querySelector('[data-place-location]');
  const categoryNode = homeScreen.querySelector('[data-place-category]');
  const durationNode = homeScreen.querySelector('[data-place-duration]');
  const bestTimeNode = homeScreen.querySelector('[data-place-best-time]');
  const highlightsNode = homeScreen.querySelector('[data-place-highlights]');
  const detailPreviewImg = homeScreen.querySelector('[data-detail-preview-img]');
  const enter360Btn = homeScreen.querySelector('[data-enter-360]');
  const scrollPlacesBtn = homeScreen.querySelector('[data-scroll-places]');
  const enterFeaturedViewBtn = homeScreen.querySelector('[data-enter-featured-view]');
  const placesSection = homeScreen.querySelector('[data-places-section]');
  const placeHotspotCountNode = homeScreen.querySelector('[data-place-hotspot-count]');
  const placeProgressNode = homeScreen.querySelector('[data-place-progress]');
  const previewTitleNode = homeScreen.querySelector('[data-preview-title]');
  const previewLocationNode = homeScreen.querySelector('[data-preview-location]');

  const loadingPill = viewerUI.querySelector('[data-loading-pill]');
  const loadingPillText = viewerUI.querySelector('[data-loading-pill-text]');
  const vrMessage = viewerUI.querySelector('[data-vr-message]');
  const vrButtonMount = viewerUI.querySelector('[data-vr-button]');
  const viewerPlaceName = viewerUI.querySelector('[data-viewer-place-name]');
  const viewerProgressNode = viewerUI.querySelector('[data-viewer-progress]');
  const viewerHotspotsNode = viewerUI.querySelector('[data-viewer-hotspots]');
  const viewerCompassRose = viewerUI.querySelector('[data-viewer-compass-rose]');
  const viewerCompassHeading = viewerUI.querySelector('[data-viewer-compass-heading]');
  const viewerInfoTitle = viewerUI.querySelector('[data-viewer-info-title]');
  const viewerInfoDescription = viewerUI.querySelector('[data-viewer-info-description]');
  const viewerInfoLocation = viewerUI.querySelector('[data-viewer-info-location]');
  const viewerInfoCategory = viewerUI.querySelector('[data-viewer-info-category]');
  const viewerInfoDuration = viewerUI.querySelector('[data-viewer-info-duration]');
  const viewerInfoBestTime = viewerUI.querySelector('[data-viewer-info-best-time]');
  const viewerInfoHighlights = viewerUI.querySelector('[data-viewer-info-highlights]');
  const viewerPanelToggle = viewerUI.querySelector('[data-viewer-panel-toggle]');
  const viewerInfoPanel = viewerUI.querySelector('.viewer-info-panel');
  const viewerInfoContent = viewerUI.querySelector('[data-viewer-info-content]');

  let activeViewerPlaceId = featuredPlace.id;
  let isViewerInfoCollapsed = false;

  homeScreen.querySelector('[data-previous-place]').addEventListener('click', onPrevious);
  homeScreen.querySelector('[data-next-place]').addEventListener('click', onNext);
  viewerUI.querySelector('[data-previous-place]').addEventListener('click', onPrevious);
  viewerUI.querySelector('[data-next-place]').addEventListener('click', onNext);
  viewerUI.querySelector('[data-back-home]').addEventListener('click', onBackHome);
  enter360Btn.addEventListener('click', () => onEnterViewer(activeViewerPlaceId));
  enterFeaturedViewBtn.addEventListener('click', () => onEnterViewer(activeViewerPlaceId));
  scrollPlacesBtn.addEventListener('click', () => {
    placesSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  viewerPanelToggle.addEventListener('click', () => {
    isViewerInfoCollapsed = !isViewerInfoCollapsed;
    viewerInfoPanel.classList.toggle('is-collapsed', isViewerInfoCollapsed);
    viewerInfoContent.classList.toggle('is-hidden', isViewerInfoCollapsed);
    viewerPanelToggle.textContent = isViewerInfoCollapsed ? 'Expand' : 'Collapse';
    viewerPanelToggle.setAttribute('aria-expanded', String(!isViewerInfoCollapsed));
  });

  return {
    renderHome() {
      siteCountNode.textContent = `${places.length} locations`;
    },

    updateCards(nextPlaces, activeId) {
      const activeIndex = nextPlaces.findIndex((place) => place.id === activeId);
      placeCounter.textContent = `${activeIndex + 1} / ${nextPlaces.length}`;

      cardsGrid.innerHTML = '';
      nextPlaces.forEach((place, index) => {
        const isActive = place.id === activeId;
        const card = document.createElement('article');
        card.className = `place-card${isActive ? ' is-active' : ''}`;
        card.setAttribute('data-place-id', place.id);
        card.innerHTML = `
          <div class="card-image">
            <img
              src="${place.previewImage || place.image}"
              alt="${place.name}"
              loading="lazy"
            />
            <div class="card-num">${String(index + 1).padStart(2, '0')}</div>
            <div class="card-image-gradient"></div>
            <div class="card-chip-row">
              <span class="card-chip">${place.info.category}</span>
              <span class="card-chip">${place.hotspots.length} links</span>
            </div>
          </div>
          <div class="card-body">
            <h3 class="card-title">${place.name}</h3>
            <p class="card-desc">${place.info.location}</p>
            <div class="card-footer">
              <span class="card-category">${place.info.duration}</span>
              ${isActive ? '<span class="card-active-marker">Selected</span>' : '<span class="card-cta">View Details</span>'}
            </div>
          </div>
        `;
        card.addEventListener('click', () => {
          onPlaceSelect(place.id);
          const detail = homeScreen.querySelector('[data-detail-section]');
          detail?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        cardsGrid.appendChild(card);
      });
    },

    updatePlaceDetails(place, index) {
      detailNumber.textContent = String(index + 1).padStart(2, '0');
      titleNode.textContent = place.name;
      descNode.textContent = place.description;
      locationNode.textContent = place.info.location;
      categoryNode.textContent = place.info.category;
      durationNode.textContent = place.info.duration;
      bestTimeNode.textContent = place.info.bestTime;
      detailPreviewImg.src = place.previewImage || place.image;
      detailPreviewImg.alt = place.name;
      previewTitleNode.textContent = place.name;
      previewLocationNode.textContent = place.info.location;

      viewerPlaceName.textContent = place.name;
      viewerProgressNode.textContent = `${String(index + 1).padStart(2, '0')} / ${places.length}`;
      viewerHotspotsNode.textContent = String(place.hotspots.length);
      viewerInfoTitle.textContent = place.name;
      viewerInfoDescription.textContent = place.description;
      viewerInfoLocation.textContent = place.info.location;
      viewerInfoCategory.textContent = place.info.category;
      viewerInfoDuration.textContent = place.info.duration;
      viewerInfoBestTime.textContent = place.info.bestTime;
      placeHotspotCountNode.textContent = String(place.hotspots.length);
      placeProgressNode.textContent = `${String(index + 1).padStart(2, '0')} / ${places.length}`;
      activeViewerPlaceId = place.id;

      highlightsNode.innerHTML = '';
      place.info.highlights.forEach((highlight) => {
        const chip = document.createElement('span');
        chip.className = 'highlight-chip';
        chip.textContent = highlight;
        highlightsNode.appendChild(chip);
      });

      viewerInfoHighlights.innerHTML = '';
      place.info.highlights.forEach((highlight) => {
        const chip = document.createElement('span');
        chip.className = 'viewer-info-highlight-chip';
        chip.textContent = highlight;
        viewerInfoHighlights.appendChild(chip);
      });
    },

    updateSidebar(nextPlaces, activeId) {
      this.updateCards(nextPlaces, activeId);
    },

    setLoading(isLoading) {
      loadingPill.classList.toggle('is-hidden', !isLoading);
      loadingPillText.textContent = isLoading ? 'Loading panorama' : 'Loading';
    },

    setVrSupportMessage(message) {
      vrMessage.textContent = message;
    },

    updateCompass(headingDegrees) {
      const normalizedHeading = ((headingDegrees % 360) + 360) % 360;
      const cardinalIndex = Math.round(normalizedHeading / 90) % 4;
      const cardinal = ['N', 'E', 'S', 'W'][cardinalIndex];

      viewerCompassRose.style.transform = `rotate(${-normalizedHeading}deg)`;
      viewerCompassHeading.textContent = `${Math.round(normalizedHeading)}° ${cardinal}`;
    },

    getVrButtonMount() {
      return vrButtonMount;
    },
  };
}
