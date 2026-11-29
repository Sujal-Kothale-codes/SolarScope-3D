/**
 * Solar System With Agy - Procedural Canvas Texture Generator
 * Generates high-fidelity 2D canvas textures directly in-browser.
 * Completely offline with zero CORS restrictions or external file dependencies.
 */

const TextureGenerator = {
  // Helper to create a canvas of specified dimensions
  createCanvas(width, height) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    return canvas;
  },

  // Simplex-like simple multi-octave Perlin/value noise for procedural planets
  noise(x, y, seed = 1) {
    const n = Math.sin(x * 12.9898 + y * 78.233 + seed * 43.123) * 43758.5453;
    return n - Math.floor(n);
  },

  smoothNoise(x, y, s = 1) {
    const i = Math.floor(x);
    const j = Math.floor(y);
    const fx = x - i;
    const fy = y - j;
    const u = fx * fx * (3 - 2 * fx);
    const v = fy * fy * (3 - 2 * fy);

    const n00 = this.noise(i, j, s);
    const n10 = this.noise(i + 1, j, s);
    const n01 = this.noise(i, j + 1, s);
    const n11 = this.noise(i + 1, j + 1, s);

    const nx0 = n00 * (1 - u) + n10 * u;
    const nx1 = n01 * (1 - u) + n11 * u;
    return nx0 * (1 - v) + nx1 * v;
  },

  fbm(x, y, octaves = 4, seed = 1) {
    let val = 0;
    let amp = 0.5;
    let freq = 1;
    for (let o = 0; o < octaves; o++) {
      val += amp * this.smoothNoise(x * freq, y * freq, seed + o * 13);
      freq *= 2.0;
      amp *= 0.5;
    }
    return val;
  },

  // SUN TEXTURE
  createSunTexture() {
    const w = 1024, h = 512;
    const canvas = this.createCanvas(w, h);
    const ctx = canvas.getContext('2d');

    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const nx = (x / w) * 12;
        const ny = (y / h) * 6;
        const n1 = this.fbm(nx, ny, 5, 23);
        const n2 = this.fbm(nx * 1.5, ny * 1.5, 3, 57);

        const blend = n1 * 0.7 + n2 * 0.3;

        // Colors: blazing white-yellow to intense orange-red
        const r = Math.min(255, Math.floor(255 * (0.95 + blend * 0.2)));
        const g = Math.min(255, Math.floor(200 * blend + 40));
        const b = Math.min(255, Math.floor(50 * Math.pow(blend, 2)));

        const idx = (y * w + x) * 4;
        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
    return new THREE.CanvasTexture(canvas);
  },

  // SUN CORONA GLOW SPRITE TEXTURE
  createSunGlowTexture() {
    const size = 256;
    const canvas = this.createCanvas(size, size);
    const ctx = canvas.getContext('2d');

    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 240, 180, 1.0)');
    grad.addColorStop(0.2, 'rgba(255, 170, 40, 0.85)');
    grad.addColorStop(0.5, 'rgba(255, 100, 10, 0.4)');
    grad.addColorStop(0.8, 'rgba(200, 40, 0, 0.1)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    return new THREE.CanvasTexture(canvas);
  },

  // MERCURY TEXTURE
  createMercuryTexture() {
    const w = 1024, h = 512;
    const canvas = this.createCanvas(w, h);
    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const nx = (x / w) * 16;
        const ny = (y / h) * 8;
        const n = this.fbm(nx, ny, 5, 9);
        const craters = Math.pow(this.smoothNoise(nx * 3, ny * 3, 44), 3) * 0.4;
        const v = Math.min(255, Math.max(0, Math.floor((n * 0.7 + craters - 0.1) * 220 + 40)));

        const idx = (y * w + x) * 4;
        data[idx] = v;
        data[idx + 1] = Math.floor(v * 0.95);
        data[idx + 2] = Math.floor(v * 0.90);
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);

    // Add crater impact rings
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.strokeStyle = 'rgba(40,40,40,0.3)';
    for (let i = 0; i < 40; i++) {
      const cx = (Math.sin(i * 123) * 0.5 + 0.5) * w;
      const cy = (Math.cos(i * 321) * 0.5 + 0.5) * h;
      const r = 5 + (i % 7) * 4;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    return new THREE.CanvasTexture(canvas);
  },

  // VENUS TEXTURE
  createVenusTexture() {
    const w = 1024, h = 512;
    const canvas = this.createCanvas(w, h);
    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const nx = (x / w) * 10;
        // Super-rotation swirl elongation along latitude
        const ny = (y / h) * 4 + Math.sin(nx * 1.5) * 0.2;
        const n = this.fbm(nx, ny, 4, 17);

        // Sulfuric amber & pale golden hues
        const r = Math.floor(215 + n * 40);
        const g = Math.floor(170 + n * 40);
        const b = Math.floor(105 + n * 30);

        const idx = (y * w + x) * 4;
        data[idx] = Math.min(255, r);
        data[idx + 1] = Math.min(255, g);
        data[idx + 2] = Math.min(255, b);
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
    return new THREE.CanvasTexture(canvas);
  },

  // EARTH TEXTURE
  createEarthTexture() {
    const w = 1024, h = 512;
    const canvas = this.createCanvas(w, h);
    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    for (let y = 0; y < h; y++) {
      const lat = (y / h) * Math.PI; // 0 to PI
      const isPolar = lat < 0.25 || lat > (Math.PI - 0.25);

      for (let x = 0; x < w; x++) {
        const nx = (x / w) * 8;
        const ny = (y / h) * 4;
        const landNoise = this.fbm(nx, ny, 5, 42);

        let r, g, b;
        if (isPolar && landNoise > 0.3) {
          // Polar ice cap
          r = 235; g = 245; b = 255;
        } else if (landNoise > 0.52) {
          // Continents: Green forests, brown deserts, mountains
          const veg = this.smoothNoise(nx * 4, ny * 4, 99);
          if (veg > 0.6) {
            r = 45; g = 120; b = 45; // Lush forest
          } else if (veg > 0.35) {
            r = 160; g = 145; b = 80; // Savanna/plain
          } else {
            r = 175; g = 120; b = 70; // Desert/mountain
          }
        } else if (landNoise > 0.48) {
          // Coastal shallow waters
          r = 25; g = 110; b = 180;
        } else {
          // Deep oceans
          const depth = landNoise / 0.48;
          r = Math.floor(10 + depth * 15);
          g = Math.floor(35 + depth * 40);
          b = Math.floor(95 + depth * 55);
        }

        // Add cloud streaks
        const cloudNoise = this.fbm(nx * 1.5, ny * 1.5 + Math.sin(nx) * 0.5, 4, 88);
        if (cloudNoise > 0.6) {
          const alpha = (cloudNoise - 0.6) / 0.4;
          r = Math.floor(r * (1 - alpha) + 245 * alpha);
          g = Math.floor(g * (1 - alpha) + 250 * alpha);
          b = Math.floor(b * (1 - alpha) + 255 * alpha);
        }

        const idx = (y * w + x) * 4;
        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
    return new THREE.CanvasTexture(canvas);
  },

  // MOON TEXTURE
  createMoonTexture() {
    const w = 1024, h = 512;
    const canvas = this.createCanvas(w, h);
    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const nx = (x / w) * 12;
        const ny = (y / h) * 6;
        const maria = this.fbm(nx * 0.8, ny * 0.8, 3, 31);
        const craters = this.fbm(nx * 2, ny * 2, 4, 73);

        // Dark volcanic basalt maria vs lighter anorthosite highlands
        let tone;
        if (maria < 0.45) {
          tone = 70 + maria * 60; // Lunar Mare
        } else {
          tone = 130 + craters * 80; // Lunar Highlands
        }

        const val = Math.min(240, Math.max(30, Math.floor(tone)));
        const idx = (y * w + x) * 4;
        data[idx] = val;
        data[idx + 1] = Math.floor(val * 0.98);
        data[idx + 2] = Math.floor(val * 0.96);
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);

    // Prominent impact crater ray systems (e.g. Tycho-like)
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1;
    for (let r = 0; r < 12; r++) {
      const angle = (r / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(350, 360);
      ctx.lineTo(350 + Math.cos(angle) * 120, 360 + Math.sin(angle) * 120);
      ctx.stroke();
    }

    return new THREE.CanvasTexture(canvas);
  },

  // MARS TEXTURE
  createMarsTexture() {
    const w = 1024, h = 512;
    const canvas = this.createCanvas(w, h);
    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    for (let y = 0; y < h; y++) {
      const lat = (y / h) * Math.PI;
      const isPolar = lat < 0.18 || lat > (Math.PI - 0.18);

      for (let x = 0; x < w; x++) {
        const nx = (x / w) * 10;
        const ny = (y / h) * 5;
        const dust = this.fbm(nx, ny, 5, 65);
        const darkAlbedo = this.smoothNoise(nx * 1.5, ny * 1.5, 12);

        let r, g, b;
        if (isPolar && dust > 0.25) {
          // Polar ice cap (dry ice & water ice)
          r = 240; g = 245; b = 250;
        } else if (darkAlbedo > 0.6) {
          // Dark basaltic plains (Syrtis Major)
          r = 130 + Math.floor(dust * 30);
          g = 65 + Math.floor(dust * 20);
          b = 40 + Math.floor(dust * 15);
        } else {
          // Ferric iron oxide desert
          r = 195 + Math.floor(dust * 45);
          g = 90 + Math.floor(dust * 35);
          b = 50 + Math.floor(dust * 20);
        }

        const idx = (y * w + x) * 4;
        data[idx] = Math.min(255, r);
        data[idx + 1] = Math.min(255, g);
        data[idx + 2] = Math.min(255, b);
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
    return new THREE.CanvasTexture(canvas);
  },

  // JUPITER TEXTURE
  createJupiterTexture() {
    const w = 1024, h = 512;
    const canvas = this.createCanvas(w, h);
    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    for (let y = 0; y < h; y++) {
      const lat = (y / h) * Math.PI;
      // Zonal atmospheric banding
      const bandFreq = Math.sin(lat * 18);
      const wave = Math.sin((y / h) * 30) * 0.4;

      for (let x = 0; x < w; x++) {
        const nx = (x / w) * 16 + wave;
        const ny = (y / h) * 8;
        const turbulence = this.fbm(nx, ny, 4, 77);

        // Great Red Spot coordinates: around x = 0.65*w, y = 0.68*h
        const dx = (x - w * 0.65) / 55;
        const dy = (y - h * 0.68) / 32;
        const grsDist = Math.sqrt(dx * dx + dy * dy);

        let r, g, b;
        if (grsDist < 1.0) {
          // Inside the Great Red Spot
          const swirl = (1 - grsDist);
          r = 210 + Math.floor(swirl * 40);
          g = 65 + Math.floor(swirl * 25);
          b = 40;
        } else {
          // Planetary bands
          const blend = (bandFreq + 1) * 0.5 + turbulence * 0.4 - 0.2;
          if (blend > 0.6) {
            // Light creamy zone
            r = 230 + Math.floor(turbulence * 20);
            g = 210 + Math.floor(turbulence * 20);
            b = 180 + Math.floor(turbulence * 20);
          } else {
            // Dark reddish-brown belt
            r = 180 + Math.floor(turbulence * 30);
            g = 120 + Math.floor(turbulence * 25);
            b = 75 + Math.floor(turbulence * 15);
          }
        }

        const idx = (y * w + x) * 4;
        data[idx] = Math.min(255, Math.max(0, r));
        data[idx + 1] = Math.min(255, Math.max(0, g));
        data[idx + 2] = Math.min(255, Math.max(0, b));
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
    return new THREE.CanvasTexture(canvas);
  },

  // SATURN TEXTURE
  createSaturnTexture() {
    const w = 1024, h = 512;
    const canvas = this.createCanvas(w, h);
    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    for (let y = 0; y < h; y++) {
      const lat = (y / h) * Math.PI;
      const band = Math.sin(lat * 14);

      for (let x = 0; x < w; x++) {
        const nx = (x / w) * 12;
        const ny = (y / h) * 6;
        const n = this.fbm(nx, ny, 3, 53);

        const factor = (band + 1) * 0.5 * 0.4 + n * 0.6;
        const r = Math.floor(215 + factor * 35);
        const g = Math.floor(190 + factor * 30);
        const b = Math.floor(135 + factor * 25);

        const idx = (y * w + x) * 4;
        data[idx] = Math.min(255, r);
        data[idx + 1] = Math.min(255, g);
        data[idx + 2] = Math.min(255, b);
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
    return new THREE.CanvasTexture(canvas);
  },

  // SATURN RINGS TEXTURE (1D radial strip with alpha)
  createSaturnRingsTexture() {
    const w = 512, h = 64;
    const canvas = this.createCanvas(w, h);
    const ctx = canvas.getContext('2d');

    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    for (let x = 0; x < w; x++) {
      const u = x / w; // 0 (inner ring) to 1 (outer ring)
      let alpha = 0;
      let brightness = 200;

      if (u < 0.15) {
        // C Ring (Crepe ring) - faint
        alpha = u * 2.5 * 0.35;
        brightness = 160;
      } else if (u < 0.58) {
        // B Ring - brightest and densest
        const sub = Math.sin(u * 120) * 0.15;
        alpha = 0.85 + sub;
        brightness = 230;
      } else if (u < 0.68) {
        // Cassini Division - pronounced dark gap
        alpha = 0.04;
        brightness = 100;
      } else if (u < 0.94) {
        // A Ring - bright with Encke gap
        const encke = (u > 0.84 && u < 0.86) ? 0.05 : 0.72;
        alpha = encke + Math.sin(u * 90) * 0.1;
        brightness = 210;
      } else {
        // F ring edge falloff
        alpha = Math.max(0, (1 - u) * 8 * 0.3);
        brightness = 180;
      }

      alpha = Math.min(1.0, Math.max(0.0, alpha));

      for (let y = 0; y < h; y++) {
        const idx = (y * w + x) * 4;
        data[idx] = brightness;
        data[idx + 1] = Math.floor(brightness * 0.92);
        data[idx + 2] = Math.floor(brightness * 0.78);
        data[idx + 3] = Math.floor(alpha * 255);
      }
    }

    ctx.putImageData(imgData, 0, 0);
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
  },

  // URANUS TEXTURE
  createUranusTexture() {
    const w = 512, h = 256;
    const canvas = this.createCanvas(w, h);
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#7ce4eb');
    grad.addColorStop(0.3, '#56d1de');
    grad.addColorStop(0.5, '#48c3d0');
    grad.addColorStop(0.7, '#5dd5e2');
    grad.addColorStop(1, '#7ce4eb');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle hazy streaks
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    for (let y = 30; y < h; y += 22) {
      ctx.fillRect(0, y, w, 8);
    }

    return new THREE.CanvasTexture(canvas);
  },

  // URANUS RINGS TEXTURE
  createUranusRingsTexture() {
    const w = 256, h = 32;
    const canvas = this.createCanvas(w, h);
    const ctx = canvas.getContext('2d');

    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    for (let x = 0; x < w; x++) {
      const u = x / w;
      let alpha = 0;
      if (u > 0.4 && u < 0.85) {
        alpha = Math.sin((u - 0.4) / 0.45 * Math.PI) * 0.35;
      }
      for (let y = 0; y < h; y++) {
        const idx = (y * w + x) * 4;
        data[idx] = 160;
        data[idx + 1] = 220;
        data[idx + 2] = 230;
        data[idx + 3] = Math.floor(alpha * 255);
      }
    }
    ctx.putImageData(imgData, 0, 0);
    return new THREE.CanvasTexture(canvas);
  },

  // NEPTUNE TEXTURE
  createNeptuneTexture() {
    const w = 1024, h = 512;
    const canvas = this.createCanvas(w, h);
    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const nx = (x / w) * 12;
        const ny = (y / h) * 6;
        const n = this.fbm(nx, ny, 4, 38);

        // Great Dark Spot at x ≈ 0.4*w, y ≈ 0.55*h
        const dx = (x - w * 0.4) / 45;
        const dy = (y - h * 0.55) / 25;
        const gds = Math.sqrt(dx * dx + dy * dy);

        let r, g, b;
        if (gds < 1.0) {
          // Great Dark Spot vortex
          r = 15; g = 40; b = 130;
        } else {
          // Vibrant azure deep blue
          r = Math.floor(35 + n * 30);
          g = Math.floor(95 + n * 45);
          b = Math.floor(215 + n * 40);
        }

        // High-altitude bright white cirrus clouds ("The Scooter")
        const cirrus = this.fbm(nx * 3, ny * 2, 3, 91);
        if (cirrus > 0.65 && Math.abs(y - h * 0.5) < h * 0.3) {
          const wAlpha = (cirrus - 0.65) / 0.35 * 0.7;
          r = Math.floor(r * (1 - wAlpha) + 245 * wAlpha);
          g = Math.floor(g * (1 - wAlpha) + 250 * wAlpha);
          b = Math.floor(b * (1 - wAlpha) + 255 * wAlpha);
        }

        const idx = (y * w + x) * 4;
        data[idx] = Math.min(255, r);
        data[idx + 1] = Math.min(255, g);
        data[idx + 2] = Math.min(255, b);
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
    return new THREE.CanvasTexture(canvas);
  },

  // ASTEROID ROCK TEXTURE
  createAsteroidTexture() {
    const size = 128;
    const canvas = this.createCanvas(size, size);
    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(size, size);
    const data = imgData.data;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const n = this.fbm((x / size) * 8, (y / size) * 8, 3, 11);
        const v = Math.floor(80 + n * 70);
        const idx = (y * size + x) * 4;
        data[idx] = v;
        data[idx + 1] = Math.floor(v * 0.95);
        data[idx + 2] = Math.floor(v * 0.90);
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
    return new THREE.CanvasTexture(canvas);
  }
};
