    let lureCamFocusFish = null;
    let lureCamHoldTimer = 0;
    let lureCamLostTimer = 0;
    const lureCamDir = new THREE.Vector2(0, -1);
    let lureCamDirInit = false;
    let lureCamSide = 1;
    const camFrustum = new THREE.Frustum();
    const projScreenMatrix = new THREE.Matrix4();
    const tmpCullSphere = new THREE.Sphere();
    const catchQuatTmp = new THREE.Quaternion();
    const catchYAxisTmp = new THREE.Vector3(0, 1, 0);

    function updateCameraAndRender(dt, t) {
      // 6. Wide-Angle Camera Positioning (Orbits around anglerGroup.position) & Strike Zoom
      let isCamUnderwater = false;
      anglerXZ.set(anglerGroup.position.x, 0, anglerGroup.position.z);
      const aimDirAngle = (game.phase === 'AIM' || game.phase === 'CHARGING')
        ? game.aimAngle
        : Math.atan2(game.lurePos.x, -game.lurePos.z);

      if (game.phase === 'AIM' || game.phase === 'CASTING') {
        lureCamFocusFish = null;
        lureCamHoldTimer = 0;
        lureCamLostTimer = 0;
        lureCamDirInit = false;
      }

      if (game.titleOpen) {
        anglerGroup.visible = true;
        anglerGroup.rotation.y = Math.sin(t * 0.22) * 0.14;
        const panAngle = Math.sin(t * 0.18) * 0.42;
        camPosTarget.set(
          Math.sin(panAngle) * 7.8,
          4.2 + Math.sin(t * 0.35) * 0.35,
          6.8 + Math.cos(panAngle) * 1.4
        );
        camLookTarget.set(
          Math.sin(panAngle * 0.55) * 4.5,
          0.35,
          -14.0
        );
      } else if (game.phase === 'FIGHT') {
        anglerGroup.visible = true;
        anglerGroup.rotation.y = -aimDirAngle;
        if (game.fightCamSubmerged) {
          isCamUnderwater = true;
          const fishLenWorld = (LOOKS[game.activeSpecies.id] ? LOOKS[game.activeSpecies.id][4] : 1.8) * fighterFishGroup.scale.x;
          const fightCamDist = Math.max(3.6, 2.2 + fishLenWorld * 0.48);
          const sideAngle = Math.atan2(game.fishPos.x, -game.fishPos.z) + 0.65;
          const camX = game.fishPos.x + Math.sin(sideAngle) * fightCamDist;
          const camZ = game.fishPos.z - Math.cos(sideAngle) * fightCamDist;
          const camBedY = getLakebedY(camX, camZ);
          camPosTarget.set(
            camX,
            Math.max(camBedY + 0.55, Math.min(-0.55, game.fishPos.y + 0.1)),
            camZ
          );
          camLookTarget.copy(game.fishPos);
        } else {
          camPosTarget.set(2.8, 2.55, 3.6 - Math.min(8.0, game.fishDistance * 0.25))
            .applyAxisAngle(yAxis, -aimDirAngle)
            .add(anglerXZ);
          camLookTarget.set(
            game.fishPos.x * 0.85,
            Math.max(0.2, game.fishPos.y + 0.4),
            game.fishPos.z * 0.85
          );
        }
      } else if ((game.phase === 'WAITING' || game.phase === 'BITE') &&
                 (ps1State.lureCamPref === 'UNDERWATER' || ps1State.lureCamPref === 'AUTO')) {
        anglerGroup.visible = true;
        anglerGroup.rotation.y = -aimDirAngle;
        isCamUnderwater = true;

        const L = game.lurePos;
        lureCamHoldTimer = Math.max(0, lureCamHoldTimer - dt);

        if (game.hooker && game.hooker.mesh && game.hooker.mesh.visible) {
          if (lureCamFocusFish !== game.hooker) {
            lureCamFocusFish = game.hooker;
            lureCamHoldTimer = 2.0;
          }
          lureCamLostTimer = 0;
        } else {
          let curD = Infinity;
          if (lureCamFocusFish) {
            const validCur = lureCamFocusFish.curious &&
              lureCamFocusFish.mesh &&
              lureCamFocusFish.mesh.visible &&
              (lureCamFocusFish.spookTimer || 0) <= 0;
            if (validCur) {
              curD = Math.hypot(
                lureCamFocusFish.mesh.position.x - L.x,
                lureCamFocusFish.mesh.position.z - L.z
              );
              if (curD >= 14) {
                lureCamFocusFish = null;
                curD = Infinity;
              }
            } else {
              lureCamFocusFish = null;
            }
          }

          let bestFish = null;
          let bestD = Infinity;
          for (const f of ambientFish) {
            if (f.curious && f.mesh && f.mesh.visible && (f.spookTimer || 0) <= 0) {
              const d = Math.hypot(f.mesh.position.x - L.x, f.mesh.position.z - L.z);
              if (d < bestD) {
                bestD = d;
                bestFish = f;
              }
            }
          }

          if (bestFish && bestD < 14) {
            if (!lureCamFocusFish || (lureCamHoldTimer <= 0 && bestD < curD * 0.62 - 0.8)) {
              lureCamFocusFish = bestFish;
              lureCamHoldTimer = 2.0;
            }
          }
        }

        let framed = false;
        if (lureCamFocusFish && lureCamFocusFish.mesh && lureCamFocusFish.mesh.visible) {
          lureCamLostTimer = 0;
          const F = lureCamFocusFish.mesh.position;
          const dx = F.x - L.x;
          const dz = F.z - L.z;
          const distXZ = Math.hypot(dx, dz);

          if (!lureCamDirInit) {
            if (distXZ > 1.15) {
              lureCamDir.set(dx / distXZ, dz / distXZ);
            } else {
              const lLen = Math.hypot(L.x, L.z) || 1;
              lureCamDir.set(L.x / lLen, L.z / lLen);
            }
            const px = -lureCamDir.y;
            const pz = lureCamDir.x;
            const dot = px * (camera.position.x - L.x) + pz * (camera.position.z - L.z);
            lureCamSide = dot >= 0 ? 1 : -1;
            lureCamDirInit = true;
          } else if (distXZ > 1.15) {
            const tx = dx / distXZ;
            const tz = dz / distXZ;
            const alpha = Math.min(1, 2.2 * dt);
            lureCamDir.x += (tx - lureCamDir.x) * alpha;
            lureCamDir.y += (tz - lureCamDir.y) * alpha;
            if (lureCamDir.lengthSq() > 0.0001) {
              lureCamDir.normalize();
            } else {
              lureCamDir.set(tx, tz);
            }
          }

          const px = -lureCamDir.y * lureCamSide;
          const pz = lureCamDir.x * lureCamSide;
          const camX = L.x - lureCamDir.x * 2.35 + px * 1.65;
          const camZ = L.z - lureCamDir.y * 2.35 + pz * 1.65;
          const camBedY = getLakebedY(camX, camZ);
          const midY = (L.y + F.y) * 0.5;
          const desiredCamY = L.y > -0.40 ? Math.min(-0.85, midY - 0.15) : midY + 0.15;
          camPosTarget.set(
            camX,
            Math.max(camBedY + 0.65, Math.min(-0.55, desiredCamY)),
            camZ
          );

          const span = Math.min(distXZ, 4.2);
          const clampedX = distXZ > 0.001 ? L.x + (dx / distXZ) * span : L.x;
          const clampedZ = distXZ > 0.001 ? L.z + (dz / distXZ) * span : L.z;
          camLookTarget.set(
            L.x + (clampedX - L.x) * 0.42,
            Math.min(-0.04, L.y + (F.y - L.y) * 0.42),
            L.z + (clampedZ - L.z) * 0.42
          );
          framed = true;
        } else {
          lureCamLostTimer += dt;
          if (lureCamLostTimer > 0.75) {
            lureCamDirInit = false;
          } else if (lureCamDirInit) {
            const px = -lureCamDir.y * lureCamSide;
            const pz = lureCamDir.x * lureCamSide;
            const camX = L.x - lureCamDir.x * 2.35 + px * 1.65;
            const camZ = L.z - lureCamDir.y * 2.35 + pz * 1.65;
            const camBedY = getLakebedY(camX, camZ);
            const desiredCamY = L.y > -0.45 ? -1.15 : L.y + 0.25;
            camPosTarget.set(
              camX,
              Math.max(camBedY + 0.65, Math.min(-0.55, desiredCamY)),
              camZ
            );
            camLookTarget.set(L.x, Math.min(-0.08, L.y), L.z);
            framed = true;
          }
        }

        if (!framed) {
          const lureAngle = Math.atan2(L.x, -L.z);
          const sideOffset = 2.6;
          const camX = L.x + Math.sin(lureAngle + 0.55) * sideOffset;
          const camZ = L.z + Math.cos(lureAngle + 0.55) * sideOffset;
          const camBedY = getLakebedY(camX, camZ);
          const desiredCamY = L.y > -0.45 ? -1.15 : L.y + 0.25;
          camPosTarget.set(
            camX,
            Math.max(camBedY + 0.65, Math.min(-0.55, desiredCamY)),
            camZ
          );
          camLookTarget.set(L.x, Math.min(-0.08, L.y), L.z);
        }
      } else if (ps1State.camMode === 'FIRST') {
        anglerGroup.visible = false;
        anglerGroup.rotation.y = -aimDirAngle;
        camPosTarget.set(anglerGroup.position.x, anglerGroup.position.y + 1.25, anglerGroup.position.z);
        if (game.phase === 'AIM' || game.phase === 'CHARGING') {
          camLookTarget.set(
            anglerGroup.position.x + Math.sin(game.aimAngle) * 14,
            0.4,
            anglerGroup.position.z - Math.cos(game.aimAngle) * 14
          );
        } else {
          camLookTarget.set(game.lurePos.x * 0.85, 0.15, game.lurePos.z * 0.85);
        }
      } else {
        anglerGroup.visible = true;
        anglerGroup.rotation.y = -aimDirAngle;
        if (game.phase === 'WAITING' || game.phase === 'BITE') {
          camPosTarget.set(3.2, 3.1, 2.8 - Math.min(10, Math.hypot(game.lurePos.x, game.lurePos.z) * 0.18))
            .applyAxisAngle(yAxis, -aimDirAngle)
            .add(anglerXZ);
          camLookTarget.set(game.lurePos.x * 0.6, 0.1, game.lurePos.z * 0.6 - 0.6);
        } else {
          camPosTarget.set(2.5, 3.05, 4.1)
            .applyAxisAngle(yAxis, -game.aimAngle)
            .add(anglerXZ);
          camLookTarget.set(-0.25, 0.55, -8.5)
            .applyAxisAngle(yAxis, -game.aimAngle)
            .add(anglerXZ)
            .lerp(castReticle.position, 0.28);
        }
      }

      if (game.strikeZoom > 0) {
        game.strikeZoom = Math.max(0, game.strikeZoom - dt * 2.2);
      }
      const targetFov = baseFov - game.strikeZoom * 9.5;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov += (targetFov - camera.fov) * Math.min(1, 10 * dt);
        camera.updateProjectionMatrix();
      }

      const posLerp = game.titleOpen ? 1.8 : ((isCamUnderwater && game.phase === 'WAITING') ? 2.6 : 5.2);
      const lookLerp = game.titleOpen ? 2.4 : ((isCamUnderwater && game.phase === 'WAITING') ? 3.8 : 6.5);
      camera.position.lerp(camPosTarget, Math.min(1, posLerp * dt));
      camLookCurrent.lerp(camLookTarget, Math.min(1, lookLerp * dt));

      if (game.screenShake > 0) {
        game.screenShake = Math.max(0, game.screenShake - dt);
        camera.position.x += (Math.random() - 0.5) * 0.18;
        camera.position.y += (Math.random() - 0.5) * 0.18;
      }
      camera.lookAt(camLookCurrent);

      const targetFog = isCamUnderwater ? underwaterFogColor : surfaceFogColor;
      scene.fog.color.lerp(targetFog, Math.min(1, 6.0 * dt));
      scene.background.copy(scene.fog.color);
      scene.fog.near = isCamUnderwater ? 3 : 26;
      scene.fog.far = isCamUnderwater ? 32 : 185;
      skyDome.visible = !isCamUnderwater;
      if (typeof rainSystem !== 'undefined') {
        rainSystem.visible = !isCamUnderwater && (game.weatherId === 'RAIN' || game.weatherId === 'STORM');
      }

      poseAngler(dt, t);
      finderRings.forEach((r) => { r.visible = !!GEAR[0].owned && game.phase !== 'CATCH'; });
      if (game.phase === 'CATCH') {
        const m = fighterFishGroup, len = LOOKS[game.activeSpecies.id][4] * 1.25;
        m.scale.setScalar(Math.min(3.6, 4.6 * camera.aspect) * (game.ancientMonster ? 1.22 : game.monster ? 1.15 : 1) / len);
        m.position.set(0, 1.25, -6).applyQuaternion(camera.quaternion).add(camera.position);
        catchQuatTmp.setFromAxisAngle(catchYAxisTmp, Math.PI / 2 + Math.sin(t * 0.9) * 0.5);
        m.quaternion.copy(camera.quaternion).multiply(catchQuatTmp);
        m.userData.tailPivot.rotation.y = Math.sin(t * 6) * 0.3;
      }
      const under = camera.position.y < 0 ? 1 : 0;
      gteUniforms.uTime.value = t;
      gteUniforms.uUnder.value = under;
      silt.visible = !!under;
      silt.position.set(camera.position.x + Math.sin(t * 0.3), Math.min(-3.1, camera.position.y) + Math.sin(t * 0.5) * 0.3, camera.position.z);

      // Frustum + fog-distance culling for ambientFish (skips WebGL draw & onBeforeRender vertex flex off-screen)
      camera.updateMatrixWorld();
      camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
      projScreenMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      camFrustum.setFromProjectionMatrix(projScreenMatrix);
      const maxVisDistSq = isCamUnderwater ? (34 * 34) : (95 * 95);
      const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z;
      for (let i = 0; i < ambientFish.length; i++) {
        const f = ambientFish[i];
        if (game.phase === 'FIGHT' && f === game.hooker) {
          f.mesh.visible = false;
          f.inViewport = false;
          continue;
        }
        const fp = f.mesh.position;
        const dx = fp.x - cx, dy = fp.y - cy, dz = fp.z - cz;
        const inDist = (dx * dx + dy * dy + dz * dz) <= maxVisDistSq;
        const inView = inDist && camFrustum.intersectsSphere(tmpCullSphere.set(fp, f.cullRadius || 2.0));
        f.mesh.visible = inView;
        f.inViewport = inView;
      }

      document.getElementById('btn-bail').style.display = ['CASTING', 'WAITING', 'BITE', 'FIGHT'].includes(game.phase) ? '' : 'none';
      document.getElementById('btn-lift').style.display = (game.phase === 'FIGHT' || game.phase === 'WAITING') ? '' : 'none';
      document.getElementById('btn-aim-right').style.display = (game.phase === 'WAITING' || game.phase === 'BITE') ? 'none' : '';
      renderer.render(scene, camera);
    }
