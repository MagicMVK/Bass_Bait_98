    // =========================================================================
    // 4. THREE.JS SCENE, RENDERER & CONTOURED LAKE WORLD
    // =========================================================================
    const canvas = document.getElementById('gl-canvas');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(1);

    const scene = new THREE.Scene();
    const surfaceFogColor = new THREE.Color(0xc98a6b);
    const underwaterFogColor = new THREE.Color(0x165e73);
    scene.background = surfaceFogColor.clone();
    scene.fog = new THREE.Fog(surfaceFogColor.getHex(), 26, 135);

    const baseFov = 56;
    const camera = new THREE.PerspectiveCamera(baseFov, window.innerWidth / window.innerHeight, 0.1, 320);
    camera.position.set(2.5, 3.05, 4.5);

    function resizeRenderer() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (ps1State.lowres) {
        const targetH = 360;
        const targetW = Math.max(240, Math.round(targetH * (w / h)));
        renderer.setSize(targetW, targetH, false);
        gteUniforms.uGridRes.value.set(targetW * 0.5, targetH * 0.5);
      } else {
        renderer.setSize(w, h, false);
        gteUniforms.uGridRes.value.set(w * 0.22, h * 0.22);
      }
    }
    resizeRenderer();
    window.addEventListener('resize', resizeRenderer);

    const hemiLight = new THREE.HemisphereLight(0xffdfb0, 0x3b6375, 1.08);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffcf87, 1.25);
    sunLight.position.set(-14, 24, -22);
    scene.add(sunLight);

    const lanternLight = new THREE.PointLight(0xffaa44, 1.2, 11);
    lanternLight.position.set(1.45, 2.35, 0.25);
    scene.add(lanternLight);

    const matPlank = createPS1Lambert({ map: woodPlankTex });
    const matPiling = createPS1Lambert({ map: pilingTex });
    const matWater = createPS1Lambert({
      map: lakeWaterTex,
      transparent: true,
      opacity: 0.50,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const matBoat = createPS1Lambert({ map: boatHullTex });
    const matBobber = createPS1Lambert({ map: bobberTex, emissive: 0x331111, emissiveIntensity: 0.35 });
    const matCliff = createPS1Lambert({ map: cliffTex });

    // --- Dynamic Time-of-Day Sky Dome & Low-Poly Clouds ---
    const ENV_SKY_TEXTURES = {
      DAWN: makePixelTexture(16, 64, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0.0, '#383066');
        g.addColorStop(0.45, '#9d6282');
        g.addColorStop(0.75, '#f0a070');
        g.addColorStop(1.0, '#ffe399');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fff3c4';
        ctx.fillRect(6, 39, 4, 4);
      }),
      DAY: makePixelTexture(16, 64, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0.0, '#2560b8');
        g.addColorStop(0.50, '#58a6e8');
        g.addColorStop(0.84, '#a6dcf8');
        g.addColorStop(1.0, '#e3f4fc');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fffbd1';
        ctx.fillRect(5, 18, 4, 4);
      }),
      DUSK: makePixelTexture(16, 64, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0.0, '#24183d');
        g.addColorStop(0.42, '#783b5c');
        g.addColorStop(0.72, '#df7b47');
        g.addColorStop(1.0, '#f7c16c');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fff5b8';
        ctx.fillRect(5, 35, 5, 5);
      }),
      NIGHT: makePixelTexture(16, 64, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0.0, '#070b1a');
        g.addColorStop(0.55, '#131d3d');
        g.addColorStop(1.0, '#233258');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#e8f0ff';
        [[2, 8], [10, 12], [6, 22], [13, 25], [3, 29], [9, 34], [14, 7], [1, 18]].forEach(([sx, sy]) => ctx.fillRect(sx, sy, 1, 1));
        ctx.fillStyle = '#f2f5d8';
        ctx.fillRect(10, 18, 3, 3);
      })
    };
    const FJORD_SKY_TEXTURES = {
      DAWN: makePixelTexture(16, 64, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0.0, '#202e54');
        g.addColorStop(0.42, '#5c6e9e');
        g.addColorStop(0.75, '#b8a8c9');
        g.addColorStop(1.0, '#e6edf7');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fff5ea';
        ctx.fillRect(5, 42, 4, 3);
      }),
      DAY: makePixelTexture(16, 64, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0.0, '#1e4a7a');
        g.addColorStop(0.48, '#5a8eb8');
        g.addColorStop(0.82, '#a8cce3');
        g.addColorStop(1.0, '#e2f0f8');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#f2fbff';
        ctx.fillRect(6, 24, 3, 3);
      }),
      DUSK: makePixelTexture(16, 64, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0.0, '#101833');
        g.addColorStop(0.40, '#294866');
        g.addColorStop(0.72, '#596e94');
        g.addColorStop(1.0, '#a8bfd4');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#d9f2ff';
        ctx.fillRect(4, 38, 4, 3);
      }),
      NIGHT: makePixelTexture(32, 64, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0.0, '#040914');
        g.addColorStop(0.50, '#081b2e');
        g.addColorStop(1.0, '#102a3d');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        // Shimmering PS1 Aurora Borealis curtains
        for (let x = 0; x < w; x++) {
          const wave = Math.sin(x * 0.42) * 3.5 + Math.cos(x * 0.25) * 2.5;
          const y0 = Math.round(14 + wave);
          const col = (x % 3 === 0) ? 'rgba(66, 255, 168, 0.55)' : (x % 3 === 1 ? 'rgba(84, 224, 255, 0.42)' : 'rgba(164, 108, 255, 0.34)');
          ctx.fillStyle = col;
          ctx.fillRect(x, y0, 1, 14);
          ctx.fillStyle = 'rgba(180, 255, 228, 0.30)';
          ctx.fillRect(x, y0 + 8, 1, 5);
        }
        ctx.fillStyle = '#eef6ff';
        [[3, 6], [11, 10], [19, 5], [27, 11], [7, 28], [15, 32], [23, 27], [29, 20]].forEach(([sx, sy]) => ctx.fillRect(sx, sy, 1, 1));
      })
    };
    const DRAFT_SKY_PALETTES = {
      misty_bayou: {
        DAWN: ['#1e2b1d', '#49633c', '#98a66c', '#d7e0a8'],
        DAY: ['#2e523a', '#5f8a63', '#a5c49b', '#d9ebcd'],
        DUSK: ['#182418', '#3c4f31', '#857d4a', '#c9b375'],
        NIGHT: ['#060d08', '#102116', '#1e3826', '#2c4d35']
      },
      dead_sea: {
        DAWN: ['#4a3552', '#a86b7a', '#ebaa84', '#fff0c4'],
        DAY: ['#2d7599', '#6ab8d6', '#b8e8f0', '#f7f4e4'],
        DUSK: ['#3a2540', '#8f4f5c', '#e08d58', '#f5d493'],
        NIGHT: ['#0b1224', '#182b47', '#2b4a66', '#456b7d']
      },
      brine_pool: {
        DAWN: ['#1a0b33', '#491d73', '#8c3eb8', '#52f0ff'],
        DAY: ['#1c0f40', '#482685', '#7e48b8', '#78f0ff'],
        DUSK: ['#140829', '#3b145c', '#7a2fa3', '#46e0e8'],
        NIGHT: ['#080314', '#170a33', '#2e1659', '#2b6e85']
      },
      monolith_basin: {
        DAWN: ['#121426', '#2b2f57', '#665b78', '#d9b566'],
        DAY: ['#1c2142', '#3a4270', '#6d7399', '#c9be9e'],
        DUSK: ['#0d0e1c', '#252445', '#52445c', '#ba9044'],
        NIGHT: ['#05060d', '#0f1124', '#1f2242', '#473c29']
      },
      deepsea_trench: {
        DAWN: ['#040712', '#0b1530', '#182b4f', '#3d2424'],
        DAY: ['#060d1f', '#102247', '#1e3c6b', '#2b4f78'],
        DUSK: ['#03060f', '#091229', '#19223d', '#4a2018'],
        NIGHT: ['#020308', '#050a18', '#0d1833', '#29110d']
      }
    };
    const draftSkyTexCache = {};
    function makeDraftSkyTextures(areaId) {
      if (draftSkyTexCache[areaId]) return draftSkyTexCache[areaId];
      const pal = DRAFT_SKY_PALETTES[areaId] || DRAFT_SKY_PALETTES.misty_bayou;
      const set = {};
      Object.keys(pal).forEach((period) => {
        const stops = pal[period];
        set[period] = makePixelTexture(16, 64, (ctx, w, h) => {
          const g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0.0, stops[0]);
          g.addColorStop(0.42, stops[1]);
          g.addColorStop(0.76, stops[2]);
          g.addColorStop(1.0, stops[3]);
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
          if (period === 'NIGHT' || areaId === 'brine_pool' || areaId === 'deepsea_trench') {
            ctx.fillStyle = areaId === 'monolith_basin' ? '#ffe08a' : (areaId === 'deepsea_trench' ? '#ff8b66' : '#c8f8ff');
            [[2, 8], [10, 12], [6, 22], [13, 25], [3, 30], [9, 34]].forEach(([sx, sy]) => ctx.fillRect(sx, sy, 1, 1));
          }
        });
      });
      draftSkyTexCache[areaId] = set;
      return set;
    }
    function getAreaSkyTexture(period) {
      if (activeAreaId === 'frost_fjord') {
        return FJORD_SKY_TEXTURES[period] || FJORD_SKY_TEXTURES.DUSK;
      }
      if (DRAFT_SKY_PALETTES[activeAreaId]) {
        const set = makeDraftSkyTextures(activeAreaId);
        return set[period] || set.DUSK;
      }
      return ENV_SKY_TEXTURES[period] || ENV_SKY_TEXTURES.DUSK;
    }
    const skyTex = ENV_SKY_TEXTURES.DUSK;
    const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, color: 0xffffff, side: THREE.BackSide, fog: false });
    const skyDome = new THREE.Mesh(new THREE.SphereGeometry(210, 14, 10), skyMat);
    scene.add(skyDome);

    const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffc794, transparent: true, opacity: 0.72, fog: false });
    for (let i = 0; i < 10; i++) {
      const cGroup = new THREE.Group();
      const ang = Math.PI + 0.2 + (i / 9) * (Math.PI - 0.4);
      cGroup.position.set(Math.cos(ang) * 98, 22 + (i % 3) * 5, Math.sin(ang) * 98);
      const puff1 = new THREE.Mesh(new THREE.BoxGeometry(11, 2.2, 4.5), cloudMat);
      const puff2 = new THREE.Mesh(new THREE.BoxGeometry(7, 2.8, 3.5), cloudMat);
      puff2.position.set(1.8, 1.2, 0);
      cGroup.add(puff1, puff2);
      cGroup.lookAt(0, 22, 0);
      scene.add(cGroup);
    }

    // --- Reusable 3D PS1 Rain Streaks ---
    const RAIN_COUNT = 220;
    const rainPositions = new Float32Array(RAIN_COUNT * 2 * 3);
    const rainData = new Array(RAIN_COUNT);
    for (let i = 0; i < RAIN_COUNT; i++) {
      rainData[i] = {
        x: (Math.random() - 0.5) * 22,
        y: Math.random() * 16,
        z: (Math.random() - 0.5) * 22,
        spd: 14 + Math.random() * 8
      };
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
    const rainMat = new THREE.LineBasicMaterial({ color: 0xb8dcff, transparent: true, opacity: 0.45 });
    const rainSystem = new THREE.LineSegments(rainGeo, rainMat);
    rainSystem.visible = false;
    rainSystem.frustumCulled = false;
    scene.add(rainSystem);

    // --- Translucent Shimmering Lake Surface (y = 0) ---
    const waterGeo = new THREE.PlaneGeometry(320, 320, 32, 32);
    waterGeo.rotateX(-Math.PI / 2);
    waterGeo.attributes.position.setUsage(THREE.DynamicDrawUsage);
    const waterBaseY = new Float32Array(waterGeo.attributes.position.count);
    for (let i = 0; i < waterBaseY.length; i++) {
      waterBaseY[i] = waterGeo.attributes.position.getY(i);
    }
    const waterMesh = new THREE.Mesh(waterGeo, matWater);
    waterMesh.renderOrder = 4;
    scene.add(waterMesh);
