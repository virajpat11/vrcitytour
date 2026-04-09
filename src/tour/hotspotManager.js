import * as THREE from 'three';

const HOTSPOT_RADIUS = 38;

function createHotspotSprite(label) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  canvas.width = 360;
  canvas.height = 240;

  context.clearRect(0, 0, canvas.width, canvas.height);

  const centerX = 180;
  const centerY = 88;
  const clippedLabel = label.length > 22 ? `${label.slice(0, 20)}...` : label;

  const halo = context.createRadialGradient(centerX, centerY, 18, centerX, centerY, 72);
  halo.addColorStop(0, 'rgba(255, 186, 73, 0.24)');
  halo.addColorStop(1, 'rgba(255, 186, 73, 0)');
  context.fillStyle = halo;
  context.beginPath();
  context.arc(centerX, centerY, 72, 0, Math.PI * 2);
  context.fill();

  context.beginPath();
  context.arc(centerX, centerY, 44, 0, Math.PI * 2);
  context.fillStyle = 'rgba(8, 24, 36, 0.96)';
  context.fill();
  context.lineWidth = 10;
  context.strokeStyle = 'rgba(77, 209, 176, 0.92)';
  context.stroke();

  context.beginPath();
  context.arc(centerX, centerY, 18, 0, Math.PI * 2);
  context.fillStyle = '#ffba49';
  context.fill();

  context.beginPath();
  context.moveTo(centerX, 154);
  context.lineTo(152, 108);
  context.lineTo(208, 108);
  context.closePath();
  context.fillStyle = 'rgba(77, 209, 176, 0.95)';
  context.fill();

  context.fillStyle = 'rgba(8, 24, 36, 0.9)';
  context.strokeStyle = 'rgba(199, 231, 255, 0.18)';
  context.lineWidth = 4;
  context.beginPath();
  context.roundRect(40, 168, 280, 48, 22);
  context.fill();
  context.stroke();

  context.fillStyle = '#eff8ff';
  context.font = '700 20px Segoe UI';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(clippedLabel, centerX, 192);

  context.beginPath();
  context.arc(centerX, centerY, 56, 0, Math.PI * 2);
  context.strokeStyle = 'rgba(77, 209, 176, 0.22)';
  context.lineWidth = 4;
  context.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });

  const sprite = new THREE.Sprite(material);
  sprite.scale.set(6.1, 4.05, 1);

  return sprite;
}

function sphericalToVector3(yawDegrees, pitchDegrees, radius) {
  const yaw = THREE.MathUtils.degToRad(yawDegrees);
  const pitch = THREE.MathUtils.degToRad(pitchDegrees);

  return new THREE.Vector3(
    radius * Math.cos(pitch) * Math.sin(yaw),
    radius * Math.sin(pitch),
    radius * Math.cos(pitch) * Math.cos(yaw),
  );
}

export function createHotspotManager({ scene, camera, domElement, onSelect }) {
  const group = new THREE.Group();
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  scene.add(group);

  function clear() {
    for (const child of [...group.children]) {
      child.material.map.dispose();
      child.material.dispose();
      group.remove(child);
    }
  }

  function setHotspots(hotspots) {
    clear();

    hotspots.forEach((hotspot) => {
      const sprite = createHotspotSprite(hotspot.label);
      sprite.position.copy(sphericalToVector3(hotspot.yaw, hotspot.pitch, HOTSPOT_RADIUS));
      sprite.userData = hotspot;
      group.add(sprite);
    });
  }

  function onClick(event) {
    const bounds = domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const intersections = raycaster.intersectObjects(group.children);

    if (intersections.length > 0) {
      onSelect(intersections[0].object.userData);
    }
  }

  domElement.addEventListener('click', onClick);

  return {
    setHotspots,
    update() {
      const time = performance.now() * 0.0012;
      group.children.forEach((child, index) => {
        const scaleBoost = 1 + Math.sin(time + index * 0.8) * 0.08;
        child.scale.set(6.1 * scaleBoost, 4.05 * scaleBoost, 1);
        child.material.opacity = 0.9 + Math.sin(time * 1.4 + index) * 0.09;
      });
    },
    destroy() {
      domElement.removeEventListener('click', onClick);
      clear();
      scene.remove(group);
    },
  };
}
