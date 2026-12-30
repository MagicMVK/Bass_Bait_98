    // =========================================================================
    // 6b. LOCALSTORAGE SAVE SYSTEM & FISH LOG (DEFENSIVE, TRY/CATCH WRAPPED)
    // =========================================================================
    const SAVE_KEY = 'bass_bait_98_save_v1';
    const SAVE_VERSION = 8;
    let saveReady = false;

    // Snapshot initial defaults right after tackle.js and state.js load
    const DEFAULT_CASH = game.cash;
    const DEFAULT_ROD_OWNED = ROD_TYPES.map((r) => !!r.owned);
    const DEFAULT_HOOK_OWNED = HOOK_TYPES.map((h) => !!h.owned);
    const DEFAULT_GEAR_OWNED = GEAR.map((g) => !!g.owned);
    const DEFAULT_BAIT_STOCK = BAIT_TYPES.map((b) => b.stock);
    const DEFAULT_BAIT_TIER = BAIT_TYPES.map((b) => b.tier || 0);
    const DEFAULT_LINE_STOCK = (typeof LINE_TYPES !== 'undefined' && Array.isArray(LINE_TYPES)) ? LINE_TYPES.map((l) => l.stockM) : [];
    const DEFAULT_OWNED_SKINS = ['bob_classic', 'hook_classic', 'lure_classic'];
    const DEFAULT_EQUIPPED_SKINS = { bobber: 'bob_classic', hook: 'hook_classic', lure: 'lure_classic' };

    function makeDefaultStats() {
      return {
        bestStreak: 0,
        totalMonsters: 0,
        totalAncients: 0,
        heaviestKg: 0,
        wrBroken: 0,
        baitsUsed: {},
        topwaterCatches: 0,
        nightCatches: 0,
        rainStormCatches: 0,
        boilCatches: 0,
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
      };
    }

    function syncSelectedBaitUI() {
      lureMeshes.forEach((m, i) => { m.visible = (i === game.selectedBait); });
      document.querySelectorAll('.bait-btn').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.bait) === game.selectedBait);
      });
    }

    function recordCatchInLog(species, weightKg, lengthCm, isMonster, zone, isAncient = false) {
      if (!game.fishLog || typeof game.fishLog !== 'object' || Array.isArray(game.fishLog)) {
        game.fishLog = {};
      }
      const prev = game.fishLog[species.id];
      const isNewSpecies = !prev;
      const w = Math.round(weightKg * 1000) / 1000;
      const len = Math.round(Number(lengthCm) * 10) / 10;
      const isNewBestWeight = !prev || w > prev.bestWeight;
      const prevMinW = (prev && typeof prev.minWeight === 'number' && prev.minWeight > 0) ? prev.minWeight : (prev ? prev.bestWeight : null);
      const isNewSmallestWeight = !prev || w < prevMinW;
      const prevMinL = (prev && typeof prev.minLength === 'number' && prev.minLength > 0) ? prev.minLength : (prev ? prev.bestLength : null);
      const isNewBestLength = !prev || len > prev.bestLength;

      game.fishLog[species.id] = {
        count: (prev ? prev.count : 0) + 1,
        bestWeight: prev ? Math.max(prev.bestWeight, w) : w,
        minWeight: prevMinW !== null ? Math.min(prevMinW, w) : w,
        bestLength: prev ? Math.max(prev.bestLength, len) : len,
        minLength: prevMinL !== null ? Math.min(prevMinL, len) : len,
        monsterCount: (prev ? (prev.monsterCount || 0) : 0) + (isMonster ? 1 : 0),
        ancientCount: (prev ? (prev.ancientCount || 0) : 0) + (isAncient ? 1 : 0),
        firstCaughtAt: (prev && prev.firstCaughtAt) ? prev.firstCaughtAt : Date.now(),
        lastZone: zone || species.zone
      };

      return { isNewSpecies, isNewBestWeight, isNewSmallestWeight, isNewBestLength };
    }

    function buildSavePayload() {
      syncRuntimeToAreaState(activeAreaId);
      return {
        version: SAVE_VERSION,
        unit: 'metric',
        savedAt: Date.now(),
        currentArea: (typeof AREA_DEFS !== 'undefined' && AREA_DEFS[game.currentArea]) ? game.currentArea : 'home_lake',
        cash: Math.max(0, Math.floor(game.cash)),
        ichtyum: Math.max(0, Math.floor(game.ichtyum || 0)),
        caughtCount: Math.max(0, Math.floor(game.caughtCount)),
        streak: Math.max(0, Math.floor(game.streak)),
        equippedRod: game.equippedRod,
        equippedHook: game.equippedHook,
        equippedLine: game.equippedLine || 0,
        selectedBait: game.selectedBait,
        specialBaitStock: Math.max(0, Math.floor(game.specialBaitStock || 0)),
        specialBaitEquipped: Boolean(game.specialBaitEquipped && (game.specialBaitStock || 0) > 0),
        rodsOwned: ROD_TYPES.map((r) => !!r.owned),
        hooksOwned: HOOK_TYPES.map((h) => !!h.owned),
        gearOwned: GEAR.map((g) => !!g.owned),
        baitStock: BAIT_TYPES.map((b) => Math.max(0, Math.floor(b.stock))),
        baitTiers: BAIT_TYPES.map((b) => Math.max(0, Math.min(2, Math.floor(b.tier || 0)))),
        areaUpgrades: game.areaUpgrades,
        lineStock: (typeof LINE_TYPES !== 'undefined' && Array.isArray(LINE_TYPES)) ? LINE_TYPES.map((l) => Math.max(0, Math.floor(l.stockM))) : [],
        timeOfDayHours: typeof game.timeOfDayHours === 'number' && Number.isFinite(game.timeOfDayHours) ? Math.round((((game.timeOfDayHours % 24) + 24) % 24) * 100) / 100 : 17.5,
        weatherId: typeof game.weatherId === 'string' ? game.weatherId : 'CLEAR',
        unlocks: { ...game.unlocks },
        ownedSkins: Array.isArray(game.ownedSkins) ? [...new Set(game.ownedSkins)] : [...DEFAULT_OWNED_SKINS],
        equippedSkins: { ...DEFAULT_EQUIPPED_SKINS, ...(game.equippedSkins || {}) },
        claimedChallenges: { ...(game.claimedChallenges || {}) },
        stats: game.stats || makeDefaultStats(),
        fishLog: game.fishLog
      };
    }

    function saveGame() {
      if (!saveReady || game.mode !== 'FREE') return false;
      try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(buildSavePayload()));
        return true;
      } catch (_) {
        return false;
      }
    }

    function isValidNonNegInt(n) {
      return typeof n === 'number' && Number.isFinite(n) && n >= 0;
    }

    function isPlainObject(val) {
      return val !== null && typeof val === 'object' && !Array.isArray(val);
    }

    function sanitizeBoolMap(obj) {
      const out = {};
      if (isPlainObject(obj)) {
        Object.keys(obj).forEach((k) => {
          if (obj[k]) out[k] = true;
        });
      }
      return out;
    }

    function sanitizeNumMap(obj) {
      const out = {};
      if (isPlainObject(obj)) {
        Object.keys(obj).forEach((k) => {
          const v = Number(obj[k]);
          if (Number.isFinite(v) && v >= 0) out[k] = v;
        });
      }
      return out;
    }

    function sanitizeMedalMap(obj) {
      const out = {};
      if (isPlainObject(obj)) {
        Object.keys(obj).forEach((setupId) => {
          const m = obj[setupId];
          if (!isPlainObject(m)) return;
          const clean = {};
          ['BRONZE', 'SILVER', 'GOLD'].forEach((tier) => {
            if (m[tier]) clean[tier] = true;
          });
          if (Object.keys(clean).length > 0) out[setupId] = clean;
        });
      }
      return out;
    }

    function sanitizeSingleAreaState(a, areaId) {
      const def = makeDefaultAreaState(areaId);
      const clampTier = (v) => Math.max(0, Math.min(2, Math.floor(Number(v) || 0)));
      const out = { ...def };
      if (!isPlainObject(a)) return out;
      if (Array.isArray(a.baitTiers)) {
        for (let i = 0; i < BAIT_TYPES.length; i++) out.baitTiers[i] = clampTier(a.baitTiers[i]);
      }
      if (Array.isArray(a.baitStock)) {
        for (let i = 0; i < BAIT_TYPES.length; i++) {
          if (isValidNonNegInt(a.baitStock[i])) out.baitStock[i] = Math.floor(a.baitStock[i]);
        }
      }
      if (Array.isArray(a.hooksOwned)) {
        for (let i = 0; i < HOOK_TYPES.length; i++) {
          out.hooksOwned[i] = (i === 0) ? true : Boolean(a.hooksOwned[i]);
        }
      }
      if (Array.isArray(a.lineStock)) {
        for (let i = 0; i < LINE_TYPES.length; i++) {
          if (isValidNonNegInt(a.lineStock[i])) out.lineStock[i] = Math.floor(a.lineStock[i]);
        }
      }
      out.equippedHook = (Number.isInteger(a.equippedHook) && a.equippedHook >= 0 && a.equippedHook < HOOK_TYPES.length && out.hooksOwned[a.equippedHook]) ? a.equippedHook : 0;
      out.equippedLine = (Number.isInteger(a.equippedLine) && a.equippedLine >= 0 && a.equippedLine < LINE_TYPES.length && out.lineStock[a.equippedLine] > 0) ? a.equippedLine : 0;
      out.selectedBait = (Number.isInteger(a.selectedBait) && a.selectedBait >= 0 && a.selectedBait < BAIT_TYPES.length) ? a.selectedBait : 0;
      out.specialBaitStock = isValidNonNegInt(a.specialBaitStock) ? Math.floor(a.specialBaitStock) : 0;
      out.specialBaitEquipped = Boolean(a.specialBaitEquipped && out.specialBaitStock > 0);
      out.smallFryer = Boolean(a.smallFryer);
      out.smallFryerEnabled = a.smallFryerEnabled === undefined ? true : Boolean(a.smallFryerEnabled);
      out.chumScent = Boolean(a.chumScent);
      out.sonarPulse = Boolean(a.sonarPulse);
      out.lineWax = Boolean(a.lineWax);
      out.trophyBox = Boolean(a.trophyBox);
      return out;
    }

    function sanitizeAreaUpgrades(rawObj, legacyData = null) {
      const out = {};
      const legacyVer = legacyData ? (Number(legacyData.version) || 1) : SAVE_VERSION;
      const isLegacy = legacyData && legacyVer < 6;
      if (isPlainObject(rawObj)) {
        Object.keys(rawObj).forEach((areaId) => {
          if (!isPlainObject(rawObj[areaId])) return;
          out[areaId] = sanitizeSingleAreaState(rawObj[areaId], areaId);
        });
      }
      if (!out.home_lake) {
        out.home_lake = makeDefaultAreaState('home_lake');
      }
      if (!out.frost_fjord) {
        out.frost_fjord = makeDefaultAreaState('frost_fjord');
      }
      if (typeof AREA_ORDER !== 'undefined' && Array.isArray(AREA_ORDER)) {
        AREA_ORDER.forEach((aid) => {
          if (!out[aid]) out[aid] = makeDefaultAreaState(aid);
        });
      }

      if (isLegacy) {
        const hl = out.home_lake;
        const ff = out.frost_fjord;
        // Migrate legacy global bait/hook/line fields into home_lake
        if (Array.isArray(legacyData.baitTiers) && !(isPlainObject(rawObj) && isPlainObject(rawObj.home_lake) && Array.isArray(rawObj.home_lake.baitTiers))) {
          for (let i = 0; i < BAIT_TYPES.length; i++) {
            if (isValidNonNegInt(legacyData.baitTiers[i])) hl.baitTiers[i] = Math.min(2, Math.floor(legacyData.baitTiers[i]));
          }
        }
        if (Array.isArray(legacyData.baitStock)) {
          for (let i = 0; i < BAIT_TYPES.length; i++) {
            if (isValidNonNegInt(legacyData.baitStock[i])) hl.baitStock[i] = Math.floor(legacyData.baitStock[i]);
          }
        }
        if (Array.isArray(legacyData.hooksOwned)) {
          for (let i = 0; i < HOOK_TYPES.length; i++) {
            const own = (i === 0) ? true : Boolean(legacyData.hooksOwned[i]);
            if (HOOK_TYPES[i] && HOOK_TYPES[i].fjordOnly) {
              hl.hooksOwned[i] = false;
              ff.hooksOwned[i] = own;
            } else {
              hl.hooksOwned[i] = own;
            }
          }
        }
        if (Array.isArray(legacyData.lineStock)) {
          for (let i = 0; i < LINE_TYPES.length; i++) {
            const val = isValidNonNegInt(legacyData.lineStock[i]) ? Math.floor(legacyData.lineStock[i]) : (DEFAULT_LINE_STOCK[i] || 0);
            if (LINE_TYPES[i] && LINE_TYPES[i].fjordOnly) {
              hl.lineStock[i] = 0;
              ff.lineStock[i] = val;
            } else {
              hl.lineStock[i] = val;
            }
          }
        }
        if (Number.isInteger(legacyData.equippedHook) && legacyData.equippedHook >= 0 && legacyData.equippedHook < HOOK_TYPES.length) {
          if (HOOK_TYPES[legacyData.equippedHook] && HOOK_TYPES[legacyData.equippedHook].fjordOnly) {
            ff.equippedHook = ff.hooksOwned[legacyData.equippedHook] ? legacyData.equippedHook : 0;
            hl.equippedHook = 0;
          } else {
            hl.equippedHook = hl.hooksOwned[legacyData.equippedHook] ? legacyData.equippedHook : 0;
          }
        }
        if (Number.isInteger(legacyData.equippedLine) && legacyData.equippedLine >= 0 && legacyData.equippedLine < LINE_TYPES.length) {
          if (LINE_TYPES[legacyData.equippedLine] && LINE_TYPES[legacyData.equippedLine].fjordOnly) {
            ff.equippedLine = ff.lineStock[legacyData.equippedLine] > 0 ? legacyData.equippedLine : 0;
            hl.equippedLine = 0;
          } else {
            hl.equippedLine = hl.lineStock[legacyData.equippedLine] > 0 ? legacyData.equippedLine : 0;
          }
        }
        if (Number.isInteger(legacyData.selectedBait) && legacyData.selectedBait >= 0 && legacyData.selectedBait < BAIT_TYPES.length) {
          hl.selectedBait = legacyData.selectedBait;
        }
        // Preserve legacy special bait strictly in frost_fjord
        if (isValidNonNegInt(legacyData.specialBaitStock)) {
          ff.specialBaitStock = Math.floor(legacyData.specialBaitStock);
          ff.specialBaitEquipped = Boolean(legacyData.specialBaitEquipped && ff.specialBaitStock > 0);
        }
      }
      return out;
    }

    function loadGame() {
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return false;
        const data = JSON.parse(raw);
        if (!isPlainObject(data)) return false;

        if (isValidNonNegInt(data.cash)) {
          game.cash = Math.floor(data.cash);
        }
        if (isValidNonNegInt(data.ichtyum)) {
          game.ichtyum = Math.floor(data.ichtyum);
        }
        if (isValidNonNegInt(data.caughtCount)) {
          game.caughtCount = Math.floor(data.caughtCount);
        }
        if (isValidNonNegInt(data.streak)) {
          game.streak = Math.floor(data.streak);
        }

        if (typeof AREA_DEFS !== 'undefined' && typeof data.currentArea === 'string' && AREA_DEFS[data.currentArea]) {
          game.currentArea = data.currentArea;
          activeAreaId = data.currentArea;
        } else {
          game.currentArea = 'home_lake';
          activeAreaId = 'home_lake';
        }

        if (Array.isArray(data.rodsOwned)) {
          ROD_TYPES.forEach((r, i) => {
            r.owned = (i === 0) ? true : Boolean(data.rodsOwned[i]);
          });
        }
        if (Array.isArray(data.gearOwned)) {
          GEAR.forEach((g, i) => {
            g.owned = Boolean(data.gearOwned[i]);
          });
        }

        const rodIdx = Number.isInteger(data.equippedRod) ? data.equippedRod : -1;
        game.equippedRod = (rodIdx >= 0 && rodIdx < ROD_TYPES.length && ROD_TYPES[rodIdx].owned) ? rodIdx : 0;

        game.areaUpgrades = sanitizeAreaUpgrades(data.areaUpgrades, data);

        const cleanUnlocks = {};
        if (isPlainObject(data.unlocks)) {
          Object.keys(data.unlocks).forEach((key) => {
            const v = data.unlocks[key];
            if (typeof v === 'boolean' || typeof v === 'number' || typeof v === 'string') {
              cleanUnlocks[key] = v;
            }
          });
        }
        game.unlocks = cleanUnlocks;

        // Skins
        const validSkinIds = (typeof SKIN_CATALOG !== 'undefined' && Array.isArray(SKIN_CATALOG))
          ? SKIN_CATALOG.map((s) => s.id)
          : DEFAULT_OWNED_SKINS;
        const ownedSet = new Set(DEFAULT_OWNED_SKINS);
        if (Array.isArray(data.ownedSkins)) {
          data.ownedSkins.forEach((id) => {
            if (typeof id === 'string' && validSkinIds.includes(id)) ownedSet.add(id);
          });
        }
        game.ownedSkins = Array.from(ownedSet);

        const eqSkins = { ...DEFAULT_EQUIPPED_SKINS };
        if (isPlainObject(data.equippedSkins)) {
          ['bobber', 'hook', 'lure'].forEach((slot) => {
            const candidate = data.equippedSkins[slot];
            if (typeof candidate === 'string' && ownedSet.has(candidate)) {
              eqSkins[slot] = candidate;
            }
          });
        }
        game.equippedSkins = eqSkins;

        // Challenges
        game.claimedChallenges = sanitizeBoolMap(data.claimedChallenges);

        const needsMetricMigrate = data.unit !== 'metric' && (data.version || 1) < 2;
        const cleanLog = {};
        if (isPlainObject(data.fishLog)) {
          Object.keys(data.fishLog).forEach((id) => {
            const entry = data.fishLog[id];
            if (!isPlainObject(entry)) return;
            const validCount = typeof entry.count === 'number' && Number.isFinite(entry.count) && entry.count > 0;
            const validWeight = typeof entry.bestWeight === 'number' && Number.isFinite(entry.bestWeight) && entry.bestWeight > 0;
            const validLength = typeof entry.bestLength === 'number' && Number.isFinite(entry.bestLength) && entry.bestLength > 0;
            if (!validCount || !validWeight || !validLength) return;

            const rawBestW = needsMetricMigrate ? entry.bestWeight * 0.453592 : entry.bestWeight;
            const rawBestL = needsMetricMigrate ? entry.bestLength * 2.54 : entry.bestLength;
            const bestWeight = Math.round(rawBestW * 1000) / 1000;
            const bestLength = Math.round(rawBestL * 10) / 10;

            const hasMinW = typeof entry.minWeight === 'number' && Number.isFinite(entry.minWeight) && entry.minWeight > 0;
            const rawMinW = hasMinW ? (needsMetricMigrate ? entry.minWeight * 0.453592 : entry.minWeight) : rawBestW;
            const minWeight = Math.min(bestWeight, Math.round(rawMinW * 1000) / 1000);

            const hasMinL = typeof entry.minLength === 'number' && Number.isFinite(entry.minLength) && entry.minLength > 0;
            const rawMinL = hasMinL ? (needsMetricMigrate ? entry.minLength * 2.54 : entry.minLength) : rawBestL;
            const minLength = Math.min(bestLength, Math.round(rawMinL * 10) / 10);

            cleanLog[id] = {
              count: Math.floor(entry.count),
              bestWeight,
              minWeight,
              bestLength,
              minLength,
              monsterCount: isValidNonNegInt(entry.monsterCount) ? Math.floor(entry.monsterCount) : 0,
              ancientCount: isValidNonNegInt(entry.ancientCount) ? Math.floor(entry.ancientCount) : 0,
              firstCaughtAt: (typeof entry.firstCaughtAt === 'number' && Number.isFinite(entry.firstCaughtAt)) ? entry.firstCaughtAt : Date.now(),
              lastZone: typeof entry.lastZone === 'string' ? entry.lastZone : ''
            };
          });
        }
        game.fishLog = cleanLog;

        // Stats (with clean defaults & fallback derivation from v1/v2 fishLog)
        const baseStats = makeDefaultStats();
        if (isPlainObject(data.stats)) {
          const s = data.stats;
          baseStats.bestStreak = isValidNonNegInt(s.bestStreak) ? Math.floor(s.bestStreak) : game.streak;
          baseStats.totalMonsters = isValidNonNegInt(s.totalMonsters) ? Math.floor(s.totalMonsters) : 0;
          baseStats.totalAncients = isValidNonNegInt(s.totalAncients) ? Math.floor(s.totalAncients) : 0;
          baseStats.heaviestKg = (typeof s.heaviestKg === 'number' && Number.isFinite(s.heaviestKg) && s.heaviestKg >= 0) ? s.heaviestKg : 0;
          baseStats.wrBroken = isValidNonNegInt(s.wrBroken) ? Math.floor(s.wrBroken) : 0;
          baseStats.baitsUsed = sanitizeNumMap(s.baitsUsed);
          baseStats.topwaterCatches = isValidNonNegInt(s.topwaterCatches) ? Math.floor(s.topwaterCatches) : 0;
          baseStats.nightCatches = isValidNonNegInt(s.nightCatches) ? Math.floor(s.nightCatches) : 0;
          baseStats.rainStormCatches = isValidNonNegInt(s.rainStormCatches) ? Math.floor(s.rainStormCatches) : 0;
          baseStats.boilCatches = isValidNonNegInt(s.boilCatches) ? Math.floor(s.boilCatches) : 0;
          baseStats.bountyFlags = sanitizeBoolMap(s.bountyFlags);
          baseStats.tourneysPlayed = isValidNonNegInt(s.tourneysPlayed) ? Math.floor(s.tourneysPlayed) : 0;
          baseStats.tourneysGold = sanitizeBoolMap(s.tourneysGold);
          baseStats.tourneyMedals = sanitizeMedalMap(s.tourneyMedals);
          baseStats.ttPlayed = isValidNonNegInt(s.ttPlayed) ? Math.floor(s.ttPlayed) : 0;
          baseStats.ttGold = sanitizeBoolMap(s.ttGold);
          baseStats.ttMedals = sanitizeMedalMap(s.ttMedals);
          baseStats.tourneyBest = sanitizeNumMap(s.tourneyBest);
          baseStats.ttBest = sanitizeNumMap(s.ttBest);
          baseStats.eventPrizeCatches = isValidNonNegInt(s.eventPrizeCatches) ? Math.floor(s.eventPrizeCatches) : 0;
          baseStats.eventBonusSweeps = isValidNonNegInt(s.eventBonusSweeps) ? Math.floor(s.eventBonusSweeps) : 0;
        } else {
          // Backfill from existing fishLog for players upgrading from v1/v2
          let mons = 0, ancs = 0, heavy = 0;
          Object.values(cleanLog).forEach((e) => {
            mons += e.monsterCount || 0;
            ancs += e.ancientCount || 0;
            if (e.bestWeight > heavy) heavy = e.bestWeight;
          });
          baseStats.bestStreak = game.streak;
          baseStats.totalMonsters = mons;
          baseStats.totalAncients = ancs;
          baseStats.heaviestKg = heavy;
        }
        game.stats = baseStats;

        if (typeof data.timeOfDayHours === 'number' && Number.isFinite(data.timeOfDayHours) && data.timeOfDayHours >= 0 && data.timeOfDayHours < 24) {
          game.timeOfDayHours = data.timeOfDayHours;
        }
        const validWeathers = (typeof WEATHER_TYPES !== 'undefined' && Array.isArray(WEATHER_TYPES))
          ? WEATHER_TYPES.map((w) => w.id)
          : ['CLEAR', 'OVERCAST', 'RAIN', 'STORM'];
        if (typeof data.weatherId === 'string' && validWeathers.includes(data.weatherId)) {
          game.weatherId = data.weatherId;
        }
        if (game.currentArea !== 'home_lake' && typeof isAreaUnlocked === 'function' && !isAreaUnlocked(game.currentArea)) {
          game.currentArea = 'home_lake';
          activeAreaId = 'home_lake';
        }
        syncAreaStateToRuntime(game.currentArea);

        if (typeof updateEnvUI === 'function') updateEnvUI();
        if (typeof applyEquippedSkins === 'function') applyEquippedSkins();
        if (typeof updateIchtyumUI === 'function') updateIchtyumUI();
        if (typeof updateChallengeBadge === 'function') updateChallengeBadge();

        elHudCount.textContent = String(game.caughtCount);
        syncSelectedBaitUI();
        return true;
      } catch (_) {
        return false;
      } finally {
        saveReady = true;
      }
    }

    function resetSave() {
      if (game.mode !== 'FREE' && typeof finishEvent === 'function') {
        finishEvent(true);
      }
      saveReady = true;
      try {
        localStorage.removeItem(SAVE_KEY);
      } catch (_) {}

      game.cash = DEFAULT_CASH;
      game.ichtyum = 0;
      game.caughtCount = 0;
      game.streak = 0;
      game.equippedRod = 0;
      game.equippedHook = 0;
      game.equippedLine = 0;
      game.selectedBait = 0;
      game.currentArea = 'home_lake';
      activeAreaId = 'home_lake';
      game.specialBaitStock = 0;
      game.specialBaitEquipped = false;
      if (game.feedingBoil) {
        game.feedingBoil.active = false;
        game.feedingBoil.cooldown = 12;
      }
      game.castInBoil = false;
      game.timeOfDayHours = 17.5;
      game.weatherId = 'CLEAR';
      game.fishLog = {};
      game.unlocks = {};
      game.areaUpgrades = {};
      if (typeof AREA_ORDER !== 'undefined' && Array.isArray(AREA_ORDER)) {
        AREA_ORDER.forEach((aid) => { game.areaUpgrades[aid] = makeDefaultAreaState(aid); });
      } else {
        game.areaUpgrades.home_lake = makeDefaultAreaState('home_lake');
        game.areaUpgrades.frost_fjord = makeDefaultAreaState('frost_fjord');
      }
      game.ownedSkins = [...DEFAULT_OWNED_SKINS];
      game.equippedSkins = { ...DEFAULT_EQUIPPED_SKINS };
      game.claimedChallenges = {};
      game.stats = makeDefaultStats();

      ROD_TYPES.forEach((r, i) => { r.owned = DEFAULT_ROD_OWNED[i]; });
      HOOK_TYPES.forEach((h, i) => { h.owned = DEFAULT_HOOK_OWNED[i]; });
      GEAR.forEach((g, i) => { g.owned = DEFAULT_GEAR_OWNED[i]; });
      BAIT_TYPES.forEach((b, i) => {
        b.stock = DEFAULT_BAIT_STOCK[i];
        b.tier = DEFAULT_BAIT_TIER[i];
      });
      if (typeof LINE_TYPES !== 'undefined' && Array.isArray(LINE_TYPES)) {
        LINE_TYPES.forEach((l, i) => { l.stockM = DEFAULT_LINE_STOCK[i]; });
      }
      syncAreaStateToRuntime('home_lake');

      if (typeof switchArea === 'function') {
        switchArea('home_lake', { force: true, silent: true, save: false, skipReset: true, skipSavePrevArea: true });
      }
      elHudCount.textContent = '0';
      if (typeof updateEnvUI === 'function') updateEnvUI();
      if (typeof applyEnvironmentImmediate === 'function') applyEnvironmentImmediate();
      if (typeof updateAreaUI === 'function') updateAreaUI();
      if (typeof updateSpecialBaitUI === 'function') updateSpecialBaitUI();
      if (typeof applyEquippedSkins === 'function') applyEquippedSkins();
      if (typeof updateIchtyumUI === 'function') updateIchtyumUI();
      if (typeof updateChallengeBadge === 'function') updateChallengeBadge();
      syncSelectedBaitUI();
      applyRodVisuals();
      if (game.shopOpen && typeof renderShop === 'function') {
        renderShop();
      }
      if (game.boardOpen && typeof renderChallengeBoard === 'function') {
        renderChallengeBoard();
      }
      resetToAim();
      AudioEngine.reelClick();
      showCallout('SAVE RESET', 'FRESH START — $50 CASH', 1500);
    }

    window.addEventListener('pagehide', () => { if (saveReady && game.mode === 'FREE') saveGame(); });
