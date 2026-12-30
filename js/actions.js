    let calloutTimeout = null;
    function showCallout(main, sub = '', ms = 1400, opts = {}) {
      elCalloutMain.textContent = main;
      elCalloutMain.classList.toggle('abyssal-gothic', !!opts.abyssal);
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
      elCalloutMain.classList.remove('abyssal-gothic');
    }

    function determinePondZone(x, z) {
      const a = Math.atan2(x, -z) * 180 / Math.PI, d = Math.hypot(x, z);
      if (activeAreaId === 'frost_fjord') {
        if (a < -70) return 'KELP COVE';
        if (a < -25) return 'ICE SHELF';
        if (a > 70) return 'FROST NARROWS';
        if (a > 25) return 'BASALT REEF';
        return d > 42 ? 'FJORD TRENCH' : d > 29 ? 'BASALT REEF' : 'GLACIER RUNOFF';
      }
      if (activeAreaId === 'misty_bayou') {
        return d > 44 ? 'MUD HOLLOW' : (d > 26 ? 'FOG CHANNEL' : 'CYPRESS SHALLOWS');
      }
      if (activeAreaId === 'dead_sea') {
        return d > 44 ? 'SINKHOLE BASIN' : (d > 26 ? 'CRYSTAL SHELF' : 'SALT FLATS');
      }
      if (activeAreaId === 'brine_pool') {
        return d > 44 ? 'BRINE ABYSS' : (d > 26 ? 'HALOCLINE RIM' : 'CHEMO SHELF');
      }
      if (activeAreaId === 'monolith_basin') {
        return d > 46 ? 'OBELISK VAULT' : (d > 28 ? 'SUNKEN ARCH' : 'PILLAR FIELD');
      }
      if (activeAreaId === 'deepsea_trench') {
        return d > 46 ? 'HADAL FLOOR' : (d > 28 ? 'SULFUR LEDGE' : 'VENT RIM');
      }
      if (a < -70) return 'STUMP SWAMP';
      if (a < -25) return 'LILY SHALLOWS';
      if (a > 70) return 'OLD BRIDGE';
      if (a > 25) return 'DEEP ROCKS';
      return d > 42 ? 'THE ABYSS' : d > 30 ? 'DEEP ROCKS' : 'SUNKEN TIMBER';
    }

    function toggleSpecialBait(forceState = null) {
      if (game.phase !== 'AIM') {
        showCallout('LINE IN WATER', 'REEL IN [X] TO CHANGE BAIT', 1100);
        return;
      }
      if ((game.specialBaitStock || 0) <= 0) {
        game.specialBaitEquipped = false;
        showCallout('NO BUTTERED KRILL', 'BUY IN SHOP [S] (FJORD SPECIAL)', 1300);
        updateSpecialBaitUI();
        return;
      }
      game.specialBaitEquipped = forceState !== null ? Boolean(forceState) : !game.specialBaitEquipped;
      updateSpecialBaitUI();
      if (game.mode === 'FREE') saveGame();
      AudioEngine.reelClick();
      showCallout(
        game.specialBaitEquipped ? 'BUTTERED KRILL ON!' : 'BUTTERED KRILL OFF',
        game.specialBaitEquipped ? 'SCENTED FOR POPCORN LUMPFISH' : 'CONSERVING SPECIAL BAIT',
        1200
      );
    }

    function switchArea(areaId, opts = {}) {
      if (!AREA_DEFS || !AREA_DEFS[areaId]) return false;
      if (!opts.force && (game.phase !== 'AIM' || game.mode !== 'FREE')) {
        showCallout('FINISH CAST / EVENT FIRST', 'SWITCH AREAS WHILE AIMING', 1250);
        AudioEngine.reelClick();
        return false;
      }
      if (!opts.force && typeof getAreaUnlockStatus === 'function') {
        const st = getAreaUnlockStatus(areaId);
        if (!st.unlocked) {
          showCallout(`${AREA_DEFS[areaId].name.replace(' [DRAFT]', '')} LOCKED!`, st.reason, 1750);
          AudioEngine.reelClick();
          return false;
        }
      }
      const prevArea = activeAreaId;
      if (!opts.skipSavePrevArea && game.mode === 'FREE' && prevArea && typeof syncRuntimeToAreaState === 'function') {
        syncRuntimeToAreaState(prevArea);
      }
      if (typeof clearAllFadedOccluders === 'function') clearAllFadedOccluders();
      activeAreaId = areaId;
      game.currentArea = areaId;
      const def = AREA_DEFS[areaId];
      const isFjord = areaId === 'frost_fjord';

      if (typeof areaWorldGroups !== 'undefined') {
        Object.keys(areaWorldGroups).forEach((k) => { areaWorldGroups[k].visible = (k === areaId); });
      } else {
        if (typeof homeWorldGroup !== 'undefined') homeWorldGroup.visible = !isFjord;
        if (typeof fjordWorldGroup !== 'undefined') fjordWorldGroup.visible = isFjord;
      }
      if (typeof rebuildLakebedGeometry === 'function') rebuildLakebedGeometry(areaId);
      if (typeof matWater !== 'undefined') {
        matWater.map = (isFjord || (def && def.tier >= 5)) ? fjordWaterTex : lakeWaterTex;
        if (matWater.color) matWater.color.setHex((def && def.waterTint !== undefined) ? def.waterTint : 0xffffff);
        matWater.needsUpdate = true;
      }
      if (game.feedingBoil) {
        game.feedingBoil.active = false;
        game.feedingBoil.cooldown = 10;
      }
      game.castInBoil = false;
      if (typeof updateBoilVisual === 'function') updateBoilVisual(0, false, 0, 0, 4.5);
      if (typeof AudioEngine !== 'undefined' && typeof AudioEngine.setAreaTheme === 'function') {
        AudioEngine.setAreaTheme(areaId);
        const bgmBtn = document.getElementById('btn-bgm');
        if (bgmBtn && AudioEngine.isBgmEnabled()) bgmBtn.textContent = `BGM: ON (${AudioEngine.getThemeLabel()})`;
      }
      if (typeof areaAmbientFish !== 'undefined') {
        Object.keys(areaAmbientFish).forEach((k) => {
          areaAmbientFish[k].forEach((f) => { f.mesh.visible = (k === areaId); f.inViewport = (k === areaId); });
        });
        ambientFish = areaAmbientFish[areaId] || areaAmbientFish.home_lake;
      }
      if (typeof areaFinderRings !== 'undefined') {
        Object.keys(areaFinderRings).forEach((k) => {
          areaFinderRings[k].forEach((r) => { r.visible = false; });
        });
        finderRings = areaFinderRings[areaId] || areaFinderRings.home_lake;
      }
      if (typeof syncAreaStateToRuntime === 'function') syncAreaStateToRuntime(areaId);
      else if (typeof syncAreaBaitTiersToRuntime === 'function') syncAreaBaitTiersToRuntime();
      if (typeof syncSelectedBaitUI === 'function') syncSelectedBaitUI();
      if (typeof applyEnvironmentImmediate === 'function') applyEnvironmentImmediate();
      if (typeof updateEnvUI === 'function') updateEnvUI();
      if (typeof updateAreaUI === 'function') updateAreaUI();
      if (typeof applyRodVisuals === 'function') applyRodVisuals();
      if (!opts.skipReset) resetToAim();
      if (opts.save !== false && typeof saveGame === 'function') saveGame();
      if (!opts.silent) {
        AudioEngine.catchFanfare();
        showCallout(`ARRIVED: ${def.name}`, def.subtitle, 1650);
      }
      return true;
    }

    function renderTravelModal() {
      const list = document.getElementById('travel-list');
      if (!list) return;
      if (game.mode === 'FREE' && typeof syncRuntimeToAreaState === 'function') {
        syncRuntimeToAreaState(activeAreaId);
      }
      list.innerHTML = '';
      const log = game.fishLog || {};
      const order = (typeof AREA_ORDER !== 'undefined' && Array.isArray(AREA_ORDER)) ? AREA_ORDER : ['home_lake', 'frost_fjord'];
      const forgedCnt = (typeof getForgedRelicsCount === 'function') ? getForgedRelicsCount() : 0;
      const totalRelics = (typeof ZONE_RELICS !== 'undefined') ? Object.keys(ZONE_RELICS).length : 6;
      const totalReady = (typeof getReadyReturnSecretsCount === 'function') ? getReadyReturnSecretsCount() : 0;
      const sumBar = document.createElement('div');
      sumBar.className = 'shop-sec-title ich-sec';
      sumBar.textContent = `RELICS FORGED: ${forgedCnt} / ${totalRelics}${totalReady > 0 ? ` • ★ ${totalReady} RETURN SECRET${totalReady > 1 ? 'S' : ''} READY` : ''}`;
      list.appendChild(sumBar);

      order.forEach((id) => {
        const def = AREA_DEFS[id];
        if (!def) return;
        const isHere = activeAreaId === id;
        const st = typeof getAreaUnlockStatus === 'function' ? getAreaUnlockStatus(id) : { unlocked: id === 'home_lake', reason: '' };
        const locked = !st.unlocked;
        const coreList = SPECIES_TABLE.filter((s) => s.area === id && !s.secretReturn);
        const secretList = SPECIES_TABLE.filter((s) => s.area === id && s.secretReturn);
        const caughtCore = coreList.filter((s) => log[s.id]).length;
        const caughtSecrets = secretList.filter((s) => log[s.id]).length;
        const raresCore = coreList.filter((s) => s.rare);
        const raresCaught = raresCore.filter((s) => log[s.id]).length;
        const areaUp = typeof getAreaUpgrades === 'function' ? getAreaUpgrades(id) : ((game.areaUpgrades && game.areaUpgrades[id]) || { baitTiers: [0, 0, 0, 0], smallFryer: false });
        const upCount = Array.isArray(areaUp.baitTiers) ? areaUp.baitTiers.reduce((a, b) => a + (b || 0), 0) : 0;
        const perkCount = ['chumScent', 'sonarPulse', 'lineWax', 'trophyBox', 'smallFryer'].filter((k) => areaUp[k]).length;
        const hooksOwnedCnt = Array.isArray(areaUp.hooksOwned) ? areaUp.hooksOwned.filter(Boolean).length : 1;
        const secretTxt = secretList.length > 0 ? ` &bull; SECRETS: ${caughtSecrets}/${secretList.length}` : '';
        const draftBadge = def.draft ? ' <span class="draft-tag">DRAFT</span>' : '';
        const suitTag = def.reqSuitLevel >= 2 ? ' <span class="secret-tag">SUIT MK.II</span>' : (def.reqSuitLevel === 1 ? ' <span class="secret-tag">SUIT MK.I</span>' : '');
        const readyHere = (!locked && typeof getReadyReturnSecretsCount === 'function') ? getReadyReturnSecretsCount(id) : 0;
        const returnBadge = readyHere > 0 ? ` <span class="return-ready-tag">RETURN: ${readyHere} SECRET READY!</span>` : '';
        const relSt = (typeof getZoneRelicStatus === 'function') ? getZoneRelicStatus(id) : { relic: null, level: 0, activeBonusText: '' };
        const relicLine = relSt.relic
          ? `<div class="rod-info-stats relic-pill" style="color:${relSt.level > 0 ? relSt.relic.color : '#8fa6d4'};">${relSt.level >= 2 ? '★★' : (relSt.level === 1 ? '★' : '◇')} ${relSt.relic.name}${relSt.level >= 2 ? ' II' : (relSt.level === 1 ? ' I' : ' (DORMANT)')} &bull; ${relSt.activeBonusText}</div>`
          : '';
        const card = document.createElement('div');
        card.className = 'rod-card' + (locked ? ' locked-event' : (isHere ? ' equipped' : (readyHere > 0 ? ' ich-card' : '')));
        card.innerHTML = locked
          ? `
          <div>
            <div class="rod-info-name" style="color:#9eb4d6;">&#128274; ${def.name.replace(' [DRAFT]', '')}${draftBadge}${suitTag}</div>
            <div class="rod-info-stats">${def.subtitle}</div>
            <div class="rod-info-stats" style="color:#ff9c8a;">LOCKED &mdash; ${st.reason}</div>
          </div>
          <button class="rod-buy-btn" disabled>LOCKED</button>
          `
          : `
          <div>
            <div class="rod-info-name" style="color:${def.accentColor || '#ffe059'};">${def.name.replace(' [DRAFT]', '')}${isHere ? ' (CURRENT)' : ''}${draftBadge}${suitTag}${returnBadge}</div>
            <div class="rod-info-stats">${def.subtitle}</div>
            <div class="rod-info-stats" style="color:#63f5ff;">MAX DEPTH: ${def.maxDepth}m &bull; DEX: ${caughtCore}/${coreList.length} &bull; RARES: ${raresCaught}/${raresCore.length}${secretTxt}</div>
            <div class="rod-info-stats" style="color:#d98aff;">HOOKS: ${hooksOwnedCnt} &bull; BAIT TIERS: ${upCount}/8 &bull; PERKS: ${perkCount}/5</div>
            ${relicLine}
          </div>
          <button class="rod-buy-btn ${isHere ? 'equipped' : ''}" data-travel-area="${id}" ${isHere ? 'disabled' : ''}>${isHere ? 'HERE' : 'TRAVEL'}</button>
          `;
        list.appendChild(card);
      });
      list.querySelectorAll('button[data-travel-area]:not(:disabled)').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.travelArea;
          if (switchArea(target)) {
            toggleTravelModal(false);
          }
        });
      });
    }

    function toggleTravelModal(forceState = null) {
      if (game.phase !== 'AIM' && forceState !== false) {
        showCallout('LINE IN WATER', 'REEL IN [X] TO TRAVEL', 1100);
        return;
      }
      if (game.mode !== 'FREE' && forceState !== false) {
        showCallout('LOCKED IN EVENT', 'FINISH OR QUIT EVENT TO TRAVEL', 1150);
        return;
      }
      const modal = document.getElementById('travel-modal');
      if (!modal) return;
      const next = forceState !== null ? forceState : !game.travelOpen;
      if (next) {
        if (game.shopOpen) toggleShop(false);
        if (game.encycOpen) toggleEncyclopedia(false);
        if (game.boardOpen && typeof toggleChallengeBoard === 'function') toggleChallengeBoard(false);
        if (game.modeSelectOpen && typeof closeModeSelect === 'function') closeModeSelect();
      }
      game.travelOpen = next;
      modal.classList.toggle('show', next);
      if (next) renderTravelModal();
      AudioEngine.reelClick();
    }

    function selectBait(index) {
      if (game.phase !== 'AIM') {
        showCallout('LINE IN WATER', 'REEL IN [X] TO SWITCH BAIT', 1100);
        AudioEngine.reelClick();
        return;
      }
      if (game.mode !== 'FREE' && game.eventState && !game.eventState.allowedBaits.includes(index)) {
        showCallout('BAIT RESTRICTED', 'ORGANIZER SETUP ONLY', 1100);
        AudioEngine.reelClick();
        return;
      }
      game.selectedBait = index;
      if (game.mode === 'FREE' && typeof syncRuntimeToAreaState === 'function') syncRuntimeToAreaState(activeAreaId);
      lureMeshes.forEach((m, i) => { m.visible = (i === index); });
      document.querySelectorAll('.bait-btn').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.bait) === index);
      });
      if (game.mode === 'FREE') saveGame();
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
      game.ancientMonster = false;
      game.castUsedSpecialBait = false;
      game.suctionAnchored = false;
      game.tier2Boosted = false;
      game.tier2Transform = null;
      game.tierBoostLevel = 0;
      game.smallFried = false;
      game.castInBoil = false;
      game.rodOverload = 0;
      game.lineOverload = 0;
      game.fightMove = 'CRUISE';
      game.fishRunDir = 0;
      game.rodLean = 0;
      game.liftPull = 0;
      game.liftCd = 0;
      game.liftFatigue = 0;
      game.lureFlash = 0;
      game.lureNoise = 0;
      game.lureDartOffset = 0;
      game.stillTime = 0;
      game.postFlashPause = 0;
      game.scentBubbleTimer = 0;
      game.lureJerkCd = 0;
      game.actionDownTime = 0;
      game.presentationState = 'DEADSTICK';
      game.fishMood = '';
      game.fishMoodColor = '#b7d2ff';
      fighterMeshes.forEach((m) => { m.visible = false; });
      lureGroup.visible = true;
      castReticle.visible = true;
      elMeterDock.classList.remove('active', 'tension-critical');
      elInterestDock.classList.remove('active');
      elCatchCard.classList.remove('show', 'abyssal-card');
      const cb = document.querySelector('#catch-card .catch-banner');
      const cs = document.getElementById('catch-species');
      if (cb) cb.classList.remove('abyssal-gothic');
      if (cs) cs.classList.remove('abyssal-gothic');
      const cNote = document.getElementById('catch-bonus-note');
      if (cNote) { cNote.style.display = 'none'; cNote.textContent = ''; cNote.className = 'catch-bonus-note'; }
      elControlsBar.style.display = '';
      elRodDirPrompt.classList.remove('active');
      elFightMoveBadge.classList.remove('active', 'move-danger', 'move-action', 'move-safe');
      if (elHudZone) elHudZone.style.color = '';
      elStaminaRow.style.display = 'none';
      if (elSlackZone) elSlackZone.style.display = 'none';
      if (elBtnLift) {
        elBtnLift.classList.remove('lift-ready', 'lift-cd', 'lure-action');
        elBtnLift.textContent = 'LIFT [W]';
      }
      elHudState.textContent = 'AIMING';
      elHudDist.textContent = '0.0 m';
      elBtnAction.textContent = 'CAST / REEL';
      const btnLeft = document.getElementById('btn-aim-left');
      btnLeft.classList.remove('spd-slow', 'spd-med', 'spd-fast');
      btnLeft.textContent = '< AIM';
      document.getElementById('btn-aim-right').textContent = 'AIM >';
      updateBaitBarUI();
      updateSpecialBaitUI();
      updateLureHangingAtRodTip(clock.getElapsedTime());
    }

    function startCastCharge() {
      if (game.phase !== 'AIM') return;
      AudioEngine.unlock();
      ensureUsableLine();
      if (getCurrentLine().stockM < 12) {
        showCallout('SPOOL EMPTY!', 'BUY LINE IN SHOP [S]', 1400);
        return;
      }
      game.phase = 'CHARGING';
      game.castPower = 0.0;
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
      game.castUsedPremium = isBaitCastPremium(bait);
      game.castBaitBoostTier = getBaitCastBoostTier(bait);
      game.castUsedTier2 = game.castBaitBoostTier >= 2;
      game.castUsedSpecialBait = Boolean(game.mode === 'FREE' && game.specialBaitEquipped && (game.specialBaitStock || 0) > 0);
      game.castBaitName = game.castUsedSpecialBait ? SPECIAL_BAIT.name : getActiveBaitLabel(bait);

      const rod = getCurrentRod();
      const rawDist = getCastDistance(rod, game.castPower);
      const dist = Math.min(clampCastDistance(game.aimAngle, rawDist), Math.max(3.5, getCurrentLine().stockM - 3));
      game.castTargetPos.set(
        Math.sin(game.aimAngle) * dist,
        0.02,
        -Math.cos(game.aimAngle) * dist
      );
      clampAwayFromScenery(game.castTargetPos);
      game.castDuration = 0.42 + game.castPower * 0.65;
      game.castArcHeight = 1.4 + game.castPower * 6.8;

      elMeterDock.classList.remove('active');
      elHudState.textContent = 'CASTING';
      AudioEngine.castWhoosh();
    }

    function jerkLure(isGentle = false) {
      if (game.phase !== 'WAITING' || game.lureJerkCd > 0) return;
      const bait = getCurrentBait();
      const localBedY = getLakebedY(game.lurePos.x, game.lurePos.z);
      game.lureJerkCd = isGentle ? 0.22 : 0.28;
      game.stillTime = 0;
      rodPivot.rotation.x = isGentle ? -0.22 : -0.42;

      if (bait.id === 1) {
        game.splashPulse = 1.0;
        spawnSplashBurst(game.lurePos, isGentle ? 5 : 9);
        game.lureFlash = Math.min(1, game.lureFlash + (isGentle ? 0.55 : 0.95));
        game.lureNoise = Math.min(10, game.lureNoise + (isGentle ? 0.85 : 1.55));
        game.lureDartDir *= -1;
        game.lureDartOffset = isGentle ? 0.18 : 0.34;
        game.postFlashPause = 2.1;
        AudioEngine.splash();
      } else if (bait.id === 2) {
        const dist = Math.hypot(game.lurePos.x, game.lurePos.z);
        if (dist > 2.8) {
          game.lurePos.x -= (game.lurePos.x / dist) * (isGentle ? 0.28 : 0.45);
          game.lurePos.z -= (game.lurePos.z / dist) * (isGentle ? 0.28 : 0.45);
          clampAwayFromScenery(game.lurePos);
        }
        game.lurePos.y = Math.max(localBedY + 0.28, game.lurePos.y - (isGentle ? 0.14 : 0.25));
        game.lureDartDir *= -1;
        game.lureDartOffset = isGentle ? 0.22 : 0.48;
        game.lureFlash = Math.min(1, game.lureFlash + (isGentle ? 0.55 : 1.0));
        game.lureNoise = Math.min(10, game.lureNoise + (isGentle ? 0.50 : 0.95));
        game.postFlashPause = 2.1;
        spawnFlashGlint(game.lurePos, 5);
        AudioEngine.lureJerk();
      } else if (bait.id === 3) {
        game.lurePos.y = Math.min(-0.35, Math.max(localBedY + 0.35, game.lurePos.y) + (isGentle ? 0.55 : 1.15));
        game.lureDartDir *= -1;
        game.lureDartOffset = 0.26;
        game.lureFlash = Math.min(1, game.lureFlash + (isGentle ? 0.45 : 0.78));
        game.lureNoise = Math.min(10, game.lureNoise + (isGentle ? 0.40 : 0.80));
        game.postFlashPause = 2.3;
        spawnFlashGlint(game.lurePos, 4);
        AudioEngine.lureJerk();
      } else {
        game.lurePos.y = Math.max(localBedY + 0.25, game.lurePos.y - 0.08);
        game.splashPulse = Math.max(game.splashPulse, isGentle ? 0.45 : 0.65);
        game.lureFlash = Math.min(1, game.lureFlash + (isGentle ? 0.25 : 0.42));
        game.lureNoise = Math.min(10, game.lureNoise + (isGentle ? 0.35 : 0.65));
        game.postFlashPause = 1.6;
        AudioEngine.reelClick();
      }

      const now = clock.getElapsedTime();
      const gapT = now - (game.lastTwitch || 0);
      game.lastTwitch = now;

      if (game.hooker) {
        const spH = SPECIES_TABLE[game.hooker.speciesIdx];
        const beh = getSpeciesBehavior(spH);
        const favMatch = spH.favBaits.includes(game.selectedBait);
        const matchMult = (favMatch ? 1.3 : 0.72) * (game.castUsedPremium ? 1.22 : 1.0);

        if (beh.prefAction === 'FAST_FLASH') {
          if (gapT >= 0.25) {
            const prevI = game.fishInterest;
            game.fishInterest = Math.min(100, game.fishInterest + 14 * matchMult);
            game.hooker.reactionBoost = 1.2;
            game.biteTimer = Math.max(0.25, game.biteTimer - 0.55);
            if ((prevI < 45 && game.fishInterest >= 45) || (prevI < 75 && game.fishInterest >= 75)) {
              showCallout('FLASH TRIGGERED!', `${spH.name} LOCKED ON!`, 500);
            }
          }
        } else if (beh.prefAction === 'FLASH_PAUSE') {
          if (gapT > 0.50) {
            game.fishInterest = Math.min(100, game.fishInterest + 16 * matchMult);
            game.hooker.reactionBoost = 1.4;
            game.biteTimer = Math.max(0.25, game.biteTimer - 0.55);
            showCallout('GOOD FLASH — PAUSE!', 'LET IT HANG FOR STRIKE', 550);
          } else if (gapT < 0.38) {
            game.lureNoise = Math.min(10, game.lureNoise + 0.8);
            if (spH.rare || spH.id === 'gar') {
              game.fishMood = 'PAUSE TO LET IT STRIKE!';
              game.fishMoodColor = '#ffb347';
              showCallout('PAUSE TO LET IT STRIKE!', beh.techTip, 700);
            }
          }
        } else if (beh.prefAction === 'SLOW_JIG') {
          if (bait.id === 3 && gapT > 0.85) {
            game.fishInterest = Math.min(100, game.fishInterest + 15 * matchMult);
            game.hooker.reactionBoost = 1.0;
            showCallout('NICE HOP — LET DROP!', 'WATCH FOR STRIKE ON FALL', 600);
          } else if (gapT < 0.55) {
            game.hooker.spookMeter += isGentle ? 10 : 22;
            game.fishMood = 'TOO FAST — LET IT DROP!';
            game.fishMoodColor = '#ffb347';
          }
        } else if (beh.prefAction === 'DEADSTICK' || beh.prefAction === 'SOAK_SLOW') {
          game.hooker.spookMeter += isGentle ? 14 : 34;
          game.fishInterest = Math.max(0, game.fishInterest - (isGentle ? 4 : 8));
          game.fishMood = 'TOO NOISY — HOLD STILL!';
          game.fishMoodColor = '#ff6b57';
        } else if (beh.prefAction === 'STEADY_FLASH' || beh.prefAction === 'TWITCH_STOP') {
          if (gapT > 0.35) {
            game.fishInterest = Math.min(100, game.fishInterest + (isGentle ? 12 : 14) * matchMult);
            game.hooker.reactionBoost = 0.8;
          }
        } else if (beh.prefAction === 'GENTLE' || beh.prefAction === 'SLOW_STEADY') {
          if (gapT > 0.65) {
            game.fishInterest = Math.min(100, game.fishInterest + (isGentle ? 12 : 9) * matchMult);
          } else if (!isGentle) {
            game.hooker.spookMeter += 12;
          }
        }
      } else if (bait.id === 1 || bait.id === 2 || bait.id === 3) {
        game.biteTimer = Math.max(0.25, game.biteTimer - 0.55);
      }
    }

    function triggerBite() {
      game.phase = 'BITE';
      const hk = getCurrentHook();
      const spH = game.hooker ? SPECIES_TABLE[game.hooker.speciesIdx] : null;
      const beh = spH ? getSpeciesBehavior(spH) : null;
      const baseWin = hk.id === 0 ? 2.0 : (hk.id === 1 ? 1.8 : 1.75);
      const sonarBonus = (typeof hasAreaUpgrade === 'function' && hasAreaUpgrade('sonarPulse')) ? 0.45 : 0;
      game.biteWindow = baseWin + sonarBonus + (beh ? beh.biteBonus : 0);
      game.splashPulse = 1.0;
      elInterestDock.classList.remove('active');
      AudioEngine.biteAlert();
      elHudState.textContent = 'BITE!!';
      elBtnAction.textContent = 'SET HOOK!!';
      showCallout('BITE!!', 'PRESS SPACE OR CLICK NOW!', 1600);
    }

    function consumeBaitIfPremium() {
      if (game.mode !== 'FREE') return;
      if (game.castUsedSpecialBait && (game.specialBaitStock || 0) > 0) {
        game.specialBaitStock -= 1;
        if (game.specialBaitStock <= 0) {
          game.specialBaitStock = 0;
          game.specialBaitEquipped = false;
          showCallout('OUT OF BUTTERED KRILL', 'BUY MORE IN SHOP [S] FOR POPCORN LUMPFISH', 1500);
        }
        updateSpecialBaitUI();
        saveGame();
      }
      const bait = getCurrentBait();
      if (bait.stock > 0) {
        bait.stock -= 1;
        saveGame();
        updateBaitBarUI();
        if (bait.stock === 0) {
          showCallout(`OUT OF ${getBaitPaidName(bait)}`, `SWITCHED TO FREE ${getBaitFreeName(bait)}`, 1400);
        }
      }
    }

    function isWeakFishForSmallFryer(sp, weightKg, rod, ln, isMonster, isAncient) {
      if (!hasSmallFryer() || isMonster || isAncient || sp.rare || sp.sizeClass >= 3) return false;
      if (weightKg > (rod.maxKg || 5) * 0.45 || weightKg > (ln.maxKg || 4.5) * 0.65) return false;
      if (sp.sizeClass === 0 && rod.id >= 1) return true;
      if (sp.sizeClass === 1 && rod.dragPower / Math.max(0.4, game.power) >= 1.85 && weightKg <= (rod.maxKg || 5) * 0.25) return true;
      if (sp.sizeClass === 2 && rod.dragPower / Math.max(0.4, game.power) >= 2.35 && weightKg <= (rod.maxKg || 5) * 0.20) return true;
      return false;
    }

    function setHookAndStartFight() {
      if (!game.hooker) {
        const gap = (f) => Math.hypot(f.anchor.x - game.lurePos.x, f.anchor.z - game.lurePos.z);
        game.hooker = ambientFish.filter((f) => f.rareBait === undefined).reduce((a, b) => gap(a) < gap(b) ? a : b);
      }

      consumeBaitIfPremium();

      game.phase = 'FIGHT';
      game.splashPulse = 1.0;
      spawnSplashBurst(game.lurePos, 10);
      game.screenShake = 0.22;
      game.strikeZoom = 1.0;
      castReticle.visible = false;
      elInterestDock.classList.remove('active');
      if (elBtnLift) elBtnLift.classList.remove('lure-action');
      const btnLeft = document.getElementById('btn-aim-left');
      if (btnLeft) btnLeft.classList.remove('spd-slow', 'spd-med', 'spd-fast');

      const zone = determinePondZone(game.lurePos.x, game.lurePos.z);
      game.currentZone = zone;
      elHudZone.textContent = zone;

      const hooked = game.hooker;
      const sp = game.activeSpecies = SPECIES_TABLE[hooked.speciesIdx];
      const hk = getCurrentHook();
      const ln = getCurrentLine();
      const roll = rollSpeciesWeight(sp, hk.id, game.castUsedPremium, game.ancientSetupChance || 0, ln, game.weatherId === 'STORM', game.castBaitBoostTier || 0);
      game.weight = roll.weightKg;
      game.lengthCm = roll.lengthCm;
      game.monster = roll.isMonster;
      game.ancientMonster = roll.isAncient;
      game.tier2Boosted = Boolean(roll.tier2Boosted);
      game.tier2Transform = roll.tier2Transform || null;
      game.tierBoostLevel = roll.tierBoostLevel || 0;
      game.smallFried = false;

      if (game.ancientMonster) AudioEngine.abyssalFanfare();
      else AudioEngine.hookHit();

      const rod = getCurrentRod();
      const relWeight = Math.max(0.45, game.weight / sp.avgKg);
      const weightPowerMult = 0.84 + 0.16 * Math.pow(relWeight, 0.42);
      const weightStaminaMult = 0.72 + 0.28 * Math.pow(relWeight, 0.58);
      game.staminaScale = (sp.staminaScale || 1.0) * weightStaminaMult * (game.ancientMonster ? 1.55 : game.monster ? 1.25 : 1.0);
      game.power = sp.power * weightPowerMult * (game.ancientMonster ? 1.18 : game.monster ? 1.08 : 1.0);
      game.lightHookPenalty = !sp.rare && ((hk.id === 0 && game.weight > 4.0) || (hk.id === 1 && game.weight > 15.0) || (hk.id === 2 && game.weight > 120.0));
      game.suctionAnchored = false;
      game.rodOverload = game.weight / (rod.maxKg || 5);
      game.lineOverload = game.weight / (ln.maxKg || 4.5);
      hooked.mesh.visible = false;

      fighterMeshes.forEach((m) => { m.visible = false; });
      const spIdx = SPECIES_TABLE.indexOf(game.activeSpecies);
      fighterFishGroup = fighterMeshes[spIdx];
      fighterFishGroup.visible = true;
      const relSize = Math.max(0.55, Math.min(1.35, Math.cbrt(game.weight / sp.avgKg)));
      const fishScale = sp.scale * (0.72 + 0.34 * relSize) * (game.ancientMonster ? 1.24 : game.monster ? 1.14 : 1.0);
      fighterFishGroup.scale.setScalar(fishScale);

      if (isWeakFishForSmallFryer(sp, game.weight, rod, ln, game.monster, game.ancientMonster)) {
        game.smallFried = true;
        game.weight = Math.max(0.05, Math.round(game.weight * 0.80 * 1000) / 1000);
        game.lengthCm = Math.max(8.0, Math.round(game.lengthCm * Math.cbrt(0.80) * 10) / 10);
        completeCatch();
        return;
      }

      game.maxFishDistance = Math.max(4.5, Math.hypot(game.lurePos.x, game.lurePos.z));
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
      game.liftCd = 0;
      game.liftFatigue = 0;
      game.strain = game.slack = game.jumpStrain = 0;
      game.fishRunDir = Math.random() < 0.5 ? -1 : 1;
      game.runDirTimer = 2.0;
      game.tension = 42;
      game.fightMove = 'CRUISE';
      game.moveTimer = 0.65;
      game.fishThrashing = false;
      game.fishJumping = false;
      game.jumpTimer = 0;

      game.fightCamSubmerged = true;
      game.fightCamTimer = 3.8;

      if (game.ancientMonster) {
        showCallout(
          'Abyssal Monster!!',
          `${sp.name} (${formatWeightKg(game.weight)}) — HOLD ON!!`,
          2100,
          { abyssal: true }
        );
      } else if (game.lineOverload > 1.6 && game.lineOverload >= game.rodOverload) {
        showCallout('LINE TOO WEAK!!', `${formatWeightKg(game.weight)} vs ${ln.maxKg}kg ${ln.short} LINE — GO EASY OR SPOOL HEAVIER!`, 2100);
      } else if (game.rodOverload > 1.6) {
        showCallout('TOO HEAVY FOR ROD!!', `${formatWeightKg(game.weight)} vs ${rod.maxKg}kg ROD — USE SMALLER HOOK / UPGRADE!`, 2100);
      } else if (Math.max(game.rodOverload, game.lineOverload) > 1.0) {
        const weakPart = game.lineOverload >= game.rodOverload ? `${ln.short} LINE` : rod.short;
        showCallout('HEAVY LOAD!', `${sp.name} (${formatWeightKg(game.weight)}) STRAINS ${weakPart}!`, 1850);
      } else {
        showCallout(
          game.monster ? 'MONSTER!!' : (sp.rare ? 'RARE HIT!!' : 'HIT!!'),
          game.lightHookPenalty ? `${sp.name} — LIGHT HOOK! BE GENTLE!` : `${sp.name} (${zone})`,
          1750
        );
      }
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

    function snapLine(msg, tip, loseLine = false, extraLostM = 0) {
      game.isHoldingAction = false;
      game.suctionAnchored = false;
      if (game.mode === 'FREE') {
        game.streak = 0;
        if (loseLine) {
          const ln = getCurrentLine();
          let rawLoss = Math.max(5, Math.ceil(game.fishDistance || 10)) + Math.max(0, extraLostM || 0);
          if (typeof hasAreaUpgrade === 'function' && hasAreaUpgrade('lineWax')) {
            rawLoss = Math.max(4, Math.round(rawLoss * 0.65));
          }
          const lostM = Math.min(ln.stockM, rawLoss);
          ln.stockM = Math.max(0, ln.stockM - lostM);
          if (typeof syncRuntimeToAreaState === 'function') syncRuntimeToAreaState(activeAreaId);
          tip = `${tip} (LOST ${lostM}m, ${Math.floor(ln.stockM)}m LEFT)`;
          updateLineUI();
        }
        saveGame();
      } else {
        if (game.mode === 'TIME_ATTACK' && game.eventState) {
          game.eventState.combo = 1.0;
          game.eventState.comboTimer = 0;
          if (typeof updateEventHUD === 'function') updateEventHUD();
          tip = `${tip} (COMBO LOST • LINE REPLACED)`;
        } else {
          tip = `${tip} (ORGANIZER LINE REPLACED)`;
        }
      }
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

      const sp = game.activeSpecies;
      fighterFishGroup.visible = true;

      if (game.mode !== 'FREE' && typeof handleEventCatch === 'function') {
        handleEventCatch(sp, game.weight, game.lengthCm, game.monster, game.ancientMonster);
        return;
      }

      const prevLog = (game.fishLog && game.fishLog[sp.id]) ? game.fishLog[sp.id] : null;
      const prevMastery = (typeof getSpeciesMastery === 'function') ? getSpeciesMastery(sp, prevLog) : { tier: 0, cashBonus: 0 };
      const prevRelicSt = (typeof getZoneRelicStatus === 'function') ? getZoneRelicStatus(sp.area) : { relic: null, level: 0 };
      const order = (typeof AREA_ORDER !== 'undefined' && Array.isArray(AREA_ORDER)) ? AREA_ORDER : ['home_lake', 'frost_fjord'];
      const prevUnlockedSet = new Set(order.filter((id) => (typeof isAreaUnlocked === 'function' ? isAreaUnlocked(id) : true)));
      game.streak += 1;

      let reward = calculateFishPrice(sp, game.weight, {
        isMonster: game.monster,
        isAncient: game.ancientMonster,
        streak: game.streak,
        hasCharm: GEAR[1].owned
      });
      if (prevMastery.cashBonus > 0) {
        reward = Math.round(reward * (1 + prevMastery.cashBonus));
      }
      if (typeof getRelicBonus === 'function') {
        const relicCashMult = getRelicBonus('cashMult');
        if (relicCashMult > 1.0) reward = Math.round(reward * relicCashMult);
      }
      if (typeof hasAreaUpgrade === 'function' && hasAreaUpgrade('trophyBox')) {
        reward = Math.round(reward * 1.30);
      }
      if (game.smallFried) {
        reward = Math.max(1, Math.round(reward * 0.5));
      }

      let ichtyumGain = 0;
      if (game.monster && (!prevLog || (prevLog.monsterCount || 0) === 0)) ichtyumGain += 1;
      if (game.ancientMonster) {
        const relicIch = (typeof getRelicBonus === 'function') ? getRelicBonus('abyssalIchBonus') : 0;
        ichtyumGain += 3 + relicIch;
      }

      game.caughtCount += 1;
      game.cash += reward;
      game.ichtyum = (game.ichtyum || 0) + ichtyumGain;
      if (game.castInBoil && game.stats) {
        game.stats.boilCatches = (game.stats.boilCatches || 0) + 1;
      }
      const logResult = recordCatchInLog(sp, game.weight, game.lengthCm, game.monster, game.currentZone, game.ancientMonster);
      const newMastery = (typeof getSpeciesMastery === 'function') ? getSpeciesMastery(sp, game.fishLog[sp.id]) : { tier: 0, label: '', stars: '' };
      const masteryUp = newMastery.tier > prevMastery.tier && newMastery.tier >= 2;
      const newRelicSt = (typeof getZoneRelicStatus === 'function') ? getZoneRelicStatus(sp.area) : { relic: null, level: 0 };
      const relicUp = Boolean(newRelicSt.relic && newRelicSt.level > prevRelicSt.level);

      const newlyUnlockedAreas = [];
      order.forEach((aid) => {
        if (!prevUnlockedSet.has(aid) && typeof isAreaUnlocked === 'function' && isAreaUnlocked(aid)) {
          if (!game.unlocks) game.unlocks = {};
          game.unlocks[aid] = true;
          newlyUnlockedAreas.push(aid);
        }
      });
      const justUnlockedAny = newlyUnlockedAreas.length > 0;
      if (justUnlockedAny && typeof updateAreaUI === 'function') updateAreaUI();

      if (game.ancientMonster || justUnlockedAny || relicUp) AudioEngine.abyssalFanfare();
      else if (masteryUp && typeof AudioEngine.masteryUp === 'function') AudioEngine.masteryUp();
      else AudioEngine.catchFanfare();

      let newlyReadyChallenges = 0;
      if (typeof recordCatchChallengeStats === 'function') {
        newlyReadyChallenges = recordCatchChallengeStats(sp, game.weight, game.monster, game.ancientMonster);
      }

      saveGame();
      elHudCount.textContent = String(game.caughtCount);
      elHudCash.textContent = `$${game.cash}`;
      updateIchtyumUI();
      if (typeof updateChallengeBadge === 'function') updateChallengeBadge();
      elHudState.textContent = 'LANDED!';

      const bait = getCurrentBait();
      const baitName = game.castBaitName || getActiveBaitLabel(bait);
      const firstUnlockName = justUnlockedAny && AREA_DEFS[newlyUnlockedAreas[0]] ? AREA_DEFS[newlyUnlockedAreas[0]].name.replace(' [DRAFT]', '') : '';
      const bannerText = game.ancientMonster
        ? 'Abyssal Monster!!'
        : relicUp
          ? (newRelicSt.level >= 2 ? 'RELIC MASTERED!!' : 'RELIC AWAKENED!!')
          : justUnlockedAny
            ? `${firstUnlockName} UNLOCKED!!`
            : game.smallFried
              ? 'SMALL FRYER!!'
              : logResult.isNewSpecies
                ? 'NEW SPECIES!!'
                : logResult.isNewBestWeight
                  ? 'NEW BIGGEST PB!!'
                  : logResult.isNewSmallestWeight
                    ? 'NEW SMALLEST PB!!'
                    : game.monster
                      ? 'MONSTER LANDED!!'
                      : 'FISH LANDED!!';
      const elBanner = document.querySelector('#catch-card .catch-banner');
      const elSpecies = document.getElementById('catch-species');
      const elNote = document.getElementById('catch-bonus-note');
      elBanner.textContent = bannerText;
      elSpecies.textContent = (game.ancientMonster ? 'Abyssal ' : game.monster ? 'MONSTER ' : '') + sp.name;
      elBanner.classList.toggle('abyssal-gothic', game.ancientMonster);
      elSpecies.classList.toggle('abyssal-gothic', game.ancientMonster);
      elCatchCard.classList.toggle('abyssal-card', game.ancientMonster || relicUp);

      document.getElementById('catch-weight').textContent = formatWeightKg(game.weight);
      document.getElementById('catch-length').textContent = `${game.lengthCm.toFixed(1)} cm`;
      document.getElementById('catch-zone').textContent = game.currentZone;
      document.getElementById('catch-tackle').textContent = `${baitName.split(' ')[0]} / ${getCurrentHook().code}`;
      document.getElementById('catch-streak').textContent = `x${game.streak}${game.streak >= 3 ? ' HOT!' : ''}`;
      document.getElementById('catch-points').textContent = ichtyumGain > 0 ? `+$${reward} +${ichtyumGain} ICH` : `+$${reward}`;

      if (elNote) {
        const notes = [];
        const tierLbl = `TIER-${game.tierBoostLevel || 2}`;
        if (relicUp) notes.push(`${newRelicSt.level >= 2 ? 'RELIC MASTERED' : 'RELIC AWAKENED'}: ${newRelicSt.relic.name}! (${newRelicSt.activeBonusText})`);
        if (justUnlockedAny) notes.push(`${firstUnlockName} UNLOCKED! [V]`);
        if (game.castInBoil) notes.push('FEEDING BOIL CATCH!');
        if (masteryUp) notes.push(`MASTERY ${newMastery.stars} ${newMastery.label} (+${Math.round(newMastery.cashBonus * 100)}% $)`);
        if (game.smallFried) notes.push('SMALL FRYER (-20% WT, 50% $)');
        if (game.tier2Transform === 'ANCIENT') notes.push(`${tierLbl} → ABYSSAL!`);
        else if (game.tier2Transform === 'MONSTER') notes.push(`${tierLbl} → MONSTER!`);
        else if (game.tier2Boosted) notes.push(`${tierLbl} WEIGHT BOOST!`);
        if (ichtyumGain > 0) notes.push(`+${ichtyumGain} ICHTYUM!`);
        if (newlyReadyChallenges > 0) notes.push(`${newlyReadyChallenges} BOARD REWARD READY [C]!`);
        if (notes.length > 0) {
          elNote.textContent = notes.join(' • ');
          elNote.style.display = 'block';
          elNote.className = 'catch-bonus-note' + (game.ancientMonster || ichtyumGain > 0 || justUnlockedAny || relicUp ? ' ich' : '');
        } else {
          elNote.style.display = 'none';
        }
      }

      elCatchCard.classList.add('show');
    }
