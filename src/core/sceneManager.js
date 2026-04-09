import * as THREE from 'three';

export function createSceneManager() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#02070d');

  const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
  scene.add(ambientLight);

  return { scene };
}
