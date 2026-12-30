    // --- Contoured 3D Pond Bed Heightmap ---
    function getLakebedY(x, z) {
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

    for (let i = 0; i < bedPos.count; i++) {
      const bx = bedPos.getX(i);
      const bz = bedPos.getZ(i);
      const by = getLakebedY(bx, bz);
      bedPos.setY(i, by);

      if (by > 0.15) {
        cTmp.setHex(0x4b7d3c);
      } else if (by > -2.5) {
        cTmp.setHex(0xc4a872);
      } else if (by > -6.2) {
        cTmp.setHex(0x6e7852);
      } else {
        cTmp.setHex(0x283f54);
      }
      bedColors[i * 3] = cTmp.r;
      bedColors[i * 3 + 1] = cTmp.g;
      bedColors[i * 3 + 2] = cTmp.b;
    }
    bedGeo.setAttribute('color', new THREE.BufferAttribute(bedColors, 3));
    bedGeo.computeVertexNormals();

    const lakeBed = new THREE.Mesh(bedGeo, createPS1Lambert({ map: bedTex, vertexColors: true }));
    scene.add(lakeBed);

    // Underwater Sunbeams (God Rays)
    const rayMat = new THREE.MeshBasicMaterial({
      color: 0xa6f3ff,
      transparent: true,
      opacity: 0.075,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    [[-10, -14], [-2, -22], [7, -28], [14, -36], [-6, -34], [2, -44]].forEach(([rx, rz]) => {
      const ray = new THREE.Mesh(new THREE.ConeGeometry(3.2, 11.5, 5, 1, true), rayMat);
      ray.position.set(rx, -3.8, rz);
      ray.rotation.z = 0.22;
      scene.add(ray);
    });

    // Habitat 1: Lily Pad Shallows & Cattail Reeds
    const lilyMat = createPS1Lambert({ color: 0x389c42, side: THREE.DoubleSide });
    const lotusMat = createPS1Lambert({ color: 0xff85c2 });
    const reedMat = createPS1Lambert({ color: 0x5c8c38 });
    const cattailMat = createPS1Lambert({ color: 0x5c361e });
    const lilyCoords = [
      [-8.5, -8], [-12, -12], [-7.8, -15], [-15.5, -10.5], [-11.8, -19], [-17.5, -17], [-9.2, -23], [-14.5, -26]
    ];
    lilyCoords.forEach(([lx, lz], idx) => {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.04, 7), lilyMat);
      pad.position.set(lx, 0.03, lz);
      pad.rotation.y = idx * 0.9;
      scene.add(pad);
      if (idx % 2 === 0) {
        const flower = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.25, 5), lotusMat);
        flower.position.set(lx + 0.15, 0.14, lz - 0.1);
        scene.add(flower);
      }
      if (idx < 5) {
        const by = getLakebedY(lx - 1.2, lz + 0.8);
        const stemH = Math.abs(by) + 1.2;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, stemH, 4), reedMat);
        stem.position.set(lx - 1.2, by + stemH * 0.5, lz + 0.8);
        scene.add(stem);
        const head = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.35, 5), cattailMat);
        head.position.set(lx - 1.2, by + stemH - 0.25, lz + 0.8);
        scene.add(head);
      }
    });

    // Habitat 2: Sunken Timber & Swaying Crossed-Card Seagrass
    const logMat = createPS1Lambert({ map: pilingTex, color: 0x7a5236 });
    [
      { x: -2.2, z: -14, rx: 0.2, rz: 1.35, len: 6.2 },
      { x: 2.8, z: -20, rx: -0.15, rz: 1.75, len: 7.4 },
      { x: -1.4, z: -28, rx: 0.12, rz: 1.15, len: 6.8 },
      { x: 3.5, z: -34, rx: -0.1, rz: 1.55, len: 6.0 }
    ].forEach((td) => {
      const by = getLakebedY(td.x, td.z);
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, td.len, 6), logMat);
      log.position.set(td.x, by + 0.36, td.z);
      log.rotation.set(td.rx, 0.4, td.rz);
      scene.add(log);
    });

    const matBankGrass = createPS1Lambert({ map: bankGrassTex, alphaTest: 0.4, side: THREE.DoubleSide });
    const matSeaGrass = createPS1Lambert({ map: seaGrassTex, alphaTest: 0.4, side: THREE.DoubleSide });
    const swayingGrasses = [];

    function createGrassTuft(x, y, z, width, height, mat, swayAmp = 0.08) {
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
      scene.add(g);
      swayingGrasses.push({ group: g, phase: x * 0.6 + z * 0.5, amp: swayAmp });
    }

    for (let i = 0; i < 42; i++) {
      const wx = -15 + (i % 9) * 3.6 + Math.sin(i * 1.7) * 1.2;
      const wz = -8.5 - Math.floor(i / 9) * 6.8 + Math.cos(i) * 1.5;
      const by = getLakebedY(wx, wz);
      if (by < -0.8 && by > -8.5) {
        const h = 1.4 + (i % 3) * 0.65;
        createGrassTuft(wx, by, wz, 1.4, h, matSeaGrass, 0.13);
      }
    }

    for (let i = 0; i < 55; i++) {
      const gx = -34 + (i / 54) * 68 + Math.sin(i * 2.1) * 1.4;
      const gz = 6.2 + (i % 5) * 2.1 + Math.cos(i * 1.3) * 0.9;
      if (Math.abs(gx) < 2.2 && gz < 9.2) continue;
      const by = getLakebedY(gx, gz);
      if (by > 0.15) {
        createGrassTuft(gx, by - 0.05, gz, 1.25, 0.95 + (i % 3) * 0.35, matBankGrass, 0.06);
      }
    }

    // Habitat 3: Rocky Drop-Off & Deep Trench Boulders
    const rockMat = createPS1Lambert({ map: cliffTex, color: 0x5c6670 });
    [
      [9.5, -14, 1.6], [13.5, -20, 2.4], [8.8, -26, 2.1], [16.5, -31, 2.9],
      [4.5, -36, 2.6], [-3.5, -39, 2.4], [11.5, -42, 3.2], [19.5, -45, 3.5], [1.5, -48, 3.0]
    ].forEach(([rx, rz, rad], idx) => {
      const by = getLakebedY(rx, rz);
      const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 0), rockMat);
      boulder.position.set(rx, by + rad * 0.42, rz);
      boulder.rotation.set(idx * 0.5, idx * 0.8, 0.2);
      scene.add(boulder);
    });
