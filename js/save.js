    // =========================================================================
    // 6b. LOCALSTORAGE SAVE SYSTEM & FISH LOG (DEFENSIVE, TRY/CATCH WRAPPED)
    // =========================================================================
    const SAVE_KEY = 'bass_bait_98_save_v1';
    const SAVE_VERSION = 1;
    let saveReady = false;

    // Snapshot initial defaults right after tackle.js and state.js load
    const DEFAULT_CASH = game.cash;
    const DEFAULT_ROD_OWNED = ROD_TYPES.map((r) => !!r.owned);
    const DEFAULT_HOOK_OWNED = HOOK_TYPES.map((h) => !!h.owned);
    const DEFAULT_GEAR_OWNED = GEAR.map((g) => !!g.owned);
    const DEFAULT_BAIT_STOCK = BAIT_TYPES.map((b) => b.stock);

    function syncSelectedBaitUI() {
      lureMeshes.forEach((m, i) => { m.visible = (i === game.selectedBait); });
      document.querySelectorAll('.bait-btn').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.bait) === game.selectedBait);
      });
    }

    function recordCatchInLog(species, weightLb, lengthIn, isMonster, zone) {
      if (!game.fishLog || typeof game.fishLog !== 'object' || Array.isArray(game.fishLog)) {
        game.fishLog = {};
      }
      const prev = game.fishLog[species.id];
      const isNewSpecies = !prev;
      const w = Math.round(weightLb * 100) / 100;
      const len = Math.round(Number(lengthIn) * 10) / 10;
      const isNewBestWeight = !prev || w > prev.bestWeight;
      const isNewBestLength = !prev || len > prev.bestLength;

      game.fishLog[species.id] = {
        count: (prev ? prev.count : 0) + 1,
        bestWeight: prev ? Math.max(prev.bestWeight, w) : w,
        bestLength: prev ? Math.max(prev.bestLength, len) : len,
        monsterCount: (prev ? (prev.monsterCount || 0) : 0) + (isMonster ? 1 : 0),
        firstCaughtAt: (prev && prev.firstCaughtAt) ? prev.firstCaughtAt : Date.now(),
        lastZone: zone || species.zone
      };

      return { isNewSpecies, isNewBestWeight, isNewBestLength };
    }

    function buildSavePayload() {
      return {
        version: SAVE_VERSION,
        savedAt: Date.now(),
        cash: Math.max(0, Math.floor(game.cash)),
        caughtCount: Math.max(0, Math.floor(game.caughtCount)),
        streak: Math.max(0, Math.floor(game.streak)),
        equippedRod: game.equippedRod,
        equippedHook: game.equippedHook,
        selectedBait: game.selectedBait,
        rodsOwned: ROD_TYPES.map((r) => !!r.owned),
        hooksOwned: HOOK_TYPES.map((h) => !!h.owned),
        gearOwned: GEAR.map((g) => !!g.owned),
        baitStock: BAIT_TYPES.map((b) => Math.max(0, Math.floor(b.stock))),
        unlocks: { ...game.unlocks },
        fishLog: game.fishLog
      };
    }

    function saveGame() {
      if (!saveReady) return false;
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

    function loadGame() {
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return false;
        const data = JSON.parse(raw);
        if (!isPlainObject(data)) return false;

        if (isValidNonNegInt(data.cash)) {
          game.cash = Math.floor(data.cash);
        }
        if (isValidNonNegInt(data.caughtCount)) {
          game.caughtCount = Math.floor(data.caughtCount);
        }
        if (isValidNonNegInt(data.streak)) {
          game.streak = Math.floor(data.streak);
        }

        if (Array.isArray(data.rodsOwned)) {
          ROD_TYPES.forEach((r, i) => {
            r.owned = (i === 0) ? true : Boolean(data.rodsOwned[i]);
          });
        }
        if (Array.isArray(data.hooksOwned)) {
          HOOK_TYPES.forEach((h, i) => {
            h.owned = (i === 0) ? true : Boolean(data.hooksOwned[i]);
          });
        }
        if (Array.isArray(data.gearOwned)) {
          GEAR.forEach((g, i) => {
            g.owned = Boolean(data.gearOwned[i]);
          });
        }
        if (Array.isArray(data.baitStock)) {
          BAIT_TYPES.forEach((b, i) => {
            if (isValidNonNegInt(data.baitStock[i])) {
              b.stock = Math.floor(data.baitStock[i]);
            }
          });
        }

        const rodIdx = Number.isInteger(data.equippedRod) ? data.equippedRod : -1;
        game.equippedRod = (rodIdx >= 0 && rodIdx < ROD_TYPES.length && ROD_TYPES[rodIdx].owned) ? rodIdx : 0;

        const hookIdx = Number.isInteger(data.equippedHook) ? data.equippedHook : -1;
        game.equippedHook = (hookIdx >= 0 && hookIdx < HOOK_TYPES.length && HOOK_TYPES[hookIdx].owned) ? hookIdx : 0;

        const baitIdx = Number.isInteger(data.selectedBait) ? data.selectedBait : -1;
        game.selectedBait = (baitIdx >= 0 && baitIdx < BAIT_TYPES.length) ? baitIdx : 0;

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

        const cleanLog = {};
        if (isPlainObject(data.fishLog)) {
          Object.keys(data.fishLog).forEach((id) => {
            const entry = data.fishLog[id];
            if (!isPlainObject(entry)) return;
            const validCount = typeof entry.count === 'number' && Number.isFinite(entry.count) && entry.count > 0;
            const validWeight = typeof entry.bestWeight === 'number' && Number.isFinite(entry.bestWeight) && entry.bestWeight > 0;
            const validLength = typeof entry.bestLength === 'number' && Number.isFinite(entry.bestLength) && entry.bestLength > 0;
            if (!validCount || !validWeight || !validLength) return;
            cleanLog[id] = {
              count: Math.floor(entry.count),
              bestWeight: Math.round(entry.bestWeight * 100) / 100,
              bestLength: Math.round(entry.bestLength * 10) / 10,
              monsterCount: isValidNonNegInt(entry.monsterCount) ? Math.floor(entry.monsterCount) : 0,
              firstCaughtAt: (typeof entry.firstCaughtAt === 'number' && Number.isFinite(entry.firstCaughtAt)) ? entry.firstCaughtAt : Date.now(),
              lastZone: typeof entry.lastZone === 'string' ? entry.lastZone : ''
            };
          });
        }
        game.fishLog = cleanLog;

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
      saveReady = true;
      try {
        localStorage.removeItem(SAVE_KEY);
      } catch (_) {}

      game.cash = DEFAULT_CASH;
      game.caughtCount = 0;
      game.streak = 0;
      game.equippedRod = 0;
      game.equippedHook = 0;
      game.selectedBait = 0;
      game.fishLog = {};
      game.unlocks = {};

      ROD_TYPES.forEach((r, i) => { r.owned = DEFAULT_ROD_OWNED[i]; });
      HOOK_TYPES.forEach((h, i) => { h.owned = DEFAULT_HOOK_OWNED[i]; });
      GEAR.forEach((g, i) => { g.owned = DEFAULT_GEAR_OWNED[i]; });
      BAIT_TYPES.forEach((b, i) => { b.stock = DEFAULT_BAIT_STOCK[i]; });

      elHudCount.textContent = '0';
      syncSelectedBaitUI();
      applyRodVisuals();
      if (game.shopOpen && typeof renderShop === 'function') {
        renderShop();
      }
      resetToAim();
      AudioEngine.reelClick();
      showCallout('SAVE RESET', 'FRESH START — $50 CASH', 1500);
    }

    window.addEventListener('pagehide', () => { if (saveReady) saveGame(); });
