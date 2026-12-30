    // --- Weathered Wooden Pier with Lantern, Tackle Box & Cooler ---
    const pierGroup = new THREE.Group();
    scene.add(pierGroup);

    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.28, 9.0), matPlank);
    deck.position.set(0, 1.05, 4.0);
    pierGroup.add(deck);

    [-1.45, 1.45].forEach((px) => {
      [0.2, 3.8, 7.4].forEach((pz) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 3.2, 6), matPiling);
        post.position.set(px, 0.25, pz);
        pierGroup.add(post);
      });
    });

    const lanternPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.25, 5), matPiling);
    lanternPost.position.set(1.45, 1.7, 0.25);
    pierGroup.add(lanternPost);
    const lanternGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.3, 0.24),
      new THREE.MeshBasicMaterial({ color: 0xffdf7a })
    );
    lanternGlass.position.set(1.45, 2.38, 0.25);
    pierGroup.add(lanternGlass);
    const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.18, 4), matPiling);
    lanternCap.position.set(1.45, 2.6, 0.25);
    lanternCap.rotation.y = Math.PI / 4;
    pierGroup.add(lanternCap);

    const tackleBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.42, 0.4),
      createPS1Lambert({ map: boatHullTex, color: 0xff5544 })
    );
    tackleBox.position.set(-1.15, 1.4, 0.45);
    tackleBox.rotation.y = 0.25;
    pierGroup.add(tackleBox);

    const coolerBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.85, 0.52, 0.5),
      createPS1Lambert({ color: 0x3b8ce8 })
    );
    coolerBox.position.set(-1.12, 1.45, 1.4);
    coolerBox.rotation.y = -0.12;
    pierGroup.add(coolerBox);

    // --- Moored Red-and-White Bass Boat Bobbing on the Left ---
    const boatGroup = new THREE.Group();
    boatGroup.position.set(-4.4, 0.15, -1.8);
    boatGroup.rotation.y = 0.45;
    scene.add(boatGroup);

    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.65, 4.6), matBoat);
    boatGroup.add(hull);

    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.48, 1.6, 4), matBoat);
    bow.rotation.x = -Math.PI / 2;
    bow.rotation.z = Math.PI / 4;
    bow.scale.set(1.0, 1.0, 0.44);
    bow.position.set(0, 0, -3.1);
    boatGroup.add(bow);

    const consoleBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.85, 0.65, 0.7),
      createPS1Lambert({ map: boatHullTex, color: 0x99aacc })
    );
    consoleBox.position.set(0.35, 0.55, 0.2);
    boatGroup.add(consoleBox);

    const windshield = new THREE.Mesh(
      new THREE.BoxGeometry(0.82, 0.42, 0.08),
      createPS1Lambert({ color: 0x9be6ff, transparent: true, opacity: 0.65 })
    );
    windshield.position.set(0.35, 0.96, -0.08);
    windshield.rotation.x = -0.35;
    boatGroup.add(windshield);

    const outboardMotor = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.75, 0.55),
      createPS1Lambert({ color: 0x262d3d })
    );
    outboardMotor.position.set(0, 0.42, 2.45);
    boatGroup.add(outboardMotor);

    // --- Sculpted Vertex-Colored Mountain Ridges (NO Cone Pyramids) & Layered PS1 Pines ---
    const ridgeGeo = new THREE.CylinderGeometry(118, 132, 34, 64, 3, true);
    const rPos = ridgeGeo.attributes.position;
    const rCols = new Float32Array(rPos.count * 3);
    const rc = new THREE.Color();
    for (let i = 0; i < rPos.count; i++) {
      const vx = rPos.getX(i);
      const vy = rPos.getY(i);
      const vz = rPos.getZ(i);
      const ang = Math.atan2(vz, vx);
      const crest =
        Math.sin(ang * 3.0) * 6.5 +
        Math.cos(ang * 7.0 + 1.1) * 4.2 +
        Math.sin(ang * 13.0) * 2.1;
      let ny = vy;
      if (vy > 0) ny = Math.max(2.0, vy + crest);
      rPos.setY(i, ny);
      if (ny > 14) rc.setHex(0x52526b);
      else if (ny > 6) rc.setHex(0x365249);
      else rc.setHex(0x213d30);
      rCols[i * 3] = rc.r;
      rCols[i * 3 + 1] = rc.g;
      rCols[i * 3 + 2] = rc.b;
    }
    ridgeGeo.setAttribute('color', new THREE.BufferAttribute(rCols, 3));
    ridgeGeo.computeVertexNormals();
    const mountainRidge = new THREE.Mesh(
      ridgeGeo,
      createPS1Lambert({ map: cliffTex, vertexColors: true, side: THREE.BackSide })
    );
    mountainRidge.position.set(0, 7.5, -14);
    scene.add(mountainRidge);

    const trunkMat = createPS1Lambert({ color: 0x4d331f });
    const pineLeafMat = createPS1Lambert({ color: 0x1f4f32 });
    for (let i = 0; i < 28; i++) {
      const angle = Math.PI - 0.7 + (i / 27) * (Math.PI + 1.4);
      const treeDist = 89 + (i % 4) * 4.2;
      const tx = Math.cos(angle) * treeDist;
      const tz = Math.sin(angle) * treeDist - 12;
      const tree = new THREE.Group();
      tree.position.set(tx, 1.2, tz);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.45, 2.8, 5), trunkMat);
      trunk.position.y = 1.4;
      const tier1 = new THREE.Mesh(new THREE.ConeGeometry(2.4, 4.4, 5), pineLeafMat);
      tier1.position.y = 3.8;
      const tier2 = new THREE.Mesh(new THREE.ConeGeometry(1.7, 3.6, 5), pineLeafMat);
      tier2.position.y = 5.9;
      tree.add(trunk, tier1, tier2);
      scene.add(tree);
    }

    // Old bridge (right) and drowned stumps (left)
    for (let i = 0; i < 7; i++) {
      const d = 18 + i * 5;
      const pier = new THREE.Mesh(new THREE.BoxGeometry(1.2, 9, 1.2), matPiling); pier.position.set(d, -1.5, -7);
      const span = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.5, 2.4), matPlank); span.position.set(d, 3.1, -7);
      const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.7, 6, 6), matPiling);
      stump.position.set(-14 - i * 4, -1.4, -(i * 7 % 16) + 2); stump.rotation.z = (i % 3 - 1) * 0.2;
      scene.add(pier, span, stump);
    }

    // --- 3D Cast Target Reticle on Water ---
    const castReticle = new THREE.Group();
    const reticleOuter = new THREE.Mesh(
      new THREE.RingGeometry(0.65, 0.88, 12),
      new THREE.MeshBasicMaterial({ color: 0xffe03b, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })
    );
    reticleOuter.rotation.x = -Math.PI / 2;
    const reticleInner = new THREE.Mesh(
      new THREE.RingGeometry(0.18, 0.34, 8),
      new THREE.MeshBasicMaterial({ color: 0xff4e3b, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    reticleInner.rotation.x = -Math.PI / 2;
    castReticle.add(reticleOuter, reticleInner);
    castReticle.position.set(0, 0.08, -14);
    scene.add(castReticle);
