import * as THREE from 'three';

const MIN_PITCH = THREE.MathUtils.degToRad(-85);
const MAX_PITCH = THREE.MathUtils.degToRad(85);
const YAW_SPEED = 0.0032;
const PITCH_SPEED = 0.0024;
const KEY_STEP = THREE.MathUtils.degToRad(3);
const GYRO_SMOOTHING = 0.12;

export function createPanoramaCamera(domElement, debugElement) {
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1100);
  camera.position.set(0, 0, 0);
  camera.rotation.order = 'YXZ';
  domElement.style.cursor = 'grab';
  domElement.style.userSelect = 'none';
  domElement.style.webkitUserSelect = 'none';
  domElement.style.touchAction = 'none';

  let yaw = 0;
  let pitch = 0;
  let xrPresenting = false;
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;
  let useDeviceOrientation = false;
  let orientationPermissionRequested = false;
  let orientationPermissionGranted = false;
  let gyroReady = false;
  let gyroYaw = 0;
  let gyroPitch = 0;
  let gyroYawOffset = null;
  const isMobileViewport = window.matchMedia('(max-width: 768px)').matches;
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

  function setDebugText() {
    if (!debugElement) {
      return;
    }

    const mode = useDeviceOrientation ? 'gyro' : isDragging ? 'drag' : 'idle';
    debugElement.textContent = `${mode} yaw:${yaw.toFixed(2)} pitch:${pitch.toFixed(2)}`;
  }

  function logDebug(message, data = {}) {
    console.log('[panorama-controls]', message, {
      yaw: Number(yaw.toFixed(3)),
      pitch: Number(pitch.toFixed(3)),
      dragging: isDragging,
      ...data,
    });
  }

  function beginDrag(x, y) {
    if (xrPresenting || useDeviceOrientation) {
      return;
    }

    isDragging = true;
    lastX = x;
    lastY = y;
    domElement.style.cursor = 'grabbing';
    setDebugText();
    logDebug('drag-start', { x, y });
  }

  function moveDrag(x, y) {
    if (!isDragging || xrPresenting || useDeviceOrientation) {
      return;
    }

    const deltaX = x - lastX;
    const deltaY = y - lastY;
    lastX = x;
    lastY = y;

    yaw -= deltaX * YAW_SPEED;
    pitch -= deltaY * PITCH_SPEED;
    pitch = THREE.MathUtils.clamp(pitch, MIN_PITCH, MAX_PITCH);
    setDebugText();
    logDebug('drag-move', { deltaX, deltaY, x, y });
  }

  function endDrag() {
    if (!isDragging) {
      return;
    }

    isDragging = false;
    domElement.style.cursor = 'grab';
    setDebugText();
    logDebug('drag-end');
  }

  function onPointerDown(event) {
    if (event.button !== 0) {
      return;
    }

    event.preventDefault();
    beginDrag(event.clientX, event.clientY);
  }

  function onPointerMove(event) {
    moveDrag(event.clientX, event.clientY);
  }

  function onPointerUp() {
    endDrag();
  }

  function onKeyDown(event) {
    if (xrPresenting || useDeviceOrientation) {
      return;
    }

    let handled = true;

    if (event.key === 'ArrowLeft') {
      yaw += KEY_STEP;
    } else if (event.key === 'ArrowRight') {
      yaw -= KEY_STEP;
    } else if (event.key === 'ArrowUp') {
      pitch = THREE.MathUtils.clamp(pitch + KEY_STEP, MIN_PITCH, MAX_PITCH);
    } else if (event.key === 'ArrowDown') {
      pitch = THREE.MathUtils.clamp(pitch - KEY_STEP, MIN_PITCH, MAX_PITCH);
    } else {
      handled = false;
    }

    if (handled) {
      event.preventDefault();
      setDebugText();
      logDebug('keyboard-look', { key: event.key });
    }
  }

  function onTouchStart(event) {
    if (event.touches.length !== 1) {
      return;
    }

    const touch = event.touches[0];
    beginDrag(touch.clientX, touch.clientY);
  }

  function onTouchMove(event) {
    if (event.touches.length !== 1) {
      return;
    }

    event.preventDefault();
    const touch = event.touches[0];
    moveDrag(touch.clientX, touch.clientY);
  }

  function onTouchEnd() {
    endDrag();
  }

  function onWheel(event) {
    const nextFov = THREE.MathUtils.clamp(camera.fov + event.deltaY * 0.02, 45, 85);
    camera.fov = nextFov;
    camera.updateProjectionMatrix();
  }

  function setOrientationEnabled(enabled) {
    useDeviceOrientation = enabled;
    if (enabled) {
      endDrag();
    }
    setDebugText();
  }

  function onDeviceOrientation(event) {
    if (!useDeviceOrientation || xrPresenting) {
      return;
    }

    let nextYawDegrees = null;

    if (Number.isFinite(event.webkitCompassHeading)) {
      nextYawDegrees = event.webkitCompassHeading;
    } else if (Number.isFinite(event.alpha)) {
      nextYawDegrees = 360 - event.alpha;
    }

    if (!Number.isFinite(nextYawDegrees) || !Number.isFinite(event.beta)) {
      return;
    }

    if (gyroYawOffset === null) {
      gyroYawOffset = nextYawDegrees + THREE.MathUtils.radToDeg(yaw);
    }

    gyroReady = true;
    gyroYaw = THREE.MathUtils.degToRad(-(nextYawDegrees - gyroYawOffset));
    gyroPitch = THREE.MathUtils.clamp(THREE.MathUtils.degToRad(event.beta - 90), MIN_PITCH, MAX_PITCH);
  }

  async function requestOrientationPermission() {
    if (orientationPermissionRequested || orientationPermissionGranted || !isTouchDevice || xrPresenting) {
      return;
    }

    if (
      typeof window.DeviceOrientationEvent === 'undefined' ||
      typeof window.DeviceOrientationEvent.requestPermission !== 'function'
    ) {
      orientationPermissionGranted = true;
      setOrientationEnabled(true);
      return;
    }

    orientationPermissionRequested = true;

    try {
      const permission = await window.DeviceOrientationEvent.requestPermission();
      orientationPermissionGranted = permission === 'granted';
      if (orientationPermissionGranted) {
        setOrientationEnabled(true);
      }
    } catch (error) {
      console.warn('[panorama-controls] device orientation permission denied', error);
    }
  }

  function onTouchIntent() {
    if (!isMobileViewport || !isTouchDevice) {
      return;
    }

    if (!orientationPermissionGranted) {
      void requestOrientationPermission();
      return;
    }

    if (!useDeviceOrientation) {
      setOrientationEnabled(true);
    }
  }

  function applyView(nextView = {}) {
    if (Number.isFinite(nextView.yaw)) {
      yaw = THREE.MathUtils.degToRad(nextView.yaw);
    }

    if (Number.isFinite(nextView.pitch)) {
      pitch = THREE.MathUtils.clamp(THREE.MathUtils.degToRad(nextView.pitch), MIN_PITCH, MAX_PITCH);
    }

    if (Number.isFinite(nextView.fov)) {
      camera.fov = THREE.MathUtils.clamp(nextView.fov, 45, 85);
      camera.updateProjectionMatrix();
    }

    setDebugText();
  }

  domElement.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('keydown', onKeyDown);
  domElement.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: false });
  window.addEventListener('touchend', onTouchEnd);
  window.addEventListener('touchcancel', onTouchEnd);
  domElement.addEventListener('wheel', onWheel, { passive: true });
  domElement.addEventListener('touchstart', onTouchIntent, { passive: true });
  window.addEventListener('deviceorientation', onDeviceOrientation);

  setDebugText();

  if (isMobileViewport && isTouchDevice && typeof window.DeviceOrientationEvent !== 'undefined') {
    if (typeof window.DeviceOrientationEvent.requestPermission !== 'function') {
      orientationPermissionGranted = true;
      setOrientationEnabled(true);
    }
  }

  return {
    camera,
    resize(width, height) {
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    },
    update() {
      if (xrPresenting) {
        return;
      }

      if (useDeviceOrientation && gyroReady) {
        yaw = THREE.MathUtils.lerp(yaw, gyroYaw, GYRO_SMOOTHING);
        pitch = THREE.MathUtils.lerp(pitch, gyroPitch, GYRO_SMOOTHING);
      }

      camera.rotation.y = yaw;
      camera.rotation.x = pitch;
      setDebugText();
    },
    setView(nextView) {
      if (xrPresenting) {
        return;
      }

      applyView(nextView);
      gyroYawOffset = null;
      gyroReady = false;
      camera.rotation.y = yaw;
      camera.rotation.x = pitch;
    },
    setXRPresenting(isPresenting) {
      xrPresenting = isPresenting;
      if (isPresenting) {
        endDrag();
      }
    },
    getHeadingDegrees() {
      const sourceYaw = xrPresenting ? camera.rotation.y : yaw;
      return THREE.MathUtils.euclideanModulo(THREE.MathUtils.radToDeg(-sourceYaw), 360);
    },
    destroy() {
      domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      domElement.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      domElement.removeEventListener('wheel', onWheel);
      domElement.removeEventListener('touchstart', onTouchIntent);
      window.removeEventListener('deviceorientation', onDeviceOrientation);
    },
  };
}
