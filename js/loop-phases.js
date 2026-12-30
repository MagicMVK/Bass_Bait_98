    function updatePhase(dt, t) {
      // 3. Gameplay Phase State Machine
      if (game.phase === 'CHARGING') {
        game.castPower += game.powerDir * 1.45 * dt;
        if (game.castPower >= 1.0) { game.castPower = 1.0; game.powerDir = -1; }
        if (game.castPower <= 0.10) { game.castPower = 0.10; game.powerDir = 1; }
        const pct = Math.round(game.castPower * 100);
        elMeterFill.style.width = `${pct}%`;
        elMeterPct.textContent = `${pct}%`;
        rodPivot.rotation.x = 0.45 * game.castPower;
        updateLureHangingAtRodTip(t);
      } else if (game.phase === 'CASTING') {
        rodPivot.rotation.x += (-0.35 - rodPivot.rotation.x) * 0.25;
        game.castProgress = Math.min(1.0, game.castProgress + dt / game.castDuration);
        const u = game.castProgress;

        game.lurePos.lerpVectors(game.castStartPos, game.castTargetPos, u);
        game.lurePos.y += Math.sin(u * Math.PI) * game.castArcHeight;
        lureGroup.position.copy(game.lurePos);
        lureGroup.rotation.set(u * 6.0, -game.aimAngle, 0);

        if (game.castProgress >= 1.0) {
          game.lurePos.y = 0.02;
          game.phase = 'WAITING';
          game.fishInterest = 0;
          game.castDistance = Math.hypot(game.lurePos.x, game.lurePos.z);
          game.currentZone = determinePondZone(game.lurePos.x, game.lurePos.z);
          elHudZone.textContent = game.currentZone;

          const bait = getCurrentBait();
          const isFav = bait.favZones.includes(game.currentZone);
          game.biteTimer = isFav ? (1.5 + Math.random() * 1.6) : (2.4 + Math.random() * 2.0);

          game.splashPulse = 1.0;
          spawnSplashBurst(game.lurePos, 9);
          AudioEngine.splash();
          elHudState.textContent = 'LURING';
          elBtnAction.textContent = 'WORK LURE / REEL';
          showCallout('SPLASH!', `${game.currentZone} — ${bait.rhythmHint}`, 1450);
        }
      } else if (game.phase === 'WAITING') {
        rodPivot.rotation.x += (0 - rodPivot.rotation.x) * 0.12;
        const bait = getCurrentBait();
        const localBedY = getLakebedY(game.lurePos.x, game.lurePos.z);
        const floorLimit = localBedY + 0.25;

        if (game.isHoldingAction) {
          const dist = Math.hypot(game.lurePos.x, game.lurePos.z);
          if (dist > 3.0) {
            const pullSpeed = bait.id === 2 ? 3.2 : 2.1;
            game.lurePos.x -= (game.lurePos.x / dist) * pullSpeed * dt;
            game.lurePos.z -= (game.lurePos.z / dist) * pullSpeed * dt;
            clampAwayFromScenery(game.lurePos);
          }
          if (bait.id === 2) {
            const crankGoal = Math.max(floorLimit, bait.targetDepth);
            game.lurePos.y += (crankGoal - game.lurePos.y) * 2.5 * dt;
            game.lureWobblePhase += 16 * dt;
            game.fishInterest = Math.min(100, game.fishInterest + 14 * dt);
          } else if (bait.id === 1 && Math.random() < 4 * dt) {
            game.splashPulse = 0.7;
          }
        } else {
          if (bait.id === 3) {
            game.lurePos.y = Math.max(floorLimit, game.lurePos.y - bait.sinkRate * dt);
          } else if (bait.id === 2) {
            game.lurePos.y = Math.min(0.03, game.lurePos.y + bait.riseRate * dt);
          } else {
            const surfY = 0.03 + Math.sin(t * 3.4) * 0.03;
            game.lurePos.y += (surfY - game.lurePos.y) * 5.0 * dt;
          }
        }
        game.lurePos.y = Math.max(floorLimit, game.lurePos.y);

        lureGroup.position.copy(game.lurePos);
        lureGroup.rotation.set(
          0,
          -game.aimAngle + Math.sin(game.lureWobblePhase) * 0.35,
          Math.sin(t * 4.0) * 0.1
        );

        game.biteTimer -= dt;
      } else if (game.phase === 'BITE') {
        game.lurePos.y = Math.min(-0.18, game.lurePos.y) + Math.sin(t * 16) * 0.04;
        lureGroup.position.copy(game.lurePos);
        rodPivot.rotation.x = -0.25 + Math.sin(t * 14) * 0.04;
        game.biteWindow -= dt;
        if (game.biteWindow <= 0) {
          showCallout('GOT AWAY!', 'TOO SLOW ON THE HOOKSET!', 1500);
          resetToAim();
        }
      } else if (game.phase === 'FIGHT') {
        updateFight(dt, t);
      }

      if (game.phase !== 'FIGHT') {
        rodPivot.rotation.z += (0 - rodPivot.rotation.z) * 0.15;
      }

      if (game.phase === 'WAITING' || game.phase === 'BITE') {
        elHudDist.textContent = `${(Math.hypot(game.lurePos.x, game.lurePos.z) * 3.28).toFixed(1)} ft`;
      }
    }

    function updateDepthGauge(dt, t) {
      // 3b. Right-Side Depth & Contoured Lakebed Profile Gauge
      const probeX = (game.phase === 'AIM' || game.phase === 'CHARGING') ? castReticle.position.x : game.lurePos.x;
      const probeZ = (game.phase === 'AIM' || game.phase === 'CHARGING') ? castReticle.position.z : game.lurePos.z;
      const probeBedY = Math.min(-0.6, getLakebedY(probeX, probeZ));
      const maxPondDepth = 12.5;
      const bedFraction = Math.min(0.95, Math.abs(probeBedY) / maxPondDepth);
      elDepthBedFill.style.height = `${Math.round((1.0 - bedFraction) * 85 + 10)}%`;
      const lureDepth = Math.max(0, -game.lurePos.y);
      elDepthLureDot.style.top = `${Math.min(92, Math.max(4, (lureDepth / maxPondDepth) * 88 + 4))}%`;
      elDepthReadout.textContent = `${(Math.abs(probeBedY) * 3.28).toFixed(0)}ft`;
    }
