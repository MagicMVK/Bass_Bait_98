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
    const waterGeo = new THREE.PlaneGeometry(320, 320, 52, 52);
    waterGeo.rotateX(-Math.PI / 2);
    waterGeo.attributes.position.setUsage(THREE.DynamicDrawUsage);
    const waterBaseY = new Float32Array(waterGeo.attributes.position.count);
    for (let i = 0; i < waterBaseY.length; i++) {
      waterBaseY[i] = waterGeo.attributes.position.getY(i);
    }
    const waterMesh = new THREE.Mesh(waterGeo, matWater);
    waterMesh.renderOrder = 4;
    scene.add(waterMesh);
