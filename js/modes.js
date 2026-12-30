    // =========================================================================
    // 6e. PHASE 3.4 & 3.5: TOURNAMENTS, TIME ATTACK, TITLE SCREEN & MODE SELECT
    // =========================================================================
    const EVENT_SETUPS = [
      {
        id: 'panfish_cup',
        area: 'home_lake',
        name: 'POND PANFISH CUP',
        organizer: 'SUNNY DOCK ANGLERS',
        rodId: 0,
        hookId: 0,
        lineId: 0,
        baits: [0, 1],
        timeH: 10.5,
        weatherId: 'CLEAR',
        pool: ['bluegill', 'crappie', 'perch', 'bass', 'pickerel', 'trout'],
        tourneySec: 240,
        ttSec: 65,
        tourneyTargets: [500, 950, 1450],
        ttTargets: [500, 1050, 1700],
        payouts: { NONE: 10, BRONZE: 30, SILVER: 60, GOLD: 95 },
        firstBonus: { BRONZE: 35, SILVER: 65, GOLD: 110 },
        ichAllCatch: 0,
        desc: 'Light bamboo finesse on a bright calm day.'
      },
      {
        id: 'timber_open',
        area: 'home_lake',
        name: 'TIMBER BASS OPEN',
        organizer: "BASSMASTERS '98",
        rodId: 1,
        hookId: 1,
        lineId: 1,
        baits: [1, 2],
        timeH: 6.5,
        weatherId: 'OVERCAST',
        pool: ['bass', 'pickerel', 'trout', 'walleye', 'gar', 'goldbass'],
        tourneySec: 240,
        ttSec: 70,
        tourneyTargets: [650, 1200, 1850],
        ttTargets: [700, 1400, 2250],
        payouts: { NONE: 15, BRONZE: 45, SILVER: 85, GOLD: 130 },
        firstBonus: { BRONZE: 50, SILVER: 95, GOLD: 165 },
        ichAllCatch: 0,
        desc: 'Cloudy dawn bite — topwater poppers & diving cranks.'
      },
      {
        id: 'swamp_classic',
        area: 'home_lake',
        name: 'SWAMP & ROCKS CLASSIC',
        organizer: 'BAYOU HEAVY TACKLE',
        rodId: 2,
        hookId: 1,
        lineId: 2,
        baits: [0, 3],
        timeH: 18.5,
        weatherId: 'RAIN',
        pool: ['carp', 'catfish', 'striper', 'walleye', 'ghostkoi', 'trout'],
        tourneySec: 270,
        ttSec: 75,
        tourneyTargets: [850, 1550, 2350],
        ttTargets: [1000, 1950, 3100],
        payouts: { NONE: 20, BRONZE: 65, SILVER: 120, GOLD: 185 },
        firstBonus: { BRONZE: 75, SILVER: 140, GOLD: 245 },
        ichAllCatch: 0,
        desc: 'Graphite tackle in dusk rain — big feeders & stripers.'
      },
      {
        id: 'abyss_invitational',
        area: 'home_lake',
        name: 'ABYSSAL TITANS INVITATIONAL',
        organizer: 'DEEP LAKE SYNDICATE',
        rodId: 4,
        hookId: 2,
        lineId: 4,
        baits: [3, 0],
        timeH: 19.5,
        weatherId: 'RAIN',
        pool: ['sturgeon', 'oldmoss', 'catfish', 'striper', 'ghostkoi', 'carp'],
        tourneySec: 270,
        ttSec: 80,
        tourneyTargets: [1300, 2300, 3500],
        ttTargets: [1500, 2900, 4500],
        payouts: { NONE: 25, BRONZE: 85, SILVER: 160, GOLD: 250 },
        firstBonus: { BRONZE: 110, SILVER: 200, GOLD: 350 },
        ichAllCatch: 1,
        desc: 'Carbon Surf & L hook — catch ALL 4 targets for +1 ICH!'
      },
      {
        id: 'fjord_ice_classic',
        area: 'frost_fjord',
        name: 'ICE SHELF CLASSIC',
        organizer: 'NORTHERN FJORD GUILD',
        rodId: 3,
        hookId: 1,
        lineId: 2,
        baits: [1, 2],
        timeH: 11.0,
        weatherId: 'CLEAR',
        pool: ['char', 'redfish', 'pollock', 'haddock', 'lumpfish', 'cod'],
        tourneySec: 255,
        ttSec: 75,
        tourneyTargets: [950, 1750, 2650],
        ttTargets: [1100, 2150, 3400],
        payouts: { NONE: 25, BRONZE: 85, SILVER: 165, GOLD: 260 },
        firstBonus: { BRONZE: 110, SILVER: 210, GOLD: 360 },
        ichAllCatch: 0,
        desc: 'Crisp Arctic daylight — Arctic char, redfish & pollock.'
      },
      {
        id: 'fjord_reef_brawl',
        area: 'frost_fjord',
        name: 'BASALT REEF BRAWL',
        organizer: 'IRON WHALERS UNION',
        rodId: 6,
        hookId: 2,
        lineId: 7,
        baits: [2, 3],
        timeH: 22.0,
        weatherId: 'RAIN',
        pool: ['cod', 'halibut', 'wolffish', 'werewolffish', 'pollock', 'redfish'],
        tourneySec: 270,
        ttSec: 80,
        tourneyTargets: [1600, 2900, 4400],
        ttTargets: [1900, 3600, 5600],
        payouts: { NONE: 40, BRONZE: 140, SILVER: 260, GOLD: 420 },
        firstBonus: { BRONZE: 180, SILVER: 340, GOLD: 600 },
        ichAllCatch: 0,
        desc: 'Snowy aurora night — Fjord Steel against heavy reef bruisers.'
      },
      {
        id: 'fjord_leviathan_open',
        area: 'frost_fjord',
        name: 'LEVIATHAN TRENCH OPEN',
        organizer: 'ABYSSAL ARCTIC FLEET',
        rodId: 8,
        hookId: 3,
        lineId: 9,
        baits: [3, 2],
        timeH: 23.0,
        weatherId: 'STORM',
        pool: ['gshark', 'redwoodshark', 'werewolffish', 'halibut', 'cod', 'wolffish'],
        tourneySec: 300,
        ttSec: 90,
        tourneyTargets: [2800, 5200, 8000],
        ttTargets: [3200, 6200, 9800],
        payouts: { NONE: 60, BRONZE: 240, SILVER: 460, GOLD: 750 },
        firstBonus: { BRONZE: 320, SILVER: 620, GOLD: 1100 },
        ichAllCatch: 1,
        desc: 'Leviathan Winch in a blizzard — catch ALL 4 targets for +1 ICH!'
      }
    ];

    const TT_COMBO_WINDOW = 24;
    let campaignSnapshot = null;
    let activeModeSelect = 'TOURNEY';
    let lastEventTickSec = -1;

    function getSpeciesNameShort(id) {
      const sp = SPECIES_TABLE.find((s) => s.id === id);
      if (!sp) return id.toUpperCase();
      return sp.name
        .replace('LARGEMOUTH ', 'L.M. ')
        .replace('SMALLMOUTH ', 'S.M. ')
        .replace('RAINBOW ', 'R. ')
        .replace('CHANNEL ', 'CH. ')
        .replace('COPPER ', '')
        .replace('YELLOW ', 'Y. ')
        .replace('BLACK ', 'BK. ')
        .replace('LONGNOSE ', 'L.N. ')
        .replace('MIRROR ', 'M. ')
        .replace('TROPHY ', '')
        .replace('LAKE ', '');
    }

    function formatEventClock(sec) {
      const s = Math.max(0, Math.ceil(sec));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${m}:${String(r).padStart(2, '0')}`;
    }

    function getEventMedal(score, targets) {
      if (score >= targets[2]) return 'GOLD';
      if (score >= targets[1]) return 'SILVER';
      if (score >= targets[0]) return 'BRONZE';
      return 'NONE';
    }

    function pickEventTargets(pool) {
      const arr = [...pool];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return { prizeId: arr[0], bonusIds: arr.slice(1, 4) };
    }

    function captureCampaignSnapshot() {
      if (typeof syncRuntimeToAreaState === 'function') syncRuntimeToAreaState(activeAreaId);
      return {
        currentArea: game.currentArea || activeAreaId || 'home_lake',
        equippedRod: game.equippedRod,
        equippedHook: game.equippedHook,
        equippedLine: game.equippedLine,
        selectedBait: game.selectedBait,
        specialBaitEquipped: Boolean(game.specialBaitEquipped),
        streak: game.streak,
        timeOfDayHours: game.timeOfDayHours,
        weatherId: game.weatherId,
        rodsOwned: ROD_TYPES.map((r) => !!r.owned),
        areaUpgrades: JSON.parse(JSON.stringify(game.areaUpgrades || {}))
      };
    }

    function restoreCampaignSnapshot() {
      if (!campaignSnapshot) return;
      const snap = campaignSnapshot;
      campaignSnapshot = null;
      game.equippedRod = snap.equippedRod;
      game.streak = snap.streak;
      game.timeOfDayHours = snap.timeOfDayHours;
      game.weatherId = snap.weatherId;
      ROD_TYPES.forEach((r, i) => { r.owned = snap.rodsOwned[i]; });
      if (snap.areaUpgrades && typeof snap.areaUpgrades === 'object') {
        game.areaUpgrades = JSON.parse(JSON.stringify(snap.areaUpgrades));
      }
      const restoreArea = snap.currentArea || 'home_lake';
      if (typeof switchArea === 'function' && activeAreaId !== restoreArea) {
        switchArea(restoreArea, { force: true, silent: true, save: false, skipReset: true, skipSavePrevArea: true });
      }
      if (typeof syncAreaStateToRuntime === 'function') syncAreaStateToRuntime(restoreArea);
      game.specialBaitEquipped = Boolean(snap.specialBaitEquipped && (game.specialBaitStock || 0) > 0);
    }

    function updateEventHUD() {
      const hud = document.getElementById('event-hud');
      if (!hud) return;
      if (game.mode === 'FREE' || !game.eventState) {
        hud.classList.remove('active', 'tt-mode');
        return;
      }
      const ev = game.eventState;
      const isTT = game.mode === 'TIME_ATTACK';
      hud.classList.add('active');
      hud.classList.toggle('tt-mode', isTT);
      document.getElementById('ev-hud-mode').textContent = isTT ? 'COMBO RUSH TT' : 'TOURNAMENT';
      document.getElementById('ev-hud-name').textContent = ev.setup.name;

      const tEl = document.getElementById('ev-hud-timer');
      tEl.textContent = ev.overtime ? 'OT!' : formatEventClock(ev.timeLeft);
      tEl.classList.toggle('urgent', ev.overtime || ev.timeLeft <= 15);

      const medal = getEventMedal(ev.score, ev.targets);
      const nextTarget = medal === 'NONE' ? ev.targets[0] : (medal === 'BRONZE' ? ev.targets[1] : ev.targets[2]);
      const nextLbl = medal === 'NONE' ? 'BRZ' : (medal === 'BRONZE' ? 'SLV' : 'GLD');
      document.getElementById('ev-hud-score').textContent = `${ev.score} PTS (${nextLbl} ${nextTarget})`;

      const subEl = document.getElementById('ev-hud-sub');
      const comboWrap = document.getElementById('ev-hud-combo-wrap');
      const comboFill = document.getElementById('ev-hud-combo-fill');
      if (isTT) {
        if (subEl) subEl.textContent = `COMBO x${ev.combo.toFixed(1)}`;
        if (comboWrap) comboWrap.style.display = 'block';
        if (comboFill) comboFill.style.width = `${Math.max(0, Math.min(100, (ev.comboTimer / TT_COMBO_WINDOW) * 100))}%`;
      } else {
        const lwCount = Object.keys(ev.speciesBest || {}).length;
        if (subEl) subEl.textContent = `LIVEWELL: ${lwCount} SPECIES (BEST/SP)`;
        if (comboWrap) comboWrap.style.display = 'none';
      }

      const prizeEl = document.getElementById('ev-hud-prize');
      prizeEl.textContent = `${ev.prizeCaught && !isTT ? '✓ ' : '★ '}PRIZE: ${getSpeciesNameShort(ev.prizeId)}${isTT ? ' (+24s)' : ''}`;
      prizeEl.classList.toggle('caught', ev.prizeCaught && !isTT);

      const bonusWrap = document.getElementById('ev-hud-bonuses');
      bonusWrap.innerHTML = ev.bonusIds.map((id) => {
        const got = !!ev.bonusCaught[id];
        return `<span class="ev-bonus-chip${got ? ' caught' : ''}">${got ? '✓ ' : ''}${getSpeciesNameShort(id)}</span>`;
      }).join('');
    }

    function getEventMissingGear(setup) {
      if (!setup) return ['INVALID SETUP'];
      if (game.mode === 'FREE' && typeof syncRuntimeToAreaState === 'function') {
        syncRuntimeToAreaState(activeAreaId);
      }
      const missing = [];
      if (setup.area && setup.area !== 'home_lake' && typeof getAreaUnlockStatus === 'function') {
        const st = getAreaUnlockStatus(setup.area);
        if (!st.unlocked) {
          missing.push(setup.area === 'frost_fjord' ? `UNLOCK FJORD (${st.cur}/${st.req})` : st.reason);
        }
      }
      const areaState = (typeof getAreaUpgrades === 'function') ? getAreaUpgrades(setup.area || 'home_lake') : null;
      const rod = ROD_TYPES[setup.rodId];
      const hk = HOOK_TYPES[setup.hookId];
      const ln = LINE_TYPES[setup.lineId];
      const hookOwnedInArea = areaState ? (setup.hookId === 0 || Boolean(areaState.hooksOwned && areaState.hooksOwned[setup.hookId])) : Boolean(hk && hk.owned);
      const lineStockInArea = areaState ? (Number(areaState.lineStock && areaState.lineStock[setup.lineId]) || 0) : (ln ? ln.stockM : 0);
      if (!rod || !rod.owned) missing.push(`${rod ? rod.short : 'ROD'} ROD`);
      if (!hk || !hookOwnedInArea) missing.push(`${hk ? hk.code : 'HOOK'} HOOK (${setup.area === 'frost_fjord' ? 'FJORD' : 'LAKE'})`);
      if (!ln || lineStockInArea < 12) missing.push(`${ln ? ln.short : 'LINE'} LINE (${setup.area === 'frost_fjord' ? 'FJORD' : 'LAKE'})`);
      return missing;
    }

    function isEventUnlocked(setup) {
      return getEventMissingGear(setup).length === 0;
    }

    function startEvent(mode, setupId) {
      const setup = EVENT_SETUPS.find((s) => s.id === setupId);
      if (!setup) return;
      if (mode !== 'TOURNEY' && mode !== 'TIME_ATTACK') return;
      if (game.mode === 'FREE' && !isEventUnlocked(setup)) {
        showCallout('GEAR LOCKED', `NEED: ${getEventMissingGear(setup).join(' • ')}`, 1800);
        AudioEngine.reelClick();
        return;
      }

      closeTitleScreen();
      closeModeSelect();
      const summaryEl = document.getElementById('event-summary-modal');
      if (summaryEl) summaryEl.classList.remove('show');
      game.eventSummaryOpen = false;
      if (game.shopOpen) toggleShop(false);
      if (game.encycOpen) toggleEncyclopedia(false);
      if (game.boardOpen) toggleChallengeBoard(false);
      if (game.travelOpen && typeof toggleTravelModal === 'function') toggleTravelModal(false);

      if (game.mode === 'FREE') {
        saveGame();
        campaignSnapshot = captureCampaignSnapshot();
      }

      if (setup.area && typeof switchArea === 'function' && activeAreaId !== setup.area) {
        switchArea(setup.area, { force: true, silent: true, save: false, skipReset: true, skipSavePrevArea: true });
      }

      const { prizeId, bonusIds } = pickEventTargets(setup.pool);
      const startSec = mode === 'TIME_ATTACK' ? setup.ttSec : setup.tourneySec;
      const targets = mode === 'TIME_ATTACK' ? setup.ttTargets : setup.tourneyTargets;

      game.mode = mode;
      game.specialBaitEquipped = false;
      game.eventState = {
        setup,
        prizeId,
        bonusIds,
        prizeCaught: false,
        bonusCaught: {},
        sweepAwarded: false,
        allTargetsCaught: false,
        prizeCount: 0,
        speciesBest: {},
        combo: 1.0,
        comboTimer: 0,
        score: 0,
        catches: 0,
        biggestKg: 0,
        timeLeft: startSec,
        overtime: false,
        targets,
        allowedBaits: [...setup.baits]
      };
      lastEventTickSec = -1;

      // Apply organizer-loaned gear (strictly isolated — saveGame() is locked while game.mode !== 'FREE')
      ROD_TYPES[setup.rodId].owned = true;
      game.equippedRod = setup.rodId;
      HOOK_TYPES[setup.hookId].owned = true;
      game.equippedHook = setup.hookId;
      LINE_TYPES[setup.lineId].stockM = 999;
      game.equippedLine = setup.lineId;
      BAIT_TYPES.forEach((b, i) => {
        b.tier = 0;
        b.stock = setup.baits.includes(i) ? 99 : 0;
      });
      game.selectedBait = setup.baits[0];
      game.timeOfDayHours = setup.timeH;
      game.weatherId = setup.weatherId;

      updateEnvUI();
      if (typeof applyEnvironmentImmediate === 'function') applyEnvironmentImmediate();
      if (typeof updateAreaUI === 'function') updateAreaUI();
      if (typeof updateSpecialBaitUI === 'function') updateSpecialBaitUI();
      applyRodVisuals();
      syncSelectedBaitUI();
      resetToAim();
      updateEventHUD();
      AudioEngine.eventStart();
      showCallout(
        mode === 'TIME_ATTACK' ? 'COMBO RUSH TT!' : 'LIVEWELL TOURNEY!',
        `${setup.name} — PRIZE: ${getSpeciesNameShort(prizeId)}`,
        1900
      );
    }

    function updateEventTimer(dt) {
      if (game.mode === 'FREE' || !game.eventState || game.eventSummaryOpen) return;
      if (game.phase === 'CATCH' || game.titleOpen || game.modeSelectOpen || game.boardOpen || game.trophyOpen) return;
      const ev = game.eventState;
      if (game.mode === 'TIME_ATTACK' && ev.comboTimer > 0) {
        ev.comboTimer = Math.max(0, ev.comboTimer - dt);
        if (ev.comboTimer <= 0) ev.combo = 1.0;
      }
      if (ev.overtime) {
        updateEventHUD();
        return;
      }
      ev.timeLeft = Math.max(0, ev.timeLeft - dt);
      const ceilSec = Math.ceil(ev.timeLeft);
      if (ceilSec <= 10 && ceilSec > 0 && ceilSec !== lastEventTickSec) {
        lastEventTickSec = ceilSec;
        AudioEngine.timerTick();
      }
      updateEventHUD();
      if (ev.timeLeft <= 0) {
        if (game.phase === 'FIGHT') {
          ev.overtime = true;
          showCallout('OVERTIME!!', 'LAND THIS FINAL FISH!', 1700);
          updateEventHUD();
        } else {
          finishEvent(false);
        }
      }
    }

    function rollNextTtPrize(setup, currentPrizeId, bonusIds) {
      const options = setup.pool.filter((id) => id !== currentPrizeId && !bonusIds.includes(id));
      const fallback = setup.pool.filter((id) => id !== currentPrizeId);
      const src = options.length > 0 ? options : fallback;
      return src[Math.floor(Math.random() * src.length)] || currentPrizeId;
    }

    function handleEventCatch(sp, weightKg, lengthCm, isMonster, isAncient) {
      const ev = game.eventState;
      if (!ev) return;

      const isTT = game.mode === 'TIME_ATTACK';
      const basePts = Math.max(60, Math.round(110 + Math.pow(Math.max(0.1, weightKg), 0.72) * 85));
      const tierMult = isAncient ? 2.5 : (isMonster ? 1.5 : 1.0);
      const isPrize = sp.id === ev.prizeId;
      const isBonus = ev.bonusIds.includes(sp.id);
      let fishPts = Math.round(basePts * tierMult);
      let deltaPts = 0;
      let timeBonus = 0;
      const notes = [];

      if (isTT) {
        // High-speed arcade combo rush: every catch scores, multiplied by combo + rolling Prize Fish!
        ev.combo = ev.catches === 0 ? 1.0 : Math.min(2.5, Math.round((ev.combo + 0.25) * 100) / 100);
        ev.comboTimer = TT_COMBO_WINDOW;
        if (isPrize) {
          fishPts = Math.round(fishPts * 2.2) + 200;
          ev.prizeCaught = true;
          ev.prizeCount += 1;
          timeBonus += 24;
          const nextPrize = rollNextTtPrize(ev.setup, ev.prizeId, ev.bonusIds);
          ev.prizeId = nextPrize;
          notes.push(`★ PRIZE! NEXT: ${getSpeciesNameShort(nextPrize)}`);
        } else if (isBonus) {
          const firstBonus = !ev.bonusCaught[sp.id];
          ev.bonusCaught[sp.id] = true;
          fishPts = Math.round(fishPts * 1.45) + (firstBonus ? 100 : 40);
          timeBonus += firstBonus ? 14 : 8;
          notes.push(firstBonus ? 'BONUS FISH!' : 'BONUS REPEAT');
          if (!ev.sweepAwarded && ev.bonusIds.every((id) => ev.bonusCaught[id])) {
            ev.sweepAwarded = true;
            fishPts += 300;
            timeBonus += 14;
            notes.push('BONUS SWEEP +300!');
          }
        } else {
          timeBonus += Math.min(16, Math.max(8, Math.round(8 + weightKg * 0.35)));
        }
        deltaPts = Math.round(fishPts * ev.combo);
        ev.score += deltaPts;
        if (ev.combo > 1.0) notes.push(`COMBO x${ev.combo.toFixed(1)}!`);
        if (!ev.overtime) {
          ev.timeLeft += timeBonus;
          AudioEngine.bonusTime();
          notes.push(`+${timeBonus}s`);
        } else if (isAncient) {
          AudioEngine.abyssalFanfare();
        } else {
          AudioEngine.catchFanfare();
        }
      } else {
        // Tournament livewell: best score per species, re-catching adds ONLY the positive difference!
        if (isPrize) {
          fishPts = Math.round(fishPts * 2.5) + 250;
          ev.prizeCaught = true;
          ev.prizeCount += 1;
          notes.push('★ PRIZE FISH!');
        } else if (isBonus) {
          const firstBonus = !ev.bonusCaught[sp.id];
          ev.bonusCaught[sp.id] = true;
          fishPts = Math.round(fishPts * 1.5) + 120;
          notes.push(firstBonus ? 'BONUS FISH!' : 'BONUS FISH');
        }

        const prevBest = ev.speciesBest[sp.id] ? ev.speciesBest[sp.id].score : 0;
        if (fishPts > prevBest) {
          deltaPts = fishPts - prevBest;
          ev.speciesBest[sp.id] = { score: fishPts, weightKg };
          ev.score += deltaPts;
          if (prevBest > 0) notes.push(`UPGRADED PB! +${deltaPts} (BEST ${fishPts})`);
        } else {
          deltaPts = 0;
          notes.push(`NO UPGRADE (BEST ${prevBest} PTS)`);
        }

        if (!ev.sweepAwarded && ev.bonusIds.every((id) => ev.bonusCaught[id])) {
          ev.sweepAwarded = true;
          ev.score += 300;
          deltaPts += 300;
          notes.push('BONUS SWEEP +300!');
        }

        if (isAncient) AudioEngine.abyssalFanfare();
        else AudioEngine.catchFanfare();
      }

      ev.allTargetsCaught = ev.prizeCaught && ev.bonusIds.every((id) => ev.bonusCaught[id]);
      ev.catches += 1;
      if (weightKg > ev.biggestKg) ev.biggestKg = weightKg;

      updateEventHUD();

      const elBanner = document.querySelector('#catch-card .catch-banner');
      const elSpecies = document.getElementById('catch-species');
      const elNote = document.getElementById('catch-bonus-note');
      elBanner.textContent = isAncient ? 'Abyssal Monster!!' : (isPrize ? 'PRIZE FISH!!' : (isBonus ? 'BONUS FISH!!' : (deltaPts === 0 ? 'SMALLER CATCH' : 'EVENT CATCH!')));
      elSpecies.textContent = (isAncient ? 'Abyssal ' : isMonster ? 'MONSTER ' : '') + sp.name;
      elBanner.classList.toggle('abyssal-gothic', isAncient);
      elSpecies.classList.toggle('abyssal-gothic', isAncient);
      elCatchCard.classList.toggle('abyssal-card', isAncient);

      document.getElementById('catch-weight').textContent = formatWeightKg(weightKg);
      document.getElementById('catch-length').textContent = `${lengthCm.toFixed(1)} cm`;
      document.getElementById('catch-zone').textContent = game.currentZone;
      document.getElementById('catch-tackle').textContent = `${getActiveBaitLabel(getCurrentBait()).split(' ')[0]} / ${getCurrentHook().code}`;
      document.getElementById('catch-streak').textContent = isTT ? `x${ev.combo.toFixed(1)} COMBO` : `${Object.keys(ev.speciesBest).length} IN WELL`;
      document.getElementById('catch-points').textContent = `+${deltaPts} PTS`;
      if (elNote) {
        if (notes.length > 0) {
          elNote.textContent = notes.join(' • ');
          elNote.style.display = 'block';
          elNote.className = 'catch-bonus-note' + (isPrize || isAncient ? ' ich' : '');
        } else {
          elNote.style.display = 'none';
        }
      }
      elCatchCard.classList.add('show');
    }

    function finishEvent(abandoned = false) {
      const mode = game.mode;
      const ev = game.eventState;
      if (mode === 'FREE' || !ev) return;

      const medal = getEventMedal(ev.score, ev.targets);
      const noPayout = abandoned && medal === 'NONE';
      const cashGain = noPayout ? 0 : (ev.setup.payouts[medal] || 0);
      const allCaught = Boolean(ev.allTargetsCaught || (ev.prizeCaught && ev.bonusIds.every((id) => ev.bonusCaught[id])));
      // Strict Ichtyum rule: NEVER on beginner tourneys; ONLY on harsh endgame setup when ALL 4 targets are caught!
      const ichGain = (!noPayout && allCaught && (ev.setup.ichAllCatch || 0) > 0) ? ev.setup.ichAllCatch : 0;

      // Cumulative first-time medal bonuses per mode & setup
      let firstBonusGain = 0;
      const newMedalsEarned = [];
      if (!noPayout && medal !== 'NONE' && ev.setup.firstBonus) {
        const order = ['BRONZE', 'SILVER', 'GOLD'];
        const maxIdx = order.indexOf(medal);
        const existingStats = game.stats || makeDefaultStats();
        const medalMap = mode === 'TOURNEY' ? (existingStats.tourneyMedals || {}) : (existingStats.ttMedals || {});
        const prevClaimed = medalMap[ev.setup.id] || {};
        for (let i = 0; i <= maxIdx; i++) {
          const mTier = order[i];
          if (!prevClaimed[mTier]) {
            firstBonusGain += ev.setup.firstBonus[mTier] || 0;
            newMedalsEarned.push(mTier);
          }
        }
      }
      const totalCashGain = cashGain + firstBonusGain;

      // Restore player's untouched Free Fish campaign state
      restoreCampaignSnapshot();
      game.mode = 'FREE';
      game.eventState = null;
      updateEventHUD();

      // Apply earned event rewards & stats to campaign
      if (!abandoned || ev.catches > 0) {
        game.cash += totalCashGain;
        game.ichtyum = (game.ichtyum || 0) + ichGain;
        if (!game.stats) game.stats = makeDefaultStats();
        const s = game.stats;
        if (mode === 'TOURNEY') {
          s.tourneysPlayed = (s.tourneysPlayed || 0) + 1;
          if (!s.tourneyBest) s.tourneyBest = {};
          s.tourneyBest[ev.setup.id] = Math.max(s.tourneyBest[ev.setup.id] || 0, ev.score);
          if (!s.tourneysGold) s.tourneysGold = {};
          if (medal === 'GOLD') s.tourneysGold[ev.setup.id] = true;
          if (newMedalsEarned.length > 0) {
            if (!s.tourneyMedals) s.tourneyMedals = {};
            if (!s.tourneyMedals[ev.setup.id]) s.tourneyMedals[ev.setup.id] = {};
            newMedalsEarned.forEach((mTier) => { s.tourneyMedals[ev.setup.id][mTier] = true; });
          }
        } else {
          s.ttPlayed = (s.ttPlayed || 0) + 1;
          if (!s.ttBest) s.ttBest = {};
          s.ttBest[ev.setup.id] = Math.max(s.ttBest[ev.setup.id] || 0, ev.score);
          if (!s.ttGold) s.ttGold = {};
          if (medal === 'GOLD') s.ttGold[ev.setup.id] = true;
          if (newMedalsEarned.length > 0) {
            if (!s.ttMedals) s.ttMedals = {};
            if (!s.ttMedals[ev.setup.id]) s.ttMedals[ev.setup.id] = {};
            newMedalsEarned.forEach((mTier) => { s.ttMedals[ev.setup.id][mTier] = true; });
          }
        }
        s.eventPrizeCatches = (s.eventPrizeCatches || 0) + (ev.prizeCount || 0);
        if (ev.sweepAwarded) s.eventBonusSweeps = (s.eventBonusSweeps || 0) + 1;
        saveGame();
      }

      updateEnvUI();
      if (typeof applyEnvironmentImmediate === 'function') applyEnvironmentImmediate();
      if (typeof updateAreaUI === 'function') updateAreaUI();
      if (typeof updateSpecialBaitUI === 'function') updateSpecialBaitUI();
      applyRodVisuals();
      syncSelectedBaitUI();
      updateIchtyumUI();
      if (typeof updateChallengeBadge === 'function') updateChallengeBadge();
      resetToAim();

      // Populate Event Summary modal
      const modal = document.getElementById('event-summary-modal');
      if (modal) {
        document.getElementById('ev-sum-title').textContent = `${ev.setup.name} — ${mode === 'TIME_ATTACK' ? 'TIME ATTACK' : 'TOURNEY'}`;
        const medalEl = document.getElementById('ev-sum-medal');
        medalEl.textContent = medal === 'NONE' ? (abandoned ? 'EXITED EARLY' : 'NO MEDAL') : `${medal} MEDAL!!`;
        medalEl.className = `ev-sum-medal medal-${medal.toLowerCase()}`;
        document.getElementById('ev-sum-score').textContent = `${ev.score} PTS`;
        document.getElementById('ev-sum-catches').textContent = `${ev.catches} (${formatWeightKg(ev.biggestKg)} BEST)`;
        document.getElementById('ev-sum-targets').textContent = `${ev.prizeCaught ? 'PRIZE ✓' : 'PRIZE ✗'} • ${Object.keys(ev.bonusCaught).length}/3 BONUS`;
        const bonusTxt = firstBonusGain > 0 ? ` (+$${firstBonusGain} 1ST!)` : '';
        document.getElementById('ev-sum-reward').textContent = ichGain > 0
          ? `+$${cashGain}${bonusTxt}  +${ichGain} ICH`
          : `+$${cashGain}${bonusTxt}`;
        const retryBtn = document.getElementById('btn-ev-retry');
        if (retryBtn) {
          retryBtn.onclick = () => startEvent(mode, ev.setup.id);
        }
        game.eventSummaryOpen = true;
        modal.classList.add('show');
      }
      AudioEngine.eventFinish(medal !== 'NONE');
    }

    function openTitleScreen() {
      if (game.mode !== 'FREE') {
        finishEvent(true);
        return;
      }
      if (game.shopOpen) toggleShop(false);
      if (game.encycOpen) toggleEncyclopedia(false);
      if (game.boardOpen) toggleChallengeBoard(false);
      if (game.travelOpen && typeof toggleTravelModal === 'function') toggleTravelModal(false);
      closeModeSelect();
      const summaryEl = document.getElementById('event-summary-modal');
      if (summaryEl) summaryEl.classList.remove('show');
      game.eventSummaryOpen = false;

      const tModal = document.getElementById('title-modal');
      if (!tModal) return;
      document.getElementById('title-cash').textContent = `$${game.cash}`;
      updateIchtyumUI();
      if (typeof updateAreaUI === 'function') updateAreaUI();
      const speciesCount = (game.fishLog && typeof game.fishLog === 'object') ? Object.keys(game.fishLog).length : 0;
      document.getElementById('title-dex').textContent = `${speciesCount} / ${SPECIES_TABLE.length} SPECIES`;
      document.getElementById('title-streak').textContent = `BEST x${Math.max(game.streak, (game.stats && game.stats.bestStreak) || 0)}`;
      if (typeof updateChallengeBadge === 'function') updateChallengeBadge();

      game.titleOpen = true;
      tModal.classList.add('show');
    }

    function closeTitleScreen() {
      const tModal = document.getElementById('title-modal');
      if (tModal) tModal.classList.remove('show');
      game.titleOpen = false;
    }

    function openModeSelect(mode = 'TOURNEY') {
      activeModeSelect = mode;
      const modal = document.getElementById('mode-select-modal');
      const listEl = document.getElementById('mode-select-list');
      const titleEl = document.getElementById('mode-select-title');
      if (!modal || !listEl) return;

      titleEl.textContent = mode === 'TIME_ATTACK' ? 'TIME ATTACK SETUPS' : 'TOURNAMENT SETUPS';
      listEl.innerHTML = '';

      EVENT_SETUPS.forEach((s) => {
        const isTT = mode === 'TIME_ATTACK';
        const targets = isTT ? s.ttTargets : s.tourneyTargets;
        const sec = isTT ? s.ttSec : s.tourneySec;
        const bestMap = isTT ? ((game.stats && game.stats.ttBest) || {}) : ((game.stats && game.stats.tourneyBest) || {});
        const medalsMap = isTT ? ((game.stats && game.stats.ttMedals) || {}) : ((game.stats && game.stats.tourneyMedals) || {});
        const claimedM = medalsMap[s.id] || {};
        const best = bestMap[s.id] || 0;
        const medal = getEventMedal(best, targets);
        const rodName = ROD_TYPES[s.rodId].short;
        const hkName = HOOK_TYPES[s.hookId].code;
        const lnName = LINE_TYPES[s.lineId].short;
        const baitNames = s.baits.map((id) => (typeof getBaitTierName === 'function' ? getBaitTierName(BAIT_TYPES[id], 1, s.area) : BAIT_TYPES[id].premName)).join(' / ');
        const missing = getEventMissingGear(s);
        const locked = missing.length > 0;
        const areaDef = (typeof AREA_DEFS !== 'undefined' && AREA_DEFS[s.area]) ? AREA_DEFS[s.area] : null;
        const areaTag = areaDef ? areaDef.name : 'HOME LAKE';
        const wLbl = (areaDef && areaDef.weatherLabels && areaDef.weatherLabels[s.weatherId]) || s.weatherId;

        const medalShort = { BRONZE: 'BRZ', SILVER: 'SLV', GOLD: 'GLD' };
        const unclaimedBonuses = ['BRONZE', 'SILVER', 'GOLD']
          .filter((mTier) => !claimedM[mTier] && s.firstBonus && s.firstBonus[mTier] > 0)
          .map((mTier) => `${medalShort[mTier]} +$${s.firstBonus[mTier]}`);
        const bonusLine = unclaimedBonuses.length > 0
          ? `1ST BONUS: ${unclaimedBonuses.join(' / ')}`
          : 'ALL 1ST MEDAL BONUSES CLAIMED';

        const card = document.createElement('div');
        card.className = 'rod-card' + (locked ? ' locked-event' : (medal === 'GOLD' ? ' equipped' : ''));
        const ichNote = s.ichAllCatch > 0 ? ` &bull; <span style="color:#d98aff;">+${s.ichAllCatch} ICH (ALL 4)</span>` : '';
        const lockHtml = locked
          ? `<div class="rod-info-stats" style="color:#ff7b6b;">LOCKED &mdash; NEED: ${missing.join(' &bull; ')}</div>`
          : '';
        card.innerHTML = `
          <div>
            <div class="rod-info-name">${s.name} ${medal !== 'NONE' ? `<span class="medal-pill medal-${medal.toLowerCase()}">${medal}</span>` : ''}</div>
            <div class="rod-info-stats">${areaTag} &bull; ${s.organizer} &bull; ${formatEventClock(sec)} &bull; ${wLbl}</div>
            <div class="rod-info-stats" style="color:#63f5ff;">REQ GEAR: ${rodName} &bull; ${hkName} HOOK &bull; ${lnName} (BAITS LOANED: ${baitNames})</div>
            <div class="rod-info-stats" style="color:#ffe059;">BRZ ${targets[0]} / SLV ${targets[1]} / GLD ${targets[2]} &bull; BEST: ${best}</div>
            <div class="rod-info-stats" style="color:#5eff82;">PAY: $${s.payouts.BRONZE} / $${s.payouts.SILVER} / $${s.payouts.GOLD}${ichNote}</div>
            <div class="rod-info-stats" style="color:${unclaimedBonuses.length > 0 ? '#ffd233' : '#8da3c7'};">${bonusLine}</div>
            ${lockHtml}
          </div>
          <button class="rod-buy-btn" data-start-setup="${s.id}" ${locked ? 'disabled' : ''}>${locked ? 'LOCKED' : 'PLAY'}</button>
        `;
        listEl.appendChild(card);
      });

      listEl.querySelectorAll('button[data-start-setup]:not(:disabled)').forEach((btn) => {
        btn.addEventListener('click', () => startEvent(activeModeSelect, btn.dataset.startSetup));
      });

      if (game.titleOpen) closeTitleScreen();
      game.modeSelectOpen = true;
      modal.classList.add('show');
      AudioEngine.reelClick();
    }

    function closeModeSelect() {
      const modal = document.getElementById('mode-select-modal');
      if (modal) modal.classList.remove('show');
      game.modeSelectOpen = false;
    }
