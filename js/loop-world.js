    // =========================================================================
    // 8. MAIN ANIMATION & SIMULATION LOOP
    // =========================================================================
    const clock = new THREE.Clock();
    const camPosTarget = new THREE.Vector3(2.5, 3.05, 4.5);
    const camLookTarget = new THREE.Vector3(0, 0.55, -8.1);
    const camLookCurrent = new THREE.Vector3(0, 0.55, -8.1);
    const lineStart = new THREE.Vector3();
    const lineMid = new THREE.Vector3();
    const yAxis = new THREE.Vector3(0, 1, 0);
    const anglerXZ = new THREE.Vector3();

    const silt = new THREE.Points(
      new THREE.BufferGeometry().setFromPoints(Array.from({ length: 180 }, () => new THREE.Vector3((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 14))),
      new THREE.PointsMaterial({ color: 0xbfe8d8, size: 1.5, sizeAttenuation: false, transparent: true, opacity: 0.6 })
    );
    scene.add(silt);

    function updateWorld(dt, t) {
      // 1. Animate Shimmering Lake Waves & Bobbing Bass Boat
      const wPos = waterGeo.attributes.position;
      for (let i = 0; i < wPos.count; i++) {
        const vx = wPos.getX(i);
        const vz = wPos.getZ(i);
        const wave = Math.sin(vx * 0.35 + t * 1.9) * 0.08 + Math.cos(vz * 0.4 + t * 1.6) * 0.08;
        wPos.setY(i, waterBaseY[i] + wave);
      }
      wPos.needsUpdate = true;
      lakeWaterTex.offset.x = (t * 0.025) % 1;
      lakeWaterTex.offset.y = (t * 0.015) % 1;

      boatGroup.position.y = 0.14 + Math.sin(t * 1.8) * 0.06;
      boatGroup.rotation.z = Math.sin(t * 1.4) * 0.04;
      boatGroup.rotation.x = Math.cos(t * 1.2) * 0.025;

      for (let i = 0; i < swayingGrasses.length; i++) {
        const sg = swayingGrasses[i];
        sg.group.rotation.z = Math.sin(t * 1.6 + sg.phase) * sg.amp;
      }

      // Update PS1 Bubbles & Splash Particles
      for (let i = particlePool.length - 1; i >= 0; i--) {
        const p = particlePool[i];
        p.life -= dt;
        if (p.life <= 0) {
          scene.remove(p.mesh);
          spareDrops.push(p.mesh);
          particlePool.splice(i, 1);
          continue;
        }
        if (p.isSplash) {
          p.vel.y -= 9.5 * dt;
        } else {
          p.vel.y += 0.6 * dt;
          if (p.mesh.position.y >= -0.05) p.life = 0;
        }
        p.mesh.position.addScaledVector(p.vel, dt);
        const s = Math.max(0.2, p.life / p.maxLife);
        p.mesh.scale.setScalar(s);
      }
    }

    function updateAim(dt, t) {
      // 2. Aiming Rotation, Cast Target Reticle & Predicted Pond Zone
      if (game.phase === 'AIM' || game.phase === 'CHARGING') {
        if (!game.shopOpen && !game.encycOpen) {
          if (keys.left) game.aimAngle = Math.max(-2.0, game.aimAngle - 1.15 * dt);
          if (keys.right) game.aimAngle = Math.min(2.0, game.aimAngle + 1.15 * dt);
        }
        anglerGroup.rotation.y = -game.aimAngle;

        const rod = getCurrentRod();
        const rawPreviewDist = (game.phase === 'CHARGING' ? (10.5 + game.castPower * 21.5) : 16.0) * rod.castMult;
        const previewDist = clampCastDistance(game.aimAngle, rawPreviewDist);
        const rx = Math.sin(game.aimAngle) * previewDist;
        const rz = -Math.cos(game.aimAngle) * previewDist;

        castReticle.visible = true;
        castReticle.position.set(rx, 0.08, rz);
        castReticle.rotation.y = t * 1.8;
        const pulse = 1.0 + Math.sin(t * 6.0) * 0.1;
        castReticle.scale.set(pulse, 1, pulse);

        const predZone = determinePondZone(rx, rz);
        if (game.currentZone !== predZone) {
          game.currentZone = predZone;
          elHudZone.textContent = predZone;
        }
        updateLureHangingAtRodTip(t);
      } else {
        castReticle.visible = false;
      }
    }
