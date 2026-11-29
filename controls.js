/**
 * Solar System With Agy - Camera & Interaction Controller
 * Manages view presets (Side View, Top View, Front View, Reset),
 * smooth camera transitions (tweening/lerp), object focusing (Zoom In),
 * and zoom-out threshold detection for auto-collapsing the telemetry side panel.
 */

class CameraController {
  constructor(solarSystem, onTargetSelected, onTargetCleared) {
    this.sys = solarSystem;
    this.camera = solarSystem.camera;
    this.controls = solarSystem.controls;
    this.onTargetSelected = onTargetSelected;
    this.onTargetCleared = onTargetCleared;

    this.currentTargetId = null;
    this.isTransitioning = false;
    this.transitionProgress = 0;
    this.transitionDuration = 1.2; // seconds

    this.startCamPos = new THREE.Vector3();
    this.targetCamPos = new THREE.Vector3();
    this.startControlsTarget = new THREE.Vector3();
    this.targetControlsTarget = new THREE.Vector3();

    this.offsetVector = new THREE.Vector3();

    // Zoom-out detection threshold
    this.lastDistanceToTarget = 0;
    this.zoomOutDistanceThreshold = 55;

    this.setupManualZoomListener();
  }

  setupManualZoomListener() {
    this.controls.addEventListener('change', () => {
      if (this.currentTargetId && !this.isTransitioning) {
        const body = this.sys.bodies[this.currentTargetId];
        if (body) {
          const bodyPos = body.getWorldPosition();
          const dist = this.camera.position.distanceTo(bodyPos);

          // If user scrolls far away from the focused planet, collapse the side panel
          const maxDist = this.getZoomThresholdForBody(this.currentTargetId);
          if (dist > maxDist) {
            this.clearTarget(false); // smoothly clear without forcing instant jump
          }
        }
      }
    });
  }

  getZoomThresholdForBody(id) {
    if (id === 'sun') return 95;
    if (id === 'asteroidBelt') return 180;
    const body = this.sys.bodies[id];
    if (body && body.data && body.data.visual) {
      return Math.max(35, body.data.visual.radius * 7.5);
    }
    return 45;
  }

  // --- VIEW PRESETS ---

  setSideView() {
    this.clearTarget(true);
    this.startCameraTransition(
      new THREE.Vector3(0, 4, 300),
      new THREE.Vector3(0, 0, 0),
      1.0
    );
  }

  setTopView() {
    this.clearTarget(true);
    this.startCameraTransition(
      new THREE.Vector3(0, 390, 0.1),
      new THREE.Vector3(0, 0, 0),
      1.0
    );
  }

  setFrontView() {
    this.clearTarget(true);
    this.startCameraTransition(
      new THREE.Vector3(0, 75, 290),
      new THREE.Vector3(0, 0, 0),
      1.0
    );
  }

  setOverview() {
    this.clearTarget(true);
    this.startCameraTransition(
      new THREE.Vector3(0, 140, 260),
      new THREE.Vector3(0, 0, 0),
      1.0
    );
  }

  // --- FOCUS / ZOOM IN ---

  focusOnObject(id) {
    const body = this.sys.bodies[id];
    if (!body) return;

    this.currentTargetId = id;
    const worldPos = body.getWorldPosition();

    // Determine appropriate camera offset based on body scale
    let focusDist = 12;
    if (id === 'sun') {
      focusDist = 32;
    } else if (id === 'asteroidBelt') {
      focusDist = 60;
    } else if (id === 'moon') {
      focusDist = 4.0;
    } else if (body.data && body.data.visual) {
      focusDist = Math.max(6, body.data.visual.radius * 3.2);
    }

    // Dynamic viewing angle offset
    this.offsetVector.set(focusDist * 0.8, focusDist * 0.45, focusDist * 0.9);

    const destCamPos = new THREE.Vector3().copy(worldPos).add(this.offsetVector);

    this.startCameraTransition(destCamPos, worldPos, 1.2);

    if (this.onTargetSelected) {
      this.onTargetSelected(body.data);
    }
  }

  // --- ZOOM OUT / COLLAPSE ---

  zoomOut() {
    if (this.currentTargetId) {
      this.clearTarget(true);
      this.setOverview();
    } else {
      // If already at global level, zoom further out slightly
      const dir = new THREE.Vector3().copy(this.camera.position).sub(this.controls.target).normalize();
      const newPos = new THREE.Vector3().copy(this.camera.position).addScaledVector(dir, 80);
      this.startCameraTransition(newPos, this.controls.target, 0.8);
    }
  }

  clearTarget(triggerCallback = true) {
    if (this.currentTargetId !== null) {
      this.currentTargetId = null;
      if (triggerCallback && this.onTargetCleared) {
        this.onTargetCleared();
      }
    }
  }

  // --- CAMERA TWEENING / TRANSITION ---

  startCameraTransition(targetPos, targetLookAt, duration = 1.0) {
    this.isTransitioning = true;
    this.transitionProgress = 0;
    this.transitionDuration = duration;

    this.startCamPos.copy(this.camera.position);
    this.targetCamPos.copy(targetPos);

    this.startControlsTarget.copy(this.controls.target);
    this.targetControlsTarget.copy(targetLookAt);
  }

  // Smooth easing function (cubic in-out)
  easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  update(delta) {
    // 1. Handle Active Transition
    if (this.isTransitioning) {
      this.transitionProgress += delta / this.transitionDuration;
      const t = Math.min(1.0, this.transitionProgress);
      const easeT = this.easeInOutCubic(t);

      // Lerp camera position & controls target
      this.camera.position.lerpVectors(this.startCamPos, this.targetCamPos, easeT);
      this.controls.target.lerpVectors(this.startControlsTarget, this.targetControlsTarget, easeT);

      if (t >= 1.0) {
        this.isTransitioning = false;
      }
    }
    // 2. Follow focused moving celestial body smoothly in orbit
    else if (this.currentTargetId) {
      const body = this.sys.bodies[this.currentTargetId];
      if (body) {
        const currentTargetPos = body.getWorldPosition();
        // Keep smooth tracking of moving target
        this.controls.target.lerp(currentTargetPos, 0.1);

        // Keep camera at offset relative to target
        const desiredCamPos = new THREE.Vector3().copy(currentTargetPos).add(this.offsetVector);
        this.camera.position.lerp(desiredCamPos, 0.08);
      }
    }
  }
}
