    function updateCameraAndRender(dt, t) {
      // 6. Wide-Angle Camera Positioning (Orbits around anglerGroup.position) & Strike Zoom
      let isCamUnderwater = false;
      anglerXZ.set(anglerGroup.position.x, 0, anglerGroup.position.z);
      const aimDirAngle = (game.phase === 'AIM' || game.phase === 'CHARGING')
        ? game.aimAngle
        : Math.atan2(game.lurePos.x, -game.lurePos.z);

      if (game.phase === 'FIGHT') {
        anglerGroup.visible = true;
        anglerGroup.rotation.y = -aimDirAngle;
        if (game.fightCamSubmerged) {
          isCamUnderwater = true;
          const sideAngle = Math.atan2(game.fishPos.x, -game.fishPos.z) + 0.65;
          const camX = game.fishPos.x + Math.sin(sideAngle) * 3.6;
          const camZ = game.fishPos.z - Math.cos(sideAngle) * 3.6;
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

        let focusFish = (game.hooker && game.hooker.mesh && game.hooker.mesh.visible) ? game.hooker : null;
        if (!focusFish) {
          let bestD = Infinity;
          for (const f of ambientFish) {
            if (f.curious && f.mesh && f.mesh.visible) {
              const d = Math.hypot(f.mesh.position.x - game.lurePos.x, f.mesh.position.z - game.lurePos.z);
              if (d < bestD) { bestD = d; focusFish = f; }
            }
          }
        }

        const L = game.lurePos;
        let framed = false;
        if (focusFish) {
          const F = focusFish.mesh.position;
          const dx = F.x - L.x;
          const dz = F.z - L.z;
          const distXZ = Math.hypot(dx, dz);
          if (distXZ > 0.35) {
            const ux = dx / distXZ;
            const uz = dz / distXZ;
            const side = focusFish.stalkSide || 1;
            const px = -uz * side;
            const pz = ux * side;
            const camX = L.x - ux * 2.25 + px * 1.55;
            const camZ = L.z - uz * 2.25 + pz * 1.55;
            const camBedY = getLakebedY(camX, camZ);
            const midY = (L.y + F.y) * 0.5;
            const desiredCamY = L.y > -0.40 ? Math.min(-0.85, midY - 0.15) : midY + 0.15;
            camPosTarget.set(
              camX,
              Math.max(camBedY + 0.65, Math.min(-0.55, desiredCamY)),
              camZ
            );
            const span = Math.min(distXZ, 4.5);
            const lookFishX = L.x + ux * span;
            const lookFishZ = L.z + uz * span;
            const wFish = distXZ < 3.5 ? 0.48 : 0.58;
            camLookTarget.set(
              L.x + (lookFishX - L.x) * wFish,
              Math.min(-0.04, L.y + (F.y - L.y) * 0.45),
              L.z + (lookFishZ - L.z) * wFish
            );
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

      const posLerp = (isCamUnderwater && game.phase === 'WAITING') ? 4.2 : 5.2;
      const lookLerp = (isCamUnderwater && game.phase === 'WAITING') ? 5.5 : 6.5;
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
        m.quaternion.copy(camera.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2 + Math.sin(t * 0.9) * 0.5));
        m.userData.tailPivot.rotation.y = Math.sin(t * 6) * 0.3;
      }
      const under = camera.position.y < 0 ? 1 : 0;
      gteUniforms.uTime.value = t;
      gteUniforms.uUnder.value = under;
      silt.visible = !!under;
      silt.position.set(camera.position.x + Math.sin(t * 0.3), Math.min(-3.1, camera.position.y) + Math.sin(t * 0.5) * 0.3, camera.position.z);
      document.getElementById('btn-bail').style.display = ['CASTING', 'WAITING', 'BITE', 'FIGHT'].includes(game.phase) ? '' : 'none';
      document.getElementById('btn-lift').style.display = (game.phase === 'FIGHT' || game.phase === 'WAITING') ? '' : 'none';
      document.getElementById('btn-aim-right').style.display = (game.phase === 'WAITING' || game.phase === 'BITE') ? 'none' : '';
      renderer.render(scene, camera);
    }
