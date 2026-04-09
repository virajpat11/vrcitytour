import * as THREE from 'three';

export function createRenderer(mountNode) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(mountNode.clientWidth || window.innerWidth, mountNode.clientHeight || window.innerHeight);
  renderer.xr.enabled = true;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.className = 'tour-canvas';
  mountNode.appendChild(renderer.domElement);

  return {
    domElement: renderer.domElement,
    xr: renderer.xr,
    render: renderer.render.bind(renderer),
    setAnimationLoop: renderer.setAnimationLoop.bind(renderer),
    resize() {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(mountNode.clientWidth || window.innerWidth, mountNode.clientHeight || window.innerHeight);
    },
    dispose() {
      renderer.dispose();
      mountNode.removeChild(renderer.domElement);
    },
    get raw() {
      return renderer;
    },
  };
}
