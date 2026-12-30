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
    if (typeof registerOccluder === 'function') registerOccluder(pierGroup, 'shared');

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
    if (typeof registerOccluder === 'function') registerOccluder(boatGroup, 'home_lake');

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
    const pineLeafMats = [
      createPS1Lambert({ color: 0x1f4f32 }),
      createPS1Lambert({ color: 0x265e39 }),
      createPS1Lambert({ color: 0x193f2a })
    ];
    for (let i = 0; i < 34; i++) {
      const angle = Math.PI - 0.72 + (i / 33) * (Math.PI + 1.44);
      const treeDist = 89 + (i % 4) * 4.2;
      const tx = Math.cos(angle) * treeDist;
      const tz = Math.sin(angle) * treeDist - 12;
      const tree = new THREE.Group();
      tree.position.set(tx, 1.2, tz);
      const s = 0.85 + (i % 5) * 0.14;
      tree.scale.set(s * (0.92 + (i % 2) * 0.15), s * (0.9 + (i % 3) * 0.18), s);
      const leafMat = pineLeafMats[i % pineLeafMats.length];
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.45, 2.8, 5), trunkMat);
      trunk.position.y = 1.4;
      const tier1 = new THREE.Mesh(new THREE.ConeGeometry(2.4, 4.4, 5), leafMat);
      tier1.position.y = 3.8;
      const tier2 = new THREE.Mesh(new THREE.ConeGeometry(1.7, 3.6, 5), leafMat);
      tier2.position.y = 5.9;
      tree.add(trunk, tier1, tier2);
      homeWorldGroup.add(tree);
    }

    // Old bridge (extended right) and drowned stumps (inner + outer left swamp)
    for (let i = 0; i < 11; i++) {
      const d = 18 + i * 5.2;
      const bz = -7 - i * 1.4;
      const pier = new THREE.Mesh(new THREE.BoxGeometry(1.2, 9.5, 1.2), matPiling); pier.position.set(d, -1.5, bz);
      const span = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.5, 2.4), matPlank); span.position.set(d, 3.1, bz);
      const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.72, 6.2, 6), matPiling);
      stump.position.set(-14 - i * 4, -1.4, -(i * 7 % 16) + 2); stump.rotation.z = (i % 3 - 1) * 0.2;
      homeWorldGroup.add(pier, span, stump);
      if (typeof registerOccluder === 'function') {
        registerOccluder(pier, 'home_lake');
        registerOccluder(span, 'home_lake');
        registerOccluder(stump, 'home_lake');
      }
    }
    [
      [-28, -18], [-34, -26], [-41, -20], [-36, -34], [-46, -30],
      [-51, -22], [-30, -40], [-44, -42], [-54, -36]
    ].forEach(([sx, sz], idx) => {
      const outerStump = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.78, 6.8 + (idx % 3) * 0.8, 6), matPiling);
      outerStump.position.set(sx, -1.2, sz);
      outerStump.rotation.z = ((idx % 3) - 1) * 0.22;
      homeWorldGroup.add(outerStump);
      if (typeof registerOccluder === 'function') registerOccluder(outerStump, 'home_lake');
    });

    // Rustic Lakeside Cabin with Warm Glowing Window on Far Bank
    const cabinGroup = new THREE.Group();
    cabinGroup.position.set(-22, 1.6, -86);
    cabinGroup.rotation.y = 0.28;
    const cabinBody = new THREE.Mesh(new THREE.BoxGeometry(7.2, 4.0, 5.4), createPS1Lambert({ map: woodPlankTex, color: 0x8f623c }));
    cabinBody.position.y = 2.0;
    const cabinRoof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 3.0, 4), createPS1Lambert({ color: 0x452a1e }));
    cabinRoof.position.y = 5.4;
    cabinRoof.rotation.y = Math.PI / 4;
    const cabinWin = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.25, 0.14), new THREE.MeshBasicMaterial({ color: 0xffd166 }));
    cabinWin.position.set(0.2, 2.2, 2.72);
    const cabinWin2 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.15, 0.14), new THREE.MeshBasicMaterial({ color: 0xffc24d }));
    cabinWin2.position.set(-2.2, 2.2, 2.72);
    const cabinChimney = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.4, 0.95), createPS1Lambert({ color: 0x5c5c66 }));
    cabinChimney.position.set(2.1, 5.6, -0.8);
    cabinGroup.add(cabinBody, cabinRoof, cabinWin, cabinWin2, cabinChimney);
    homeWorldGroup.add(cabinGroup);

    // Dusk/Night Fireflies drifting above Home Lake shallows & swamp
    const FIREFLY_COUNT = 52;
    const fireflyBase = [];
    const fireflyPos = new Float32Array(FIREFLY_COUNT * 3);
    for (let i = 0; i < FIREFLY_COUNT; i++) {
      const fx = -34 + Math.random() * 54;
      const fy = 0.55 + Math.random() * 2.8;
      const fz = -6 - Math.random() * 44;
      fireflyBase.push({ x: fx, y: fy, z: fz, phase: Math.random() * Math.PI * 2, spd: 0.6 + Math.random() * 0.9 });
      fireflyPos[i * 3] = fx;
      fireflyPos[i * 3 + 1] = fy;
      fireflyPos[i * 3 + 2] = fz;
    }
    const fireflyGeo = new THREE.BufferGeometry();
    fireflyGeo.setAttribute('position', new THREE.BufferAttribute(fireflyPos, 3));
    const fireflyMat = new THREE.PointsMaterial({ color: 0xffe86e, size: 3.0, sizeAttenuation: false, transparent: true, opacity: 0.0 });
    const homeFireflies = new THREE.Points(fireflyGeo, fireflyMat);
    homeWorldGroup.add(homeFireflies);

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
    if (typeof registerOccluder === 'function') registerOccluder(fjordPierFrost, 'frost_fjord');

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
    if (typeof registerOccluder === 'function') registerOccluder(fjordBoatGroup, 'frost_fjord');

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
    for (let i = 0; i < 32; i++) {
      const angle = Math.PI - 0.7 + (i / 31) * (Math.PI + 1.4);
      if (Math.abs(angle - Math.PI * 1.5) < 0.22) continue; // Keep glacier gap clear
      const treeDist = 90 + (i % 4) * 4.4;
      const tx = Math.cos(angle) * treeDist;
      const tz = Math.sin(angle) * treeDist - 12;
      const tree = new THREE.Group();
      tree.position.set(tx, 1.8, tz);
      const s = 0.88 + (i % 4) * 0.14;
      tree.scale.set(s, s * (0.95 + (i % 3) * 0.14), s);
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

    // Channel Marker Buoys (extended farther right through Frost Narrows)
    const buoyMat = createPS1Lambert({ color: 0xff5a1f, emissive: 0x661a00, emissiveIntensity: 0.3 });
    for (let i = 0; i < 7; i++) {
      const bx = 20 + i * 8.2;
      const bz = -6 - i * 5.8;
      const buoy = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, 2.2, 6), buoyMat);
      buoy.position.set(bx, 0.65, bz);
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.32), new THREE.MeshBasicMaterial({ color: 0x9ef0ff }));
      lamp.position.set(bx, 1.9, bz);
      fjordWorldGroup.add(buoy, lamp);
      if (typeof registerOccluder === 'function') {
        registerOccluder(buoy, 'frost_fjord');
        registerOccluder(lamp, 'frost_fjord');
      }
    }
    const leftCliff = new THREE.Mesh(new THREE.DodecahedronGeometry(9.5, 0), iceMat);
    leftCliff.position.set(-46, 3.5, -18);
    leftCliff.scale.set(1.2, 0.72, 1.9);
    fjordWorldGroup.add(leftCliff);

    // Nordic Red-and-White Lighthouse with Rotating Beacon (far right cliff)
    const fjordLighthouseGroup = new THREE.Group();
    fjordLighthouseGroup.position.set(58, 2.0, -68);
    const lhRock = new THREE.Mesh(new THREE.DodecahedronGeometry(7.2, 0), createPS1Lambert({ map: fjordCliffTex, color: 0x3b4858 }));
    lhRock.scale.set(1.4, 0.75, 1.2);
    lhRock.position.y = 0.5;
    const lhTowerWhite = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 2.4, 14.5, 8), createPS1Lambert({ color: 0xeef5fa }));
    lhTowerWhite.position.y = 9.5;
    const lhBand1 = new THREE.Mesh(new THREE.CylinderGeometry(1.92, 2.15, 3.4, 8), createPS1Lambert({ color: 0xc92c24 }));
    lhBand1.position.y = 7.2;
    const lhBand2 = new THREE.Mesh(new THREE.CylinderGeometry(1.76, 1.9, 2.8, 8), createPS1Lambert({ color: 0xc92c24 }));
    lhBand2.position.y = 12.6;
    const lhLampRoom = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.65, 2.2, 8), new THREE.MeshBasicMaterial({ color: 0xfff3b0 }));
    lhLampRoom.position.y = 17.6;
    const lhCap = new THREE.Mesh(new THREE.ConeGeometry(2.1, 2.2, 8), createPS1Lambert({ color: 0x9e1f19 }));
    lhCap.position.y = 19.8;
    const fjordLighthouseBeacon = new THREE.Group();
    fjordLighthouseBeacon.position.y = 17.6;
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xfff2a6, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false });
    const beamA = new THREE.Mesh(new THREE.ConeGeometry(3.6, 22, 6, 1, true), beamMat);
    beamA.rotation.z = Math.PI / 2;
    beamA.position.x = -11;
    const beamB = new THREE.Mesh(new THREE.ConeGeometry(3.6, 22, 6, 1, true), beamMat);
    beamB.rotation.z = -Math.PI / 2;
    beamB.position.x = 11;
    fjordLighthouseBeacon.add(beamA, beamB);
    fjordLighthouseGroup.add(lhRock, lhTowerWhite, lhBand1, lhBand2, lhLampRoom, lhCap, fjordLighthouseBeacon);
    fjordWorldGroup.add(fjordLighthouseGroup);

    // Snowy Nordic Fishing Shack on Left Bank
    const shackGroup = new THREE.Group();
    shackGroup.position.set(-44, 7.6, -24);
    shackGroup.rotation.y = 0.65;
    const shackBody = new THREE.Mesh(new THREE.BoxGeometry(5.6, 3.2, 4.2), createPS1Lambert({ color: 0xa62e26 }));
    shackBody.position.y = 1.6;
    const shackRoof = new THREE.Mesh(new THREE.ConeGeometry(4.4, 2.2, 4), snowMat);
    shackRoof.position.y = 4.3;
    shackRoof.rotation.y = Math.PI / 4;
    const shackWin = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.0, 0.14), new THREE.MeshBasicMaterial({ color: 0xffd166 }));
    shackWin.position.set(0.8, 1.7, 2.12);
    shackGroup.add(shackBody, shackRoof, shackWin);
    fjordWorldGroup.add(shackGroup);

    // Animated Aurora Borealis Ribbons (glows at Fjord NIGHT / DUSK)
    const fjordAuroraGroup = new THREE.Group();
    fjordAuroraGroup.visible = false;
    const auroraCols = [0x3dffb0, 0x38d8ff, 0xa864ff];
    const auroraRibbons = [];
    for (let i = 0; i < 3; i++) {
      const aGeo = new THREE.PlaneGeometry(140, 22, 24, 1);
      const aMat = new THREE.MeshBasicMaterial({
        color: auroraCols[i],
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      const rib = new THREE.Mesh(aGeo, aMat);
      rib.position.set((i - 1) * 18, 42 + i * 7, -86 - i * 10);
      rib.rotation.x = 0.22;
      rib.rotation.z = (i - 1) * 0.06;
      fjordAuroraGroup.add(rib);
      auroraRibbons.push({ mesh: rib, baseArr: aGeo.attributes.position.array.slice(), phase: i * 1.9 });
    }
    fjordWorldGroup.add(fjordAuroraGroup);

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
