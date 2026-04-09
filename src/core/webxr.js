import { VRButton } from 'three/examples/jsm/webxr/VRButton.js';

export function setupWebXR({ renderer, mountNode, onUnsupported, onSessionChange }) {
  const vrButtonWrap = document.createElement('div');
  vrButtonWrap.className = 'vr-button';
  mountNode.appendChild(vrButtonWrap);

  function renderUnavailableButton(label) {
    vrButtonWrap.innerHTML = `<button type="button" disabled aria-disabled="true">${label}</button>`;
  }

  if (!('xr' in navigator)) {
    renderUnavailableButton('VR Unavailable');
    onUnsupported('WebXR is unavailable in this browser. Desktop tour mode remains fully supported.');
    return {
      destroy() {
        mountNode.removeChild(vrButtonWrap);
      },
    };
  }

  renderUnavailableButton('Checking VR...');

  const button = VRButton.createButton(renderer.raw, {
    optionalFeatures: ['local-floor', 'bounded-floor'],
  });
  vrButtonWrap.innerHTML = '';
  vrButtonWrap.appendChild(button);

  renderer.xr.addEventListener('sessionstart', () => onSessionChange?.(true));
  renderer.xr.addEventListener('sessionend', () => onSessionChange?.(false));

  navigator.xr.isSessionSupported('immersive-vr').then((supported) => {
    if (!supported) {
      renderUnavailableButton('VR Unsupported');
      onUnsupported('A headset was not detected for immersive VR. You can still explore in desktop mode.');
    }
  }).catch(() => {
    renderUnavailableButton('VR Unavailable');
    onUnsupported('WebXR support could not be verified. Desktop tour mode remains available.');
  });

  return {
    destroy() {
      mountNode.removeChild(vrButtonWrap);
    },
  };
}
