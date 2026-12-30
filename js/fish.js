    // =========================================================================
    // 5. 15 DISTINCT LOFTED PS1 FISH MODELS & BALANCED SPECIES TABLE
    // =========================================================================
    const SPECIES_TABLE = [
      { id: 'bluegill', name: 'COPPER BLUEGILL', zone: 'LILY SHALLOWS', prefDepth: -1.1,     bottomOffset: 0.55, jumpChance: 0.08, habit: 'SCHOOLER', favBaits: [0, 1], sizeClass: 0, picky: false, rare: false, minHook: 0, staminaScale: 1.00, minLb: 0.6, maxLb: 2.2,  power: 0.72, scale: 0.84, cashBase: 24 },
      { id: 'crappie',  name: 'BLACK CRAPPIE',   zone: 'LILY SHALLOWS', prefDepth: -1.4,     bottomOffset: 0.60, jumpChance: 0.10, habit: 'SCHOOLER', favBaits: [0, 2], sizeClass: 0, picky: false, rare: false, minHook: 0, staminaScale: 1.00, minLb: 1.1, maxLb: 3.6,  power: 0.82, scale: 0.94, cashBase: 34 },
      { id: 'perch',    name: 'YELLOW PERCH',    zone: 'LILY SHALLOWS', prefDepth: -1.6,     bottomOffset: 0.60, jumpChance: 0.05, habit: 'SCHOOLER', favBaits: [0, 2], sizeClass: 0, picky: false, rare: false, minHook: 0, staminaScale: 1.00, minLb: 0.5, maxLb: 2.4,  power: 0.75, scale: 0.85, cashBase: 30 },
      { id: 'bass',     name: 'LARGEMOUTH BASS', zone: 'SUNKEN TIMBER', prefDepth: -2.0,     bottomOffset: 0.75, jumpChance: 0.28, habit: 'AMBUSH',   favBaits: [1, 2], sizeClass: 1, picky: false, rare: false, minHook: 0, staminaScale: 1.35, minLb: 2.8, maxLb: 9.2,  power: 1.00, scale: 1.18, cashBase: 60 },
      { id: 'pickerel', name: 'CHAIN PICKEREL',  zone: 'SUNKEN TIMBER', prefDepth: -1.8,     bottomOffset: 0.70, jumpChance: 0.22, habit: 'AMBUSH',   favBaits: [1, 2], sizeClass: 1, picky: false, rare: false, minHook: 0, staminaScale: 1.35, minLb: 2.5, maxLb: 7.4,  power: 1.08, scale: 1.22, cashBase: 72 },
      { id: 'trout',    name: 'RAINBOW TROUT',   zone: 'OLD BRIDGE',    prefDepth: -2.2,     bottomOffset: 0.80, jumpChance: 0.36, habit: 'JUMPER',   favBaits: [0, 2], sizeClass: 1, picky: false, rare: false, minHook: 0, staminaScale: 1.35, minLb: 1.5, maxLb: 8.0,  power: 1.00, scale: 1.05, cashBase: 68 },
      { id: 'walleye',  name: 'WALLEYE',         zone: 'DEEP ROCKS',    prefDepth: 'BOTTOM', bottomOffset: 0.95, jumpChance: 0.04, habit: 'BOTTOM',   favBaits: [2, 3], sizeClass: 1, picky: true,  rare: false, minHook: 0, staminaScale: 1.50, minLb: 2.0, maxLb: 12.0, power: 1.05, scale: 1.15, cashBase: 86 },
      { id: 'carp',     name: 'MIRROR CARP',     zone: 'STUMP SWAMP',   prefDepth: 'BOTTOM', bottomOffset: 0.85, jumpChance: 0.06, habit: 'BOTTOM',   favBaits: [0, 3], sizeClass: 2, picky: false, rare: false, minHook: 0, staminaScale: 1.65, minLb: 6.0, maxLb: 30.0, power: 1.15, scale: 1.35, cashBase: 98 },
      { id: 'gar',      name: 'LONGNOSE GAR',    zone: 'STUMP SWAMP',   prefDepth: -1.2,     bottomOffset: 0.65, jumpChance: 0.30, habit: 'AMBUSH',   favBaits: [1, 2], sizeClass: 2, picky: true,  rare: false, minHook: 0, staminaScale: 1.65, minLb: 4.0, maxLb: 22.0, power: 1.20, scale: 1.25, cashBase: 128 },
      { id: 'catfish',  name: 'CHANNEL CATFISH', zone: 'DEEP ROCKS',    prefDepth: 'BOTTOM', bottomOffset: 0.65, jumpChance: 0.00, habit: 'BOTTOM',   favBaits: [0, 3], sizeClass: 2, picky: true,  rare: false, minHook: 0, staminaScale: 1.75, minLb: 5.5, maxLb: 18.5, power: 1.22, scale: 1.40, cashBase: 118 },
      { id: 'striper',  name: 'TROPHY STRIPER',  zone: 'DEEP ROCKS',    prefDepth: -4.2,     bottomOffset: 1.10, jumpChance: 0.15, habit: 'AMBUSH',   favBaits: [2, 3], sizeClass: 2, picky: true,  rare: false, minHook: 0, staminaScale: 1.85, minLb: 9.0, maxLb: 28.0, power: 1.34, scale: 1.56, cashBase: 175 },
      { id: 'sturgeon', name: 'LAKE STURGEON',   zone: 'THE ABYSS',     prefDepth: 'BOTTOM', bottomOffset: 0.85, jumpChance: 0.12, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 2, picky: true,  rare: false, minHook: 0, staminaScale: 2.05, minLb: 20,  maxLb: 70.0, power: 1.38, scale: 1.60, cashBase: 255 },
      { id: 'goldbass', name: 'GOLDEN BASS',     zone: 'LILY SHALLOWS', prefDepth: -1.6,     bottomOffset: 0.70, jumpChance: 0.32, habit: 'JUMPER',   favBaits: [1],    sizeClass: 2, picky: true,  rare: true,  minHook: 1, staminaScale: 2.30, minLb: 7.0, maxLb: 13.0, power: 1.58, scale: 1.30, cashBase: 580 },
      { id: 'ghostkoi', name: 'GHOST KOI',       zone: 'OLD BRIDGE',    prefDepth: -1.5,     bottomOffset: 0.75, jumpChance: 0.18, habit: 'SCHOOLER', favBaits: [0],    sizeClass: 2, picky: true,  rare: true,  minHook: 1, staminaScale: 2.60, minLb: 10,  maxLb: 24.0, power: 1.68, scale: 1.40, cashBase: 860 },
      { id: 'oldmoss',  name: 'OLD MOSS',        zone: 'THE ABYSS',     prefDepth: 'BOTTOM', bottomOffset: 1.00, jumpChance: 0.08, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 2, picky: true,  rare: true,  minHook: 2, staminaScale: 4.00, minLb: 80,  maxLb: 140,  power: 2.30, scale: 2.30, cashBase: 2400 }
    ];

    const LOOKS = {
      bluegill: ['#102a5c', '#2f8f9a', '#ff7a12', '#1d5a8c', 1.05, 0.92, 0.22, 'bars'],
      crappie:  ['#4a4f58', '#d4dbe2', '#ffffff', '#c9ced6', 1.25, 0.74, 0.20, 'speck'],
      bass:     ['#12300c', '#6fae2e', '#f2eec0', '#3f6a1e', 1.65, 0.56, 0.38, 'stripe'],
      pickerel: ['#3a5208', '#d6c22c', '#fff3a0', '#d0661a', 2.45, 0.30, 0.22, 'chain'],
      catfish:  ['#150f0c', '#5a4636', '#c9a98a', '#241a14', 1.90, 0.38, 0.58, 'plain'],
      striper:  ['#0b3a78', '#d2e4f4', '#ffffff', '#26507e', 2.15, 0.56, 0.34, 'lines'],
      perch:    ['#3b4a10', '#f4c81e', '#fff1a8', '#e2621a', 1.25, 0.58, 0.26, 'bars'],
      trout:    ['#2f5a48', '#e07a90', '#f4e6e0', '#9a6a72', 1.75, 0.42, 0.26, 'speck'],
      walleye:  ['#3a3414', '#a8913a', '#eee6c0', '#6e5c20', 1.95, 0.40, 0.30, 'speck'],
      carp:     ['#4a2e0c', '#c88a28', '#f0d488', '#8a4a18', 1.75, 0.66, 0.42, 'plain'],
      gar:      ['#2c3a26', '#8a9466', '#e0dcc0', '#5a5030', 3.10, 0.24, 0.22, 'speck'],
      sturgeon: ['#23272c', '#616a70', '#cfd2cc', '#3a4046', 3.00, 0.36, 0.36, 'lines'],
      goldbass: ['#a86a00', '#ffd21e', '#fff6b0', '#ff9a00', 1.70, 0.60, 0.38, 'stripe'],
      ghostkoi: ['#c8d0e0', '#ffffff', '#ffffff', '#ff5a3c', 1.90, 0.56, 0.40, 'speck'],
      oldmoss:  ['#06170f', '#1f5a3a', '#7a9a5a', '#8a1c14', 2.80, 0.55, 0.55, 'chain']
    };

    function getFishHalfHeight(sp, scale) {
      return LOOKS[sp.id][5] * 0.5 * scale;
    }

    const SHAPE = {
      bluegill: [0.8, 1, 0.8], crappie: [0.8, 0.82, 1.1], bass: [1.2, 1.08, 1.6],
      pickerel: [1.3, 0.85, 1.5], catfish: [1.1, 0.95, 2.4], striper: [1.1, 0.9, 0.9],
      perch: [0.9, 1, 0.9], trout: [1, 0.9, 1], walleye: [1, 0.95, 1.2],
      carp: [1.3, 1, 1.4], gar: [1.4, 0.9, 1.1], sturgeon: [1, 1, 0.7],
      goldbass: [1.2, 1.08, 1.6], ghostkoi: [1.2, 1, 1.4], oldmoss: [1.4, 1.25, 2.2]
    };

    const PROFILE = [
      [0, 0.17, 0.12], [0.08, 0.19, 0.2], [0.2, 0.34, 0.45], [0.36, 0.72, 0.8],
      [0.52, 0.98, 1], [0.68, 0.94, 0.98], [0.8, 0.74, 0.85], [0.9, 0.48, 0.62],
      [0.97, 0.26, 0.36], [1, 0.08, 0.1]
    ];

    const skinCache = {};
    function fishSkin(id) {
      const [back, side, belly, , , , , mark] = LOOKS[id];
      return skinCache[id] || (skinCache[id] = makePixelTexture(256, 128, (c, w, h) => {
        const g = c.createLinearGradient(0, 0, 0, h);
        [[0, back], [0.25, back], [0.48, side], [0.72, belly], [1, belly]].forEach(([p, col]) => g.addColorStop(p, col));
        c.fillStyle = g; c.fillRect(0, 0, w, h);
        c.lineWidth = 1; c.strokeStyle = 'rgba(0,0,0,.18)';
        for (let y = 14; y < 104; y += 7) for (let x = (y % 14 ? 8 : 12); x < 180; x += 8) { c.beginPath(); c.arc(x, y, 4, -1.3, 1.3); c.stroke(); }
        c.fillStyle = c.strokeStyle = 'rgba(12,24,14,.75)';
        const R = (i, n) => (Math.sin(i * 91.7) * 4375.5 % 1 + 1) % 1 * n;
        if (mark === 'bars') for (let x = 40; x < 180; x += 26) { c.globalAlpha = 0.8; c.fillRect(x, 8, 11, 84); }
        if (mark === 'speck') for (let i = 0; i < 150; i++) c.fillRect(8 + R(i, 190), 12 + R(i + 300, 84), 7, 6);
        if (mark === 'stripe') for (let x = 8; x < 196; x += 7) c.fillRect(x, 52 + R(x, 9), 12, 15 + R(x + 5, 8));
        if (mark === 'chain') { c.lineWidth = 3; for (let x = 10; x < 190; x += 18) for (let y = 24; y < 88; y += 20) { c.beginPath(); c.ellipse(x + (y % 40 ? 9 : 0), y, 9, 8, 0, 0, 7); c.stroke(); } }
        if (mark === 'lines') for (let y = 36; y < 88; y += 10) c.fillRect(10, y, 184, 4);
        c.globalAlpha = 1;
        c.lineWidth = 3; c.strokeStyle = 'rgba(0,0,0,.55)';
        c.beginPath(); c.arc(176, 66, 34, -1.1, 1.1); c.stroke();
        c.beginPath(); c.moveTo(256, 68); c.lineTo(mark === 'stripe' ? 214 : 232, 80); c.stroke();
        if (id === 'bluegill') { c.fillStyle = '#0a1020'; c.beginPath(); c.ellipse(186, 56, 10, 8, 0, 0, 7); c.fill(); }
      }));
    }

    function buildFishMesh(species, scaleOverride = null) {
      const id = species.id;
      const [, , , finCol, L, H, W] = LOOKS[id];
      const g = new THREE.Group();
      const N = 14, pos = [], uv = [], idx = [];
      PROFILE.forEach(([p, ph0, pw0]) => {
        const [wrist, headK, snout] = SHAPE[id];
        const m = p < 0.25 ? wrist : p > 0.9 ? snout : p > 0.7 ? headK : 1;
        const ph = ph0 * m, pw = pw0 * (p > 0.9 ? snout : 1);
        for (let k = 0; k <= N; k++) {
          const a = k / N * Math.PI * 2;
          const y = Math.cos(a) * ph * H / 2 * (Math.cos(a) < 0 ? 1.08 : 1);
          pos.push(Math.sin(a) * pw * W / 2, y, (p - 0.5) * L);
          uv.push(p, 0.5 + y / H * 0.96);
        }
      });
      for (let r = 0; r < PROFILE.length - 1; r++) for (let k = 0; k < N; k++) {
        const a = r * (N + 1) + k, b = a + N + 1;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
      const geo = new THREE.BufferGeometry();
      const posAttr = new THREE.Float32BufferAttribute(pos, 3);
      posAttr.setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute('position', posAttr);
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geo.setIndex(idx); geo.computeVertexNormals();
      const skin = fishSkin(id);
      const bodyMesh = new THREE.Mesh(geo, createPS1Lambert({ map: skin, side: THREE.DoubleSide, emissive: 0xffffff, emissiveIntensity: 0.38 }));
      bodyMesh.material.emissiveMap = skin;
      bodyMesh.frustumCulled = false;
      g.add(bodyMesh);

      const finMat = createPS1Lambert({ color: new THREE.Color(finCol).getHex(), side: THREE.DoubleSide });
      const fin = (pts, parent = g) => {
        const sh = new THREE.Shape();
        pts.forEach(([z, y], i) => sh[i ? 'lineTo' : 'moveTo'](z, y));
        const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), finMat);
        m.rotation.y = -Math.PI / 2; parent.add(m); return m;
      };
      const h = H / 2, l = L;
      if (id === 'pickerel') fin([[-0.34 * l, h * 0.45], [-0.36 * l, h * 1.8], [-0.27 * l, h * 1.6], [-0.2 * l, h * 0.8]]);
      else if (id === 'catfish') { fin([[0.02 * l, h * 0.9], [0.06 * l, h * 2], [0.14 * l, h * 0.85]]); fin([[-0.3 * l, h * 0.35], [-0.27 * l, h * 0.8], [-0.2 * l, h * 0.55]]); }
      else fin([[-0.25 * l, h * 0.65], [-0.22 * l, h * 1.25], [-0.13 * l, h * 1.15], [-0.07 * l, h * 1.5], [-0.02 * l, h * 1.2], [0.04 * l, h * 1.55], [0.1 * l, h * 1.3], [0.16 * l, h * 0.85]]);
      fin([[-0.3 * l, -h * 0.4], [-0.3 * l, -h * 1.25], [-0.18 * l, -h * 1.2], [-0.08 * l, -h * 0.85]]);
      fin([[0.08 * l, -h * 0.85], [0.0, -h * 1.45], [0.14 * l, -h * 0.85]]);
      [-1, 1].forEach((sd) => {
        const p = fin([[0, 0], [-0.17 * l, 0.02], [-0.14 * l, -h * 0.55], [-0.03 * l, -h * 0.3]]);
        p.position.set(sd * W * 0.5, -h * 0.2, 0.16 * l); p.rotation.y += sd * 0.35;
        const eyeX = sd * W * 0.27, eyeY = h * 0.2, eyeZ = 0.38 * l;
        const iris = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 6), new THREE.MeshBasicMaterial({ color: id === 'catfish' ? 0xc9a94a : 0xffc52e }));
        iris.position.set(eyeX, eyeY, eyeZ);
        const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 5), new THREE.MeshBasicMaterial({ color: 0x050505 }));
        pupil.position.set(eyeX + sd * 0.038, eyeY, eyeZ + 0.008);
        g.add(iris, pupil);
        if (['catfish', 'carp', 'sturgeon', 'ghostkoi', 'oldmoss'].includes(id)) [[0.34, 0.04, -0.04], [0.16, -0.14, -0.1]].forEach(([ex, ey, ez]) => {
          const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(sd * W * 0.14, -h * 0.3, 0.47 * l), new THREE.Vector3(sd * ex, ey - 0.05, 0.56 * l), new THREE.Vector3(sd * (ex + 0.1), ey - 0.12, 0.47 * l + ez));
          g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 6, 0.011, 4), createPS1Lambert({ color: 0x23262b })));
        });
      });

      const tailPivot = new THREE.Group();
      tailPivot.position.set(0, 0, -0.48 * l);
      const forked = ['trout', 'walleye', 'carp', 'perch', 'ghostkoi', 'striper', 'crappie', 'catfish', 'pickerel'].includes(id);
      fin(forked ? [[0.04, h * 0.18], [-0.22 * l, h * 0.95], [-0.14 * l, 0], [-0.22 * l, -h * 0.95], [0.04, -h * 0.18]]
                 : [[0.04, h * 0.18], [-0.19 * l, h * 0.8], [-0.22 * l, 0], [-0.19 * l, -h * 0.8], [0.04, -h * 0.18]], tailPivot);
      g.add(tailPivot);

      const rest = geo.attributes.position.array.slice();
      bodyMesh.onBeforeRender = () => {
        const a = geo.attributes.position, amp = tailPivot.rotation.y;
        const bend = (z) => { const k = Math.max(0, 0.2 - z / L); return amp * k * k * L * 0.42; };
        for (let i = 0; i < a.count; i++) a.setX(i, rest[i * 3] + bend(rest[i * 3 + 2]));
        a.needsUpdate = true;
        tailPivot.position.x = bend(-0.48 * L);
      };

      g.userData.tailPivot = tailPivot;
      g.scale.setScalar(scaleOverride !== null ? scaleOverride : species.scale);
      scene.add(g);
      return g;
    }

    const spot = (deg, d) => ({ x: Math.sin(deg * Math.PI / 180) * d, z: -Math.cos(deg * Math.PI / 180) * d });
    const AREAS = [
      [-112, -72, 10, 40, ['carp', 'gar', 'catfish', 'bluegill']],
      [-68, -28,  11, 34, ['bluegill', 'crappie', 'perch', 'bass', 'carp']],
      [-22, 22,   12, 29, ['bass', 'pickerel', 'perch', 'crappie']],
      [28, 68,    14, 42, ['walleye', 'trout', 'striper', 'catfish']],
      [74, 112,   11, 40, ['trout', 'perch', 'walleye', 'pickerel']],
      [-25, 25,   44, 60, ['sturgeon', 'striper', 'catfish', 'gar']]
    ];
    const HABITAT_FISH_SPAWNS = [];
    AREAS.forEach(([a0, a1, d0, d1, list]) => list.forEach((id, i) => {
      const k = (i + 0.5) / list.length;
      HABITAT_FISH_SPAWNS.push({ speciesIdx: SPECIES_TABLE.findIndex((s) => s.id === id), depthOffset: 0.7 + (i % 3) * 0.4, ...spot(a0 + (a1 - a0) * k, d0 + (d1 - d0) * ((i * 0.37) % 1)) });
    }));

    const RARES = [
      ['goldbass', -52, 27, 1],
      ['ghostkoi', 101, 33, 0],
      ['oldmoss',    6, 58, 3]
    ];
    RARES.forEach(([id, a, d, bait]) => HABITAT_FISH_SPAWNS.push({ speciesIdx: SPECIES_TABLE.findIndex((s) => s.id === id), depthOffset: 1.0, rareBait: bait, ...spot(a, d) }));

    const ambientFish = HABITAT_FISH_SPAWNS.map((cfg, i) => {
      const sp = SPECIES_TABLE[cfg.speciesIdx];
      const sc = sp.scale * 0.92;
      const mesh = buildFishMesh(sp, sc);
      const halfH = getFishHalfHeight(sp, sc);
      const patrolCeiling = -(halfH * 1.45 + 0.08);
      const bedY = getLakebedY(cfg.x, cfg.z);
      const startY = Math.min(patrolCeiling, Math.max(bedY + halfH + 0.12, bedY + cfg.depthOffset));
      const anchor = new THREE.Vector3(cfg.x, startY, cfg.z);
      mesh.position.copy(anchor);
      return {
        mesh,
        anchor,
        depthOffset: cfg.depthOffset,
        zone: sp.zone,
        speciesIdx: cfg.speciesIdx,
        phase: i * 1.15,
        speed: sp.habit === 'AMBUSH' ? 0.28 : sp.habit === 'BOTTOM' ? 0.36 : 0.54 + (i % 3) * 0.14,
        heading: i * 1.1,
        rareBait: cfg.rareBait,
        interest: 0
      };
    });

    const finderRings = ambientFish.filter((f) => f.rareBait !== undefined).map((f) => {
      const r = new THREE.Mesh(new THREE.RingGeometry(1.5, 1.9, 16), new THREE.MeshBasicMaterial({ color: 0xff40ff, side: THREE.DoubleSide }));
      r.rotation.x = -Math.PI / 2; r.position.set(f.anchor.x, 0.2, f.anchor.z); r.visible = false; scene.add(r); return r;
    });

    const fighterMeshes = SPECIES_TABLE.map((sp) => {
      const m = buildFishMesh(sp, sp.scale);
      m.visible = false;
      return m;
    });
    let fighterFishGroup = fighterMeshes[3];
