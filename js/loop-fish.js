    const lineColorTmp = new THREE.Color();
    const lineColSlack = new THREE.Color(0x78c4ff);
    const lineColTaut = new THREE.Color(0xf5faff);
    const lineColWarn = new THREE.Color(0xffe059);
    const lineColStrain = new THREE.Color(0xff3b30);
    const lineDirTmp = new THREE.Vector3();
    const linePerpTmp = new THREE.Vector3();
    const linePtTmp = new THREE.Vector3();
    const lineEndTmp = new THREE.Vector3();
    let lineSprayCooldown = 0;
    let aiFrame = 0;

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
      const lineEnd = lineEndTmp.copy(game.lurePos);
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

    function getLureDepthMatch(sp, lureY, bedY, baitId = game.selectedBait) {
      const beh = getSpeciesBehavior(sp);
      const belowSurf = -lureY;
      if (beh.depthBand === 'BOTTOM') {
        if (baitId === 1) return 'HIGH'; // Floating popper is never on the bottom
        if (baitId === 0) {
          const effHookY = Math.max(bedY + 0.25, lureY - 1.45);
          return (effHookY - bedY <= 1.9) ? 'GOOD' : 'HIGH';
        }
        if (lureY >= -0.25) return 'HIGH';
        return ((lureY - bedY) <= 2.2 || (baitId === 2 && lureY <= -2.2)) ? 'GOOD' : 'HIGH';
      }
      if (beh.depthBand === 'SURFACE') {
        return belowSurf <= 1.5 ? 'GOOD' : 'LOW';
      }
      if (beh.depthBand === 'SHALLOW') {
        return belowSurf <= 2.4 ? 'GOOD' : 'LOW';
      }
      if (beh.depthBand === 'DEEP_MID') {
        return (belowSurf >= 2.2 && (lureY - bedY) >= 1.3) ? 'GOOD' : (belowSurf < 2.2 ? 'HIGH' : 'LOW');
      }
      // MID band
      if (Math.abs(bedY) <= 2.6) {
        return belowSurf <= 2.2 ? 'GOOD' : 'LOW';
      }
      return (belowSurf >= 0.6 && belowSurf <= 4.2 && (lureY - bedY) >= 1.1)
        ? 'GOOD'
        : (belowSurf < 0.6 ? 'HIGH' : 'LOW');
    }

    function getFishDetectRange(sp, beh, depthMatch) {
      const fav = sp.favBaits.includes(game.selectedBait);
      const env = getSpeciesEnvFactor(sp, getCurrentTimePeriod(), game.weatherId);
      const flashReach = (['FLASH_PAUSE', 'FAST_FLASH', 'STEADY_FLASH'].includes(beh.prefAction) && game.lureFlash > 0.2) ? 3.5 : 0;
      const scentReach = (game.selectedBait !== 1 && ['DEADSTICK', 'SOAK_SLOW', 'SLOW_JIG'].includes(beh.prefAction) && game.stillTime > 1.2 && depthMatch === 'GOOD') ? 2.5 : 0;
      const envReach = env.mult >= 1.25 ? 2.2 : (env.mult <= 0.30 ? -2.0 : 0);
      const scentPerk = (typeof hasAreaUpgrade === 'function' && hasAreaUpgrade('chumScent')) ? 2.2 : 0;
      const boilPerk = (typeof game !== 'undefined' && game.castInBoil) ? 3.5 : 0;
      return Math.max(5.5, beh.sightRange * (fav ? 1.45 : 1.05) + flashReach + scentReach + envReach + scentPerk + boilPerk + (game.castUsedPremium ? 1.5 : 0));
    }

    const fishMoveTmp = new THREE.Vector3();
    function updateResidentFish(dt, t) {
      // 5. Resident fish: authentic per-species patrol, local detection, presentation reaction, spook & approach
      const luring = game.phase === 'WAITING' || game.phase === 'BITE';
      const lureBedY = getLakebedY(game.lurePos.x, game.lurePos.z);
      const timePeriod = getCurrentTimePeriod();
      const weatherId = game.weatherId;
      const posGap = (f) => Math.hypot(f.mesh.position.x - game.lurePos.x, f.mesh.position.z - game.lurePos.z);

      // Drop active hooker if weather/time turned impossible or player reeled way past it
      if (game.phase === 'WAITING' && game.hooker) {
        const spChk = SPECIES_TABLE[game.hooker.speciesIdx];
        const behChk = getSpeciesBehavior(spChk);
        const envChk = getSpeciesEnvFactor(spChk, timePeriod, weatherId);
        const dmChk = getLureDepthMatch(spChk, game.lurePos.y, lureBedY, game.selectedBait);
        const maxD = getFishDetectRange(spChk, behChk, dmChk) + 7.0;
        if (envChk.mult === 0 || (posGap(game.hooker) > maxD && game.fishInterest < 65)) {
          game.hooker = null;
          game.fishInterest = 0;
          game.biteTimer = 0.5;
        }
      }

      // Mark up to 3 closest non-hooker ambient fish as curious so they visibly approach the bait
      const curiousOrder = [];
      ambientFish.forEach((f) => { f.curious = false; f.curiousRank = 0; });
      if (game.phase === 'WAITING') {
        const lnCur = getCurrentLine();
        const eligibleCurious = [];
        for (const f of ambientFish) {
          if (f === game.hooker || f.spookTimer > 0) continue;
          const sp = SPECIES_TABLE[f.speciesIdx];
          if (sp.reqSuitLevel && typeof getDivingSuitLevel === 'function' && getDivingSuitLevel() < sp.reqSuitLevel) continue;
          const beh = getSpeciesBehavior(sp);
          const env = getSpeciesEnvFactor(sp, timePeriod, weatherId);
          if (env.mult <= 0) continue;
          if (beh.depthBand === 'BOTTOM' && game.selectedBait === 1) continue;
          if (sp.wrKg < lnCur.avoidBelowKg * 0.65) continue;
          const d = posGap(f);
          if (d <= beh.sightRange * 1.15) {
            eligibleCurious.push({ f, d });
          }
        }
        eligibleCurious.sort((a, b) => a.d - b.d);
        for (let i = 0; i < Math.min(3, eligibleCurious.length); i++) {
          eligibleCurious[i].f.curious = true;
          eligibleCurious[i].f.curiousRank = i;
          curiousOrder.push(eligibleCurious[i].f);
        }
      }

      if (game.phase === 'WAITING' && !game.hooker && game.biteTimer <= 0) {
        const anchorGap = (f) => Math.hypot(f.anchor.x - game.lurePos.x, f.anchor.z - game.lurePos.z);
        const hk = getCurrentHook();
        const ln = getCurrentLine();

        // Check nearby rare first for clear feedback on pressure suit, weather/time, bait, hook size, special bait/line, or line thickness
        const nearRare = ambientFish.find((f) => {
          if (f.spookTimer > 0 || f.rareBait === undefined) return false;
          const spR = SPECIES_TABLE[f.speciesIdx];
          const needsSuit = Boolean(spR && spR.reqSuitLevel && typeof getDivingSuitLevel === 'function' && getDivingSuitLevel() < spR.reqSuitLevel);
          const baitHit = needsSuit || f.rareBait === game.selectedBait || (spR && Array.isArray(spR.favBaits) && spR.favBaits.includes(game.selectedBait));
          return baitHit && (posGap(f) < 7.5 || anchorGap(f) < 6.5);
        });
        let chosen = null;

        if (nearRare) {
          const spRare = SPECIES_TABLE[nearRare.speciesIdx];
          const envRare = getSpeciesEnvFactor(spRare, timePeriod, weatherId);
          if (spRare.reqSuitLevel && typeof getDivingSuitLevel === 'function' && getDivingSuitLevel() < spRare.reqSuitLevel) {
            showCallout(
              'PRESSURE TOO HIGH!',
              spRare.reqSuitLevel >= 2 ? 'RETURN WITH HADAL EXOSUIT MK.II (ZONE 7)' : 'RETURN WITH PRESSURE SUIT MK.I (ZONE 5+)',
              2000
            );
            game.biteTimer = 2.6;
          } else if (envRare.mult === 0) {
            showCallout('NOT ACTIVE NOW!', envRare.reason, 1600);
            game.biteTimer = 2.4;
          } else if (envRare.status === 'ULTRA_RARE' && Math.random() > envRare.mult * 2.2) {
            showCallout('VERY SHY RIGHT NOW!', `${spRare.name} — TRY PEAK TIME / WEATHER`, 1450);
            game.biteTimer = 2.0;
          } else if (spRare.requiresSpecialBait && !game.castUsedSpecialBait) {
            showCallout('NEEDS SPECIAL BAIT!', `${spRare.name} WANTS BUTTERED KRILL (SHOP [S])`, 1750);
            game.biteTimer = 2.4;
          } else if (spRare.requiresSpecialLine && ln.specialTag !== spRare.requiresSpecialLine) {
            showCallout('NEEDS SPECIAL LINE!', `${spRare.name} REQUIRES SUCTION-BRAID (SHOP [S])`, 1750);
            game.biteTimer = 2.4;
          } else if (!game.castUsedPremium) {
            showCallout('NEEDS PREMIUM BAIT!', `${spRare.name} IGNORED FREE BAIT`, 1350);
            game.biteTimer = 2.4;
          } else if (spRare.hooks ? !spRare.hooks.includes(hk.id) : hk.id < spRare.minHook) {
            const needTxt = spRare.hooks ? `NEEDS ${spRare.hooks.map((h) => HOOK_TYPES[h].code).join('/')} HOOK!` : (spRare.minHook >= 4 ? 'NEEDS XXL HOOK!' : (spRare.minHook >= 3 ? 'NEEDS XL HOOK!' : (spRare.minHook === 2 ? 'NEEDS L HOOK!' : 'NEEDS M/L HOOK!')));
            showCallout('WRONG HOOK SIZE!', `${spRare.name} — ${needTxt}`, 1500);
            game.biteTimer = 2.4;
          } else if (spRare.wrKg < ln.avoidBelowKg) {
            showCallout('LINE TOO THICK!', `${spRare.name} SPOOKED BY ${ln.short}`, 1500);
            game.biteTimer = 2.4;
          } else {
            chosen = nearRare;
          }
        }

        if (!chosen && game.biteTimer <= 0) {
          const nearbyFish = ambientFish.filter((f) => {
            if (f.rareBait !== undefined || f.spookTimer > 0) return false;
            const sp = SPECIES_TABLE[f.speciesIdx];
            if (sp.reqSuitLevel && typeof getDivingSuitLevel === 'function' && getDivingSuitLevel() < sp.reqSuitLevel) return false;
            const beh = getSpeciesBehavior(sp);
            const dm = getLureDepthMatch(sp, game.lurePos.y, lureBedY, game.selectedBait);
            return posGap(f) <= getFishDetectRange(sp, beh, dm);
          });

          const envActive = nearbyFish.filter((f) => getSpeciesEnvFactor(SPECIES_TABLE[f.speciesIdx], timePeriod, weatherId).mult > 0);
          const depthOk = envActive.filter((f) => !(getSpeciesBehavior(SPECIES_TABLE[f.speciesIdx]).depthBand === 'BOTTOM' && game.selectedBait === 1));
          const hookOk = depthOk.filter((f) => {
            const sp = SPECIES_TABLE[f.speciesIdx];
            return sp.hooks ? sp.hooks.includes(hk.id) : !((hk.id === 0 && sp.sizeClass >= 2) || (hk.id === 1 && sp.wrKg > 40) || (hk.id >= 2 && sp.sizeClass === 0));
          });
          const baitOk = hookOk.filter((f) => !SPECIES_TABLE[f.speciesIdx].picky || game.castUsedPremium);
          const lineOk = baitOk.filter((f) => SPECIES_TABLE[f.speciesIdx].wrKg >= ln.avoidBelowKg);
          const candidates = lineOk.filter((f) => {
            const env = getSpeciesEnvFactor(SPECIES_TABLE[f.speciesIdx], timePeriod, weatherId);
            return env.status !== 'ULTRA_RARE' || Math.random() >= 0.55;
          });

          const pool = candidates.length > 0 ? candidates : lineOk;
          if (pool.length > 0) {
            const scoreFish = (f) => {
              const sp = SPECIES_TABLE[f.speciesIdx];
              const beh = getSpeciesBehavior(sp);
              const env = getSpeciesEnvFactor(sp, timePeriod, weatherId);
              const baitId = game.selectedBait;
              const depthMatch = getLureDepthMatch(sp, game.lurePos.y, lureBedY, baitId);
              let score = posGap(f) * 1.45;
              if (sp.favBaits.includes(baitId)) score -= 6.0;
              if (hk.id === 0) score += (sp.sizeClass === 0 ? -2.5 : (sp.sizeClass >= 2 ? 4 : 0));
              else if (hk.id === 1 && sp.sizeClass === 1) score -= 2.5;
              else if (hk.id === 2 && sp.sizeClass === 2) score -= 2.5;
              else if (hk.id === 3 && sp.sizeClass >= 3) score -= 3.5;
              if (sp.hooks && sp.hooks.includes(hk.id) && (hk.id === sp.hooks[0] || sp.hooks.length === 1)) {
                score -= 2.5;
              }
              if (sp.avgKg < ln.avoidBelowKg) score += 6;

              // Strong depth-band separation so bottom/mid/surface fish don't hijack each other
              if (depthMatch === 'GOOD') score -= 4.5;
              else if (beh.depthBand === 'BOTTOM' && depthMatch === 'HIGH') score += 12;
              else if (beh.depthBand !== 'BOTTOM' && depthMatch === 'LOW') score += 9.5;
              else if (beh.depthBand !== 'BOTTOM' && depthMatch === 'HIGH') score += 5.5;

              // Distinct technique-specific presentation locks
              if (beh.prefAction === 'SLOW_JIG') {
                if ((baitId === 3 || baitId === 2) && depthMatch === 'GOOD' &&
                    ((game.postFlashPause > 0 && game.stillTime > 0.2) || (game.isHoldingAction && game.retrieveSpeed === 0))) {
                  score -= 8.5;
                } else if (game.isHoldingAction && game.retrieveSpeed === 2) {
                  score += 4.0;
                }
              } else if (beh.prefAction === 'SOAK_SLOW') {
                if (baitId !== 1 && depthMatch === 'GOOD' && !game.isHoldingAction && game.stillTime >= 2.0 && game.postFlashPause <= 0) {
                  score -= 7.5;
                } else if (game.postFlashPause > 0.4 || (game.isHoldingAction && game.retrieveSpeed >= 1)) {
                  score += 4.5;
                }
              } else if (beh.prefAction === 'DEADSTICK') {
                if (baitId !== 1 && !game.isHoldingAction && game.stillTime >= 1.5 && game.lureNoise < 0.8) {
                  score -= 8.0;
                } else if (game.isHoldingAction || game.lureNoise >= 0.8) {
                  score += 6.0;
                }
              } else if (beh.prefAction === 'FLASH_PAUSE') {
                if (game.postFlashPause > 0 && game.stillTime > 0.2) score -= 7.5;
                else if (game.lureFlash > 0.3) score -= 4.0;
              } else if (beh.prefAction === 'FAST_FLASH') {
                if ((game.isHoldingAction && game.retrieveSpeed === 2) || (game.isHoldingAction && game.lureFlash > 0.35)) {
                  score -= 7.5;
                } else if (game.stillTime > 2.2) {
                  score += 4.0;
                }
              } else if (beh.prefAction === 'STEADY_FLASH') {
                if (game.isHoldingAction && game.retrieveSpeed === 1) score -= 6.5;
              } else if (beh.prefAction === 'GENTLE') {
                if (game.stillTime >= 0.4 || (game.isHoldingAction && game.retrieveSpeed === 0)) score -= 5.5;
              } else if (beh.prefAction === 'SLOW_STEADY') {
                if ((game.isHoldingAction && game.retrieveSpeed === 0) || game.stillTime >= 0.5) score -= 5.5;
              } else if (beh.prefAction === 'TWITCH_STOP') {
                if (game.lureFlash > 0.15 || (game.isHoldingAction && game.retrieveSpeed <= 1)) score -= 5.5;
              }

              // Weather & time of day factor
              if (env.mult >= 1.25) score -= 6 * (env.mult - 1);
              else if (env.status === 'ULTRA_RARE') score += 14;
              else if (env.mult < 0.80) score += 5;
              // Noise penalty for shy fish
              if (game.lureNoise > beh.spookThresh) score += 10;

              return score;
            };
            const scored = pool.map((f) => ({ f, score: scoreFish(f) }));
            let minScore = scored[0].score;
            for (let i = 1; i < scored.length; i++) {
              if (scored[i].score < minScore) minScore = scored[i].score;
            }
            const finalists = scored.filter((item) => item.score <= minScore + 6.5);
            const weights = finalists.map((item) => Math.exp(-(item.score - minScore) / 2.2));
            const totalW = weights.reduce((sum, w) => sum + w, 0);
            let rollW = Math.random() * totalW;
            chosen = finalists[0].f;
            for (let i = 0; i < finalists.length; i++) {
              rollW -= weights[i];
              if (rollW <= 0) { chosen = finalists[i].f; break; }
            }
          } else {
            if (nearbyFish.length === 0) {
              showCallout('NO FISH NEARBY', 'CAST INTO A HABITAT OR REEL CLOSER', 1400);
            } else if (envActive.length === 0) {
              const firstEnv = getSpeciesEnvFactor(SPECIES_TABLE[nearbyFish[0].speciesIdx], timePeriod, weatherId);
              showCallout('NOT ACTIVE NOW!', firstEnv.reason || 'WAIT [T] FOR BETTER CONDITIONS', 1500);
            } else if (depthOk.length === 0) {
              showCallout('LURE ON SURFACE', 'USE JIG / CRANK / FLOAT FOR BOTTOM FISH', 1500);
            } else if (hookOk.length === 0) {
              if (hk.id === 0) showCallout('TOO HEAVY FOR S HOOK', 'TRY M/L HOOK OR SHALLOWS', 1350);
              else if (hk.id === 2) showCallout('TOO SMALL FOR L HOOK', 'TRY S/M HOOK OR DEEP WATER', 1350);
              else showCallout('WRONG HOOK SIZE', 'CHECK FISH LOG [E] FOR HOOKS', 1350);
            } else if (baitOk.length === 0) {
              showCallout('NEEDS PREMIUM BAIT!', 'TRY PREMIUM BAIT OR OTHER HOOK', 1350);
            } else {
              showCallout('LINE TOO THICK!', `SMALL FISH AVOID ${ln.short} — USE THINNER LINE [L]`, 1500);
            }
            game.biteTimer = 1.6;
          }
        }

        if (chosen) {
          const spC = SPECIES_TABLE[chosen.speciesIdx];
          const behC = getSpeciesBehavior(spC);
          game.hooker = chosen;
          game.hooker.curious = false;
          game.hooker.nibbles = spC.rare ? (3 + Math.floor(Math.random() * 2)) : (behC.patrol === 'SCHOOL' ? (2 + Math.floor(Math.random() * 3)) : (2 + Math.random() * 2 | 0));
          game.hooker.wait = spC.rare ? 0.78 : (behC.patrol === 'SCHOOL' ? 0.45 : 0.62);
          game.hooker.spookMeter = 0;
          game.hooker.reactionBoost = 0;
          game.fishInterest = spC.rare ? 18 : 24;
          game.fishMood = behC.uncaughtClue;
          game.fishMoodColor = '#b7d2ff';
        }
      }

      if (game.phase === 'WAITING' && game.hooker) {
        const spH = SPECIES_TABLE[game.hooker.speciesIdx];
        const behH = getSpeciesBehavior(spH);
        const favBaitMatch = spH.favBaits.includes(game.selectedBait);
        const hasSonar = (typeof hasAreaUpgrade === 'function') && hasAreaUpgrade('sonarPulse');
        elInterestDock.classList.add('active');
        elInterestLabel.textContent = hasSonar
          ? `${spH.name} • ${behH.depthBand}`
          : `${spH.rare ? 'RARE' : spH.habit} • ${game.presentationState}`;
        elInterestPct.textContent = `${Math.round(game.fishInterest)}%`;
        elInterestFill.style.width = `${Math.round(game.fishInterest)}%`;
        elInterestHint.textContent = game.fishMood || (favBaitMatch ? behH.techTip : 'TRY DIFFERENT BAIT');
        elInterestHint.style.color = game.fishMoodColor || '#b7d2ff';
      } else {
        elInterestDock.classList.remove('active');
      }

      let spookedNow = false;
      aiFrame = (aiFrame + 1) & 0xffff;
      const ttInterestMult = game.mode === 'TIME_ATTACK' ? 1.35 : 1.0;
      const scentInterestMult = (typeof hasAreaUpgrade === 'function' && hasAreaUpgrade('chumScent')) ? 1.25 : 1.0;
      ambientFish.forEach((f, fIdx) => {
        if (f.spookTimer > 0) f.spookTimer = Math.max(0, f.spookTimer - dt);
        if (f.reactionBoost > 0) f.reactionBoost = Math.max(0, f.reactionBoost - dt);

        const hunting = f === game.hooker && luring && !spookedNow;
        // Throttle patrol AI of off-screen, non-hunting, non-curious fish to every 4th frame
        let effDt = dt;
        if (!hunting && !f.curious && f.spookTimer <= 0 && !f.inViewport) {
          if ((aiFrame & 3) !== (fIdx & 3)) return;
          effDt = dt * 4;
        }

        const sp = SPECIES_TABLE[f.speciesIdx];
        const beh = getSpeciesBehavior(sp);
        const envF = getSpeciesEnvFactor(sp, timePeriod, weatherId);
        const halfH = getFishHalfHeight(sp, f.mesh.scale.x);
        const patrolCeiling = -(halfH * 1.45 + 0.08);
        const huntCeiling = -(halfH + 0.06);

        const p = f.mesh.position, ox = p.x, oz = p.z;
        let gx, gy, gz, speed = 1.6;
        let targetPitch = 0;
        let tailFreq = 7;

        if (hunting) {
          const favMatch = sp.favBaits.includes(game.selectedBait);
          const envInterestMult = Math.max(0.45, Math.min(1.4, envF.mult || 1.0));
          const boilInterestMult = (typeof game !== 'undefined' && game.castInBoil) ? 1.45 : 1.0;
          const matchMult = (favMatch ? 1.35 : 0.68) * (game.castUsedPremium ? 1.25 : 1.0) * envInterestMult * ttInterestMult * scentInterestMult * boilInterestMult;
          const depthMatch = getLureDepthMatch(sp, game.lurePos.y, lureBedY, game.selectedBait);
          const nose = LOOKS[sp.id][4] * 0.5 * f.mesh.scale.x;
          const dx = p.x - game.lurePos.x, dz = p.z - game.lurePos.z;
          const d = Math.hypot(dx, dz) || 1;
          const near = d < nose + 2.2;
          const isPredator = ['AMBUSH_FLASH', 'SLASH_PREDATOR', 'PURSUIT_PREDATOR', 'SURFACE_STALKER'].includes(beh.style);
          const isBottom = ['SCENT_FORAGER', 'ABYSS_GRAZER', 'SKITTISH_GRAZER', 'BOTTOM_STALK', 'ABYSS_AMBUSH'].includes(beh.style);

          if (game.phase === 'WAITING') {
            // Spook check
            if (game.lureNoise > beh.spookThresh && d < beh.sightRange) {
              f.spookMeter += (game.lureNoise - beh.spookThresh) * (sp.rare ? 32 : 24) * dt;
              game.fishInterest = Math.max(0, game.fishInterest - 14 * dt);
              game.fishMood = 'TOO NOISY — HOLD STILL!';
              game.fishMoodColor = '#ff6b57';
              if (f.spookMeter >= 100) {
                f.spookTimer = 4.5;
                f.spookMeter = 0;
                const fx = dx / d, fz = dz / d;
                f.fleeX = fx;
                f.fleeZ = fz;
                AudioEngine.spook();
                showCallout('SPOOKED!', `${sp.name} — ${beh.techTip}`, 1350);
                game.hooker = null;
                game.fishInterest = 0;
                game.biteTimer = 2.0;
                elInterestDock.classList.remove('active');
                spookedNow = true;
                return;
              }
            } else {
              f.spookMeter = Math.max(0, f.spookMeter - 18 * dt);
              let interestRate = 0;
              let mood = game.fishMood;
              let moodCol = game.fishMoodColor;

              if (beh.depthBand === 'BOTTOM' && depthMatch === 'HIGH') {
                interestRate = 4.5 * matchMult;
                mood = 'TOO HIGH — LET SINK!';
                moodCol = '#ffb347';
              } else if (beh.prefAction === 'FLASH_PAUSE') {
                if (game.postFlashPause > 0 && game.stillTime > 0.22) {
                  interestRate = 30 * matchMult;
                  mood = 'AMBUSHING ON PAUSE!';
                  moodCol = '#ffe059';
                  if (game.fishInterest >= 72 && d < nose + 1.8) f.wait = -0.1;
                } else if (game.lureFlash > 0.22) {
                  interestRate = 22 * matchMult;
                  mood = 'FLASH TRIGGERED!';
                  moodCol = '#5eff82';
                } else if (game.isHoldingAction) {
                  interestRate = 10 * matchMult;
                  mood = 'STALKING — JERK & PAUSE!';
                  moodCol = '#63f5ff';
                } else if (game.stillTime > 2.4) {
                  interestRate = -3;
                  mood = 'WANTS FLASH / MOTION!';
                  moodCol = '#ffb347';
                }
              } else if (beh.prefAction === 'FAST_FLASH') {
                if ((game.isHoldingAction && game.retrieveSpeed >= 1) || game.lureFlash > 0.25) {
                  const fastBoost = (game.isHoldingAction && game.retrieveSpeed === 2) ? 1.25 : 1.0;
                  interestRate = 28 * matchMult * fastBoost;
                  mood = game.lureFlash > 0.25 ? 'FLASH TRIGGERED!' : 'CHASING RETRIEVE!';
                  moodCol = '#5eff82';
                  if (game.fishInterest >= 78 && d < nose + 2.0) f.wait = -0.1;
                } else if (game.isHoldingAction) {
                  interestRate = 11 * matchMult;
                  mood = 'SPEED UP OR JERK!';
                  moodCol = '#63f5ff';
                } else {
                  interestRate = -4;
                  mood = 'WANTS FAST FLASH!';
                  moodCol = '#ffb347';
                }
              } else if (beh.prefAction === 'STEADY_FLASH') {
                if ((game.isHoldingAction && game.retrieveSpeed === 1) || game.lureFlash > 0.2) {
                  interestRate = 24 * matchMult;
                  mood = 'TRACKING FLASH!';
                  moodCol = '#5eff82';
                } else if (game.isHoldingAction) {
                  interestRate = 13 * matchMult;
                  mood = 'TRY MED SPEED + FLASH';
                  moodCol = '#63f5ff';
                } else {
                  interestRate = game.selectedBait === 0 ? 4 * matchMult : -2;
                  mood = game.selectedBait === 0 ? 'DRIFTING IN...' : 'REEL STEADILY!';
                  moodCol = '#ffb347';
                }
              } else if (beh.prefAction === 'SLOW_JIG') {
                if ((game.postFlashPause > 0 && game.stillTime > 0.35) || (game.isHoldingAction && game.retrieveSpeed === 0)) {
                  interestRate = 24 * matchMult;
                  mood = 'EYING THE DROP!';
                  moodCol = '#ffe059';
                } else if (game.stillTime >= 1.5) {
                  interestRate = 14 * matchMult;
                  mood = 'SNIFFING BED...';
                  moodCol = '#63f5ff';
                } else if (game.isHoldingAction && game.retrieveSpeed === 2) {
                  interestRate = -6;
                  mood = 'TOO FAST — SLOW DOWN!';
                  moodCol = '#ffb347';
                }
              } else if (beh.prefAction === 'SOAK_SLOW') {
                if (game.stillTime >= 1.2 || (game.isHoldingAction && game.retrieveSpeed === 0)) {
                  interestRate = 22 * matchMult;
                  mood = 'SNIFFING BOTTOM...';
                  moodCol = '#5eff82';
                } else if (game.isHoldingAction && game.retrieveSpeed >= 1) {
                  interestRate = -5;
                  mood = 'LET IT SOAK ON BED!';
                  moodCol = '#ffb347';
                }
              } else if (beh.prefAction === 'DEADSTICK') {
                if (game.stillTime >= 1.0) {
                  interestRate = 20 * matchMult;
                  mood = 'CALM — LET IT TAKE!';
                  moodCol = '#5eff82';
                } else if (game.isHoldingAction && game.retrieveSpeed >= 1) {
                  interestRate = -8;
                  mood = 'HOLD STILL — SHY FISH!';
                  moodCol = '#ffb347';
                }
              } else if (beh.prefAction === 'GENTLE') {
                if (game.stillTime >= 0.4 || game.lureFlash > 0.12 || (game.isHoldingAction && game.retrieveSpeed === 0)) {
                  interestRate = 22 * matchMult;
                  mood = 'PECKING CURIOUSLY';
                  moodCol = '#5eff82';
                }
              } else if (beh.prefAction === 'SLOW_STEADY') {
                if ((game.isHoldingAction && game.retrieveSpeed === 0) || game.stillTime >= 0.5) {
                  interestRate = 22 * matchMult;
                  mood = 'RISING TO LURE...';
                  moodCol = '#5eff82';
                } else if (game.isHoldingAction && game.retrieveSpeed === 2) {
                  interestRate = -4;
                  mood = 'SLOW DOWN FOR CRAPPIE';
                  moodCol = '#ffb347';
                }
              } else if (beh.prefAction === 'TWITCH_STOP') {
                if (game.lureFlash > 0.15 || (game.isHoldingAction && game.retrieveSpeed <= 1)) {
                  interestRate = 24 * matchMult;
                  mood = 'DARTING IN!';
                  moodCol = '#5eff82';
                } else {
                  interestRate = 10 * matchMult;
                  mood = 'ADD LIGHT TWITCHES';
                  moodCol = '#63f5ff';
                }
              }

              if (near || interestRate < 0 || f.reactionBoost > 0) {
                const boostScale = f.reactionBoost > 0 && interestRate > 0 ? 1.25 : 1.0;
                const distScale = near ? 1.0 : 0.45;
                game.fishInterest = Math.max(0, Math.min(100, game.fishInterest + interestRate * boostScale * distScale * dt));
              }
              if (near && game.fishInterest > 20) f.wait -= dt * (beh.strikeOnPause && game.postFlashPause > 0 ? 1.6 : 1.0);
              game.fishMood = mood;
              game.fishMoodColor = moodCol;
            }
          }

          const lunge = game.phase === 'BITE' || f.wait < 0;
          const stand = nose + (lunge ? 0 : (isPredator ? 1.15 : 0.72));
          let flankX = 0, flankZ = 0;
          if (isPredator && !lunge) {
            flankX = (-dz / d) * f.stalkSide * 0.65;
            flankZ = (dx / d) * f.stalkSide * 0.65;
          }
          gx = game.lurePos.x + (dx / d) * stand + flankX;
          gz = game.lurePos.z + (dz / d) * stand + flankZ;
          const gBedY = getLakebedY(gx, gz);
          let desiredGy = game.lurePos.y - 0.05;
          if (isBottom && !lunge && d > nose + 1.4) {
            desiredGy = gBedY + (sp.bottomOffset || 0.7);
            targetPitch = 0.12;
          } else if (isBottom && !lunge && game.lurePos.y < p.y - 0.1) {
            targetPitch = 0.12;
          }
          gy = Math.min(huntCeiling, Math.max(gBedY + halfH + 0.12, desiredGy));
          speed = (isPredator && lunge) ? (4.6 + beh.aggression * 0.85) : (near ? 2.6 : Math.max(2.4, d / 3.8));
          tailFreq = (isPredator && lunge) ? 14.5 : 10;

          if (game.phase === 'WAITING' && lunge && d < nose + 0.24) {
            game.lurePos.y -= 0.18;
            game.splashPulse = 0.4;
            AudioEngine.nibble();
            const isSchool = beh.patrol === 'SCHOOL';
            f.wait = (sp.rare ? 0.85 : (isSchool ? 0.45 : 0.62)) + Math.random() * (isSchool ? 0.30 : 0.50);
            game.fishInterest = Math.min(100, game.fishInterest + (sp.rare ? 20 : 28) * matchMult);
            elHudState.textContent = 'NIBBLE...';
            if (--f.nibbles <= 0 || game.fishInterest >= 95) triggerBite();
          }
        } else if (f.spookTimer > 0) {
          gx = f.anchor.x + f.fleeX * 5.0;
          gz = f.anchor.z + f.fleeZ * 5.0;
          const bedY = getLakebedY(gx, gz);
          gy = Math.min(patrolCeiling, Math.max(bedY + halfH + 0.15, p.y));
          speed = 4.8;
          tailFreq = 16;
        } else if (f.curious && game.phase === 'WAITING') {
          const dx = p.x - game.lurePos.x, dz = p.z - game.lurePos.z;
          const d = Math.hypot(dx, dz) || 1;
          if (game.lureNoise > beh.spookThresh * 1.15 && d < beh.sightRange * 0.85) {
            f.spookTimer = 3.2;
            f.fleeX = dx / d;
            f.fleeZ = dz / d;
            f.curious = false;
            gx = f.anchor.x + f.fleeX * 5.0;
            gz = f.anchor.z + f.fleeZ * 5.0;
            const bedY = getLakebedY(gx, gz);
            gy = Math.min(patrolCeiling, Math.max(bedY + halfH + 0.15, p.y));
            speed = 4.6;
            tailFreq = 15;
          } else {
            const nose = LOOKS[sp.id][4] * 0.5 * f.mesh.scale.x;
            const stand = nose + 1.85 + (f.curiousRank || 0) * 0.65;
            const flankX = (-dz / d) * f.stalkSide * 0.75;
            const flankZ = (dx / d) * f.stalkSide * 0.75;
            gx = game.lurePos.x + (dx / d) * stand + flankX;
            gz = game.lurePos.z + (dz / d) * stand + flankZ;
            const gBedY = getLakebedY(gx, gz);
            const desiredGy = beh.depthBand === 'BOTTOM'
              ? (gBedY + (sp.bottomOffset || 0.7))
              : (game.lurePos.y - 0.12);
            gy = Math.min(huntCeiling, Math.max(gBedY + halfH + 0.12, desiredGy));
            speed = d > 4.0 ? 2.1 : 1.35;
            tailFreq = d > 4.0 ? 8.8 : 6.2;
          }
        } else {
          const angle = t * f.speed + f.phase;
          let radX = 2.4, radZ = 1.8;
          let prefY = null;
          if (beh.patrol === 'COVER_HOLD') {
            radX = 0.45; radZ = 0.40; speed = 0.85; tailFreq = 4.5;
          } else if (beh.patrol === 'STALK_HOLD') {
            radX = 0.65; radZ = 0.35; speed = 0.90; tailFreq = 4.0;
          } else if (beh.patrol === 'SURFACE_DRIFT') {
            radX = 2.6; radZ = 2.0; speed = 1.0; tailFreq = 5.2;
            prefY = Math.min(patrolCeiling, -0.45);
          } else if (beh.patrol === 'SCHOOL') {
            radX = 2.0; radZ = 1.6; speed = 1.8; tailFreq = 8.2;
          } else if (beh.patrol === 'SUSPEND') {
            radX = 1.3; radZ = 1.1; speed = 1.2; tailFreq = 6.0;
          } else if (beh.patrol === 'CRUISE' || beh.patrol === 'OPEN_PATROL') {
            radX = 3.6; radZ = 2.7; speed = beh.patrol === 'OPEN_PATROL' ? 2.4 : 1.9; tailFreq = 8.5;
          } else if (beh.patrol === 'FORAGE' || beh.patrol === 'BED_PATROL') {
            radX = 2.4; radZ = 1.9; speed = 1.25; tailFreq = 5.8;
            targetPitch = 0.10;
          }
          gx = f.anchor.x + Math.cos(angle) * radX;
          gz = f.anchor.z + Math.sin(angle) * radZ;
          const bedY = getLakebedY(gx, gz);
          if (prefY === null) {
            prefY = (sp.prefDepth === 'BOTTOM' || beh.patrol === 'FORAGE' || beh.patrol === 'BED_PATROL')
              ? bedY + (sp.bottomOffset || 0.7)
              : bedY + f.depthOffset;
          }
          if (beh.patrol === 'SUSPEND') prefY += Math.sin(t * 1.4 + f.phase) * 0.18;
          gy = Math.min(patrolCeiling, Math.max(bedY + halfH + 0.12, prefY));
        }

        const vx = gx - p.x, vy = gy - p.y, vz = gz - p.z;
        const len = Math.hypot(vx, vy, vz);
        if (len > 0.001) {
          fishMoveTmp.set(vx, vy, vz);
          p.addScaledVector(fishMoveTmp, Math.min(1, speed * effDt / len));
        }
        p.y = Math.min(p.y, (hunting || f.curious) ? huntCeiling : patrolCeiling);
        clampAwayFromScenery(p);

        const hx = (hunting || (f.curious && f.spookTimer <= 0)) ? game.lurePos.x - p.x : p.x - ox;
        const hz = (hunting || (f.curious && f.spookTimer <= 0)) ? game.lurePos.z - p.z : p.z - oz;
        if (Math.hypot(hx, hz) > 0.0005) f.heading = Math.atan2(hx, hz);
        f.pitch += (targetPitch - f.pitch) * Math.min(1, 6 * effDt);
        f.mesh.rotation.set(f.pitch, f.heading, 0);
        if (f.mesh.visible) {
          f.mesh.userData.tailPivot.rotation.y = Math.sin(t * tailFreq + f.phase) * (f.spookTimer > 0 ? 0.52 : 0.32);
        }
      });
    }
