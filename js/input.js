    // =========================================================================
    // 7. INPUT HANDLING (KEYBOARD, MOUSE & MULTI-TOUCH POINTER-ID TRACKING)
    // =========================================================================
    const keys = { left: false, right: false };

    function isAnyOverlayOpen() {
      return Boolean(game.shopOpen || game.encycOpen || game.boardOpen || game.titleOpen || game.modeSelectOpen || game.trophyOpen || game.travelOpen || game.eventSummaryOpen);
    }

    function handleContinueCatch() {
      if (game.mode !== 'FREE' && game.eventState && game.eventState.overtime) {
        finishEvent(false);
        return;
      }
      resetToAim();
    }

    function handleActionDown() {
      if (isAnyOverlayOpen()) return;
      AudioEngine.unlock();
      if (game.phase === 'AIM') {
        startCastCharge();
      } else if (game.phase === 'WAITING') {
        game.isHoldingAction = true;
        game.actionDownTime = clock.getElapsedTime();
      } else if (game.phase === 'BITE') {
        game.isHoldingAction = true;
        setHookAndStartFight();
      } else if (game.phase === 'FIGHT') {
        game.isHoldingAction = true;
      } else if (game.phase === 'CATCH') {
        handleContinueCatch();
      }
    }

    function handleActionUp() {
      const wasWaiting = game.phase === 'WAITING';
      const downT = game.actionDownTime || 0;
      game.isHoldingAction = false;
      game.actionDownTime = 0;
      if (game.phase === 'CHARGING') {
        releaseCast();
      } else if (wasWaiting && downT > 0 && (clock.getElapsedTime() - downT) < 0.19) {
        jerkLure(true);
      }
    }

    function cycleRetrieveSpeed(dir = 1) {
      if (dir === 0) {
        game.retrieveSpeed = (game.retrieveSpeed + 1) % RETRIEVE_SPEEDS.length;
      } else {
        game.retrieveSpeed = Math.max(0, Math.min(RETRIEVE_SPEEDS.length - 1, game.retrieveSpeed + dir));
      }
      updateSpeedButtonUI();
      AudioEngine.reelClick();
    }

    function bailOut() {
      if (!['CASTING', 'WAITING', 'BITE', 'FIGHT'].includes(game.phase)) return;
      game.isHoldingAction = false;
      const inFightOrBite = (game.phase === 'FIGHT' || game.phase === 'BITE');
      if (inFightOrBite) {
        if (game.mode === 'FREE') {
          game.streak = 0;
          saveGame();
        }
        AudioEngine.snap();
        showCallout('BAILED OUT', 'LINE REELED IN', 900);
      } else {
        AudioEngine.reelClick();
        showCallout('LINE REELED IN', 'READY TO SWITCH TACKLE OR RECAST', 950);
      }
      resetToAim();
    }

    function liftRod() {
      if (game.phase !== 'FIGHT' || (game.liftCd || 0) > 0) return;
      game.liftT = 0.40;
      const rod = getCurrentRod();
      const ln = getCurrentLine();
      const sp = game.activeSpecies;
      const rodDrag = rod.dragPower || 0.85;
      const rodOverload = game.weight / (rod.maxKg || 5);
      const lineOverload = game.weight / (ln.maxKg || 4.5);
      const overload = Math.max(rodOverload, lineOverload);
      const over = Math.max(0, overload - 1.0);
      const effFishPower = game.power * (game.ancientMonster ? 1.30 : game.monster ? 1.15 : 1.0) * (sp.rare ? 1.25 : 1.0);
      const overpower = overload > 1.0 ? 0 : Math.max(0, rodDrag / Math.max(0.4, effFishPower) - 1.20);
      const overloadLiftDiv = over > 0 ? (1 + over * 2.0) : 1.0;
      const overloadTensionExtra = over > 0 ? 18 : 0;
      const opPullMult = 1 + Math.min(0.85, overpower * 0.35);
      const pullResist = (game.fightMove === 'EXHAUSTED')
        ? 1
        : ((sp.rare || game.monster) ? Math.max(0.35, 1 - game.fishStamina / 165) : 1);
      const denom = Math.max(0.35, game.power * game.power * (game.staminaScale || 1));

      const fat = game.liftFatigue || 0;
      const liftEff = Math.max(0.20, 1.0 - fat * 0.42);
      const spamTensionPen = fat > 0.35 ? Math.round(fat * 14) : 0;
      const maxLiftTension = (over > 0 || fat > 0.55) ? 99 : 88;
      game.liftFatigue = Math.min(2.5, fat + 1.0);

      if (game.suctionAnchored) {
        game.suctionAnchored = false;
        game.fightMove = 'CRUISE';
        game.moveTimer = 1.5;
        game.liftCd = 1.6;
        game.liftPull = 1.6;
        game.fishDistance = Math.max(0, game.fishDistance - (1.25 * rod.reelMult * opPullMult) / overloadLiftDiv);
        game.fishStamina = Math.max(0, game.fishStamina - (7.5 * rod.staminaMult * liftEff) / denom);
        game.tension = Math.min(maxLiftTension, game.tension + 12 + overloadTensionExtra);
        AudioEngine.castWhoosh();
        showCallout('SUCTION BROKEN!', 'PRIED OFF THE ROCKS!', 1050);
      } else if (game.fightMove === 'DEEP_DIVE') {
        game.liftCd = 1.9;
        game.liftPull = 1.45;
        game.fishDistance = Math.max(0, game.fishDistance - (1.15 * rod.reelMult * pullResist * opPullMult * liftEff) / overloadLiftDiv);
        game.fishStamina = Math.max(0, game.fishStamina - (5.5 * rod.staminaMult * liftEff) / denom);
        game.tension = Math.min(maxLiftTension, game.tension + 15 + overloadTensionExtra + spamTensionPen);
        game.moveTimer *= 0.5;
        AudioEngine.castWhoosh();
        const overSub = lineOverload >= rodOverload ? `TOO HEAVY FOR ${ln.short}!` : 'FISH TOO HEAVY FOR ROD!';
        showCallout(
          fat >= 0.85 ? 'LIFT FATIGUED!' : (over > 0 ? 'STRAINED LIFT!' : 'PRIED UP!'),
          fat >= 0.85 ? 'SPACE OUT [W] LIFTS — HIGH STRAIN!' : (over > 0 ? overSub : 'BROKE THE DIVE!'),
          950
        );
      } else if (game.fightMove === 'CRUISE' || game.fightMove === 'EXHAUSTED' || game.tension < 25 || (overload <= 1.0 && overpower >= 0.85 && (game.fightMove === 'POWER_RUN' || game.fightMove === 'HEAD_SHAKE'))) {
        const wasSlack = game.tension < 25;
        game.liftCd = wasSlack ? 1.8 : 2.3;
        const basePull = (game.fightMove === 'EXHAUSTED' ? 1.55 : 1.15) * liftEff;
        const stamBase = game.fightMove === 'EXHAUSTED' ? 3.5 : 4.2;
        game.liftPull = 1.1;
        game.fishDistance = Math.max(0, game.fishDistance - (basePull * rod.reelMult * pullResist * opPullMult) / overloadLiftDiv);
        game.fishStamina = Math.max(0, game.fishStamina - (stamBase * rod.staminaMult * liftEff) / denom);
        game.tension = Math.max(46, Math.min(maxLiftTension, game.tension + 18 + overloadTensionExtra + spamTensionPen));
        game.slack = 0;
        AudioEngine.castWhoosh();
        const title = fat >= 0.85 ? 'LIFT FATIGUED!' : (wasSlack ? 'SLACK RECOVERED!' : (over > 0 ? 'HEAVY STRAIN!' : (game.fightMove === 'EXHAUSTED' ? 'HEAVY PUMP!' : (overpower >= 0.85 ? 'OVERPOWER PUMP!' : 'ROD PUMP!'))));
        const sub = fat >= 0.85 ? 'SPACE OUT [W] LIFTS — HIGH STRAIN!' : (wasSlack ? 'LINE BACK ON PRESSURE' : (over > 0 ? (lineOverload >= rodOverload ? 'USE STRONGER LINE [L]!' : 'UPGRADE ROD FOR HEAVY FISH!') : 'PULLED CLOSER!'));
        showCallout(title, sub, fat >= 0.85 ? 950 : 800);
      } else {
        game.liftCd = 2.4;
        game.tension = Math.min(100, game.tension + 24 + spamTensionPen);
        AudioEngine.reelClick();
        showCallout('BAD LIFT!', 'LIFT ON CRUISE, DIVE OR SLACK', 950);
      }
    }

    window.addEventListener('keydown', (e) => {
      if (game.phase === 'WAITING' && !e.repeat && !isAnyOverlayOpen()) {
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') { cycleRetrieveSpeed(-1); return; }
        if (e.code === 'ArrowRight' || e.code === 'KeyD') { cycleRetrieveSpeed(1); return; }
      }
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
      if (e.code === 'KeyS' && !e.repeat) {
        toggleShop();
        return;
      }
      if (e.code === 'KeyE' && !e.repeat) {
        toggleEncyclopedia();
        return;
      }
      if (e.code === 'KeyC' && !e.repeat && typeof toggleChallengeBoard === 'function') {
        toggleChallengeBoard();
        return;
      }
      if (e.code === 'KeyV' && !e.repeat && typeof toggleTravelModal === 'function') {
        toggleTravelModal();
        return;
      }
      if (e.code === 'KeyM' && !e.repeat && typeof openTitleScreen === 'function' && game.phase === 'AIM') {
        if (game.titleOpen) closeTitleScreen();
        else openTitleScreen();
        return;
      }
      if (e.code === 'Escape') {
        if (game.trophyOpen && typeof closeTrophyRoom === 'function') { closeTrophyRoom(); return; }
        if (game.travelOpen && typeof toggleTravelModal === 'function') { toggleTravelModal(false); return; }
        if (game.shopOpen) { toggleShop(false); return; }
        if (game.encycOpen) { toggleEncyclopedia(false); return; }
        if (game.boardOpen && typeof toggleChallengeBoard === 'function') { toggleChallengeBoard(false); return; }
        if (game.modeSelectOpen && typeof closeModeSelect === 'function') { closeModeSelect(); return; }
      }
      if (isAnyOverlayOpen()) return;
      if (e.code === 'Space' && !e.repeat) {
        e.preventDefault();
        handleActionDown();
      }
      if (e.code === 'KeyB' && !e.repeat && (game.phase === 'AIM' || game.phase === 'WAITING')) {
        selectBait((game.selectedBait + 1) % BAIT_TYPES.length);
      }
      if (e.code === 'KeyH' && !e.repeat && (game.phase === 'AIM' || game.phase === 'WAITING')) {
        cycleHookSize();
      }
      if (e.code === 'KeyL' && !e.repeat && (game.phase === 'AIM' || game.phase === 'WAITING')) {
        cycleLineType();
      }
      if (e.code === 'KeyT' && !e.repeat && game.phase === 'AIM') {
        advanceTimeAndWeather(4);
      }
      if (['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code) && (game.phase === 'AIM' || game.phase === 'WAITING')) {
        selectBait(Number(e.code.replace('Digit', '')) - 1);
      }
      if (!e.repeat && e.code === 'KeyX') bailOut();
      if (!e.repeat && (e.code === 'KeyW' || e.code === 'ArrowUp')) {
        if (game.phase === 'WAITING') jerkLure(false);
        else if (game.phase === 'FIGHT') liftRod();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
      if (e.code === 'Space') {
        e.preventDefault();
        handleActionUp();
      }
    });

    document.getElementById('btn-bail').addEventListener('click', bailOut);
    document.getElementById('btn-lift').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (game.phase === 'WAITING') jerkLure(false);
      else if (game.phase === 'FIGHT') liftRod();
    });
    elBtnHook.addEventListener('click', () => {
      if (game.phase === 'AIM' || game.phase === 'WAITING') cycleHookSize();
    });

    function bindHoldButton(el, onDown, onUp) {
      let activePointerId = null;
      el.addEventListener('pointerdown', (e) => {
        if (activePointerId !== null) return;
        e.preventDefault();
        activePointerId = e.pointerId;
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
        onDown();
      });
      const release = (e) => {
        if (activePointerId === null || e.pointerId !== activePointerId) return;
        activePointerId = null;
        try { el.releasePointerCapture(e.pointerId); } catch (_) {}
        onUp();
      };
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
      el.addEventListener('lostpointercapture', release);
    }

    bindHoldButton(
      document.getElementById('btn-aim-left'),
      () => {
        if (game.phase === 'WAITING') cycleRetrieveSpeed(0);
        else keys.left = true;
      },
      () => { keys.left = false; }
    );
    bindHoldButton(document.getElementById('btn-aim-right'), () => { keys.right = true; }, () => { keys.right = false; });
    bindHoldButton(elBtnAction, handleActionDown, handleActionUp);

    let canvasPointerId = null;
    canvas.addEventListener('pointerdown', (e) => {
      if (canvasPointerId !== null) return;
      if (e.button === 0 || e.pointerType === 'touch') {
        canvasPointerId = e.pointerId;
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        handleActionDown();
      }
    });
    const releaseCanvasPointer = (e) => {
      if (canvasPointerId === null || e.pointerId !== canvasPointerId) return;
      canvasPointerId = null;
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
      handleActionUp();
    };
    canvas.addEventListener('pointerup', releaseCanvasPointer);
    canvas.addEventListener('pointercancel', releaseCanvasPointer);
    canvas.addEventListener('lostpointercapture', releaseCanvasPointer);

    document.getElementById('btn-continue').addEventListener('click', handleContinueCatch);
    document.getElementById('btn-open-shop').addEventListener('click', () => toggleShop(true));
    document.getElementById('btn-close-shop').addEventListener('click', () => toggleShop(false));
    document.getElementById('btn-open-log').addEventListener('click', () => toggleEncyclopedia(true));
    document.getElementById('btn-close-log').addEventListener('click', () => toggleEncyclopedia(false));
    const elBtnBoard = document.getElementById('btn-open-board');
    if (elBtnBoard) elBtnBoard.addEventListener('click', () => toggleChallengeBoard(true));
    const elBtnCloseBoard = document.getElementById('btn-close-board');
    if (elBtnCloseBoard) elBtnCloseBoard.addEventListener('click', () => toggleChallengeBoard(false));
    const elBtnClaimAll = document.getElementById('btn-claim-all');
    if (elBtnClaimAll) elBtnClaimAll.addEventListener('click', () => claimAllChallenges());
    document.querySelectorAll('#board-tabs .board-tab').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => renderChallengeBoard(tabBtn.dataset.tab));
    });
    const elHudSpoolTap = document.getElementById('hud-spool');
    if (elHudSpoolTap) {
      elHudSpoolTap.addEventListener('click', () => {
        if (game.phase === 'AIM' || game.phase === 'WAITING') cycleLineType();
      });
    }
    const elBtnPassTime = document.getElementById('btn-pass-time');
    if (elBtnPassTime) {
      elBtnPassTime.addEventListener('click', () => advanceTimeAndWeather(4));
    }
    const elBtnOpenModes = document.getElementById('btn-open-modes');
    if (elBtnOpenModes) {
      elBtnOpenModes.addEventListener('click', () => {
        if (game.phase === 'AIM' || game.mode !== 'FREE') openTitleScreen();
        else showCallout('FINISH CAST FIRST', 'SWITCH MODES WHILE AIMING', 1100);
      });
    }
    const elBtnTitleFree = document.getElementById('btn-title-free');
    if (elBtnTitleFree) {
      elBtnTitleFree.addEventListener('click', () => {
        AudioEngine.unlock();
        closeTitleScreen();
        AudioEngine.reelClick();
      });
    }
    const elBtnTitleTourney = document.getElementById('btn-title-tourney');
    if (elBtnTitleTourney) {
      elBtnTitleTourney.addEventListener('click', () => {
        AudioEngine.unlock();
        openModeSelect('TOURNEY');
      });
    }
    const elBtnTitleTT = document.getElementById('btn-title-tt');
    if (elBtnTitleTT) {
      elBtnTitleTT.addEventListener('click', () => {
        AudioEngine.unlock();
        openModeSelect('TIME_ATTACK');
      });
    }
    const elBtnTitleBoard = document.getElementById('btn-title-board');
    if (elBtnTitleBoard) {
      elBtnTitleBoard.addEventListener('click', () => {
        AudioEngine.unlock();
        toggleChallengeBoard(true);
      });
    }
    const elBtnTitleTrophy = document.getElementById('btn-title-trophy');
    if (elBtnTitleTrophy) {
      elBtnTitleTrophy.addEventListener('click', () => {
        AudioEngine.unlock();
        if (typeof openTrophyRoom === 'function') openTrophyRoom();
      });
    }
    const elBtnTitleTravel = document.getElementById('btn-title-travel');
    if (elBtnTitleTravel) {
      elBtnTitleTravel.addEventListener('click', () => {
        AudioEngine.unlock();
        if (game.titleOpen && typeof closeTitleScreen === 'function') closeTitleScreen();
        if (typeof toggleTravelModal === 'function') toggleTravelModal(true);
      });
    }
    const elBtnTrophyClose = document.getElementById('btn-trophy-close');
    if (elBtnTrophyClose) elBtnTrophyClose.addEventListener('click', () => closeTrophyRoom());
    const elBtnTrophyMode = document.getElementById('btn-trophy-mode');
    if (elBtnTrophyMode) elBtnTrophyMode.addEventListener('click', () => { if (typeof toggleTrophyMode === 'function') toggleTrophyMode(); });
    const elBtnTrophyPrev = document.getElementById('btn-trophy-prev');
    if (elBtnTrophyPrev) elBtnTrophyPrev.addEventListener('click', () => stepTrophySpecies(-1));
    const elBtnTrophyNext = document.getElementById('btn-trophy-next');
    if (elBtnTrophyNext) elBtnTrophyNext.addEventListener('click', () => stepTrophySpecies(1));
    const elBtnTrophySpin = document.getElementById('btn-trophy-spin');
    if (elBtnTrophySpin) elBtnTrophySpin.addEventListener('click', () => toggleTrophySpin());
    const elBtnTrophyZoomIn = document.getElementById('btn-trophy-zoom-in');
    if (elBtnTrophyZoomIn) elBtnTrophyZoomIn.addEventListener('click', () => adjustTrophyZoom(-0.5));
    const elBtnTrophyZoomOut = document.getElementById('btn-trophy-zoom-out');
    if (elBtnTrophyZoomOut) elBtnTrophyZoomOut.addEventListener('click', () => adjustTrophyZoom(0.5));
    const elBtnCloseModes = document.getElementById('btn-close-modes');
    if (elBtnCloseModes) {
      elBtnCloseModes.addEventListener('click', () => {
        closeModeSelect();
        openTitleScreen();
      });
    }
    const elBtnEvQuit = document.getElementById('btn-ev-quit');
    if (elBtnEvQuit) {
      elBtnEvQuit.addEventListener('click', () => finishEvent(true));
    }
    const elBtnEvBack = document.getElementById('btn-ev-back');
    if (elBtnEvBack) {
      elBtnEvBack.addEventListener('click', () => {
        const summaryEl = document.getElementById('event-summary-modal');
        if (summaryEl) summaryEl.classList.remove('show');
        game.eventSummaryOpen = false;
        AudioEngine.reelClick();
      });
    }
    const elBtnEvTitle = document.getElementById('btn-ev-title');
    if (elBtnEvTitle) {
      elBtnEvTitle.addEventListener('click', () => {
        const summaryEl = document.getElementById('event-summary-modal');
        if (summaryEl) summaryEl.classList.remove('show');
        game.eventSummaryOpen = false;
        openTitleScreen();
      });
    }
    document.querySelectorAll('.bait-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (game.phase === 'AIM' || game.phase === 'WAITING') {
          selectBait(Number(btn.dataset.bait));
        }
      });
    });

    const elBtnTravel = document.getElementById('btn-travel');
    if (elBtnTravel) elBtnTravel.addEventListener('click', () => toggleTravelModal());
    const elBtnCloseTravel = document.getElementById('btn-close-travel');
    if (elBtnCloseTravel) elBtnCloseTravel.addEventListener('click', () => toggleTravelModal(false));
    const elBtnSpecialBait = document.getElementById('btn-special-bait');
    if (elBtnSpecialBait) elBtnSpecialBait.addEventListener('click', () => toggleSpecialBait());
    const elBtnAreaLake = document.getElementById('btn-area-lake');
    if (elBtnAreaLake) {
      elBtnAreaLake.addEventListener('click', () => {
        switchArea('home_lake', { force: true, silent: true });
        if (typeof openTitleScreen === 'function' && game.titleOpen) openTitleScreen();
      });
    }
    const elBtnAreaFjord = document.getElementById('btn-area-fjord');
    if (elBtnAreaFjord) {
      elBtnAreaFjord.addEventListener('click', () => {
        if (typeof isFjordUnlocked === 'function' && !isFjordUnlocked()) {
          const cnt = typeof getHomeLakeSpeciesCount === 'function' ? getHomeLakeSpeciesCount() : 0;
          showCallout('FROST FJORD LOCKED!', `LOG ALL 15 HOME LAKE SPECIES (${cnt}/15)`, 1650);
          AudioEngine.reelClick();
          return;
        }
        switchArea('frost_fjord', { force: true, silent: true });
        if (typeof openTitleScreen === 'function' && game.titleOpen) openTitleScreen();
      });
    }

    const drawer = document.getElementById('ps1-drawer');
    const drawerArrow = document.getElementById('drawer-arrow');
    if (window.innerWidth <= 640 || window.innerHeight <= 540) {
      drawer.classList.add('collapsed');
      drawerArrow.textContent = '[+]';
    }
    document.getElementById('btn-drawer-toggle').addEventListener('click', () => {
      drawer.classList.toggle('collapsed');
      drawerArrow.textContent = drawer.classList.contains('collapsed') ? '[+]' : '[-]';
    });

    document.getElementById('chk-lowres').addEventListener('change', (e) => {
      ps1State.lowres = e.target.checked;
      resizeRenderer();
    });

    document.getElementById('chk-jitter').addEventListener('change', (e) => {
      ps1State.jitter = e.target.checked;
      gteUniforms.uJitterEnabled.value = ps1State.jitter ? 1.0 : 0.0;
    });

    document.getElementById('chk-crt').addEventListener('change', (e) => {
      ps1State.scanlines = e.target.checked;
      document.getElementById('crt-overlay').classList.toggle('hidden', !ps1State.scanlines);
    });

    document.getElementById('btn-cam').addEventListener('click', (e) => {
      ps1State.camMode = ps1State.camMode === 'THIRD' ? 'FIRST' : 'THIRD';
      e.target.textContent = ps1State.camMode === 'THIRD' ? '3RD-PERSON' : '1ST-PERSON';
      AudioEngine.reelClick();
    });

    document.getElementById('btn-fight-cam').addEventListener('click', (e) => {
      const modes = ['AUTO', 'UNDERWATER', 'SURFACE'];
      const next = modes[(modes.indexOf(ps1State.fightCamPref) + 1) % modes.length];
      ps1State.fightCamPref = next;
      e.target.textContent = `FIGHT: ${next}`;
      if (next === 'UNDERWATER') game.fightCamSubmerged = true;
      if (next === 'SURFACE') game.fightCamSubmerged = false;
      AudioEngine.reelClick();
    });

    document.getElementById('btn-lure-cam').addEventListener('click', (e) => {
      const modes = ['AUTO', 'UNDERWATER', 'DOCK'];
      const next = modes[(modes.indexOf(ps1State.lureCamPref) + 1) % modes.length];
      ps1State.lureCamPref = next;
      e.target.textContent = `LURE CAM: ${next}`;
      AudioEngine.reelClick();
    });

    document.getElementById('btn-sfx').addEventListener('click', (e) => {
      const next = !AudioEngine.isEnabled();
      AudioEngine.setEnabled(next);
      e.target.textContent = next ? 'SFX: ON' : 'SFX: OFF';
      e.target.classList.toggle('active-sound', next);
    });

    document.getElementById('btn-bgm').addEventListener('click', (e) => {
      const next = !AudioEngine.isBgmEnabled();
      AudioEngine.setBgmEnabled(next);
      const lbl = typeof AudioEngine.getThemeLabel === 'function' ? AudioEngine.getThemeLabel() : 'CHILL';
      e.target.textContent = next ? `BGM: ON (${lbl})` : 'BGM: OFF';
      e.target.classList.toggle('active-sound', next);
    });

    const btnResetSave = document.getElementById('btn-reset-save');
    let resetConfirmTimer = null;
    btnResetSave.addEventListener('click', () => {
      if (btnResetSave.classList.contains('confirming')) {
        if (resetConfirmTimer) clearTimeout(resetConfirmTimer);
        resetConfirmTimer = null;
        btnResetSave.textContent = 'RESET SAVE';
        btnResetSave.classList.remove('confirming');
        resetSave();
      } else {
        btnResetSave.textContent = 'CONFIRM RESET?';
        btnResetSave.classList.add('confirming');
        AudioEngine.reelClick();
        if (resetConfirmTimer) clearTimeout(resetConfirmTimer);
        resetConfirmTimer = setTimeout(() => {
          resetConfirmTimer = null;
          btnResetSave.textContent = 'RESET SAVE';
          btnResetSave.classList.remove('confirming');
        }, 4000);
      }
    });
