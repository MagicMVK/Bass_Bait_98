    // --- 3D Dynamic 16-Segment Fishing Line & Splash Ripple Ring ---
    const LINE_SEGMENTS = 16;
    const lineGeo = new THREE.BufferGeometry().setFromPoints(Array.from({ length: LINE_SEGMENTS + 1 }, () => new THREE.Vector3()));
    lineGeo.attributes.position.setUsage(THREE.DynamicDrawUsage);
    const fishingLineMat = new THREE.LineBasicMaterial({ color: 0xf5faff, transparent: true, opacity: 0.92 });
    const fishingLine = new THREE.Line(lineGeo, fishingLineMat);
    fishingLine.frustumCulled = false;
    scene.add(fishingLine);

    const splashRing = new THREE.Mesh(
      new THREE.RingGeometry(0.25, 0.42, 12),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0 })
    );
    splashRing.rotation.x = -Math.PI / 2;
    splashRing.position.y = 0.06;
    scene.add(splashRing);

    // --- PS1 Bubble & Splash Particle System ---
    const particlePool = [];
    const spareDrops = [];
    const bubbleGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
    const bubbleMat = new THREE.MeshBasicMaterial({ color: 0xcff8ff, transparent: true, opacity: 0.78 });
    const splashDropMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.88 });

    function spawnParticle(pos, vel, life, isSplash = false) {
      const m = spareDrops.pop() || new THREE.Mesh(bubbleGeo);
      m.material = isSplash ? splashDropMat : bubbleMat;
      m.scale.setScalar(1);
      m.position.copy(pos);
      scene.add(m);
      particlePool.push({ mesh: m, vel, life, maxLife: life, isSplash });
    }

    function spawnSplashBurst(pos, count = 8) {
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + Math.random() * 0.4;
        const spd = 1.2 + Math.random() * 2.2;
        spawnParticle(
          new THREE.Vector3(pos.x, 0.08, pos.z),
          new THREE.Vector3(Math.cos(ang) * spd, 2.2 + Math.random() * 2.4, Math.sin(ang) * spd),
          0.45 + Math.random() * 0.25,
          true
        );
      }
    }

    function spawnFlashGlint(pos, count = 4) {
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + Math.random() * 0.6;
        const spd = 0.7 + Math.random() * 0.7;
        spawnParticle(
          new THREE.Vector3(pos.x, pos.y, pos.z),
          new THREE.Vector3(Math.cos(ang) * spd, (Math.random() - 0.5) * 0.8, Math.sin(ang) * spd),
          0.22 + Math.random() * 0.1,
          true
        );
      }
    }

    function spawnScentBubbles(pos) {
      for (let i = 0; i < 2; i++) {
        spawnParticle(
          new THREE.Vector3(pos.x + (Math.random() - 0.5) * 0.25, pos.y + 0.05, pos.z + (Math.random() - 0.5) * 0.25),
          new THREE.Vector3((Math.random() - 0.5) * 0.18, 0.55 + Math.random() * 0.35, (Math.random() - 0.5) * 0.18),
          0.9,
          false
        );
      }
    }

    // --- Dynamic Feeding Boil Visual (2 Expanding Rings + 4 Hopping Triangle Baitfish) ---
    const boilGroup = new THREE.Group();
    boilGroup.visible = false;
    const boilRingMats = [
      new THREE.MeshBasicMaterial({ color: 0xffe88c, transparent: true, opacity: 0.72, side: THREE.DoubleSide }),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
    ];
    const boilRings = boilRingMats.map((mat, i) => {
      const m = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.35 + i * 0.2, 20), mat);
      m.rotation.x = -Math.PI / 2;
      m.position.y = 0.09 + i * 0.02;
      boilGroup.add(m);
      return m;
    });
    const boilFishMat = new THREE.MeshBasicMaterial({ color: 0xe6f8ff });
    const boilBaitfish = [];
    for (let i = 0; i < 4; i++) {
      const f = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.34, 3), boilFishMat);
      f.rotation.z = Math.PI * 0.5;
      boilGroup.add(f);
      boilBaitfish.push({ mesh: f, angle: (i / 4) * Math.PI * 2, radius: 1.2 + (i % 2) * 1.1, phase: i * 1.65 });
    }
    scene.add(boilGroup);

    function updateBoilVisual(t, active, x, z, radius) {
      boilGroup.visible = !!active;
      if (!active) return;
      boilGroup.position.set(x, 0, z);
      boilRings.forEach((ring, i) => {
        const u = (t * 0.72 + i * 0.5) % 1;
        const s = 0.6 + u * (radius * 0.85);
        ring.scale.set(s, s, 1);
        ring.material.opacity = (1 - u) * 0.78;
      });
      boilBaitfish.forEach((bf) => {
        const hop = Math.max(0, Math.sin(t * 5.2 + bf.phase));
        const a = bf.angle + t * 0.85;
        bf.mesh.position.set(
          Math.cos(a) * bf.radius,
          -0.08 + hop * 0.68,
          Math.sin(a) * bf.radius
        );
        bf.mesh.rotation.y = -a;
      });
    }
