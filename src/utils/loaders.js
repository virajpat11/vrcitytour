import * as THREE from 'three';

const textureLoader = new THREE.TextureLoader();

export function loadTexture(path) {
  return new Promise((resolve, reject) => {
    textureLoader.load(path, resolve, undefined, reject);
  });
}
