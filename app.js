/**
 * Solar System With Agy - Application Coordinator
 * Connects 3D scene, camera controller, raycasting for 3D clicks,
 * UI buttons, and telemetry side panel population.
 */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('canvas-container');
  const panel = document.getElementById('telemetry-panel');

  // 1. Initialize 3D Solar System Scene
  const solarSystem = new SolarSystem(container);

  // 2. Initialize Camera Controller with callbacks
  const cameraController = new CameraController(
    solarSystem,
    (data) => openTelemetryPanel(data),
    () => closeTelemetryPanel()
  );

  // 3. Telemetry Panel Controller
  function openTelemetryPanel(data) {
    if (!data) return;

    // Active state on celestial chips
    document.querySelectorAll('.celestial-chip').forEach(chip => {
      chip.classList.toggle('active', chip.dataset.id === data.id);
    });

    // Header info
    document.getElementById('panel-badge').textContent = data.type || 'Celestial Object';
    document.getElementById('panel-badge').style.borderColor = data.color || 'var(--accent-cyan)';
    document.getElementById('panel-badge').style.color = data.color || 'var(--accent-cyan)';
    document.getElementById('panel-name').textContent = data.name;
    document.getElementById('panel-description').textContent = data.description || '';

    // Distance in Lightyears (PROMINENT REQUIREMENT)
    document.getElementById('panel-distance-ly').textContent = `${data.distance.lightyears} ly`;
    document.getElementById('panel-distance-sci').textContent = data.distance.lightyearsScientific || `${data.distance.lightyears} ly`;
    document.getElementById('panel-distance-au').textContent = data.distance.au || 'N/A';
    document.getElementById('panel-distance-km').textContent = data.distance.km || 'N/A';

    // Mass
    document.getElementById('panel-mass-kg').textContent = data.mass.kg;
    document.getElementById('panel-mass-earth').textContent = data.mass.earthMasses || 'N/A';

    // Weather & Atmosphere
    const weather = data.weather;
    document.getElementById('panel-weather-summary').textContent = weather.summary || 'N/A';
    document.getElementById('panel-weather-winds').textContent = weather.winds || 'N/A';
    document.getElementById('panel-weather-pressure').textContent = weather.pressure || 'N/A';
    document.getElementById('panel-weather-phenomena').textContent = weather.phenomena || 'N/A';

    // Composition Breakdown Bar & List
    const barContainer = document.getElementById('panel-atmosphere-bar');
    const compList = document.getElementById('panel-composition-list');
    barContainer.innerHTML = '';
    compList.innerHTML = '';

    const colorPalette = ['#38bdf8', '#00e5ff', '#a78bfa', '#f472b6', '#fbbf24', '#34d399', '#94a3b8'];

    if (weather.atmosphereComposition && weather.atmosphereComposition.length > 0) {
      weather.atmosphereComposition.forEach((item, idx) => {
        const segColor = colorPalette[idx % colorPalette.length];
        const numVal = parseFloat(item.percent) || 5;

        // Bar segment
        const seg = document.createElement('div');
        seg.className = 'atmosphere-segment';
        seg.style.width = `${Math.max(4, numVal)}%`;
        seg.style.backgroundColor = segColor;
        seg.title = `${item.gas}: ${item.percent}`;
        barContainer.appendChild(seg);

        // List row
        const row = document.createElement('div');
        row.className = 'composition-item';
        row.innerHTML = `
          <span class="composition-gas">
            <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:${segColor}; margin-right:6px;"></span>
            ${item.gas}
          </span>
          <span class="composition-percent">${item.percent}</span>
        `;
        compList.appendChild(row);
      });
    }

    // Temperature Grid
    const temp = weather.temperature || {};
    document.getElementById('panel-temp-min').textContent = temp.min || temp.cloudTops || temp.surface || 'N/A';
    document.getElementById('panel-temp-avg').textContent = temp.avg || temp.surface || 'N/A';
    document.getElementById('panel-temp-max').textContent = temp.max || temp.core || 'N/A';

    // Physical Metrics
    const metrics = data.metrics || {};
    document.getElementById('panel-metric-diameter').textContent = metrics.diameter || 'N/A';
    document.getElementById('panel-metric-orbit').textContent = metrics.orbitalPeriod || 'N/A';
    document.getElementById('panel-metric-rotation').textContent = metrics.rotationPeriod || 'N/A';
    document.getElementById('panel-metric-gravity').textContent = metrics.gravity || 'N/A';

    // Slide open
    panel.classList.add('open');
  }

  function closeTelemetryPanel() {
    panel.classList.remove('open');
    document.querySelectorAll('.celestial-chip').forEach(chip => {
      chip.classList.remove('active');
    });
  }

  // 4. Panel Close & Zoom Out Buttons
  document.getElementById('btn-close-panel').addEventListener('click', () => {
    cameraController.zoomOut();
  });

  document.getElementById('btn-panel-zoom-out').addEventListener('click', () => {
    cameraController.zoomOut();
  });

  // 5. Celestial Navigator Chips
  const chips = document.querySelectorAll('.celestial-chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const id = chip.dataset.id;
      cameraController.focusOnObject(id);
    });
  });

  // 6. View Preset Buttons
  const btnSideView = document.getElementById('btn-side-view');
  const btnTopView = document.getElementById('btn-top-view');
  const btnFrontView = document.getElementById('btn-front-view');
  const btnResetView = document.getElementById('btn-reset-view');

  function clearViewActiveButtons() {
    [btnSideView, btnTopView, btnFrontView, btnResetView].forEach(b => b.classList.remove('active'));
  }

  btnSideView.addEventListener('click', () => {
    clearViewActiveButtons();
    btnSideView.classList.add('active');
    cameraController.setSideView();
  });

  btnTopView.addEventListener('click', () => {
    clearViewActiveButtons();
    btnTopView.classList.add('active');
    cameraController.setTopView();
  });

  btnFrontView.addEventListener('click', () => {
    clearViewActiveButtons();
    btnFrontView.classList.add('active');
    cameraController.setFrontView();
  });

  btnResetView.addEventListener('click', () => {
    clearViewActiveButtons();
    btnResetView.classList.add('active');
    cameraController.setOverview();
  });

  // 7. Simulation Controls
  const btnPlayPause = document.getElementById('btn-play-pause');
  const playPauseIcon = document.getElementById('play-pause-icon');
  const playPauseText = document.getElementById('play-pause-text');

  let isPaused = false;
  btnPlayPause.addEventListener('click', () => {
    isPaused = !isPaused;
    solarSystem.setPaused(isPaused);
    playPauseIcon.textContent = isPaused ? '▶️' : '⏸️';
    playPauseText.textContent = isPaused ? 'Resume' : 'Pause';
    btnPlayPause.classList.toggle('active', isPaused);
  });

  const speedSlider = document.getElementById('speed-slider');
  const speedDisplay = document.getElementById('speed-display');
  speedSlider.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    solarSystem.setTimeScale(val);
    speedDisplay.textContent = `${val.toFixed(1)}x`;
  });

  const btnToggleOrbits = document.getElementById('btn-toggle-orbits');
  let orbitsVisible = true;
  btnToggleOrbits.addEventListener('click', () => {
    orbitsVisible = !orbitsVisible;
    solarSystem.toggleOrbits(orbitsVisible);
    btnToggleOrbits.classList.toggle('active', orbitsVisible);
  });

  const btnToggleLabels = document.getElementById('btn-toggle-labels');
  let labelsVisible = true;
  btnToggleLabels.addEventListener('click', () => {
    labelsVisible = !labelsVisible;
    solarSystem.toggleLabels(labelsVisible);
    btnToggleLabels.classList.toggle('active', labelsVisible);
  });

  const btnZoomIn = document.getElementById('btn-zoom-in');
  btnZoomIn.addEventListener('click', () => {
    const dir = new THREE.Vector3().copy(solarSystem.controls.target).sub(solarSystem.camera.position).normalize();
    const newPos = new THREE.Vector3().copy(solarSystem.camera.position).addScaledVector(dir, 40);
    cameraController.startCameraTransition(newPos, solarSystem.controls.target, 0.5);
  });

  const btnZoomOut = document.getElementById('btn-zoom-out');
  btnZoomOut.addEventListener('click', () => {
    cameraController.zoomOut();
  });

  // 8. 3D Raycasting for Clicking Planets & Celestial Bodies in Space
  let pointerDownPos = { x: 0, y: 0 };
  let pointerDownTime = 0;

  window.addEventListener('pointerdown', (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
    pointerDownTime = performance.now();
  });

  window.addEventListener('pointerup', (e) => {
    // Only register as click if pointer did not drag
    const dx = e.clientX - pointerDownPos.x;
    const dy = e.clientY - pointerDownPos.y;
    const dt = performance.now() - pointerDownTime;
    const isDrag = (dx * dx + dy * dy) > 36 || dt > 600;

    if (isDrag) return;

    // Don't raycast if clicked inside interactive UI overlay
    if (e.target.closest('.interactive')) return;

    const rect = container.getBoundingClientRect();
    const mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    solarSystem.raycaster.setFromCamera({ x: mouseX, y: mouseY }, solarSystem.camera);

    // Collect clickable objects
    const candidates = [];
    solarSystem.scene.traverse((obj) => {
      if (obj.userData && obj.userData.isCelestial) {
        candidates.push(obj);
      }
    });

    const intersects = solarSystem.raycaster.intersectObjects(candidates, true);

    if (intersects.length > 0) {
      // Find highest ancestor with celestial userData
      let hit = intersects[0].object;
      while (hit && (!hit.userData || !hit.userData.id)) {
        hit = hit.parent;
      }
      if (hit && hit.userData && hit.userData.id) {
        cameraController.focusOnObject(hit.userData.id);
      }
    }
  });

  // 9. Main Animation Loop with Clock
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const delta = clock.getDelta();

    solarSystem.update(delta);
    cameraController.update(delta);
    solarSystem.render();
  }

  animate();
});
