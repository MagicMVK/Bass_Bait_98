    const lineColorTmp = new THREE.Color();
    const lineColSlack = new THREE.Color(0x78c4ff);
    const lineColTaut = new THREE.Color(0xf5faff);
    const lineColWarn = new THREE.Color(0xffe059);
    const lineColStrain = new THREE.Color(0xff3b30);
    const lineDirTmp = new THREE.Vector3();
    const linePerpTmp = new THREE.Vector3();
    const linePtTmp = new THREE.Vector3();
    let lineSprayCooldown = 0;

    function updateLine(dt, t) {
      // 4. Update Splash Ring & Dynamic 16-Segment 3D Fishing Line (Ends at fish mouth during BITE/FIGHT)
      if (game.splashPulse > 0) {
        game.splashPulse = Math.max(0, game.splashPulse - 1.6 * dt);
        splashRing.position.set(game.lurePos.x, 0.06, game.lurePos.z);
        const s = 1.0 + (1.0 - game.splashPulse) * 3.8;
        splashRing.scale.set(s, s, 1);
        splashRing.material.opacity = game.splashPulse * 0.85;
      } else {
        splashRing.material.opacity = 0;
      }

      anglerGroup.updateMatrixWorld(true);
      rodTipMarker.getWorldPosition(lineStart);
      const biter = game.phase === 'FIGHT' ? fighterFishGroup : (game.phase === 'BITE' && game.hooker ? game.hooker.mesh : null);
      lureGroup.visible = !biter && game.phase !== 'CATCH';
      const lineEnd = game.lurePos.clone();
      if (biter) {
        const sp = SPECIES_TABLE[game.phase === 'FIGHT' ? SPECIES_TABLE.indexOf(game.activeSpecies) : game.hooker.speciesIdx];
        lineEnd.set(0, -0.04, LOOKS[sp.id][4] * 0.49).multiply(biter.scale).applyQuaternion(biter.quaternion).add(biter.position);
      }

      const dist = lineStart.distanceTo(lineEnd);
      let targetSag = 0.14;
      let swayAmp = 0.0;
      let vibAmp = 0.0;
      let targetOpacity = 0.90;
      lineColorTmp.copy(lineColTaut);

      if (game.phase === 'CASTING') {
        targetSag = 0.25;
      } else if (game.phase === 'WAITING') {
        targetSag = game.isHoldingAction ? 0.14 : Math.min(1.6, 0.35 + dist * 0.035);
        swayAmp = game.isHoldingAction ? 0.02 : 0.12;
        if (!game.isHoldingAction) lineColorTmp.lerp(lineColSlack, 0.35);
      } else if (game.phase === 'BITE') {
        targetSag = 0.05;
        vibAmp = 0.025;
      } else if (game.phase === 'FIGHT') {
        const tensionNorm = Math.max(0, Math.min(1, game.tension / 100));
        if (game.tension < 25) {
          const slackFactor = 1 - (game.tension / 25);
          targetSag = slackFactor * Math.min(2.6, 0.55 + dist * 0.065);
          swayAmp = 0.28 * slackFactor;
          lineColorTmp.copy(lineColTaut).lerp(lineColSlack, slackFactor);
          targetOpacity = 0.92 - 0.14 * slackFactor;
        } else if (game.tension <= 82) {
          targetSag = Math.max(0.03, (1 - tensionNorm) * 0.28);
          targetOpacity = 0.92;
        } else {
          const strainFactor = Math.min(1, (game.tension - 82) / 18);
          targetSag = 0.01;
          vibAmp = 0.03 + 0.05 * strainFactor;
          lineColorTmp.copy(lineColWarn).lerp(lineColStrain, strainFactor);
          targetOpacity = 1.0;

          lineSprayCooldown -= dt;
          if (lineSprayCooldown <= 0 && lineStart.y > 0.1 && lineEnd.y < -0.1) {
            const frac = lineStart.y / (lineStart.y - lineEnd.y);
            const sx = lineStart.x + (lineEnd.x - lineStart.x) * frac;
            const sz = lineStart.z + (lineEnd.z - lineStart.z) * frac;
            spawnParticle(
              new THREE.Vector3(sx, 0.05, sz),
              new THREE.Vector3((Math.random() - 0.5) * 0.9, 1.0 + Math.random() * 0.9, (Math.random() - 0.5) * 0.9),
              0.28,
              true
            );
            lineSprayCooldown = 0.11;
          }
        }
        if (game.liftT > 0) targetSag *= 0.2;
      }

      game.lineSlackVisual += (targetSag - game.lineSlackVisual) * Math.min(1, 10 * dt);
      fishingLineMat.color.copy(lineColorTmp);
      fishingLineMat.opacity = targetOpacity;

      lineDirTmp.subVectors(lineEnd, lineStart);
      linePerpTmp.set(-lineDirTmp.z, 0, lineDirTmp.x);
      if (linePerpTmp.lengthSq() > 0.0001) linePerpTmp.normalize();
      else linePerpTmp.set(1, 0, 0);

      const lPosAttr = lineGeo.attributes.position;
      for (let i = 0; i <= LINE_SEGMENTS; i++) {
        const u = i / LINE_SEGMENTS;
        linePtTmp.lerpVectors(lineStart, lineEnd, u);
        if (i > 0 && i < LINE_SEGMENTS) {
          const arc = Math.sin(u * Math.PI);
          const droop = 4 * u * (1 - u) * game.lineSlackVisual;
          linePtTmp.y -= droop;
          const bedFloor = getLakebedY(linePtTmp.x, linePtTmp.z) + 0.08;
          if (linePtTmp.y < bedFloor) linePtTmp.y = bedFloor;
          const lateral = (Math.sin(t * 2.8 + u * 3.2) * swayAmp + Math.sin(t * 62 + u * 20) * vibAmp) * arc;
          linePtTmp.addScaledVector(linePerpTmp, lateral);
        }
        lPosAttr.setXYZ(i, linePtTmp.x, linePtTmp.y, linePtTmp.z);
      }
      lPosAttr.needsUpdate = true;
    }

    function updateResidentFish(dt, t) {
      // 5. Resident fish: patrol by habit, check bait/depth/hook preference & rare gating, approach & nibble
      const luring = game.phase === 'WAITING' || game.phase === 'BITE';
      if (game.phase === 'WAITING' && !game.hooker && game.biteTimer <= 0) {
        const gap = (f) => Math.hypot(f.anchor.x - game.lurePos.x, f.anchor.z - game.lurePos.z);
        const hk = getCurrentHook();

        // Check nearby rare first for clear feedback on bait or hook size
        const nearRare = ambientFish.find((f) => f.rareBait === game.selectedBait && gap(f) < 6.5);
        let chosen = null;

        if (nearRare) {
          const spRare = SPECIES_TABLE[nearRare.speciesIdx];
          if (!game.castUsedPremium) {
            showCallout('NEEDS PREMIUM BAIT!', `${spRare.name} IGNORED FREE BAIT`, 1350);
            game.biteTimer = 2.4;
          } else if (hk.id < spRare.minHook) {
            const needTxt = spRare.minHook === 2 ? 'NEEDS L HOOK!' : 'NEEDS M/L HOOK!';
            showCallout('HOOK TOO SMALL!', `${spRare.name} — ${needTxt}`, 1500);
            game.biteTimer = 2.4;
          } else {
            chosen = nearRare;
          }
        }

        if (!chosen && game.biteTimer <= 0) {
          const candidates = ambientFish.filter((f) => {
            if (f.rareBait !== undefined) return false;
            const sp = SPECIES_TABLE[f.speciesIdx];
            if (hk.id === 2 && sp.sizeClass === 0) return false;
            if (sp.picky && !game.castUsedPremium) return false;
            return true;
          });
          if (candidates.length > 0) {
            const scoreFish = (f) => {
              const sp = SPECIES_TABLE[f.speciesIdx];
              let score = gap(f);
              if (sp.favBaits.includes(game.selectedBait)) score -= 14;
              if (sp.prefDepth === 'BOTTOM' && (game.selectedBait === 2 || game.selectedBait === 3)) score -= 6;
              if (typeof sp.prefDepth === 'number' && sp.prefDepth > -2.0 && (game.selectedBait === 0 || game.selectedBait === 1)) score -= 5;
              if (hk.id === 0) score += (sp.sizeClass === 0 ? -5 : (sp.sizeClass === 2 ? 5 : 0));
              else if (hk.id === 1 && sp.sizeClass === 1) score -= 5;
              else if (hk.id === 2 && sp.sizeClass === 2) score -= 7;
              return score;
            };
            chosen = candidates.reduce((best, cur) => scoreFish(cur) < scoreFish(best) ? cur : best);
          } else {
            showCallout(hk.id === 2 ? 'TOO SMALL FOR L HOOK' : 'NEEDS PREMIUM BAIT!', 'TRY S/M HOOK OR PREMIUM BAIT', 1350);
            game.biteTimer = 2.4;
          }
        }

        if (chosen) {
          const spC = SPECIES_TABLE[chosen.speciesIdx];
          game.hooker = chosen;
          game.hooker.nibbles = spC.rare ? (3 + Math.floor(Math.random() * 2)) : (2 + Math.floor(Math.random() * 2));
          game.hooker.wait = spC.rare ? 0.75 : 0.55;
          game.fishInterest = spC.rare ? 18 : 24;
        }
      }

      if (game.phase === 'WAITING' && game.hooker) {
        const spH = SPECIES_TABLE[game.hooker.speciesIdx];
        const favBaitMatch = spH.favBaits.includes(game.selectedBait);
        elInterestDock.classList.add('active');
        elInterestLabel.textContent = spH.rare ? 'RARE APPROACHING' : `${spH.habit} APPROACHING`;
        elInterestPct.textContent = `${Math.round(game.fishInterest)}%`;
        elInterestFill.style.width = `${Math.round(game.fishInterest)}%`;
        elInterestHint.textContent = favBaitMatch
          ? (game.castUsedPremium ? `LOVES IT! ${getCurrentBait().rhythmHint}` : `GOOD BAIT! ${getCurrentBait().rhythmHint}`)
          : 'PICKY — TRY OTHER BAIT';
      } else {
        elInterestDock.classList.remove('active');
      }

      ambientFish.forEach((f) => {
        const sp = SPECIES_TABLE[f.speciesIdx];
        const halfH = getFishHalfHeight(sp, f.mesh.scale.x);
        const patrolCeiling = -(halfH * 1.45 + 0.08);
        const huntCeiling = -(halfH + 0.06);

        const p = f.mesh.position, ox = p.x, oz = p.z;
        let gx, gy, gz, speed = 1.6;
        const hunting = f === game.hooker && luring;
        if (hunting) {
          const favMatch = sp.favBaits.includes(game.selectedBait);
          const matchMult = (favMatch ? 1.35 : 0.68) * (game.castUsedPremium ? 1.25 : 1.0);
          const nose = LOOKS[sp.id][4] * 0.5 * f.mesh.scale.x;
          const dx = p.x - game.lurePos.x, dz = p.z - game.lurePos.z;
          const d = Math.hypot(dx, dz) || 1;
          const near = d < nose + 1.1;
          if (near && game.phase === 'WAITING') {
            f.wait -= dt;
            game.fishInterest = Math.min(100, game.fishInterest + (sp.rare ? 11 : 18) * matchMult * dt);
          }
          const lunge = game.phase === 'BITE' || f.wait < 0;
          const stand = nose + (lunge ? 0 : 0.7);
          gx = game.lurePos.x + dx / d * stand;
          gz = game.lurePos.z + dz / d * stand;
          gy = Math.min(huntCeiling, Math.max(getLakebedY(gx, gz) + halfH + 0.12, game.lurePos.y - 0.05));
          speed = sp.habit === 'AMBUSH' && lunge ? 3.8 : (near ? 2.6 : Math.max(2.4, d / 4));
          if (game.phase === 'WAITING' && lunge && d < nose + 0.18) {
            game.lurePos.y -= 0.18;
            game.splashPulse = 0.4;
            AudioEngine.nibble();
            f.wait = (sp.rare ? 0.85 : 0.65) + Math.random() * 0.55;
            game.fishInterest = Math.min(100, game.fishInterest + (sp.rare ? 20 : 28) * matchMult);
            elHudState.textContent = 'NIBBLE...';
            if (--f.nibbles <= 0 || game.fishInterest >= 98) triggerBite();
          }
        } else {
          const angle = t * f.speed + f.phase;
          const radX = sp.habit === 'AMBUSH' ? 1.1 : 2.5;
          const radZ = sp.habit === 'AMBUSH' ? 0.9 : 1.9;
          gx = f.anchor.x + Math.cos(angle) * radX;
          gz = f.anchor.z + Math.sin(angle) * radZ;
          const bedY = getLakebedY(gx, gz);
          const prefY = sp.prefDepth === 'BOTTOM' ? bedY + (sp.bottomOffset || 0.65) : bedY + f.depthOffset;
          gy = Math.min(patrolCeiling, Math.max(bedY + halfH + 0.12, prefY));
        }
        const vx = gx - p.x, vy = gy - p.y, vz = gz - p.z;
        const len = Math.hypot(vx, vy, vz);
        if (len > 0.001) p.addScaledVector(new THREE.Vector3(vx, vy, vz), Math.min(1, speed * dt / len));
        p.y = Math.min(p.y, hunting ? huntCeiling : patrolCeiling);
        clampAwayFromScenery(p);

        const hx = hunting ? game.lurePos.x - p.x : p.x - ox;
        const hz = hunting ? game.lurePos.z - p.z : p.z - oz;
        if (Math.hypot(hx, hz) > 0.0005) f.heading = Math.atan2(hx, hz);
        f.mesh.rotation.set(0, f.heading, 0);
        f.mesh.userData.tailPivot.rotation.y = Math.sin(t * (hunting ? 10 : 7) + f.phase) * 0.32;
      });
    }
