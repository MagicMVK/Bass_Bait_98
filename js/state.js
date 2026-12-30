    // =========================================================================
    // 6. ARCADE GAME STATE, HOOK SIZES, CONSUMABLE BAITS & TACKLE SHOP
    // =========================================================================
    const game = {
      phase: 'AIM',
      aimAngle: 0,
      selectedBait: 0,
      equippedRod: 0,
      equippedHook: 0,
      equippedLine: 0,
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
      lineOverload: 0,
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
      ichtyum: 0,
      fishLog: {},
      unlocks: {},
      encycOpen: false,
      boardOpen: false,
      titleOpen: true,
      modeSelectOpen: false,
      trophyOpen: false,
      travelOpen: false,
      eventSummaryOpen: false,
      mode: 'FREE',
      eventState: null,
      currentArea: 'home_lake',
      areaUpgrades: {
        home_lake: {
          baitTiers: [0, 0, 0, 0],
          baitStock: [3, 2, 0, 0],
          selectedBait: 0,
          hooksOwned: [true, false, false, false],
          equippedHook: 0,
          lineStock: [100, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          equippedLine: 0,
          specialBaitStock: 0,
          specialBaitEquipped: false,
          smallFryer: false,
          smallFryerEnabled: true,
          chumScent: false,
          sonarPulse: false,
          lineWax: false,
          trophyBox: false
        },
        frost_fjord: {
          baitTiers: [0, 0, 0, 0],
          baitStock: [0, 0, 0, 0],
          selectedBait: 0,
          hooksOwned: [true, false, false, false],
          equippedHook: 0,
          lineStock: [100, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          equippedLine: 0,
          specialBaitStock: 0,
          specialBaitEquipped: false,
          smallFryer: false,
          smallFryerEnabled: true,
          chumScent: false,
          sonarPulse: false,
          lineWax: false,
          trophyBox: false
        }
      },
      specialBaitStock: 0,
      specialBaitEquipped: false,
      castUsedSpecialBait: false,
      suctionAnchored: false,
      castBaitBoostTier: 0,
      castBaitName: '',
      castUsedTier2: false,
      tier2Boosted: false,
      tier2Transform: null,
      tierBoostLevel: 0,
      smallFried: false,
      ownedSkins: ['bob_classic', 'hook_classic', 'lure_classic'],
      equippedSkins: { bobber: 'bob_classic', hook: 'hook_classic', lure: 'lure_classic' },
      claimedChallenges: {},
      stats: {
        bestStreak: 0,
        totalMonsters: 0,
        totalAncients: 0,
        heaviestKg: 0,
        wrBroken: 0,
        baitsUsed: {},
        topwaterCatches: 0,
        nightCatches: 0,
        rainStormCatches: 0,
        bountyFlags: {},
        tourneysPlayed: 0,
        tourneysGold: {},
        tourneyMedals: {},
        ttPlayed: 0,
        ttGold: {},
        ttMedals: {},
        tourneyBest: {},
        ttBest: {},
        eventPrizeCatches: 0,
        eventBonusSweeps: 0
      },
      liftPull: 0,
      liftCd: 0,
      liftFatigue: 0,
      lineSlackVisual: 0,

      timeOfDayHours: 17.5,
      weatherId: 'CLEAR',
      weatherTimer: 160,
      lightningFlash: 0,
      lightningTimer: 11,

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
    const elHudSpool = document.getElementById('hud-spool');
    const elHudCount = document.getElementById('hud-count');
    const elHudDist = document.getElementById('hud-dist');
    const elHudState = document.getElementById('hud-state');
    const elHudZone = document.getElementById('hud-zone');
    const elHudTime = document.getElementById('hud-time');
    const elHudWeather = document.getElementById('hud-weather');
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

    function makeDefaultAreaState(areaId = 'home_lake') {
      const isHome = areaId === 'home_lake';
      return {
        baitTiers: [0, 0, 0, 0],
        baitStock: isHome ? [3, 2, 0, 0] : [0, 0, 0, 0],
        selectedBait: 0,
        hooksOwned: [true, false, false, false],
        equippedHook: 0,
        lineStock: LINE_TYPES.map((_, i) => (i === 0 ? 100 : 0)),
        equippedLine: 0,
        specialBaitStock: 0,
        specialBaitEquipped: false,
        smallFryer: false,
        smallFryerEnabled: true,
        chumScent: false,
        sonarPulse: false,
        lineWax: false,
        trophyBox: false
      };
    }
    function getAreaUpgrades(areaId = activeAreaId) {
      const id = areaId || game.currentArea || 'home_lake';
      if (!game.areaUpgrades || typeof game.areaUpgrades !== 'object') game.areaUpgrades = {};
      if (!game.areaUpgrades[id] || typeof game.areaUpgrades[id] !== 'object') {
        game.areaUpgrades[id] = makeDefaultAreaState(id);
      }
      const area = game.areaUpgrades[id];
      const def = makeDefaultAreaState(id);
      if (!Array.isArray(area.baitTiers) || area.baitTiers.length < BAIT_TYPES.length) {
        const next = [0, 0, 0, 0];
        if (Array.isArray(area.baitTiers)) {
          for (let i = 0; i < BAIT_TYPES.length; i++) next[i] = Math.max(0, Math.min(2, Math.floor(Number(area.baitTiers[i]) || 0)));
        }
        area.baitTiers = next;
      }
      if (!Array.isArray(area.baitStock) || area.baitStock.length < BAIT_TYPES.length) {
        const next = [...def.baitStock];
        if (Array.isArray(area.baitStock)) {
          for (let i = 0; i < BAIT_TYPES.length; i++) {
            const v = Number(area.baitStock[i]);
            if (Number.isFinite(v) && v >= 0) next[i] = Math.floor(v);
          }
        }
        area.baitStock = next;
      }
      if (!Array.isArray(area.hooksOwned) || area.hooksOwned.length < HOOK_TYPES.length) {
        const next = HOOK_TYPES.map((_, i) => i === 0);
        if (Array.isArray(area.hooksOwned)) {
          for (let i = 1; i < HOOK_TYPES.length; i++) next[i] = Boolean(area.hooksOwned[i]);
        }
        area.hooksOwned = next;
      } else {
        area.hooksOwned[0] = true;
      }
      if (!Array.isArray(area.lineStock) || area.lineStock.length < LINE_TYPES.length) {
        const next = [...def.lineStock];
        if (Array.isArray(area.lineStock)) {
          for (let i = 0; i < LINE_TYPES.length; i++) {
            const v = Number(area.lineStock[i]);
            if (Number.isFinite(v) && v >= 0) next[i] = Math.floor(v);
          }
        }
        area.lineStock = next;
      }
      if (!Number.isInteger(area.equippedHook) || area.equippedHook < 0 || area.equippedHook >= HOOK_TYPES.length) area.equippedHook = 0;
      if (!Number.isInteger(area.equippedLine) || area.equippedLine < 0 || area.equippedLine >= LINE_TYPES.length) area.equippedLine = 0;
      if (!Number.isInteger(area.selectedBait) || area.selectedBait < 0 || area.selectedBait >= BAIT_TYPES.length) area.selectedBait = 0;
      if (!Number.isFinite(Number(area.specialBaitStock)) || Number(area.specialBaitStock) < 0) area.specialBaitStock = 0;
      area.specialBaitEquipped = Boolean(area.specialBaitEquipped && area.specialBaitStock > 0);
      if (area.smallFryerEnabled === undefined) area.smallFryerEnabled = true;
      area.smallFryer = Boolean(area.smallFryer);
      area.chumScent = Boolean(area.chumScent);
      area.sonarPulse = Boolean(area.sonarPulse);
      area.lineWax = Boolean(area.lineWax);
      area.trophyBox = Boolean(area.trophyBox);
      return area;
    }
    function getCurrentAreaUpgrades() {
      return getAreaUpgrades(game.currentArea || activeAreaId || 'home_lake');
    }
    function hasAreaUpgrade(key) {
      if (game.mode !== 'FREE') return false;
      const area = getCurrentAreaUpgrades();
      if (key === 'smallFryer') return Boolean(area.smallFryer && area.smallFryerEnabled !== false);
      return Boolean(area[key]);
    }
    function syncRuntimeToAreaState(areaId = activeAreaId) {
      const area = getAreaUpgrades(areaId);
      BAIT_TYPES.forEach((b, i) => {
        area.baitTiers[i] = Math.max(0, Math.min(2, Math.floor(b.tier || 0)));
        area.baitStock[i] = Math.max(0, Math.floor(b.stock || 0));
      });
      HOOK_TYPES.forEach((h, i) => {
        area.hooksOwned[i] = (i === 0) ? true : Boolean(h.owned);
      });
      LINE_TYPES.forEach((l, i) => {
        area.lineStock[i] = Math.max(0, Math.floor(l.stockM || 0));
      });
      area.equippedHook = Math.max(0, Math.min(HOOK_TYPES.length - 1, Number.isInteger(game.equippedHook) ? game.equippedHook : 0));
      area.equippedLine = Math.max(0, Math.min(LINE_TYPES.length - 1, Number.isInteger(game.equippedLine) ? game.equippedLine : 0));
      area.selectedBait = Math.max(0, Math.min(BAIT_TYPES.length - 1, Number.isInteger(game.selectedBait) ? game.selectedBait : 0));
      area.specialBaitStock = Math.max(0, Math.floor(game.specialBaitStock || 0));
      area.specialBaitEquipped = Boolean(game.specialBaitEquipped && area.specialBaitStock > 0);
    }
    function isHookAvailableInArea(hk, areaId = activeAreaId) {
      if (!hk) return false;
      if (hk.fjordOnly && areaId !== 'frost_fjord') return false;
      return true;
    }
    function isLineAvailableInArea(ln, areaId = activeAreaId) {
      if (!ln) return false;
      if (ln.fjordOnly && areaId !== 'frost_fjord') return false;
      return true;
    }
    function getHookPrice(hk, areaId = activeAreaId) {
      if (!hk) return 0;
      return (areaId === 'frost_fjord' && hk.fjordPrice !== undefined) ? hk.fjordPrice : (hk.price || 0);
    }
    function getHookDisplayName(hk, areaId = activeAreaId) {
      if (!hk) return '';
      return (areaId === 'frost_fjord' && hk.fjordName) ? hk.fjordName : hk.name;
    }
    function getLinePrice(ln, areaId = activeAreaId) {
      if (!ln) return 0;
      return (areaId === 'frost_fjord' && ln.fjordPrice !== undefined) ? ln.fjordPrice : (ln.price || 0);
    }
    function syncAreaStateToRuntime(areaId = activeAreaId) {
      const id = areaId || game.currentArea || 'home_lake';
      const area = getAreaUpgrades(id);
      BAIT_TYPES.forEach((b, i) => {
        b.tier = Math.max(0, Math.min(2, Math.floor(Number(area.baitTiers[i]) || 0)));
        b.stock = Math.max(0, Math.floor(Number(area.baitStock[i]) || 0));
      });
      HOOK_TYPES.forEach((h, i) => {
        h.owned = (i === 0) ? true : Boolean(area.hooksOwned[i]);
      });
      LINE_TYPES.forEach((l, i) => {
        l.stockM = Math.max(0, Math.floor(Number(area.lineStock[i]) || 0));
      });
      const hkIdx = area.equippedHook;
      if (HOOK_TYPES[hkIdx] && HOOK_TYPES[hkIdx].owned && isHookAvailableInArea(HOOK_TYPES[hkIdx], id)) {
        game.equippedHook = hkIdx;
      } else {
        game.equippedHook = 0;
      }
      const lnIdx = area.equippedLine;
      if (LINE_TYPES[lnIdx] && LINE_TYPES[lnIdx].stockM >= 12 && isLineAvailableInArea(LINE_TYPES[lnIdx], id)) {
        game.equippedLine = lnIdx;
      } else {
        const firstAvail = LINE_TYPES.findIndex((l) => l.stockM >= 12 && isLineAvailableInArea(l, id));
        game.equippedLine = firstAvail >= 0 ? firstAvail : 0;
      }
      const btIdx = area.selectedBait;
      game.selectedBait = (btIdx >= 0 && btIdx < BAIT_TYPES.length) ? btIdx : 0;
      game.specialBaitStock = id === 'frost_fjord' ? Math.max(0, Math.floor(area.specialBaitStock || 0)) : Math.max(0, Math.floor(area.specialBaitStock || 0));
      game.specialBaitEquipped = Boolean(id === 'frost_fjord' && area.specialBaitEquipped && game.specialBaitStock > 0);
    }
    function syncAreaBaitTiersToRuntime() {
      const area = getCurrentAreaUpgrades();
      BAIT_TYPES.forEach((b, i) => {
        b.tier = Math.max(0, Math.min(2, Math.floor(Number(area.baitTiers[i]) || 0)));
      });
    }
    function hasSmallFryer() {
      return hasAreaUpgrade('smallFryer');
    }
    function getHomeLakeSpeciesCount() {
      const log = game.fishLog || {};
      return SPECIES_TABLE.filter((s) => s.area === 'home_lake' && log[s.id]).length;
    }
    function isFjordUnlocked() {
      if (game.unlocks && game.unlocks.frost_fjord) return true;
      if (getHomeLakeSpeciesCount() >= 15) return true;
      const log = game.fishLog || {};
      return SPECIES_TABLE.some((s) => s.area === 'frost_fjord' && log[s.id]);
    }
    function getCastDistance(rod, power) {
      const minCast = 3.8;
      const maxCast = 32.0 * ((rod && rod.castMult) || 1);
      const clampedP = Math.max(0, Math.min(1, Number(power) || 0));
      return minCast + Math.pow(clampedP, 1.15) * (maxCast - minCast);
    }
    function getCurrentRod() { return ROD_TYPES[game.equippedRod]; }
    function getCurrentHook() { return HOOK_TYPES[game.equippedHook]; }
    function getCurrentLine() { return LINE_TYPES[game.equippedLine] || LINE_TYPES[0]; }
    function getCurrentBait() { return BAIT_TYPES[game.selectedBait]; }
    function getBaitTierName(bait, tierIdx = 0, areaId = activeAreaId) {
      if (!bait) return '';
      const clamped = Math.max(0, Math.min(3, Math.floor(Number(tierIdx) || 0)));
      if (areaId === 'frost_fjord' && Array.isArray(bait.fjordNames) && bait.fjordNames[clamped]) {
        return bait.fjordNames[clamped];
      }
      return [bait.freeName, bait.premName, bait.tier2Name, bait.tier3Name][clamped] || bait.freeName;
    }
    function getBaitFreeName(bait, areaId = activeAreaId) {
      const t = (bait && bait.tier) || 0;
      return getBaitTierName(bait, t >= 2 ? 2 : (t === 1 ? 1 : 0), areaId);
    }
    function getBaitPaidName(bait, areaId = activeAreaId) {
      const t = (bait && bait.tier) || 0;
      return getBaitTierName(bait, t >= 2 ? 3 : (t === 1 ? 2 : 1), areaId);
    }
    function getBaitPackPrice(bait, areaId = activeAreaId) {
      const t = (bait && bait.tier) || 0;
      const idx = t >= 2 ? 2 : (t === 1 ? 1 : 0);
      if (areaId === 'frost_fjord' && Array.isArray(bait.fjordPrices) && bait.fjordPrices[idx] !== undefined) {
        return bait.fjordPrices[idx];
      }
      return t >= 2 ? bait.tier3Price : (t === 1 ? bait.tier2Price : bait.packPrice);
    }
    function getBaitPackQty(bait) {
      const t = (bait && bait.tier) || 0;
      return t >= 2 ? bait.tier3Qty : (t === 1 ? bait.tier2Qty : bait.packQty);
    }
    function getBaitNextUpgradeCost(bait) {
      const t = (bait && bait.tier) || 0;
      return t === 0 ? (bait.upgradeCost || 5) : (t === 1 ? (bait.tier3Cost || 15) : 0);
    }
    function getActiveBaitLabel(bait, areaId = activeAreaId) { return bait.stock > 0 ? getBaitPaidName(bait, areaId) : getBaitFreeName(bait, areaId); }
    function isBaitCastPremium(bait) { return Boolean(bait && ((bait.tier || 0) >= 1 || bait.stock > 0)); }
    function getBaitCastBoostTier(bait) {
      if (!bait) return 0;
      const t = bait.tier || 0;
      if (t >= 2) return bait.stock > 0 ? 3 : 2;
      if (t === 1) return bait.stock > 0 ? 2 : 0;
      return 0;
    }
    function isBaitCastTier2(bait) { return getBaitCastBoostTier(bait) >= 2; }
    function getRetrieveSpeed() { return RETRIEVE_SPEEDS[game.retrieveSpeed] || RETRIEVE_SPEEDS[1]; }
    function updateIchtyumUI() {
      const val = String(Math.max(0, Math.floor(game.ichtyum || 0)));
      const hudEl = document.getElementById('hud-ichtyum');
      if (hudEl) hudEl.textContent = val;
      const shopEl = document.getElementById('shop-ichtyum');
      if (shopEl) shopEl.textContent = `${val} ICH`;
      const boardEl = document.getElementById('board-ichtyum');
      if (boardEl) boardEl.textContent = `${val} ICH`;
      const titleEl = document.getElementById('title-ichtyum');
      if (titleEl) titleEl.textContent = `${val} ICH`;
    }
    function getCurrentTimePeriod() { return getTimePeriodId(game.timeOfDayHours); }
    function getCurrentWeather() { return WEATHER_TYPES.find((w) => w.id === game.weatherId) || WEATHER_TYPES[0]; }
    function formatGameClock(hours) {
      const hNorm = ((Number(hours) || 0) % 24 + 24) % 24;
      const totalMins = Math.floor(hNorm * 60);
      const hh = String(Math.floor(totalMins / 60) % 24).padStart(2, '0');
      const mm = String(totalMins % 60).padStart(2, '0');
      return `${hh}:${mm}`;
    }
    let lastClearRepeat = 0;
    function rollNextWeather(prevId) {
      const totalW = WEATHER_TYPES.reduce((s, w) => s + w.weight, 0);
      let pick = Math.random() * totalW;
      let chosen = WEATHER_TYPES[0].id;
      for (const w of WEATHER_TYPES) {
        pick -= w.weight;
        if (pick <= 0) { chosen = w.id; break; }
      }
      if (chosen === prevId && chosen === 'CLEAR' && lastClearRepeat >= 1) {
        const nonClear = WEATHER_TYPES.filter((w) => w.id !== 'CLEAR');
        chosen = nonClear[Math.floor(Math.random() * nonClear.length)].id;
      }
      lastClearRepeat = chosen === 'CLEAR' ? lastClearRepeat + 1 : 0;
      return chosen;
    }
    function getAreaWeatherLabel(weatherId) {
      const def = (typeof AREA_DEFS !== 'undefined' && AREA_DEFS[activeAreaId]) ? AREA_DEFS[activeAreaId] : null;
      if (def && def.weatherLabels && def.weatherLabels[weatherId]) return def.weatherLabels[weatherId];
      const w = WEATHER_TYPES.find((x) => x.id === weatherId);
      return w ? w.label : weatherId;
    }
    function updateEnvUI() {
      const period = getCurrentTimePeriod();
      const weather = getCurrentWeather();
      if (elHudTime) {
        elHudTime.textContent = `${period} ${formatGameClock(game.timeOfDayHours)}`;
        elHudTime.style.color = { DAWN: '#ffb88c', DAY: '#7ce8ff', DUSK: '#ffe059', NIGHT: '#a89cff' }[period] || '#ffe059';
      }
      if (elHudWeather) {
        elHudWeather.textContent = getAreaWeatherLabel(weather.id);
        elHudWeather.style.color = { CLEAR: '#ffe059', OVERCAST: '#b7c8e0', RAIN: '#63d8ff', STORM: '#ff6b57' }[weather.id] || '#ffe059';
      }
    }
    function updateSpecialBaitUI() {
      const btn = document.getElementById('btn-special-bait');
      if (!btn) return;
      const show = (game.mode === 'FREE') && (game.specialBaitStock > 0) && (activeAreaId === 'frost_fjord');
      btn.style.display = show ? 'flex' : 'none';
      if (show) {
        const active = Boolean(game.specialBaitEquipped);
        btn.classList.toggle('active', active);
        const lbl = document.getElementById('special-bait-lbl');
        const cnt = document.getElementById('special-bait-cnt');
        if (lbl) lbl.textContent = active ? '★ KRILL: ON' : '☆ KRILL: OFF';
        if (cnt) cnt.textContent = `x${game.specialBaitStock}`;
      }
    }
    function updateAreaUI() {
      const isFjord = activeAreaId === 'frost_fjord';
      const unlocked = isFjordUnlocked();
      const titleEl = document.querySelector('.game-title');
      if (titleEl) titleEl.textContent = isFjord ? "FROST FJORD '98" : "BASS BAIT '98";
      const travelBtn = document.getElementById('btn-travel');
      if (travelBtn) travelBtn.textContent = isFjord ? 'MAP: FJORD [V]' : 'MAP: LAKE [V]';
      const closeShopBtn = document.getElementById('btn-close-shop');
      if (closeShopBtn) closeShopBtn.textContent = isFjord ? 'BACK TO FJORD [S / ESC]' : 'BACK TO LAKE [S / ESC]';
      const closeLogBtn = document.getElementById('btn-close-log');
      if (closeLogBtn) closeLogBtn.textContent = isFjord ? 'BACK TO FJORD [E / ESC]' : 'BACK TO LAKE [E / ESC]';
      const areaLakeBtn = document.getElementById('btn-area-lake');
      const areaFjordBtn = document.getElementById('btn-area-fjord');
      if (areaLakeBtn && areaFjordBtn) {
        const log = game.fishLog || {};
        const lakeCnt = SPECIES_TABLE.filter((s) => s.area === 'home_lake' && log[s.id]).length;
        const fjordCnt = SPECIES_TABLE.filter((s) => s.area === 'frost_fjord' && log[s.id]).length;
        areaLakeBtn.textContent = `HOME LAKE (${lakeCnt}/15)`;
        areaFjordBtn.textContent = unlocked ? `FROST FJORD (${fjordCnt}/15)` : `LOCKED: FJORD (${lakeCnt}/15)`;
        areaLakeBtn.classList.toggle('active', !isFjord);
        areaFjordBtn.classList.toggle('active', isFjord && unlocked);
        areaFjordBtn.classList.toggle('locked', !unlocked);
      }
      updateSpecialBaitUI();
    }
    function advanceTimeAndWeather(hoursDelta = 4) {
      if (game.mode !== 'FREE') {
        showCallout('CONDITIONS LOCKED', 'EVENT WEATHER IS FIXED', 1100);
        return;
      }
      if (game.phase !== 'AIM') {
        showCallout('FINISH CAST FIRST', 'PASS TIME WHILE AIMING', 1100);
        return;
      }
      game.timeOfDayHours = (((game.timeOfDayHours + hoursDelta) % 24) + 24) % 24;
      if (Math.random() < 0.65 || (game.weatherId === 'CLEAR' && lastClearRepeat >= 1)) {
        game.weatherId = rollNextWeather(game.weatherId);
      }
      game.weatherTimer = 140 + Math.random() * 100;
      updateEnvUI();
      if (typeof applyEnvironmentImmediate === 'function') applyEnvironmentImmediate();
      if (typeof saveGame === 'function') saveGame();
      AudioEngine.reelClick();
      showCallout(`${getCurrentTimePeriod()} • ${getAreaWeatherLabel(game.weatherId)}`, `${formatGameClock(game.timeOfDayHours)} — CONDITIONS SHIFTED`, 1400);
    }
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

    function updateLineUI() {
      const ln = getCurrentLine();
      if (!elHudSpool || !ln) return;
      elHudSpool.textContent = game.mode !== 'FREE' ? `${ln.short} EVT` : `${ln.short} ${Math.floor(ln.stockM)}m`;
      elHudSpool.style.color = (game.mode === 'FREE' && ln.stockM < 25) ? '#ff6b57' : '#ffe059';
    }

    function cycleLineType() {
      if (game.phase !== 'AIM') {
        showCallout('LINE IN WATER', 'REEL IN [X] TO SWITCH LINE', 1100);
        AudioEngine.reelClick();
        return;
      }
      if (game.mode !== 'FREE') {
        showCallout('LINE LOCKED', 'ORGANIZER GEAR IN EVENTS', 1100);
        AudioEngine.reelClick();
        return;
      }
      const usable = LINE_TYPES.filter((l) => l.stockM >= 12 && isLineAvailableInArea(l, activeAreaId));
      if (usable.length <= 1) {
        showCallout('ONLY 1 LINE SPOOLED', 'BUY LINES IN SHOP [S]', 1100);
        AudioEngine.reelClick();
        return;
      }
      const curIdx = usable.findIndex((l) => l.id === game.equippedLine);
      const next = usable[(curIdx + 1) % usable.length];
      game.equippedLine = next.id;
      syncRuntimeToAreaState(activeAreaId);
      updateLineUI();
      if (typeof saveGame === 'function') saveGame();
      AudioEngine.reelClick();
      showCallout(`LINE: ${next.name}`, `MAX ${next.maxKg}kg • ${Math.floor(next.stockM)}m LEFT`, 1150);
    }

    function ensureUsableLine() {
      if (game.mode !== 'FREE') return true;
      const cur = getCurrentLine();
      if (cur && cur.stockM >= 12 && isLineAvailableInArea(cur, activeAreaId)) return true;
      const alt = LINE_TYPES.find((l) => l.stockM >= 12 && isLineAvailableInArea(l, activeAreaId));
      if (alt) {
        game.equippedLine = alt.id;
        syncRuntimeToAreaState(activeAreaId);
        updateLineUI();
        return true;
      }
      if (game.cash < getLinePrice(LINE_TYPES[0], activeAreaId)) {
        LINE_TYPES[0].stockM = 60;
        game.equippedLine = 0;
        syncRuntimeToAreaState(activeAreaId);
        updateLineUI();
        showCallout('EMERGENCY RESPOOL!', '60m OF 0.16mm MONO ADDED', 1800);
        return true;
      }
      return false;
    }

    function updateBaitBarUI() {
      const restricted = game.mode !== 'FREE' && game.eventState && Array.isArray(game.eventState.allowedBaits);
      BAIT_TYPES.forEach((b, i) => {
        const lbl = document.getElementById(`bait-lbl-${i}`);
        const cnt = document.getElementById(`bait-cnt-${i}`);
        const btn = document.querySelector(`.bait-btn[data-bait="${i}"]`);
        const allowed = !restricted || game.eventState.allowedBaits.includes(i);
        const tier = b.tier || 0;
        if (btn) {
          btn.disabled = !allowed;
          btn.classList.toggle('event-locked', !allowed);
        }
        if (b.stock > 0) {
          lbl.textContent = `${i + 1}. ${getBaitPaidName(b)}`;
          cnt.textContent = restricted ? 'LOAN' : `x${b.stock}`;
          cnt.classList.toggle('prem', tier === 0);
          cnt.classList.toggle('tier2', tier === 1);
          cnt.classList.toggle('tier3', tier >= 2);
          cnt.classList.remove('tier1');
        } else {
          lbl.textContent = `${i + 1}. ${getBaitFreeName(b)}`;
          cnt.textContent = allowed ? '∞' : 'LOCK';
          cnt.classList.remove('prem', 'tier2', 'tier3');
          cnt.classList.toggle('tier1', tier === 1 && allowed);
          cnt.classList.toggle('tier2', tier >= 2 && allowed);
        }
      });
    }

    function updateHookUI() {
      const hk = getCurrentHook();
      elHudHook.textContent = getHookDisplayName(hk, activeAreaId);
      elBtnHook.textContent = `HOOK: ${hk.code} [H]`;
    }

    function cycleHookSize() {
      if (game.phase !== 'AIM') {
        showCallout('LINE IN WATER', 'REEL IN [X] TO SWITCH HOOK', 1100);
        AudioEngine.reelClick();
        return;
      }
      if (game.mode !== 'FREE') {
        showCallout('HOOK LOCKED', 'ORGANIZER GEAR IN EVENTS', 1100);
        AudioEngine.reelClick();
        return;
      }
      const owned = HOOK_TYPES.filter((h) => h.owned && isHookAvailableInArea(h, activeAreaId));
      if (owned.length <= 1) {
        showCallout('SMALL HOOK ONLY', activeAreaId === 'frost_fjord' ? 'BUY M, L & XL HOOKS IN SHOP [S]' : 'BUY M & L HOOKS IN SHOP [S]', 1100);
        AudioEngine.reelClick();
        return;
      }
      const curIdx = owned.findIndex((h) => h.id === game.equippedHook);
      const next = owned[(curIdx + 1) % owned.length];
      game.equippedHook = next.id;
      syncRuntimeToAreaState(activeAreaId);
      updateHookUI();
      if (typeof saveGame === 'function') saveGame();
      AudioEngine.reelClick();
      showCallout(`HOOK: ${getHookDisplayName(next, activeAreaId)}`, next.desc, 1100);
    }

    function clampCastDistance(angle, dist) {
      const maxR = activeAreaId === 'frost_fjord' ? 84 : 80;
      while (dist > 3.5) {
        const tx = Math.sin(angle) * dist;
        const tz = -Math.cos(angle) * dist;
        if (Math.hypot(tx, tz + 12) <= maxR && getLakebedY(tx, tz) <= -0.7) break;
        dist -= 0.5;
      }
      return Math.max(3.5, dist);
    }

    function applyRodVisuals() {
      const rod = getCurrentRod();
      rodShaftMat.color.setHex(rod.color);
      rodShaft.scale.set(1, rod.lengthScale, 1);
      elHudRod.textContent = rod.short;
      elHudCash.textContent = `$${game.cash}`;
      updateIchtyumUI();
      updateHookUI();
      updateLineUI();
      updateBaitBarUI();
      updateSpecialBaitUI();
    }
