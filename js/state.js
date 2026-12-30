    // =========================================================================
    // 6. ARCADE GAME STATE, HOOK SIZES, CONSUMABLE BAITS & TACKLE SHOP
    // =========================================================================
    const game = {
      phase: 'AIM',
      aimAngle: 0,
      selectedBait: 0,
      equippedRod: 0,
      equippedHook: 0,
      cash: 50,
      streak: 0,
      shopOpen: false,
      currentZone: 'SUNKEN TIMBER',

      castPower: 0,
      powerDir: 1,
      castProgress: 0,
      castDuration: 0.85,
      castArcHeight: 4.5,
      castStartPos: new THREE.Vector3(),
      castTargetPos: new THREE.Vector3(),
      castDistance: 0,

      lurePos: new THREE.Vector3(0, 2.0, -2.0),
      lureWobblePhase: 0,
      castUsedPremium: false,

      biteTimer: 0,
      biteWindow: 0,
      isHoldingAction: false,
      hooker: null,
      fishInterest: 0,

      activeSpecies: SPECIES_TABLE[3],
      weight: 1.8,
      lengthCm: 48.0,
      monster: false,
      ancientMonster: false,
      ancientSetupChance: 0,
      power: 1.0,
      staminaScale: 1.0,
      lightHookPenalty: false,
      rodOverload: 0,
      fishPos: new THREE.Vector3(0, -1.5, -14),
      fishHeading: Math.PI,
      fishDistance: 15,
      maxFishDistance: 15,
      fishStamina: 100,
      fishRunDir: 0,
      runDirTimer: 2.0,
      rodLean: 0,
      tension: 35,
      fightMove: 'CRUISE',
      moveTimer: 2.2,
      fishThrashing: false,
      fishJumping: false,
      jumpTimer: 0,
      jumpDuration: 1.15,
      reelClickCooldown: 0,
      bubbleCooldown: 0,

      fightCamSubmerged: true,
      fightCamTimer: 3.8,
      splashPulse: 0,
      screenShake: 0,
      strikeZoom: 0,

      caughtCount: 0,
      fishLog: {},
      unlocks: {},
      encycOpen: false,
      liftPull: 0,
      lineSlackVisual: 0,

      retrieveSpeed: 1,
      lureFlash: 0,
      lureNoise: 0,
      lureDartOffset: 0,
      lureDartDir: 1,
      stillTime: 0,
      postFlashPause: 0,
      scentBubbleTimer: 0,
      lureJerkCd: 0,
      actionDownTime: 0,
      presentationState: 'DEADSTICK',
      fishMood: '',
      fishMoodColor: '#b7d2ff'
    };

    const elHudCash = document.getElementById('hud-cash');
    const elHudRod = document.getElementById('hud-rod');
    const elHudHook = document.getElementById('hud-hook');
    const elHudCount = document.getElementById('hud-count');
    const elHudDist = document.getElementById('hud-dist');
    const elHudState = document.getElementById('hud-state');
    const elHudZone = document.getElementById('hud-zone');
    const elBtnHook = document.getElementById('btn-cycle-hook');
    const elBtnLift = document.getElementById('btn-lift');
    const elInterestDock = document.getElementById('interest-dock');
    const elInterestLabel = document.getElementById('interest-label');
    const elInterestPct = document.getElementById('interest-pct');
    const elInterestFill = document.getElementById('interest-fill');
    const elInterestHint = document.getElementById('interest-hint');
    const elCallout = document.getElementById('callout');
    const elCalloutMain = document.getElementById('callout-main');
    const elCalloutSub = document.getElementById('callout-sub');
    const elMeterDock = document.getElementById('meter-dock');
    const elMeterLabel = document.getElementById('meter-label');
    const elMeterPct = document.getElementById('meter-pct');
    const elMeterFill = document.getElementById('meter-fill');
    const elDangerZone = document.getElementById('danger-zone');
    const elSlackZone = document.getElementById('slack-zone');
    const elFightDistRow = document.getElementById('fight-dist-row');
    const elFishIcon = document.getElementById('fish-progress-icon');
    const elFightRemM = document.getElementById('fight-rem-m');
    const elBtnAction = document.getElementById('btn-action');
    const elControlsBar = document.getElementById('controls-bar');
    const elCatchCard = document.getElementById('catch-card');
    const elDepthBedFill = document.getElementById('depth-bed-fill');
    const elDepthLureDot = document.getElementById('depth-lure-dot');
    const elDepthReadout = document.getElementById('depth-readout');
    const elRodDirPrompt = document.getElementById('rod-dir-prompt');
    const elFightMoveBadge = document.getElementById('fight-move-badge');
    const elStaminaRow = document.getElementById('stamina-row');
    const elStaminaFill = document.getElementById('stamina-fill');
    const elShopModal = document.getElementById('shop-modal');
    const elShopList = document.getElementById('shop-list');
    const elShopCash = document.getElementById('shop-cash');

    function getCurrentRod() { return ROD_TYPES[game.equippedRod]; }
    function getCurrentHook() { return HOOK_TYPES[game.equippedHook]; }
    function getCurrentBait() { return BAIT_TYPES[game.selectedBait]; }
    function getActiveBaitLabel(bait) { return bait.stock > 0 ? bait.premName : bait.freeName; }
    function getRetrieveSpeed() { return RETRIEVE_SPEEDS[game.retrieveSpeed] || RETRIEVE_SPEEDS[1]; }
    function getLureActionLabel(baitId) {
      if (baitId === 1) return 'POP! [W]';
      if (baitId === 2) return 'JERK! [W]';
      if (baitId === 3) return 'HOP! [W]';
      return 'TAP [W]';
    }
    function updateSpeedButtonUI() {
      const btnLeft = document.getElementById('btn-aim-left');
      if (!btnLeft) return;
      btnLeft.classList.remove('spd-slow', 'spd-med', 'spd-fast');
      if (game.phase === 'WAITING') {
        const spd = getRetrieveSpeed();
        btnLeft.textContent = `SPD: ${spd.label}`;
        btnLeft.classList.add(spd.cls);
      }
    }

    function updateBaitBarUI() {
      BAIT_TYPES.forEach((b, i) => {
        const lbl = document.getElementById(`bait-lbl-${i}`);
        const cnt = document.getElementById(`bait-cnt-${i}`);
        if (b.stock > 0) {
          lbl.textContent = `${i + 1}. ${b.premName}`;
          cnt.textContent = `x${b.stock}`;
          cnt.classList.add('prem');
        } else {
          lbl.textContent = `${i + 1}. ${b.freeName}`;
          cnt.textContent = '∞';
          cnt.classList.remove('prem');
        }
      });
    }

    function updateHookUI() {
      const hk = getCurrentHook();
      elHudHook.textContent = hk.name;
      elBtnHook.textContent = `HOOK: ${hk.code} [H]`;
    }

    function cycleHookSize() {
      const owned = HOOK_TYPES.filter((h) => h.owned);
      if (owned.length <= 1) {
        showCallout('SMALL HOOK ONLY', 'BUY M & L HOOKS IN SHOP [S]', 1100);
        AudioEngine.reelClick();
        return;
      }
      const curIdx = owned.findIndex((h) => h.id === game.equippedHook);
      const next = owned[(curIdx + 1) % owned.length];
      game.equippedHook = next.id;
      updateHookUI();
      if (typeof saveGame === 'function') saveGame();
      AudioEngine.reelClick();
      showCallout(`HOOK: ${next.name}`, next.desc, 1100);
    }

    function clampCastDistance(angle, dist) {
      while (dist > 4 && getLakebedY(Math.sin(angle) * dist, -Math.cos(angle) * dist) > -0.7) {
        dist -= 1;
      }
      return dist;
    }

    function applyRodVisuals() {
      const rod = getCurrentRod();
      rodShaftMat.color.setHex(rod.color);
      rodShaft.scale.set(1, rod.lengthScale, 1);
      elHudRod.textContent = rod.short;
      elHudCash.textContent = `$${game.cash}`;
      updateHookUI();
      updateBaitBarUI();
    }
