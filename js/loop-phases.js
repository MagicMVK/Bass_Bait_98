    function updatePhase(dt, t) {
      if (typeof updateEventTimer === 'function') updateEventTimer(dt);
      // 3. Gameplay Phase State Machine
      if (game.phase === 'CHARGING') {
        game.castPower += game.powerDir * 1.25 * dt;
        if (game.castPower >= 1.0) { game.castPower = 1.0; game.powerDir = -1; }
        if (game.castPower <= 0.0) { game.castPower = 0.0; game.powerDir = 1; }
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
          const ttBiteMult = game.mode === 'TIME_ATTACK' ? 0.62 : 1.0;
          const splashDepth = Math.abs(getLakebedY(game.lurePos.x, game.lurePos.z));
          const jigSinkGrace = (bait.id === 3 && splashDepth > 10.0) ? 1.5 : ((bait.id === 3 && splashDepth > 3.5) ? 1.0 : 0.0);
          game.biteTimer = ((isFav ? (1.5 + Math.random() * 1.6) : (2.4 + Math.random() * 2.0)) + jigSinkGrace) * ttBiteMult;

          const boilHit = Boolean(game.feedingBoil && game.feedingBoil.active && game.feedingBoil.areaId === activeAreaId &&
            Math.hypot(game.lurePos.x - game.feedingBoil.x, game.lurePos.z - game.feedingBoil.z) <= game.feedingBoil.radius + 1.5);
          game.castInBoil = boilHit;
          if (boilHit) {
            game.biteTimer *= 0.45;
            if (typeof AudioEngine.boilHit === 'function') AudioEngine.boilHit();
            spawnSplashBurst(game.lurePos, 14);
          }

          game.splashPulse = 1.0;
          game.lureFlash = 0.35;
          game.lureNoise = 0.8;
          game.stillTime = 0;
          game.postFlashPause = 0;
          game.lureDartOffset = 0;
          game.scentBubbleTimer = 0.8;
          game.fishMood = '';
          game.fishMoodColor = '#b7d2ff';
          spawnSplashBurst(game.lurePos, 9);
          AudioEngine.splash();
          elHudState.textContent = 'LURING';
          elBtnAction.textContent = 'HOLD: REEL';
          updateSpeedButtonUI();
          showCallout(
            boilHit ? 'FEEDING BOIL HIT!!' : 'SPLASH!',
            boilHit ? 'CURIOSITY SURGE + TROPHY BONUS!' : `${game.currentZone} — ${bait.rhythmHint}`,
            boilHit ? 1650 : 1450
          );
        }
      } else if (game.phase === 'WAITING') {
        rodPivot.rotation.x += (0 - rodPivot.rotation.x) * 0.12;
        const bait = getCurrentBait();
        const spd = getRetrieveSpeed();
        const localBedY = getLakebedY(game.lurePos.x, game.lurePos.z);
        const floorLimit = localBedY + 0.25;

        game.lureJerkCd = Math.max(0, game.lureJerkCd - dt);
        game.lureFlash = Math.max(0, game.lureFlash - 0.85 * dt);
        game.lureNoise = Math.max(0, game.lureNoise - 1.35 * dt);
        game.lureDartOffset += (0 - game.lureDartOffset) * Math.min(1, 7.5 * dt);
        game.postFlashPause = Math.max(0, game.postFlashPause - dt);

        if (game.isHoldingAction) {
          game.stillTime = 0;
          game.postFlashPause = 0;
          const dist = Math.hypot(game.lurePos.x, game.lurePos.z);
          if (dist > 2.6) {
            const pullSpeed = bait.id === 2 ? spd.crankPull : spd.pull;
            game.lurePos.x -= (game.lurePos.x / dist) * pullSpeed * dt;
            game.lurePos.z -= (game.lurePos.z / dist) * pullSpeed * dt;
            clampAwayFromScenery(game.lurePos);
          }
          game.lureFlash = Math.min(1, game.lureFlash + spd.flashRate * (bait.id === 2 || bait.id === 1 ? 1.35 : 0.7) * dt);
          game.lureNoise = Math.min(10, game.lureNoise + spd.noiseRate * (bait.id === 1 ? 1.6 : 1.0) * dt);

          if (bait.id === 2) {
            const crankGoal = Math.max(floorLimit, bait.targetDepth * (0.65 + 0.32 * game.retrieveSpeed));
            game.lurePos.y += (crankGoal - game.lurePos.y) * 2.5 * dt;
            game.lureWobblePhase += (10 + 7 * game.retrieveSpeed) * dt;
            if (game.retrieveSpeed >= 1 && Math.random() < 2.2 * dt) {
              spawnFlashGlint(game.lurePos, 2);
            }
          } else if (bait.id === 1) {
            const wakeChance = game.retrieveSpeed === 2 ? 7.5 : (game.retrieveSpeed === 1 ? 4.0 : 1.5);
            if (Math.random() < wakeChance * dt) game.splashPulse = Math.max(game.splashPulse, 0.55 + 0.15 * game.retrieveSpeed);
            game.lureWobblePhase += (6 + 5 * game.retrieveSpeed) * dt;
          } else if (bait.id === 3) {
            const liftGoal = game.retrieveSpeed === 0 ? floorLimit + 0.18 : (game.retrieveSpeed === 1 ? floorLimit + 1.15 : floorLimit + 2.3);
            game.lurePos.y += (Math.min(-0.3, liftGoal) - game.lurePos.y) * 2.4 * dt;
            game.lureWobblePhase += (5 + 4 * game.retrieveSpeed) * dt;
          } else {
            const surfY = 0.03 + Math.sin(t * 4.2) * 0.03;
            game.lurePos.y += (surfY - game.lurePos.y) * 5.0 * dt;
            if (game.retrieveSpeed === 2 && Math.random() < 3.5 * dt) game.splashPulse = Math.max(game.splashPulse, 0.4);
          }
          game.presentationState = spd.id === 2 ? 'FAST RETRIEVE' : (spd.id === 0 ? 'SLOW CRAWL' : 'MED RETRIEVE');
        } else {
          game.stillTime += dt;
          if (bait.id === 3) {
            const maxD = (typeof AREA_DEFS !== 'undefined' && AREA_DEFS[activeAreaId]) ? AREA_DEFS[activeAreaId].maxDepth : 12.5;
            const sinkMult = Math.min(4.5, Math.max(1.0, maxD / 12.5));
            game.lurePos.y = Math.max(floorLimit, game.lurePos.y - bait.sinkRate * sinkMult * dt);
          } else if (bait.id === 2) {
            game.lurePos.y = Math.min(0.03, game.lurePos.y + bait.riseRate * dt);
          } else {
            const surfY = 0.03 + Math.sin(t * 3.4) * 0.03;
            game.lurePos.y += (surfY - game.lurePos.y) * 5.0 * dt;
          }
          if (game.stillTime > 1.2 && ((bait.id === 3 && game.lurePos.y - localBedY < 1.2) || bait.id === 0)) {
            game.scentBubbleTimer -= dt;
            if (game.scentBubbleTimer <= 0) {
              spawnScentBubbles(game.lurePos);
              game.scentBubbleTimer = 0.95;
            }
          }
          if (game.lureFlash > 0.55) {
            game.presentationState = bait.id === 1 ? 'TOPWATER POP!' : (bait.id === 2 ? 'FLASHY JERK!' : (bait.id === 3 ? 'JIG HOP!' : 'GENTLE TAP'));
          } else if (game.postFlashPause > 0 && game.stillTime > 0.22) {
            game.presentationState = 'PAUSE — STRIKE ZONE!';
          } else if (game.stillTime >= 1.3) {
            game.presentationState = (bait.id === 1 || (bait.id === 2 && game.lurePos.y > -0.25)) ? 'FLOATING STILL' : 'DEADSTICK SOAK';
          } else {
            game.presentationState = 'DRIFTING';
          }
        }
        game.lurePos.y = Math.max(floorLimit, game.lurePos.y);

        const lureDist = Math.hypot(game.lurePos.x, game.lurePos.z) || 1;
        const perpX = -game.lurePos.z / lureDist;
        const perpZ = game.lurePos.x / lureDist;
        lureGroup.position.set(
          game.lurePos.x + perpX * game.lureDartDir * game.lureDartOffset,
          game.lurePos.y,
          game.lurePos.z + perpZ * game.lureDartDir * game.lureDartOffset
        );
        const flashWobble = 0.35 + game.lureFlash * 0.45;
        lureGroup.rotation.set(
          Math.sin(t * 14) * game.lureFlash * 0.16,
          -game.aimAngle + Math.sin(game.lureWobblePhase) * flashWobble + game.lureDartDir * game.lureDartOffset * 0.9,
          Math.sin(t * 4.0) * 0.1 + Math.cos(t * 16) * game.lureFlash * 0.22
        );

        if (elBtnLift) {
          elBtnLift.textContent = getLureActionLabel(bait.id);
          elBtnLift.classList.add('lure-action');
          elBtnLift.classList.toggle('lift-cd', game.lureJerkCd > 0);
          elBtnLift.classList.remove('lift-ready');
        }
        updateSpeedButtonUI();

        game.biteTimer -= dt;
      } else if (game.phase === 'BITE') {
        game.lurePos.y = Math.min(-0.18, game.lurePos.y) + Math.sin(t * 16) * 0.04;
        lureGroup.position.copy(game.lurePos);
        rodPivot.rotation.x = -0.25 + Math.sin(t * 14) * 0.04;
        game.biteWindow -= dt;
        if (game.biteWindow <= 0) {
          let spName = 'FISH';
          if (game.hooker) {
            const f = game.hooker;
            const dx = f.mesh.position.x - game.lurePos.x;
            const dz = f.mesh.position.z - game.lurePos.z;
            const d = Math.hypot(dx, dz);
            const fx = d > 0.001 ? dx / d : 1;
            const fz = d > 0.001 ? dz / d : 0;
            f.spookTimer = 10.0;
            f.spookMeter = 0;
            f.curious = false;
            f.fleeX = fx;
            f.fleeZ = fz;
            spName = SPECIES_TABLE[f.speciesIdx].name;
            game.hooker = null;
          }
          game.phase = 'WAITING';
          game.fishInterest = 0;
          game.biteTimer = 1.6;
          game.splashPulse = 0.65;
          elInterestDock.classList.remove('active');
          elHudState.textContent = 'LURING';
          elBtnAction.textContent = 'HOLD: REEL';
          updateSpeedButtonUI();
          showCallout('SWAM AWAY!', `${spName} LEFT THE BAIT ALONE`, 1350);
        }
      } else if (game.phase === 'FIGHT') {
        updateFight(dt, t);
      }

      if (game.phase !== 'FIGHT') {
        rodPivot.rotation.z += (0 - rodPivot.rotation.z) * 0.15;
      }

      if (game.phase === 'WAITING' || game.phase === 'BITE') {
        elHudDist.textContent = `${Math.hypot(game.lurePos.x, game.lurePos.z).toFixed(1)} m`;
      }
    }

    function updateDepthGauge(dt, t) {
      // 3b. Right-Side Depth & Contoured Lakebed Profile Gauge
      const probeX = (game.phase === 'AIM' || game.phase === 'CHARGING') ? castReticle.position.x : game.lurePos.x;
      const probeZ = (game.phase === 'AIM' || game.phase === 'CHARGING') ? castReticle.position.z : game.lurePos.z;
      const probeBedY = Math.min(-0.6, getLakebedY(probeX, probeZ));
      const maxPondDepth = (typeof AREA_DEFS !== 'undefined' && AREA_DEFS[activeAreaId]) ? AREA_DEFS[activeAreaId].maxDepth : 12.5;
      const bedFraction = Math.min(0.95, Math.abs(probeBedY) / maxPondDepth);
      elDepthBedFill.style.height = `${Math.round((1.0 - bedFraction) * 85 + 10)}%`;
      const lureDepth = Math.max(0, -game.lurePos.y);
      elDepthLureDot.style.top = `${Math.min(92, Math.max(4, (lureDepth / maxPondDepth) * 88 + 4))}%`;
      elDepthReadout.textContent = `${Math.abs(probeBedY).toFixed(1)}m`;
    }
