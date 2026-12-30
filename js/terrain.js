    // --- Contoured 3D Pond / Fjord Bed Heightmap ---
    function getHomeLakebedY(x, z) {
      const shore = 2.2 + Math.max(0, Math.abs(x) - 3) * 0.8;
      if (z > shore) {
        return Math.min(2.6, -1.2 + (z - shore) * 0.34);
      }
      const distOut = Math.max(0, -z);
      let y = -1.65 - Math.min(6.4, distOut * 0.145);

      const leftShelf = Math.max(0, Math.min(1, (-x - 4.0) / 14.0)) * Math.max(0, Math.min(1, (32 - distOut) / 20.0));
      y += leftShelf * 2.55;

      const rightDrop = Math.max(0, Math.min(1, (x - 5.0) / 14.0));
      const farDrop = Math.max(0, Math.min(1, (distOut - 24.0) / 18.0));
      y -= (rightDrop * 2.6 + farDrop * 3.1);

      y += Math.sin(x * 0.16) * Math.cos(z * 0.15) * 0.65;
      y += Math.sin(x * 0.42 + z * 0.35) * 0.22;

      const radial = Math.hypot(x, z + 12);
      if (radial > 82) {
        y += (radial - 82) * 0.38;
      }

      if (radial <= 82) y = Math.min(y, -1.4);
      return Math.max(-12.5, Math.min(3.5, y));
    }

    function getFjordBedY(x, z) {
      const shore = 2.0 + Math.max(0, Math.abs(x) - 3.5) * 0.72;
      if (z > shore) {
        return Math.min(4.0, -1.6 + (z - shore) * 0.46);
      }
      const distOut = Math.max(0, -z);
      let y = -2.2 - Math.min(10.5, distOut * 0.26);

      // Shallow icy shelf on the left & kelp cove far-left
      const iceShelf = Math.max(0, Math.min(1, (-x - 4.5) / 16.0)) * Math.max(0, Math.min(1, (34 - distOut) / 22.0));
      y += iceShelf * 4.4;

      // Jagged basalt reef ledge on the right
      const reefDrop = Math.max(0, Math.min(1, (x - 5.0) / 16.0));
      y -= reefDrop * 2.8;

      // Dramatic deep fjord trench plunging toward -22m far out in center
      const trenchCenter = Math.max(0, 1 - Math.abs(x) / 34.0);
      const trenchFar = Math.max(0, Math.min(1, (distOut - 28.0) / 24.0));
      y -= trenchCenter * trenchFar * 8.6;

      y += Math.sin(x * 0.14 + 0.5) * Math.cos(z * 0.13) * 0.85;
      y += Math.sin(x * 0.38 - z * 0.31) * 0.30;

      const radial = Math.hypot(x, z + 12);
      if (radial > 86) {
        y += (radial - 86) * 0.52;
      }

      if (radial <= 86) y = Math.min(y, -1.7);
      return Math.max(-22.0, Math.min(4.2, y));
    }

    function getLakebedY(x, z) {
      return activeAreaId === 'frost_fjord' ? getFjordBedY(x, z) : getHomeLakebedY(x, z);
    }

    // Pier & boat collision avoidance so neither fish nor lure clips through scenery
    function clampAwayFromScenery(pos) {
      const bx = pos.x - (-4.4), bz = pos.z - (-1.8);
      const bDist = Math.hypot(bx, bz);
      if (bDist < 3.4) {
        const push = (3.4 - bDist) / (bDist || 1);
        pos.x += bx * push;
        pos.z += bz * push;
      }
      if (pos.x > -2.3 && pos.x < 2.3 && pos.z > -1.0 && pos.z < 9.0) {
        pos.z = -1.1;
      }
    }

    const bedGeo = new THREE.PlaneGeometry(300, 300, 76, 76);
    bedGeo.rotateX(-Math.PI / 2);
    const bedPos = bedGeo.attributes.position;
    const bedColors = new Float32Array(bedPos.count * 3);
    const cTmp = new THREE.Color();
    bedGeo.setAttribute('color', new THREE.BufferAttribute(bedColors, 3));

    const lakeBed = new THREE.Mesh(bedGeo, createPS1Lambert({ map: bedTex, vertexColors: true }));
    scene.add(lakeBed);

    function rebuildLakebedGeometry(areaId = activeAreaId) {
      const isFjord = areaId === 'frost_fjord';
      const yFn = isFjord ? getFjordBedY : getHomeLakebedY;
      for (let i = 0; i < bedPos.count; i++) {
        const bx = bedPos.getX(i);
        const bz = bedPos.getZ(i);
        const by = yFn(bx, bz);
        bedPos.setY(i, by);

        if (isFjord) {
          if (by > 0.35) cTmp.setHex(0xdcebf5);
          else if (by > -1.2) cTmp.setHex(0x6c7c8c);
          else if (by > -4.5) cTmp.setHex(0x4b6275);
          else if (by > -11.0) cTmp.setHex(0x283a4d);
          else cTmp.setHex(0x111d2b);
        } else {
          if (by > 0.15) cTmp.setHex(0x4b7d3c);
          else if (by > -2.5) cTmp.setHex(0xc4a872);
          else if (by > -6.2) cTmp.setHex(0x6e7852);
          else cTmp.setHex(0x283f54);
        }
        bedColors[i * 3] = cTmp.r;
        bedColors[i * 3 + 1] = cTmp.g;
        bedColors[i * 3 + 2] = cTmp.b;
      }
      bedPos.needsUpdate = true;
      bedGeo.attributes.color.needsUpdate = true;
      bedGeo.computeVertexNormals();
      lakeBed.material.map = isFjord ? fjordBedTex : bedTex;
      lakeBed.material.needsUpdate = true;
    }
    rebuildLakebedGeometry('home_lake');

    // Area World Groups (toggled cleanly on travel)
    const homeWorldGroup = new THREE.Group();
    scene.add(homeWorldGroup);
    const fjordWorldGroup = new THREE.Group();
    fjordWorldGroup.visible = false;
    scene.add(fjordWorldGroup);

    // Camera-to-bait/fish occlusion registry (excludes terrain, water, sky, ridges, fish & angler)
    const areaOccluders = { home_lake: [], frost_fjord: [], shared: [] };
    function registerOccluder(obj, bucket = 'shared') {
      const list = areaOccluders[bucket] || areaOccluders.shared;
      obj.traverse((child) => {
        if (child && child.isMesh && child.geometry) {
          if (!child.geometry.boundingSphere) child.geometry.computeBoundingSphere();
          list.push(child);
        }
      });
    }

    // Underwater Sunbeams (God Rays)
    const rayMat = new THREE.MeshBasicMaterial({
      color: 0xa6f3ff,
      transparent: true,
      opacity: 0.075,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    [[-10, -14], [-2, -22], [7, -28], [14, -36], [-6, -34], [2, -44], [-18, -46], [8, -56]].forEach(([rx, rz]) => {
      const ray = new THREE.Mesh(new THREE.ConeGeometry(3.2, 11.5, 5, 1, true), rayMat);
      ray.position.set(rx, -3.8, rz);
      ray.rotation.z = 0.22;
      homeWorldGroup.add(ray);
    });

    // Habitat 1: Lily Pad Shallows & Cattail Reeds (expanded outer pads)
    const lilyMat = createPS1Lambert({ color: 0x389c42, side: THREE.DoubleSide });
    const lotusMat = createPS1Lambert({ color: 0xff85c2 });
    const reedMat = createPS1Lambert({ color: 0x5c8c38 });
    const cattailMat = createPS1Lambert({ color: 0x5c361e });
    const lilyCoords = [
      [-8.5, -8], [-12, -12], [-7.8, -15], [-15.5, -10.5], [-11.8, -19], [-17.5, -17], [-9.2, -23], [-14.5, -26],
      [-22, -30], [-14, -35], [-26, -38], [-18.5, -42], [-29, -46], [-21, -50], [-33, -34], [-12, -46]
    ];
    lilyCoords.forEach(([lx, lz], idx) => {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.82 + (idx % 3) * 0.14, 0.82 + (idx % 3) * 0.14, 0.04, 7), lilyMat);
      pad.position.set(lx, 0.03, lz);
      pad.rotation.y = idx * 0.9;
      homeWorldGroup.add(pad);
      registerOccluder(pad, 'home_lake');
      if (idx % 2 === 0) {
        const flower = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.25, 5), lotusMat);
        flower.position.set(lx + 0.15, 0.14, lz - 0.1);
        homeWorldGroup.add(flower);
        registerOccluder(flower, 'home_lake');
      }
      if (idx < 7) {
        const by = getHomeLakebedY(lx - 1.2, lz + 0.8);
        const stemH = Math.abs(by) + 1.2;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, stemH, 4), reedMat);
        stem.position.set(lx - 1.2, by + stemH * 0.5, lz + 0.8);
        homeWorldGroup.add(stem);
        registerOccluder(stem, 'home_lake');
        const head = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.35, 5), cattailMat);
        head.position.set(lx - 1.2, by + stemH - 0.25, lz + 0.8);
        homeWorldGroup.add(head);
        registerOccluder(head, 'home_lake');
      }
    });

    // Habitat 2: Sunken Timber & Swaying Crossed-Card Seagrass (expanded outer logs)
    const logMat = createPS1Lambert({ map: pilingTex, color: 0x7a5236 });
    [
      { x: -2.2, z: -14, rx: 0.2, rz: 1.35, len: 6.2 },
      { x: 2.8, z: -20, rx: -0.15, rz: 1.75, len: 7.4 },
      { x: -1.4, z: -28, rx: 0.12, rz: 1.15, len: 6.8 },
      { x: 3.5, z: -34, rx: -0.1, rz: 1.55, len: 6.0 },
      { x: -6.5, z: -40, rx: 0.16, rz: 1.28, len: 7.8 },
      { x: 4.8, z: -46, rx: -0.12, rz: 1.65, len: 8.2 },
      { x: -2.8, z: -55, rx: 0.08, rz: 1.42, len: 8.6 }
    ].forEach((td) => {
      const by = getHomeLakebedY(td.x, td.z);
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, td.len, 6), logMat);
      log.position.set(td.x, by + 0.36, td.z);
      log.rotation.set(td.rx, 0.4, td.rz);
      homeWorldGroup.add(log);
      registerOccluder(log, 'home_lake');
    });

    const matBankGrass = createPS1Lambert({ map: bankGrassTex, alphaTest: 0.4, side: THREE.DoubleSide });
    const matSeaGrass = createPS1Lambert({ map: seaGrassTex, alphaTest: 0.4, side: THREE.DoubleSide });
    const swayingGrasses = [];

    function createGrassTuft(x, y, z, width, height, mat, swayAmp = 0.08, parent = homeWorldGroup, targetList = swayingGrasses, occluderBucket = 'home_lake') {
      const g = new THREE.Group();
      const p1 = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
      p1.position.y = height * 0.48;
      const p2 = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
      p2.position.y = height * 0.48;
      p2.rotation.y = Math.PI / 3;
      const p3 = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
      p3.position.y = height * 0.48;
      p3.rotation.y = -Math.PI / 3;
      g.add(p1, p2, p3);
      g.position.set(x, y, z);
      g.rotation.y = (x * 1.3 + z * 0.7) % Math.PI;
      parent.add(g);
      if (occluderBucket) registerOccluder(g, occluderBucket);
      targetList.push({ group: g, phase: x * 0.6 + z * 0.5, amp: swayAmp });
    }

    for (let i = 0; i < 54; i++) {
      const wx = -22 + (i % 9) * 5.2 + Math.sin(i * 1.7) * 1.5;
      const wz = -8.5 - Math.floor(i / 9) * 8.2 + Math.cos(i) * 1.5;
      const by = getHomeLakebedY(wx, wz);
      if (by < -0.8 && by > -10.5) {
        const h = 1.4 + (i % 3) * 0.7;
        createGrassTuft(wx, by, wz, 1.5, h, matSeaGrass, 0.13, homeWorldGroup, swayingGrasses, 'home_lake');
      }
    }

    for (let i = 0; i < 55; i++) {
      const gx = -34 + (i / 54) * 68 + Math.sin(i * 2.1) * 1.4;
      const gz = 6.2 + (i % 5) * 2.1 + Math.cos(i * 1.3) * 0.9;
      if (Math.abs(gx) < 2.2 && gz < 9.2) continue;
      const by = getHomeLakebedY(gx, gz);
      if (by > 0.15) {
        createGrassTuft(gx, by - 0.05, gz, 1.25, 0.95 + (i % 3) * 0.35, matBankGrass, 0.06, homeWorldGroup, swayingGrasses, null);
      }
    }

    // Habitat 3: Rocky Drop-Off, Deep Trench Boulders & Outer Abyssal Monoliths (Home Lake)
    const rockMat = createPS1Lambert({ map: cliffTex, color: 0x5c6670 });
    [
      [9.5, -14, 1.6], [13.5, -20, 2.4], [8.8, -26, 2.1], [16.5, -31, 2.9],
      [4.5, -36, 2.6], [-3.5, -39, 2.4], [11.5, -42, 3.2], [19.5, -45, 3.5], [1.5, -48, 3.0],
      [-9.5, -52, 3.6], [8.0, -56, 3.9], [23.5, -52, 4.1], [-18.5, -58, 3.8],
      [-2.0, -64, 4.4], [13.5, -66, 4.8], [-11.5, -68, 4.2], [3.5, -72, 4.6]
    ].forEach(([rx, rz, rad], idx) => {
      const by = getHomeLakebedY(rx, rz);
      const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 0), rockMat);
      boulder.position.set(rx, by + rad * 0.48, rz);
      if (rz <= -54) boulder.scale.set(0.95, 1.45 + (idx % 2) * 0.3, 0.9);
      boulder.rotation.set(idx * 0.5, idx * 0.8, 0.2);
      homeWorldGroup.add(boulder);
      registerOccluder(boulder, 'home_lake');
    });

    // =========================================================================
    // FROST FJORD HABITATS (ICE FLOES, GLACIERS, KELP COVE, BASALT REEF)
    // =========================================================================
    const fjordRayMat = new THREE.MeshBasicMaterial({
      color: 0x9ef0ff,
      transparent: true,
      opacity: 0.065,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    [[-12, -16], [-3, -26], [8, -24], [16, -38], [-8, -42], [2, -52], [-22, -50], [12, -62]].forEach(([rx, rz]) => {
      const ray = new THREE.Mesh(new THREE.ConeGeometry(3.8, 17.5, 5, 1, true), fjordRayMat);
      ray.position.set(rx, -6.2, rz);
      ray.rotation.z = -0.18;
      fjordWorldGroup.add(ray);
    });

    const iceMat = createPS1Lambert({ map: iceTex, color: 0xe2f7ff, emissive: 0x1a4866, emissiveIntensity: 0.18 });
    const fjordIceFloes = [];
    const iceFloeSpecs = [
      [-8.5, -10.5, 2.0, 0.42], [-13.5, -14.5, 2.6, 0.48], [-9.2, -19.5, 1.8, 0.36],
      [-17.2, -12.0, 2.3, 0.45], [-15.8, -22.5, 3.0, 0.52], [-11.5, -27.5, 2.1, 0.40],
      [-21.0, -18.5, 2.5, 0.46], [-7.2, -29.0, 1.7, 0.34], [-19.5, -29.5, 2.8, 0.50],
      [6.5, -22.0, 1.6, 0.35], [-2.5, -36.5, 2.2, 0.44],
      [-24.0, -40.0, 3.1, 0.54], [-12.5, -44.5, 2.6, 0.48], [10.5, -41.0, 2.2, 0.42],
      [-28.5, -52.0, 3.4, 0.58], [4.0, -56.0, 2.9, 0.50], [-14.0, -61.0, 3.2, 0.55]
    ];
    iceFloeSpecs.forEach(([ix, iz, rad, th], idx) => {
      const floe = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.92, rad, th, 7), iceMat);
      floe.position.set(ix, 0.06, iz);
      floe.rotation.y = idx * 1.15;
      floe.scale.set(1.0 + (idx % 3) * 0.18, 1.0, 0.8 + ((idx + 1) % 3) * 0.15);
      fjordWorldGroup.add(floe);
      registerOccluder(floe, 'frost_fjord');
      fjordIceFloes.push({ mesh: floe, baseY: 0.06, phase: idx * 0.92 });
    });

    // Mid-Distance Floating Icebergs + Distant Towering Glacier Bergs
    [[-34, -42, 6.2, 8.5], [36, -46, 7.0, 10.2], [-16, -64, 8.2, 12.5]].forEach(([bx, bz, rad, h], idx) => {
      const berg = new THREE.Mesh(new THREE.ConeGeometry(rad, h, 6), iceMat);
      berg.position.set(bx, h * 0.34 - 1.2, bz);
      berg.rotation.set(0.06 * (idx - 1), idx * 1.7, 0.09 * (idx === 1 ? -1 : 1));
      berg.scale.set(1.22, 1.0, 0.92);
      fjordWorldGroup.add(berg);
      registerOccluder(berg, 'frost_fjord');
    });
    [[-36, -54, 11, 14], [34, -58, 13, 18], [-8, -74, 15, 22]].forEach(([bx, bz, rad, h], idx) => {
      const berg = new THREE.Mesh(new THREE.ConeGeometry(rad, h, 6), iceMat);
      berg.position.set(bx, h * 0.35 - 1.5, bz);
      berg.rotation.set(0.08 * (idx - 1), idx * 1.2, 0.12 * (idx === 1 ? -1 : 1));
      berg.scale.set(1.3, 1.0, 0.95);
      fjordWorldGroup.add(berg);
    });

    // Cold Kelp Forest in Kelp Cove (left, expanded out to z=-46)
    const matKelp = createPS1Lambert({ map: kelpTex, alphaTest: 0.4, side: THREE.DoubleSide });
    const swayingFjordKelp = [];
    for (let i = 0; i < 46; i++) {
      const kx = -40 + (i % 7) * 4.4 + Math.sin(i * 1.9) * 1.4;
      const kz = -4.5 - Math.floor(i / 7) * 6.8 + Math.cos(i * 1.3) * 1.6;
      const by = getFjordBedY(kx, kz);
      if (by < -1.0 && by > -11.5) {
        const kh = 2.0 + (i % 3) * 0.95;
        createGrassTuft(kx, by, kz, 1.75, kh, matKelp, 0.15, fjordWorldGroup, swayingFjordKelp, 'frost_fjord');
      }
    }

    // Jagged Basalt Reef Spires, Sea Stacks & Deep Trench Boulders
    const basaltMat = createPS1Lambert({ map: fjordCliffTex, color: 0x3b4858 });
    [
      [9.5, -14, 1.9], [14.0, -21, 2.8], [9.2, -27, 2.4], [18.5, -31, 3.4],
      [22.5, -19, 2.5], [12.5, -42, 3.8], [19.5, -47, 4.2], [-3.0, -44, 3.2],
      [4.5, -52, 4.4], [-9.5, -55, 3.6], [1.5, -60, 4.8],
      [26.0, -32, 4.2], [32.5, -40, 4.8], [28.0, -50, 5.2], [42.0, -38, 5.5],
      [48.5, -52, 6.0], [-14.0, -68, 4.8], [8.5, -70, 5.4]
    ].forEach(([rx, rz, rad], idx) => {
      const by = getFjordBedY(rx, rz);
      const col = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 0), basaltMat);
      col.position.set(rx, by + rad * 0.58, rz);
      const isStack = rx >= 24 && rz <= -28;
      col.scale.set(0.95, isStack ? (1.85 + (idx % 2) * 0.45) : (1.35 + (idx % 2) * 0.35), 0.9);
      col.rotation.set(idx * 0.4, idx * 0.9, 0.16);
      fjordWorldGroup.add(col);
      registerOccluder(col, 'frost_fjord');
    });

