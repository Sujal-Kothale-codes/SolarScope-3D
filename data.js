/**
 * Solar System With Agy - Celestial Dataset
 * All distances from the Sun are calculated and displayed in Light-Years (ly),
 * along with Astronomical Units (AU) and Kilometers (km).
 * 1 Light-Year ≈ 9.4607 × 10^12 km ≈ 63,241.077 AU
 */

const CELESTIAL_DATA = {
  sun: {
    id: 'sun',
    name: 'The Sun',
    type: 'Yellow Dwarf Star (G2V)',
    color: '#ffaa00',
    distance: {
      lightyears: '0.00000000',
      lightyearsScientific: '0 ly',
      au: '0.000 AU',
      km: '0 km'
    },
    mass: {
      kg: '1.989 × 10³⁰ kg',
      earthMasses: '333,000 × Earth',
      rawKg: 1.989e30
    },
    weather: {
      summary: 'Extreme thermonuclear plasma environment with violent magnetic reconnection, coronal loops, and high-velocity solar wind.',
      temperature: {
        surface: '5,505 °C (Photosphere)',
        core: '15,000,000 °C',
        corona: '1,000,000 – 3,000,000 °C'
      },
      atmosphereComposition: [
        { gas: 'Hydrogen (H₂)', percent: '73.46%' },
        { gas: 'Helium (He)', percent: '24.85%' },
        { gas: 'Oxygen (O)', percent: '0.77%' },
        { gas: 'Carbon (C)', percent: '0.29%' },
        { gas: 'Iron, Neon, Nitrogen, Silicon', percent: '0.63%' }
      ],
      winds: 'Solar winds stream outward at 400 to 800 km/s (up to 2.8 million km/h).',
      pressure: 'Photosphere: ~0.01 bar; Core: ~250 billion bar',
      phenomena: 'Coronal Mass Ejections (CMEs), Sunspots (11-year magnetic cycle), Solar Flares emitting high-energy X-rays and gamma radiation.'
    },
    metrics: {
      diameter: '1,392,700 km (109 × Earth)',
      rotationPeriod: '27 Earth days (equatorial)',
      orbitalPeriod: '230 Million Years (Galactic Orbit)',
      gravity: '274.0 m/s² (28.0 × Earth)'
    },
    description: 'The luminous heart of our solar system, containing 99.86% of all mass in the system. Its gravitational field anchors every planet, asteroid, and comet in cosmic orbit.',
    visual: {
      radius: 11.5,
      orbitRadius: 0,
      orbitSpeed: 0,
      rotationSpeed: 0.002,
      texture: 'sun'
    }
  },

  mercury: {
    id: 'mercury',
    name: 'Mercury',
    type: 'Terrestrial Planet',
    color: '#a3a3a3',
    distance: {
      lightyears: '0.00000612',
      lightyearsScientific: '6.121 × 10⁻⁶ ly',
      au: '0.387 AU',
      km: '57.9 Million km'
    },
    mass: {
      kg: '3.301 × 10²³ kg',
      earthMasses: '0.055 × Earth',
      rawKg: 3.301e23
    },
    weather: {
      summary: 'Virtually airless exosphere with the most extreme temperature swings in the solar system between sunlit blistering heat and freezing night.',
      temperature: {
        min: '-180 °C (Night)',
        avg: '167 °C',
        max: '430 °C (Day)'
      },
      atmosphereComposition: [
        { gas: 'Oxygen (O₂)', percent: '42%' },
        { gas: 'Sodium (Na)', percent: '29%' },
        { gas: 'Hydrogen (H₂)', percent: '22%' },
        { gas: 'Helium (He)', percent: '6%' },
        { gas: 'Potassium (K)', percent: '0.5%' }
      ],
      winds: 'None (no atmospheric medium to sustain wind currents).',
      pressure: '< 10⁻¹⁴ bar (ultra-high vacuum)',
      phenomena: 'Intense micrometeoroid bombardment; water ice deposits preserved in perpetually shadowed polar craters.'
    },
    metrics: {
      diameter: '4,879 km (0.38 × Earth)',
      rotationPeriod: '58.6 Earth days',
      orbitalPeriod: '88 Earth days',
      gravity: '3.7 m/s² (0.38 × Earth)',
      moons: 0
    },
    description: 'The smallest planet and closest to the Sun. Zips around the Sun at 47 km/s with an orbital period of just 88 days.',
    visual: {
      radius: 1.4,
      orbitRadius: 22,
      orbitSpeed: 0.038,
      rotationSpeed: 0.004,
      texture: 'mercury'
    }
  },

  venus: {
    id: 'venus',
    name: 'Venus',
    type: 'Terrestrial Planet',
    color: '#e8b86d',
    distance: {
      lightyears: '0.00001144',
      lightyearsScientific: '1.144 × 10⁻⁵ ly',
      au: '0.723 AU',
      km: '108.2 Million km'
    },
    mass: {
      kg: '4.867 × 10²⁴ kg',
      earthMasses: '0.815 × Earth',
      rawKg: 4.867e24
    },
    weather: {
      summary: 'Catastrophic runaway greenhouse inferno. Enveloped in an opaque blanket of dense carbon dioxide and toxic sulfuric acid clouds.',
      temperature: {
        min: '438 °C',
        avg: '464 °C (Hottest in Solar System)',
        max: '482 °C'
      },
      atmosphereComposition: [
        { gas: 'Carbon Dioxide (CO₂)', percent: '96.5%' },
        { gas: 'Nitrogen (N₂)', percent: '3.5%' },
        { gas: 'Sulfur Dioxide (SO₂)', percent: '0.015%' },
        { gas: 'Water Vapor (H₂O)', percent: '0.002%' }
      ],
      winds: 'Surface: slow breezes (~3–5 km/h); Cloud-tops: raging super-rotation exceeding 360 km/h circling the planet in 4 days.',
      pressure: '92 bar (~90 times Earth surface pressure, equivalent to 900m depth under the ocean)',
      phenomena: 'Sulfuric acid rain that evaporates into virga before touching the sizzling basalt rock; massive lightning strikes detected in cloud deck.'
    },
    metrics: {
      diameter: '12,104 km (0.95 × Earth)',
      rotationPeriod: '243 Earth days (Retrograde - spins clockwise)',
      orbitalPeriod: '224.7 Earth days',
      gravity: '8.87 m/s² (0.90 × Earth)',
      moons: 0
    },
    description: 'Often called Earth\'s sister planet in size, but transformed into a searing hellscape by an untamed runaway greenhouse effect.',
    visual: {
      radius: 2.2,
      orbitRadius: 34,
      orbitSpeed: 0.027,
      rotationSpeed: -0.002,
      texture: 'venus'
    }
  },

  earth: {
    id: 'earth',
    name: 'Earth',
    type: 'Terrestrial Planet (Habitable)',
    color: '#3b82f6',
    distance: {
      lightyears: '0.00001581',
      lightyearsScientific: '1.581 × 10⁻⁵ ly',
      au: '1.000 AU',
      km: '149.6 Million km'
    },
    mass: {
      kg: '5.972 × 10²⁴ kg',
      earthMasses: '1.000 × Earth',
      rawKg: 5.972e24
    },
    weather: {
      summary: 'Dynamic nitrogen-oxygen atmosphere sustaining an active global water cycle, protective ozone layer, and diverse climate ecosystems.',
      temperature: {
        min: '-89.2 °C (Vostok, Antarctica)',
        avg: '15 °C',
        max: '56.7 °C (Death Valley, USA)'
      },
      atmosphereComposition: [
        { gas: 'Nitrogen (N₂)', percent: '78.08%' },
        { gas: 'Oxygen (O₂)', percent: '20.95%' },
        { gas: 'Argon (Ar)', percent: '0.93%' },
        { gas: 'Carbon Dioxide (CO₂)', percent: '0.04%' },
        { gas: 'Water Vapor (H₂O)', percent: '0.1% – 4% (Variable)' }
      ],
      winds: 'Surface: 0 to 120 km/h; Tropical Cyclones: up to 300+ km/h; Upper troposphere Jet Streams: up to 400 km/h.',
      pressure: '1.013 bar (1 atm at sea level)',
      phenomena: 'Hydrological cycle (rain, snow, hail), thunderstorms, hurricanes, tornadoes, auroras (borealis & australis) powered by solar wind and magnetosphere.'
    },
    metrics: {
      diameter: '12,742 km',
      rotationPeriod: '24 hours (23h 56m sidereal)',
      orbitalPeriod: '365.25 Earth days',
      gravity: '9.807 m/s² (1.00 g)',
      moons: 1
    },
    description: 'The Blue Marble: the only known celestial harbor for biological life and liquid surface oceans in the cosmos.',
    visual: {
      radius: 2.4,
      orbitRadius: 48,
      orbitSpeed: 0.020,
      rotationSpeed: 0.015,
      tilt: 0.409, // 23.5 degrees
      texture: 'earth'
    }
  },

  moon: {
    id: 'moon',
    name: 'The Moon (Luna)',
    type: 'Natural Planetary Satellite',
    color: '#cbd5e1',
    distance: {
      lightyears: '0.00001581',
      lightyearsScientific: '1.581 × 10⁻⁵ ly',
      au: '1.000 AU (from Sun)',
      km: '384,400 km from Earth'
    },
    mass: {
      kg: '7.342 × 10²² kg',
      earthMasses: '0.0123 × Earth (1/81)',
      rawKg: 7.342e22
    },
    weather: {
      summary: 'Airless, silent world with no weather, clouds, or rain. Tightly exposed to raw solar radiation and cosmic micrometeorites.',
      temperature: {
        min: '-130 °C (Lunar Night)',
        avg: '-20 °C',
        max: '120 °C (Lunar Noon)'
      },
      atmosphereComposition: [
        { gas: 'Helium (He)', percent: '29%' },
        { gas: 'Neon (Ne)', percent: '29%' },
        { gas: 'Hydrogen (H₂)', percent: '22%' },
        { gas: 'Argon (Ar)', percent: '20%' }
      ],
      winds: 'None (vacuum).',
      pressure: '3 × 10⁻¹⁵ bar (tenuous exosphere)',
      phenomena: 'Electrostatic levitation of fine lunar dust particles near the terminator line; permanent shadow water ice in deep craters at South Pole.'
    },
    metrics: {
      diameter: '3,474 km (0.27 × Earth)',
      rotationPeriod: '27.3 Earth days (Tidally locked to Earth)',
      orbitalPeriod: '27.3 Earth days around Earth',
      gravity: '1.62 m/s² (0.166 × Earth / 1/6th g)',
      parentBody: 'Earth'
    },
    description: 'Earth\'s only permanent natural satellite. Its tidal forces stabilize Earth\'s axial tilt and govern oceanic tides.',
    visual: {
      radius: 0.75,
      orbitRadius: 5.2, // relative to Earth
      orbitSpeed: 0.065,
      rotationSpeed: 0.010,
      texture: 'moon'
    }
  },

  mars: {
    id: 'mars',
    name: 'Mars',
    type: 'Terrestrial Planet',
    color: '#ef4444',
    distance: {
      lightyears: '0.00002410',
      lightyearsScientific: '2.410 × 10⁻⁵ ly',
      au: '1.524 AU',
      km: '227.9 Million km'
    },
    mass: {
      kg: '6.417 × 10²³ kg',
      earthMasses: '0.107 × Earth',
      rawKg: 6.417e23
    },
    weather: {
      summary: 'Freezing, hyper-arid desert swept by ferocious global dust storms that can obscure the entire planet for months.',
      temperature: {
        min: '-140 °C (Winter Poles)',
        avg: '-63 °C',
        max: '20 °C (Equatorial Summer)'
      },
      atmosphereComposition: [
        { gas: 'Carbon Dioxide (CO₂)', percent: '95.32%' },
        { gas: 'Nitrogen (N₂)', percent: '2.60%' },
        { gas: 'Argon (Ar)', percent: '1.90%' },
        { gas: 'Oxygen (O₂)', percent: '0.13%' },
        { gas: 'Carbon Monoxide (CO)', percent: '0.08%' }
      ],
      winds: 'Normal winds: 10–30 km/h; Dust storm gales: up to 100 km/h; Dust devils can reach 8 km high.',
      pressure: '0.006 bar (0.6% of Earth sea level)',
      phenomena: 'Global planet-enveloping dust storms; seasonal condensation/sublimation of dry ice (CO₂) caps; wispy water-ice cirrus clouds.'
    },
    metrics: {
      diameter: '6,779 km (0.53 × Earth)',
      rotationPeriod: '24 hours 37 minutes (1 Martian Sol)',
      orbitalPeriod: '687 Earth days',
      gravity: '3.72 m/s² (0.38 × Earth)',
      moons: 2
    },
    description: 'The Red Planet, tinted by iron oxide (rust) on its surface. Home to Olympus Mons (tallest volcano in solar system at 22 km) and Valles Marineris.',
    visual: {
      radius: 1.7,
      orbitRadius: 65,
      orbitSpeed: 0.015,
      rotationSpeed: 0.014,
      tilt: 0.440, // 25.2 degrees
      texture: 'mars'
    }
  },

  asteroidBelt: {
    id: 'asteroidBelt',
    name: 'Asteroid Belt',
    type: 'Circumstellar Debris Ring',
    color: '#94a3b8',
    distance: {
      lightyears: '0.00004270',
      lightyearsScientific: '4.270 × 10⁻⁵ ly (Avg)',
      au: '2.2 – 3.2 AU (Avg 2.7 AU)',
      km: '329 to 478 Million km'
    },
    mass: {
      kg: '2.39 × 10²¹ kg (Total)',
      earthMasses: '0.0004 × Earth (~3% of the Moon)',
      rawKg: 2.39e21
    },
    weather: {
      summary: 'Deep space vacuum characterized by freezing temperatures, solar wind sputtering, and continuous micrometeoroid collisions.',
      temperature: {
        min: '-108 °C (Outer Belt)',
        avg: '-73 °C',
        max: '-35 °C (Inner Belt perihelion)'
      },
      atmosphereComposition: [
        { gas: 'Direct Cosmic Vacuum', percent: '99.9%' },
        { gas: 'Sublimated H₂O & Volatiles (Ceres plumes)', percent: '< 0.1%' }
      ],
      winds: 'None (open interplanetary space).',
      pressure: '0 bar (deep vacuum)',
      phenomena: 'Outgassing and cryogenic water ice sublimation on dwarf planet Ceres; orbital resonance gaps (Kirkwood gaps) sculpted by Jupiter\'s gravity.'
    },
    metrics: {
      diameter: 'Thickness ~ 100 Million km wide',
      rotationPeriod: 'Varied (few hours to days per asteroid)',
      orbitalPeriod: '3 to 6 Earth years',
      gravity: 'Microgravity (< 0.03 g on Ceres)',
      estimatedCount: 'Over 1.1 Million asteroids > 1 km'
    },
    description: 'The ancient primordial debris zone between Mars and Jupiter. Contains dwarf planet Ceres, Vesta, Pallas, and Hygiea.',
    visual: {
      innerRadius: 80,
      outerRadius: 104,
      count: 2200,
      orbitSpeed: 0.011
    }
  },

  jupiter: {
    id: 'jupiter',
    name: 'Jupiter',
    type: 'Gas Giant Planet',
    color: '#d97706',
    distance: {
      lightyears: '0.00008229',
      lightyearsScientific: '8.229 × 10⁻⁵ ly',
      au: '5.204 AU',
      km: '778.5 Million km'
    },
    mass: {
      kg: '1.898 × 10²⁷ kg',
      earthMasses: '317.8 × Earth (2.5× all other planets combined)',
      rawKg: 1.898e27
    },
    weather: {
      summary: 'Violent Jovian atmosphere dominated by alternating zonal jet streams, colossal ammonia storm systems, and the legendary Great Red Spot.',
      temperature: {
        cloudTops: '-110 °C',
        avg: '-145 °C (Upper layers)',
        core: '24,000 °C'
      },
      atmosphereComposition: [
        { gas: 'Molecular Hydrogen (H₂)', percent: '89.8%' },
        { gas: 'Helium (He)', percent: '10.2%' },
        { gas: 'Methane (CH₄)', percent: '0.3%' },
        { gas: 'Ammonia (NH₃)', percent: '0.026%' },
        { gas: 'Hydrogen Deuteride (HD)', percent: '0.003%' }
      ],
      winds: 'Counter-flowing jet streams reaching 400–540 km/h; Great Red Spot winds reach up to 680 km/h.',
      pressure: 'Cloud tops: ~1 bar; Increases with depth to millions of bars (transitioning into liquid metallic hydrogen).',
      phenomena: 'The Great Red Spot: an anticyclonic storm larger than Earth raging for over 350 years; titanic Jovian lightning bolts 1,000 times more powerful than Earth\'s.'
    },
    metrics: {
      diameter: '142,984 km (11.2 × Earth)',
      rotationPeriod: '9.93 hours (Fastest rotation in solar system)',
      orbitalPeriod: '11.86 Earth years',
      gravity: '24.79 m/s² (2.53 × Earth)',
      moons: 95
    },
    description: 'The colossal king of the planets. Its immense gravitational shield protects the inner planets by deflecting and capturing cometary debris.',
    visual: {
      radius: 5.8,
      orbitRadius: 124,
      orbitSpeed: 0.0085,
      rotationSpeed: 0.025,
      tilt: 0.054, // 3.1 degrees
      texture: 'jupiter'
    }
  },

  saturn: {
    id: 'saturn',
    name: 'Saturn',
    type: 'Gas Giant Planet',
    color: '#eab308',
    distance: {
      lightyears: '0.00015152',
      lightyearsScientific: '1.515 × 10⁻⁴ ly',
      au: '9.582 AU',
      km: '1,434 Million km'
    },
    mass: {
      kg: '5.683 × 10²⁶ kg',
      earthMasses: '95.2 × Earth',
      rawKg: 5.683e26
    },
    weather: {
      summary: 'Supersonic equatorial winds, golden hydrocarbon haze, and an enigmatic 30,000 km-wide hexagonal atmospheric jet stream at the North Pole.',
      temperature: {
        cloudTops: '-140 °C',
        avg: '-178 °C',
        core: '11,700 °C'
      },
      atmosphereComposition: [
        { gas: 'Molecular Hydrogen (H₂)', percent: '96.3%' },
        { gas: 'Helium (He)', percent: '3.25%' },
        { gas: 'Methane (CH₄)', percent: '0.45%' },
        { gas: 'Ammonia (NH₃)', percent: '0.012%' }
      ],
      winds: 'Supersonic equatorial jet streams blasting at up to 1,800 km/h (second fastest in the solar system).',
      pressure: 'Cloud tops: ~1 bar; Core transitions through liquid metallic hydrogen.',
      phenomena: 'Saturn\'s Hexagon: a geometric standing-wave vortex at the north pole; Great White Spots (convective mega-storms emerging every ~30 years).'
    },
    metrics: {
      diameter: '120,536 km (9.45 × Earth)',
      rotationPeriod: '10.7 hours',
      orbitalPeriod: '29.45 Earth years',
      gravity: '10.44 m/s² (1.06 × Earth)',
      moons: 146
    },
    description: 'The Jewel of the Solar System, renowned for its dazzling ring system spanning 282,000 km across yet only tens of meters thin.',
    visual: {
      radius: 4.8,
      orbitRadius: 160,
      orbitSpeed: 0.0062,
      rotationSpeed: 0.022,
      ringInner: 6.8,
      ringOuter: 12.8,
      tilt: 0.466, // ~26.7 degrees
      texture: 'saturn'
    }
  },

  uranus: {
    id: 'uranus',
    name: 'Uranus',
    type: 'Ice Giant Planet',
    color: '#06b6d4',
    distance: {
      lightyears: '0.00030360',
      lightyearsScientific: '3.036 × 10⁻⁴ ly',
      au: '19.20 AU',
      km: '2,871 Million km'
    },
    mass: {
      kg: '8.681 × 10²⁵ kg',
      earthMasses: '14.5 × Earth',
      rawKg: 8.681e25
    },
    weather: {
      summary: 'The coldest planetary atmosphere in the solar system. Pale cyan methane-rich skies with dramatic 42-year sunlight and dark seasons due to extreme sideways tilt.',
      temperature: {
        min: '-224 °C (Coldest planet atmosphere)',
        avg: '-216 °C',
        core: '4,700 °C'
      },
      atmosphereComposition: [
        { gas: 'Molecular Hydrogen (H₂)', percent: '82.5%' },
        { gas: 'Helium (He)', percent: '15.2%' },
        { gas: 'Methane (CH₄)', percent: '2.3% (gives cyan hue)' },
        { gas: 'Hydrogen Deuteride', percent: '0.009%' }
      ],
      winds: 'Retrograde equatorial winds of 100–360 km/h; Prograde high-latitude winds reaching up to 900 km/h.',
      pressure: 'Cloud deck: 1.2 bar; Mantle pressure reaches millions of bars with slushy water, ammonia, and methane ices.',
      phenomena: 'Methane clouds and storms emerging near equinox; extreme 97.8° axial tilt meaning it orbits the Sun rolling on its side.'
    },
    metrics: {
      diameter: '51,118 km (4.0 × Earth)',
      rotationPeriod: '17.2 hours (Retrograde)',
      orbitalPeriod: '84.0 Earth years',
      gravity: '8.69 m/s² (0.89 × Earth)',
      moons: 28
    },
    description: 'An icy cyan giant with a dramatic orientation: its rotational axis is tipped almost completely on its side, likely caused by an ancient cosmic collision.',
    visual: {
      radius: 3.4,
      orbitRadius: 198,
      orbitSpeed: 0.0044,
      rotationSpeed: -0.016,
      ringInner: 4.4,
      ringOuter: 5.8,
      tilt: 1.706, // ~97.8 degrees
      texture: 'uranus'
    }
  },

  neptune: {
    id: 'neptune',
    name: 'Neptune',
    type: 'Ice Giant Planet',
    color: '#3b82f6',
    distance: {
      lightyears: '0.00047548',
      lightyearsScientific: '4.755 × 10⁻⁴ ly',
      au: '30.07 AU',
      km: '4,495 Million km'
    },
    mass: {
      kg: '1.024 × 10²⁶ kg',
      earthMasses: '17.1 × Earth',
      rawKg: 1.024e26
    },
    weather: {
      summary: 'Home to the most ferocious, supersonic winds ever measured in the solar system, driving giant dark anti-cyclones and high-altitude white methane clouds.',
      temperature: {
        cloudTops: '-218 °C',
        avg: '-201 °C',
        core: '7,000 °C (Emits 2.6× more heat than it receives from Sun)'
      },
      atmosphereComposition: [
        { gas: 'Molecular Hydrogen (H₂)', percent: '80.0%' },
        { gas: 'Helium (He)', percent: '19.0%' },
        { gas: 'Methane (CH₄)', percent: '1.5% (gives deep cobalt blue)' },
        { gas: 'Hydrogen Deuteride & Ethane', percent: '0.02%' }
      ],
      winds: 'Supersonic gales exceeding 2,160 km/h (1,340 mph) — the fastest recorded planetary winds in the solar system.',
      pressure: 'Cloud level: 1 to 5 bar; Extreme mantle pressure creating diamond precipitation ("diamond rain").',
      phenomena: 'The Great Dark Spot: cyclonic storms that form and dissipate every few years; fast-moving methane cirrus clouds nicknamed "The Scooter".'
    },
    metrics: {
      diameter: '49,528 km (3.88 × Earth)',
      rotationPeriod: '16.1 hours',
      orbitalPeriod: '164.8 Earth years',
      gravity: '11.15 m/s² (1.14 × Earth)',
      moons: 16
    },
    description: 'The outermost major planet of our solar system. A striking deep azure world driven by powerful internal heat and supersonic storms.',
    visual: {
      radius: 3.3,
      orbitRadius: 236,
      orbitSpeed: 0.0034,
      rotationSpeed: 0.017,
      tilt: 0.494, // ~28.3 degrees
      texture: 'neptune'
    }
  }
};
