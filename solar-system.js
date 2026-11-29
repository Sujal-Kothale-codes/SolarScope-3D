/**
 * Solar System With Agy - 3D Scene Engine
 * Implements Three.js scene, celestial bodies, Sun corona, Earth-Moon system,
 * Saturn/Uranus rings, Asteroid belt, orbit lines, and lighting.
 */

class SolarSystem {
  constructor(container) {
    this.container = container;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;

    this.bodies = {};
    this.orbitLines = [];
    this.labels = [];
    this.asteroidBelt = null;
    this.asteroidData = [];

    this.showOrbits = true;
    this.showLabels = true;
    this.isPaused = false;
    this.timeScale = 1.0;

    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();

    this.init();
  }

  init() {
    // 1. Scene
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x06080d, 0.00035);

    // 2. Camera
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.5, 4000);
    this.camera.position.set(0, 140, 260);

    // 3. Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.container.appendChild(this.renderer.domElement);

    // 4. OrbitControls
    this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.maxDistance = 1200;
    this.controls.minDistance = 2.5;

    // 5. Lighting
    this.setupLighting();

    // 6. Deep Space Starfield
    this.createStarfield();

    // 7. Celestial Bodies
    this.createSun();
    this.createPlanets();
    this.createAsteroidBelt();

    // 8. Window Resize Listener
    window.addEventListener('resize', () => this.onWindowResize());
  }

  setupLighting() {
    // Ambient light: ensures dark side of planets remains subtly visible with dark theme contrast
    const ambientLight = new THREE.AmbientLight(0x334155, 0.65);
    this.scene.add(ambientLight);

    // Sunlight: intense point light situated at the center of the Sun
    const sunLight = new THREE.PointLight(0xfff5e6, 2.4, 2500, 0.45);
    sunLight.position.set(0, 0, 0);
    this.scene.add(sunLight);

    // Subtle directional fill for depth perception
    const fillLight = new THREE.DirectionalLight(0x64748b, 0.25);
    fillLight.position.set(50, 100, 50);
    this.scene.add(fillLight);
  }

  createStarfield() {
    const starCount = 3500;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);

    const colorChoices = [
      new THREE.Color(0xffffff), // White
      new THREE.Color(0x93c5fd), // Blue-white
      new THREE.Color(0xfde047), // Yellow
      new THREE.Color(0xfca5a5), // Red giant tint
      new THREE.Color(0x67e8f9)  // Cyan
    ];

    for (let i = 0; i < starCount; i++) {
      // Distribute on large spherical shell
      const radius = 1200 + Math.random() * 800;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const color = colorChoices[Math.floor(Math.random() * colorChoices.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Star point material
    const material = new THREE.PointsMaterial({
      size: 1.8,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      sizeAttenuation: false
    });

    const stars = new THREE.Points(geometry, material);
    this.scene.add(stars);
  }

  createSun() {
    const data = CELESTIAL_DATA.sun;
    const geometry = new THREE.SphereGeometry(data.visual.radius, 48, 48);
    const texture = TextureGenerator.createSunTexture();

    const material = new THREE.MeshBasicMaterial({
      map: texture
    });

    const sunMesh = new THREE.Mesh(geometry, material);
    sunMesh.userData = { id: 'sun', data: data, isCelestial: true };
    this.scene.add(sunMesh);

    // Glowing Corona Billboard Sprite
    const glowTexture = TextureGenerator.createSunGlowTexture();
    const glowMaterial = new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xffaa00,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    });
    const glowSprite = new THREE.Sprite(glowMaterial);
    const glowScale = data.visual.radius * 3.6;
    glowSprite.scale.set(glowScale, glowScale, 1.0);
    this.scene.add(glowSprite);

    // Inner flare sprite
    const flareMaterial = new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xffffff,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending
    });
    const flareSprite = new THREE.Sprite(flareMaterial);
    const flareScale = data.visual.radius * 2.2;
    flareSprite.scale.set(flareScale, flareScale, 1.0);
    this.scene.add(flareSprite);

    // Billboard Label
    const label = this.createBillboardLabel(data.name, data.color);
    label.position.set(0, data.visual.radius + 3.5, 0);
    this.scene.add(label);
    this.labels.push(label);

    this.bodies['sun'] = {
      id: 'sun',
      mesh: sunMesh,
      glow: glowSprite,
      flare: flareSprite,
      label: label,
      data: data,
      rotationSpeed: data.visual.rotationSpeed,
      getWorldPosition: () => new THREE.Vector3(0, 0, 0)
    };
  }

  createPlanets() {
    const planetIds = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];

    planetIds.forEach((id) => {
      const data = CELESTIAL_DATA[id];

      // Orbit container (rotated around Y axis)
      const orbitGroup = new THREE.Group();
      this.scene.add(orbitGroup);

      // Planet container at orbitRadius
      const planetPivot = new THREE.Group();
      planetPivot.position.x = data.visual.orbitRadius;
      orbitGroup.add(planetPivot);

      // Planet Sphere Geometry & Material
      const geometry = new THREE.SphereGeometry(data.visual.radius, 36, 36);
      let texture;

      if (id === 'mercury') texture = TextureGenerator.createMercuryTexture();
      else if (id === 'venus') texture = TextureGenerator.createVenusTexture();
      else if (id === 'earth') texture = TextureGenerator.createEarthTexture();
      else if (id === 'mars') texture = TextureGenerator.createMarsTexture();
      else if (id === 'jupiter') texture = TextureGenerator.createJupiterTexture();
      else if (id === 'saturn') texture = TextureGenerator.createSaturnTexture();
      else if (id === 'uranus') texture = TextureGenerator.createUranusTexture();
      else if (id === 'neptune') texture = TextureGenerator.createNeptuneTexture();

      const material = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.75,
        metalness: 0.1
      });

      const planetMesh = new THREE.Mesh(geometry, material);
      planetMesh.castShadow = true;
      planetMesh.receiveShadow = true;
      planetMesh.userData = { id: id, data: data, isCelestial: true };

      // Axial tilt
      if (data.visual.tilt) {
        planetMesh.rotation.z = data.visual.tilt;
      }
      planetPivot.add(planetMesh);

      // Orbit Line Ring
      const orbitLine = this.createOrbitLine(data.visual.orbitRadius, data.color);
      this.scene.add(orbitLine);
      this.orbitLines.push(orbitLine);

      // Billboard Label
      const label = this.createBillboardLabel(data.name, data.color);
      label.position.set(0, data.visual.radius + 2.0, 0);
      planetPivot.add(label);
      this.labels.push(label);

      // Handle Rings for Saturn and Uranus
      let ringsMesh = null;
      if (id === 'saturn') {
        ringsMesh = this.createSaturnRings(data);
        planetPivot.add(ringsMesh);
      } else if (id === 'uranus') {
        ringsMesh = this.createUranusRings(data);
        planetPivot.add(ringsMesh);
      }

      // Handle Earth's Moon
      let moonObj = null;
      if (id === 'earth') {
        moonObj = this.createMoon(planetPivot);
      }

      this.bodies[id] = {
        id: id,
        orbitGroup: orbitGroup,
        pivot: planetPivot,
        mesh: planetMesh,
        rings: ringsMesh,
        label: label,
        data: data,
        orbitRadius: data.visual.orbitRadius,
        orbitSpeed: data.visual.orbitSpeed,
        rotationSpeed: data.visual.rotationSpeed,
        currentAngle: Math.random() * Math.PI * 2,
        getWorldPosition: () => {
          const vec = new THREE.Vector3();
          planetPivot.getWorldPosition(vec);
          return vec;
        }
      };

      if (moonObj) {
        this.bodies['moon'] = moonObj;
      }
    });
  }

  createMoon(earthPivot) {
    const data = CELESTIAL_DATA.moon;

    const moonOrbitGroup = new THREE.Group();
    earthPivot.add(moonOrbitGroup);

    const moonPivot = new THREE.Group();
    moonPivot.position.x = data.visual.orbitRadius;
    moonOrbitGroup.add(moonPivot);

    const geometry = new THREE.SphereGeometry(data.visual.radius, 24, 24);
    const texture = TextureGenerator.createMoonTexture();
    const material = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.9,
      metalness: 0.05
    });

    const moonMesh = new THREE.Mesh(geometry, material);
    moonMesh.userData = { id: 'moon', data: data, isCelestial: true };
    moonPivot.add(moonMesh);

    // Moon Orbit line around Earth
    const moonOrbitLine = this.createOrbitLine(data.visual.orbitRadius, '#cbd5e1', 0.28);
    earthPivot.add(moonOrbitLine);
    this.orbitLines.push(moonOrbitLine);

    // Moon Billboard Label
    const label = this.createBillboardLabel(data.name, data.color, true);
    label.position.set(0, data.visual.radius + 1.2, 0);
    moonPivot.add(label);
    this.labels.push(label);

    return {
      id: 'moon',
      orbitGroup: moonOrbitGroup,
      pivot: moonPivot,
      mesh: moonMesh,
      label: label,
      data: data,
      orbitRadius: data.visual.orbitRadius,
      orbitSpeed: data.visual.orbitSpeed,
      rotationSpeed: data.visual.rotationSpeed,
      currentAngle: Math.random() * Math.PI * 2,
      getWorldPosition: () => {
        const vec = new THREE.Vector3();
        moonPivot.getWorldPosition(vec);
        return vec;
      }
    };
  }

  createSaturnRings(data) {
    const geometry = new THREE.RingGeometry(data.visual.ringInner, data.visual.ringOuter, 64);
    // Align ring horizontally
    geometry.rotateX(Math.PI / 2);

    const texture = TextureGenerator.createSaturnRingsTexture();
    const material = new THREE.MeshStandardMaterial({
      map: texture,
      side: THREE.DoubleSide,
      transparent: true,
      roughness: 0.8,
      metalness: 0.2
    });

    const ringsMesh = new THREE.Mesh(geometry, material);
    ringsMesh.rotation.z = data.visual.tilt;
    return ringsMesh;
  }

  createUranusRings(data) {
    const geometry = new THREE.RingGeometry(data.visual.ringInner, data.visual.ringOuter, 48);
    geometry.rotateX(Math.PI / 2);

    const texture = TextureGenerator.createUranusRingsTexture();
    const material = new THREE.MeshStandardMaterial({
      map: texture,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.7,
      roughness: 0.9
    });

    const ringsMesh = new THREE.Mesh(geometry, material);
    ringsMesh.rotation.z = data.visual.tilt;
    return ringsMesh;
  }

  createAsteroidBelt() {
    const data = CELESTIAL_DATA.asteroidBelt;
    const count = data.visual.count;
    const minR = data.visual.innerRadius;
    const maxR = data.visual.outerRadius;

    // Rock geometry with varied vertices
    const baseGeo = new THREE.DodecahedronGeometry(0.35, 1);
    const texture = TextureGenerator.createAsteroidTexture();
    const material = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.95,
      metalness: 0.1
    });

    const instancedMesh = new THREE.InstancedMesh(baseGeo, material, count);
    instancedMesh.userData = { id: 'asteroidBelt', data: data, isCelestial: true };

    const dummy = new THREE.Object3D();
    this.asteroidData = [];

    for (let i = 0; i < count; i++) {
      // Gaussian/clustered distribution between inner and outer radius
      const r = minR + Math.pow(Math.random(), 0.85) * (maxR - minR);
      const angle = Math.random() * Math.PI * 2;
      const height = (Math.random() - 0.5) * 6.5; // slight orbital inclination
      const speed = (0.8 + Math.random() * 0.4) * (data.visual.orbitSpeed * (minR / r));
      const rotSpeedX = (Math.random() - 0.5) * 0.05;
      const rotSpeedY = (Math.random() - 0.5) * 0.05;
      const scale = 0.5 + Math.random() * 1.6;

      this.asteroidData.push({
        radius: r,
        angle: angle,
        height: height,
        speed: speed,
        rotSpeedX: rotSpeedX,
        rotSpeedY: rotSpeedY,
        scale: scale,
        rx: Math.random() * Math.PI,
        ry: Math.random() * Math.PI
      });

      dummy.position.set(Math.cos(angle) * r, height, Math.sin(angle) * r);
      dummy.scale.set(scale, scale, scale);
      dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      dummy.updateMatrix();

      instancedMesh.setMatrixAt(i, dummy.matrix);
    }

    instancedMesh.instanceMatrix.needsUpdate = true;
    this.scene.add(instancedMesh);
    this.asteroidBelt = instancedMesh;

    // Add representative Asteroid Belt Label
    const label = this.createBillboardLabel('Asteroid Belt', '#94a3b8');
    label.position.set((minR + maxR) / 2, 4.0, 0);
    this.scene.add(label);
    this.labels.push(label);

    this.bodies['asteroidBelt'] = {
      id: 'asteroidBelt',
      mesh: instancedMesh,
      label: label,
      data: data,
      getWorldPosition: () => new THREE.Vector3((minR + maxR) / 2, 0, 0)
    };
  }

  createOrbitLine(radius, color = '#38bdf8', opacity = 0.35) {
    const segments = 128;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array((segments + 1) * 3);

    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      positions[i * 3] = Math.cos(theta) * radius;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = Math.sin(theta) * radius;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.LineBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: opacity,
      blending: THREE.AdditiveBlending
    });

    return new THREE.Line(geometry, material);
  }

  createBillboardLabel(text, color = '#ffffff', isSmall = false) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 256;
    canvas.height = 64;

    ctx.clearRect(0, 0, 256, 64);

    // Pill background
    ctx.fillStyle = 'rgba(10, 15, 26, 0.75)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    const r = 14;
    const x = 32, y = 14, w = 192, h = 36;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h);
    ctx.fill();
    ctx.stroke();

    // Small glowing dot
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x + 20, y + h / 2, 5, 0, Math.PI * 2);
    ctx.fill();

    // Typography
    ctx.fillStyle = '#f8fafc';
    ctx.font = isSmall ? 'bold 18px "Inter", sans-serif' : 'bold 20px "Inter", sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + 35, y + h / 2 + 1);

    const texture = new THREE.CanvasTexture(canvas);
    const spriteMaterial = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: false,
      sizeAttenuation: true
    });

    const sprite = new THREE.Sprite(spriteMaterial);
    const scale = isSmall ? 8 : 12;
    sprite.scale.set(scale, scale / 4, 1);
    return sprite;
  }

  toggleOrbits(visible) {
    this.showOrbits = visible;
    this.orbitLines.forEach(line => line.visible = visible);
  }

  toggleLabels(visible) {
    this.showLabels = visible;
    this.labels.forEach(lbl => lbl.visible = visible);
  }

  setPaused(paused) {
    this.isPaused = paused;
  }

  setTimeScale(scale) {
    this.timeScale = scale;
  }

  onWindowResize() {
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  update(delta) {
    const effectiveDelta = this.isPaused ? 0 : delta * this.timeScale;

    // 1. Rotate Sun
    if (this.bodies['sun']) {
      this.bodies['sun'].mesh.rotation.y += this.bodies['sun'].rotationSpeed * this.timeScale;
    }

    // 2. Animate Planets & Moon
    for (const [id, body] of Object.entries(this.bodies)) {
      if (id === 'sun' || id === 'asteroidBelt') continue;

      if (body.orbitGroup && body.orbitSpeed) {
        body.currentAngle += body.orbitSpeed * effectiveDelta;
        body.orbitGroup.rotation.y = body.currentAngle;
      }

      if (body.mesh && body.rotationSpeed) {
        body.mesh.rotation.y += body.rotationSpeed * this.timeScale;
      }
    }

    // 3. Animate Asteroid Belt
    if (this.asteroidBelt && !this.isPaused && this.asteroidData.length > 0) {
      const dummy = new THREE.Object3D();
      const count = this.asteroidData.length;

      for (let i = 0; i < count; i++) {
        const item = this.asteroidData[i];
        item.angle += item.speed * effectiveDelta;
        item.rx += item.rotSpeedX;
        item.ry += item.rotSpeedY;

        dummy.position.set(
          Math.cos(item.angle) * item.radius,
          item.height,
          Math.sin(item.angle) * item.radius
        );
        dummy.scale.set(item.scale, item.scale, item.scale);
        dummy.rotation.set(item.rx, item.ry, 0);
        dummy.updateMatrix();

        this.asteroidBelt.setMatrixAt(i, dummy.matrix);
      }
      this.asteroidBelt.instanceMatrix.needsUpdate = true;
    }

    // 4. Update Orbit Controls
    this.controls.update();
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }
}
