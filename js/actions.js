    let calloutTimeout = null;
    function showCallout(main, sub = '', ms = 1400) {
      elCalloutMain.textContent = main;
      elCalloutSub.textContent = sub;
      elCalloutSub.style.display = sub ? 'inline-block' : 'none';
      elCallout.classList.add('show');
      if (calloutTimeout) clearTimeout(calloutTimeout);
      if (ms > 0) {
        calloutTimeout = setTimeout(() => elCallout.classList.remove('show'), ms);
      }
    }

    function hideCallout() {
      if (calloutTimeout) clearTimeout(calloutTimeout);
      elCallout.classList.remove('show');
    }

    function determinePondZone(x, z) {
      const a = Math.atan2(x, -z) * 180 / Math.PI, d = Math.hypot(x, z);
      if (a < -70) return 'STUMP SWAMP';
      if (a < -25) return 'LILY SHALLOWS';
      if (a > 70) return 'OLD BRIDGE';
      if (a > 25) return 'DEEP ROCKS';
      return d > 42 ? 'THE ABYSS' : d > 30 ? 'DEEP ROCKS' : 'SUNKEN TIMBER';
    }

    function selectBait(index) {
      game.selectedBait = index;
      if (game.phase === 'WAITING') {
        game.hooker = null;
        game.fishInterest = 0;
        elInterestDock.classList.remove('active');
      }
      lureMeshes.forEach((m, i) => { m.visible = (i === index); });
      document.querySelectorAll('.bait-btn').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.bait) === index);
      });
      saveGame();
      AudioEngine.reelClick();
      const b = BAIT_TYPES[index];
      showCallout(getActiveBaitLabel(b), b.rhythmHint, 1150);
    }

    const tmpTipPos = new THREE.Vector3();
    function updateLureHangingAtRodTip(t) {
      anglerGroup.updateMatrixWorld(true);
      rodTipMarker.getWorldPosition(tmpTipPos);
      game.lurePos.set(
        tmpTipPos.x + Math.sin(t * 2.5) * 0.04,
        tmpTipPos.y - 0.62,
        tmpTipPos.z + Math.cos(t * 2.2) * 0.03
      );
      lureGroup.position.copy(game.lurePos);
      lureGroup.rotation.set(0, -game.aimAngle, Math.sin(t * 2.5) * 0.08);
    }

    function resetToAim() {
      if (game.hooker) {
        const h = game.hooker;
        if (!h.mesh.visible) { h.mesh.position.copy(h.anchor); h.mesh.visible = true; }
        game.hooker = null;
      }
      game.phase = 'AIM';
      game.castPower = 0;
      game.castDistance = 0;
      game.fishInterest = 0;
      game.fishJumping = false;
      game.fishThrashing = false;
      game.fightMove = 'CRUISE';
      game.fishRunDir = 0;
      game.rodLean = 0;
      game.liftPull = 0;
      fighterMeshes.forEach((m) => { m.visible = false; });
      lureGroup.visible = true;
      castReticle.visible = true;
      elMeterDock.classList.remove('active');
      elInterestDock.classList.remove('active');
      elCatchCard.classList.remove('show');
      elControlsBar.style.display = '';
      elRodDirPrompt.classList.remove('active');
      elFightMoveBadge.classList.remove('active');
      elStaminaRow.style.display = 'none';
      if (elSlackZone) elSlackZone.style.display = 'none';
      if (elBtnLift) {
        elBtnLift.classList.remove('lift-ready', 'lift-cd');
        elBtnLift.textContent = 'LIFT [W]';
      }
      elHudState.textContent = 'AIMING';
      elHudDist.textContent = '0.0 ft';
      elBtnAction.textContent = 'CAST / REEL';
      document.getElementById('btn-aim-left').textContent = '< AIM';
      document.getElementById('btn-aim-right').textContent = 'AIM >';
      updateBaitBarUI();
      updateLureHangingAtRodTip(clock.getElapsedTime());
    }

    function startCastCharge() {
      if (game.phase !== 'AIM') return;
      AudioEngine.unlock();
      game.phase = 'CHARGING';
      game.castPower = 0.12;
      game.powerDir = 1;
      elHudState.textContent = 'CHARGING';
      elMeterDock.classList.add('active');
      elMeterLabel.textContent = 'CAST POWER';
      elDangerZone.style.display = 'none';
      if (elSlackZone) elSlackZone.style.display = 'none';
      elStaminaRow.style.display = 'none';
      elFightDistRow.style.display = 'none';
      elBtnAction.textContent = 'RELEASE TO CAST!';
    }

    function releaseCast() {
      if (game.phase !== 'CHARGING') return;
      game.phase = 'CASTING';
      game.castProgress = 0;
      anglerGroup.updateMatrixWorld(true);
      rodTipMarker.getWorldPosition(game.castStartPos);
      game.castStartPos.y -= 0.4;

      const bait = getCurrentBait();
      game.castUsedPremium = bait.stock > 0;

      const rod = getCurrentRod();
      const rawDist = (10.5 + game.castPower * 21.5) * rod.castMult;
      const dist = clampCastDistance(game.aimAngle, rawDist);
      game.castTargetPos.set(
        Math.sin(game.aimAngle) * dist,
        0.02,
        -Math.cos(game.aimAngle) * dist
      );
      clampAwayFromScenery(game.castTargetPos);
      game.castDuration = 0.68 + game.castPower * 0.48;
      game.castArcHeight = 3.4 + game.castPower * 5.2;

      elMeterDock.classList.remove('active');
      elHudState.textContent = 'CASTING';
      AudioEngine.castWhoosh();
    }

    function twitchLure() {
      if (game.phase !== 'WAITING') return;
      const bait = getCurrentBait();
      const localBedY = getLakebedY(game.lurePos.x, game.lurePos.z);

      if (bait.id === 1) {
        game.splashPulse = 1.0;
        AudioEngine.splash();
        game.biteTimer = Math.max(0.35, game.biteTimer - 0.85);
      } else if (bait.id === 3) {
        game.lurePos.y = Math.min(-0.3, Math.max(localBedY + 0.35, game.lurePos.y) + 0.95);
        AudioEngine.reelClick();
        game.biteTimer = Math.max(0.35, game.biteTimer - 0.75);
      } else {
        game.splashPulse = Math.max(game.splashPulse, 0.55);
        AudioEngine.reelClick();
        game.biteTimer = Math.max(0.4, game.biteTimer - 0.5);
      }
      rodPivot.rotation.x = -0.35;

      const now = clock.getElapsedTime();
      const gapT = now - (game.lastTwitch || 0);
      game.lastTwitch = now;
      const spH = game.hooker ? SPECIES_TABLE[game.hooker.speciesIdx] : null;
      const isRareHooker = spH && spH.rare;
      const favMatch = spH ? spH.favBaits.includes(game.selectedBait) : true;
      const matchMult = (favMatch ? 1.35 : 0.68) * (game.castUsedPremium ? 1.25 : 1.0);

      if (gapT > 0.45 && gapT < 1.55) {
        game.biteTimer -= 0.75;
        game.fishInterest = Math.min(100, game.fishInterest + (isRareHooker ? 13 : 18) * matchMult);
        showCallout('NICE ACTION!', bait.rhythmHint, 550);
      } else if (gapT < 0.32 && game.hooker) {
        game.fishInterest = Math.max(0, game.fishInterest - (isRareHooker ? 28 : 12));
        if (isRareHooker && game.fishInterest <= 0) {
          showCallout('SPOOKED!', 'WORK LURE STEADILY FOR RARES', 1250);
          game.hooker = null;
          game.biteTimer = 2.2;
          elInterestDock.classList.remove('active');
        }
      }
    }

    function triggerBite() {
      game.phase = 'BITE';
      const hk = getCurrentHook();
      game.biteWindow = hk.id === 0 ? 2.0 : (hk.id === 1 ? 1.8 : 1.75);
      game.splashPulse = 1.0;
      elInterestDock.classList.remove('active');
      AudioEngine.biteAlert();
      elHudState.textContent = 'BITE!!';
      elBtnAction.textContent = 'SET HOOK!!';
      showCallout('BITE!!', 'PRESS SPACE OR CLICK NOW!', 1600);
    }

    function consumeBaitIfPremium() {
      const bait = getCurrentBait();
      if (game.castUsedPremium && bait.stock > 0) {
        bait.stock -= 1;
        saveGame();
        updateBaitBarUI();
        if (bait.stock === 0) {
          showCallout(`OUT OF ${bait.premName}`, `SWITCHED TO FREE ${bait.freeName}`, 1400);
        }
      }
    }

    function setHookAndStartFight() {
      if (!game.hooker) {
        const gap = (f) => Math.hypot(f.anchor.x - game.lurePos.x, f.anchor.z - game.lurePos.z);
        game.hooker = ambientFish.filter((f) => f.rareBait === undefined).reduce((a, b) => gap(a) < gap(b) ? a : b);
      }

      consumeBaitIfPremium();

      game.phase = 'FIGHT';
      AudioEngine.hookHit();
      game.splashPulse = 1.0;
      spawnSplashBurst(game.lurePos, 10);
      game.screenShake = 0.22;
      game.strikeZoom = 1.0;
      castReticle.visible = false;
      elInterestDock.classList.remove('active');

      const zone = determinePondZone(game.lurePos.x, game.lurePos.z);
      game.currentZone = zone;
      elHudZone.textContent = zone;

      const hooked = game.hooker;
      const sp = game.activeSpecies = SPECIES_TABLE[hooked.speciesIdx];
      const hk = getCurrentHook();
      const giantChance = (game.castUsedPremium ? 0.14 : 0.04) + (hk.id === 2 ? 0.06 : hk.id === 1 ? 0.02 : 0);
      const hookWeightBoost = hk.id === 2 ? 1.18 : (hk.id === 1 ? 1.08 : 1.0);
      const premWeightBoost = game.castUsedPremium ? 1.12 : 1.0;
      const giant = Math.random() < giantChance;
      game.weight = giant
        ? sp.maxLb * (1.15 + Math.random() * 0.45)
        : Math.min(sp.maxLb, (sp.minLb + Math.random() ** 1.7 * (sp.maxLb - sp.minLb)) * hookWeightBoost * premWeightBoost);
      game.monster = game.weight > sp.maxLb * 0.92;
      const weightFactor = 1 + Math.min(0.85, game.weight / 35);
      game.staminaScale = (sp.staminaScale || 1.0) * (game.monster ? 1.35 : 1.0);
      game.power = sp.power * (game.monster ? 1.12 : 1.0) * (0.85 + 0.15 * weightFactor);
      game.lightHookPenalty = !sp.rare && ((hk.id === 0 && game.weight > 8) || (hk.id === 1 && game.weight > 24));
      hooked.mesh.visible = false;

      fighterMeshes.forEach((m) => { m.visible = false; });
      const spIdx = SPECIES_TABLE.indexOf(game.activeSpecies);
      fighterFishGroup = fighterMeshes[spIdx];
      fighterFishGroup.visible = true;
      const fishScale = sp.scale * (0.8 + 0.35 * game.weight / sp.maxLb) * (game.monster ? 1.2 : 1);
      fighterFishGroup.scale.setScalar(fishScale);

      game.maxFishDistance = Math.max(10.5, Math.hypot(game.lurePos.x, game.lurePos.z));
      game.fishDistance = game.maxFishDistance;

      const halfH = getFishHalfHeight(sp, fishScale);
      const ceilingY = -(halfH * 1.35 + 0.1);
      game.fishPos.copy(hooked.mesh.position);
      game.fishPos.y = Math.min(ceilingY, game.fishPos.y);
      game.fishHeading = hooked.heading;

      game.fishStamina = 100;
      game.nextMove = null;
      game.liftT = -1;
      game.liftPull = 0;
      game.strain = game.slack = game.jumpStrain = 0;
      game.fishRunDir = Math.random() < 0.5 ? -1 : 1;
      game.runDirTimer = 2.0;
      game.tension = 34;
      game.fightMove = 'CRUISE';
      game.moveTimer = 1.7;
      game.fishThrashing = false;
      game.fishJumping = false;
      game.jumpTimer = 0;

      game.fightCamSubmerged = true;
      game.fightCamTimer = 3.8;

      showCallout(
        game.monster ? 'MONSTER!!' : (sp.rare ? 'RARE HIT!!' : 'HIT!!'),
        game.lightHookPenalty ? `${sp.name} — LIGHT HOOK! BE GENTLE!` : `${sp.name} (${zone})`,
        1750
      );
      elHudState.textContent = 'FIGHT!!';
      elBtnAction.textContent = 'HOLD TO REEL!';
      document.getElementById('btn-aim-left').textContent = '<< PULL L';
      document.getElementById('btn-aim-right').textContent = 'PULL R >>';

      elMeterDock.classList.add('active');
      elMeterLabel.textContent = 'LINE TENSION';
      elDangerZone.style.display = 'block';
      if (elSlackZone) elSlackZone.style.display = 'block';
      elStaminaRow.style.display = 'flex';
      elFightDistRow.style.display = 'flex';
    }

    function snapLine(msg, tip) {
      game.isHoldingAction = false;
      game.streak = 0;
      saveGame();
      AudioEngine.snap();
      game.screenShake = 0.25;
      showCallout(msg, tip, 1900);
      resetToAim();
    }

    function completeCatch() {
      game.phase = 'CATCH';
      game.isHoldingAction = false;
      elMeterDock.classList.remove('active');
      elRodDirPrompt.classList.remove('active');
      elFightMoveBadge.classList.remove('active');
      elStaminaRow.style.display = 'none';
      elControlsBar.style.display = 'none';
      hideCallout();
      AudioEngine.catchFanfare();

      game.streak += 1;
      const streakMult = 1 + Math.min(0.5, (game.streak - 1) * 0.1);

      const sp = game.activeSpecies;
      const weightLb = game.weight;
      fighterFishGroup.visible = true;
      const wholeLb = Math.floor(weightLb);
      const oz = Math.round((weightLb - wholeLb) * 16);
      const lengthIn = (10.5 + weightLb * 1.45).toFixed(1);
      const reward = Math.round(
        (sp.cashBase + Math.min(weightLb, 40) * 13) *
        (game.monster ? 2.4 : 1) *
        (GEAR[1].owned ? 1.25 : 1) *
        streakMult
      );

      game.caughtCount += 1;
      game.cash += reward;
      const logResult = recordCatchInLog(sp, weightLb, Number(lengthIn), game.monster, game.currentZone);
      saveGame();
      elHudCount.textContent = String(game.caughtCount);
      elHudCash.textContent = `$${game.cash}`;
      elHudState.textContent = 'LANDED!';

      const baitName = game.castUsedPremium ? getCurrentBait().premName : getCurrentBait().freeName;
      document.querySelector('#catch-card .catch-banner').textContent = logResult.isNewSpecies ? 'NEW SPECIES!!' : (logResult.isNewBestWeight ? 'NEW RECORD!!' : 'FISH LANDED!!');
      document.getElementById('catch-species').textContent = (game.monster ? 'MONSTER ' : '') + sp.name;
      document.getElementById('catch-weight').textContent = `${wholeLb}lb ${oz}oz`;
      document.getElementById('catch-length').textContent = `${lengthIn} in`;
      document.getElementById('catch-zone').textContent = game.currentZone;
      document.getElementById('catch-tackle').textContent = `${baitName.split(' ')[0]} / ${getCurrentHook().code}`;
      document.getElementById('catch-streak').textContent = `x${game.streak}${game.streak >= 3 ? ' HOT!' : ''}`;
      document.getElementById('catch-points').textContent = `+$${reward}`;
      elCatchCard.classList.add('show');
    }
