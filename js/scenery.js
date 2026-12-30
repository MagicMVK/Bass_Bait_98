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

    // --- Moored Red-and-White Bass Boat Bobbing on the Left (Home Lake) ---
    const boatGroup = new THREE.Group();
    boatGroup.position.set(-4.4, 0.15, -1.8);
    boatGroup.rotation.y = 0.45;
    homeWorldGroup.add(boatGroup);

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

    // --- Sculpted Vertex-Colored Mountain Ridges & Layered PS1 Pines (Home Lake) ---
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
    homeWorldGroup.add(mountainRidge);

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
      homeWorldGroup.add(tree);
    }

    // Old bridge (right) and drowned stumps (left)
    for (let i = 0; i < 7; i++) {
      const d = 18 + i * 5;
      const pier = new THREE.Mesh(new THREE.BoxGeometry(1.2, 9, 1.2), matPiling); pier.position.set(d, -1.5, -7);
      const span = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.5, 2.4), matPlank); span.position.set(d, 3.1, -7);
      const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.7, 6, 6), matPiling);
      stump.position.set(-14 - i * 4, -1.4, -(i * 7 % 16) + 2); stump.rotation.z = (i % 3 - 1) * 0.2;
      homeWorldGroup.add(pier, span, stump);
    }

    // =========================================================================
    // FROST FJORD SCENERY (SNOW-CAPPED WALLS, ARCTIC TRAWLER, SPRUCES, FROST)
    // =========================================================================
    const snowMat = createPS1Lambert({ color: 0xe6f2fa, emissive: 0x3b5973, emissiveIntensity: 0.14 });
    const frostIcicleMat = createPS1Lambert({ color: 0xaeeeff, transparent: true, opacity: 0.85 });

    // Pier snow drifts & hanging icicles (visible only in Frost Fjord)
    const fjordPierFrost = new THREE.Group();
    [-1.42, 1.42].forEach((px) => {
      const drift = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.14, 8.8), snowMat);
      drift.position.set(px, 1.22, 4.0);
      fjordPierFrost.add(drift);
      for (let k = 0; k < 6; k++) {
        const ic = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.42 + (k % 2) * 0.22, 4), frostIcicleMat);
        ic.rotation.x = Math.PI;
        ic.position.set(px + (px > 0 ? 0.18 : -0.18), 0.76, 0.2 + k * 1.45);
        fjordPierFrost.add(ic);
      }
    });
    fjordWorldGroup.add(fjordPierFrost);

    // Moored Arctic Trawler (shares exact hull footprint as Home Lake boat for collision safety)
    const fjordBoatGroup = new THREE.Group();
    fjordBoatGroup.position.set(-4.4, 0.15, -1.8);
    fjordBoatGroup.rotation.y = 0.45;
    fjordWorldGroup.add(fjordBoatGroup);

    const fMatBoat = createPS1Lambert({ map: fjordBoatTex });
    const fHull = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.85, 4.8), fMatBoat);
    fjordBoatGroup.add(fHull);
    const fBow = new THREE.Mesh(new THREE.ConeGeometry(1.56, 1.7, 4), fMatBoat);
    fBow.rotation.x = -Math.PI / 2;
    fBow.rotation.z = Math.PI / 4;
    fBow.scale.set(1.0, 1.0, 0.50);
    fBow.position.set(0, 0.08, -3.2);
    fjordBoatGroup.add(fBow);
    const fCabin = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.35, 1.65), createPS1Lambert({ color: 0xeaf2f8 }));
    fCabin.position.set(0, 1.05, 0.75);
    fjordBoatGroup.add(fCabin);
    const fRoof = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.16, 1.78), snowMat);
    fRoof.position.set(0, 1.78, 0.75);
    fjordBoatGroup.add(fRoof);
    const fWindow = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.45, 0.08), createPS1Lambert({ color: 0xffe48c, emissive: 0xffb833, emissiveIntensity: 0.45 }));
    fWindow.position.set(0, 1.25, -0.1);
    fjordBoatGroup.add(fWindow);
    const fMast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.4, 5), createPS1Lambert({ color: 0x263240 }));
    fMast.position.set(0, 2.6, 0.65);
    fjordBoatGroup.add(fMast);

    // Towering Snow-Capped Fjord Cliff Walls (dramatic steep Nordic amphitheatre)
    const fjordRidgeGeo = new THREE.CylinderGeometry(118, 134, 62, 64, 4, true);
    const frPos = fjordRidgeGeo.attributes.position;
    const frCols = new Float32Array(frPos.count * 3);
    const frc = new THREE.Color();
    for (let i = 0; i < frPos.count; i++) {
      const vx = frPos.getX(i);
      const vy = frPos.getY(i);
      const vz = frPos.getZ(i);
      const ang = Math.atan2(vz, vx);
      // Carve a dramatic glacial channel gap far north (-Z, ang ~ -PI/2)
      const northGap = Math.max(0, 1 - Math.abs(ang + Math.PI / 2) / 0.34);
      const crag =
        Math.sin(ang * 4.0) * 11.5 +
        Math.cos(ang * 9.0 + 0.7) * 6.8 +
        Math.sin(ang * 17.0) * 3.4;
      let ny = vy;
      if (vy > -10) {
        ny = Math.max(-4.0, (vy + crag) * (1.0 - northGap * 0.58));
      }
      frPos.setY(i, ny);
      if (ny > 14.5) frc.setHex(0xe8f4fc);
      else if (ny > 4.0) frc.setHex(0x607285);
      else frc.setHex(0x212c38);
      frCols[i * 3] = frc.r;
      frCols[i * 3 + 1] = frc.g;
      frCols[i * 3 + 2] = frc.b;
    }
    fjordRidgeGeo.setAttribute('color', new THREE.BufferAttribute(frCols, 3));
    fjordRidgeGeo.computeVertexNormals();
    const fjordMountainWall = new THREE.Mesh(
      fjordRidgeGeo,
      createPS1Lambert({ map: fjordCliffTex, vertexColors: true, side: THREE.BackSide })
    );
    fjordMountainWall.position.set(0, 19.0, -14);
    fjordWorldGroup.add(fjordMountainWall);

    // Snow-Dusted Nordic Spruces along Fjord Banks
    const spruceLeafMat = createPS1Lambert({ color: 0x16383a });
    for (let i = 0; i < 28; i++) {
      const angle = Math.PI - 0.7 + (i / 27) * (Math.PI + 1.4);
      if (Math.abs(angle - Math.PI * 1.5) < 0.22) continue; // Keep glacier gap clear
      const treeDist = 90 + (i % 4) * 4.4;
      const tx = Math.cos(angle) * treeDist;
      const tz = Math.sin(angle) * treeDist - 12;
      const tree = new THREE.Group();
      tree.position.set(tx, 1.8, tz);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.44, 3.0, 5), trunkMat);
      trunk.position.y = 1.5;
      const t1 = new THREE.Mesh(new THREE.ConeGeometry(2.3, 4.6, 5), spruceLeafMat);
      t1.position.y = 4.0;
      const t2 = new THREE.Mesh(new THREE.ConeGeometry(1.6, 3.6, 5), spruceLeafMat);
      t2.position.y = 6.2;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(1.15, 2.0, 5), snowMat);
      cap.position.y = 7.4;
      tree.add(trunk, t1, t2, cap);
      fjordWorldGroup.add(tree);
    }

    // Channel Marker Buoys (right Frost Narrows) & Glacial Shelf Cliff (left Kelp Cove)
    const buoyMat = createPS1Lambert({ color: 0xff5a1f, emissive: 0x661a00, emissiveIntensity: 0.3 });
    for (let i = 0; i < 4; i++) {
      const bx = 22 + i * 7.5;
      const bz = -6 - i * 4.5;
      const buoy = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, 2.2, 6), buoyMat);
      buoy.position.set(bx, 0.65, bz);
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.32), new THREE.MeshBasicMaterial({ color: 0x9ef0ff }));
      lamp.position.set(bx, 1.9, bz);
      fjordWorldGroup.add(buoy, lamp);
    }
    const leftCliff = new THREE.Mesh(new THREE.DodecahedronGeometry(9.5, 0), iceMat);
    leftCliff.position.set(-46, 3.5, -18);
    leftCliff.scale.set(1.2, 0.72, 1.9);
    fjordWorldGroup.add(leftCliff);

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
