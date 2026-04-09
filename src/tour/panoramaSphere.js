import * as THREE from 'three';

export function createPanoramaSphere() {
  const geometry = new THREE.SphereGeometry(500, 64, 48);
  geometry.scale(-1, 1, 1);

  const material = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 1,
  });

  const mesh = new THREE.Mesh(geometry, material);
  let currentTexture = null;

  return {
    mesh,
    setTexture(texture) {
      if (currentTexture) {
        currentTexture.dispose();
      }

      texture.colorSpace = THREE.SRGBColorSpace;
      texture.needsUpdate = true;
      currentTexture = texture;
      material.map = texture;
      material.needsUpdate = true;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      currentTexture?.dispose();
    },
  };
}
