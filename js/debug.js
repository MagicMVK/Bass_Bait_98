    // =========================================================================
    // 7. OPT-IN DEBUG PANEL (GATED BEHIND ?debug=4643723674265426429364287)
    // =========================================================================
    (function initDebugPanel() {
      const DEBUG_TOKEN = '4643723674265426429364287';
      let enabled = false;
      try {
        enabled = new URLSearchParams(window.location.search).get('debug') === DEBUG_TOKEN;
      } catch (_) {
        enabled = false;
      }
      if (!enabled) return;

      function refreshDebugUI(doSave = true) {
        if (typeof elHudCash !== 'undefined' && elHudCash) {
          elHudCash.textContent = `$${game.cash}`;
        }
        if (typeof applyRodVisuals === 'function') applyRodVisuals();
        if (typeof updateIchtyumUI === 'function') updateIchtyumUI();
        if (typeof updateHookUI === 'function') updateHookUI();
        if (typeof updateLineUI === 'function') updateLineUI();
        if (typeof updateBaitBarUI === 'function') updateBaitBarUI();
        if (typeof updateSpecialBaitUI === 'function') updateSpecialBaitUI();
        if (typeof updateAreaUI === 'function') updateAreaUI();
        if (typeof updateEnvUI === 'function') updateEnvUI();
        if (typeof updateChallengeBadge === 'function') updateChallengeBadge();
        if (game.titleOpen && typeof openTitleScreen === 'function') openTitleScreen();
        if (game.shopOpen && typeof renderShop === 'function') renderShop();
        if (game.travelOpen && typeof renderTravelModal === 'function') renderTravelModal();
        if (game.encycOpen && typeof renderEncyclopedia === 'function') renderEncyclopedia();
        if (doSave && typeof saveGame === 'function') saveGame();
      }

      function toast(main, sub = '') {
        if (typeof showCallout === 'function') showCallout(main, sub, 1150);
      }

      function ensureSuits() {
        if (typeof GEAR !== 'undefined' && Array.isArray(GEAR)) {
          for (let i = 3; i < GEAR.length; i++) {
            if (GEAR[i] && (GEAR[i].suitLevel || GEAR[i].toolTag)) GEAR[i].owned = true;
          }
        }
      }

      function buildUI() {
        if (document.getElementById('btn-debug-toggle')) return;

        const toggleBtn = document.createElement('button');
        toggleBtn.id = 'btn-debug-toggle';
        toggleBtn.className = 'dbg-toggle-btn';
        toggleBtn.type = 'button';
        toggleBtn.textContent = 'DBG';
        toggleBtn.title = 'Debug Panel [` / Esc]';

        const modal = document.createElement('div');
        modal.id = 'debug-modal';
        modal.className = 'dbg-modal';
        modal.setAttribute('aria-label', 'Debug Panel');

        const order = (typeof AREA_ORDER !== 'undefined' && Array.isArray(AREA_ORDER))
          ? AREA_ORDER
          : ['home_lake', 'frost_fjord'];
        const tpButtonsHtml = order.map((aid) => {
          const def = (typeof AREA_DEFS !== 'undefined' && AREA_DEFS[aid]) ? AREA_DEFS[aid] : null;
          const lbl = def ? def.short : aid.toUpperCase();
          return `<button type="button" class="dbg-btn" data-dbg-tp="${aid}">${lbl}</button>`;
        }).join('');

        modal.innerHTML = `
          <div class="shop-header">
            <div class="shop-title">DEBUG PANEL</div>
            <span class="dbg-status" id="dbg-status">AREA: ${activeAreaId.toUpperCase()}</span>
          </div>
          <div class="dbg-scroll">
            <div class="dbg-sec-title">RESOURCES</div>
            <div class="dbg-grid">
              <button type="button" class="dbg-btn" id="dbg-cash-100k">+$100K CASH</button>
              <button type="button" class="dbg-btn" id="dbg-cash-1m">+$1M CASH</button>
              <button type="button" class="dbg-btn" id="dbg-ich-100">+100 ICH</button>
              <button type="button" class="dbg-btn" id="dbg-streak-5">STREAK +5</button>
            </div>

            <div class="dbg-sec-title">UNLOCKS &amp; GEAR</div>
            <div class="dbg-grid">
              <button type="button" class="dbg-btn" id="dbg-suits">SUITS + TOOLS</button>
              <button type="button" class="dbg-btn" id="dbg-max-gear">MAX AREA GEAR</button>
              <button type="button" class="dbg-btn" id="dbg-unlock-zones">UNLOCK 7 ZONES</button>
              <button type="button" class="dbg-btn" id="dbg-max-dex">MAX ALL ${typeof SPECIES_TABLE !== 'undefined' ? SPECIES_TABLE.length : 104} DEX</button>
            </div>

            <div class="dbg-sec-title">TELEPORT (ALL 7 AREAS)</div>
            <div class="dbg-grid dbg-grid-tp">
              ${tpButtonsHtml}
            </div>

            <div class="dbg-sec-title">LIVE TRIGGERS</div>
            <div class="dbg-grid">
              <button type="button" class="dbg-btn" id="dbg-spawn-boil">SPAWN BOIL</button>
              <button type="button" class="dbg-btn" id="dbg-force-bite">FORCE BITE</button>
              <button type="button" class="dbg-btn" id="dbg-insta-land">INSTA-LAND</button>
              <button type="button" class="dbg-btn" id="dbg-next-weather">NEXT WEATHER</button>
              <button type="button" class="dbg-btn" id="dbg-wait-4h">WAIT +4H</button>
              <button type="button" class="dbg-btn" id="dbg-clear-spooks">CLEAR SPOOKS</button>
            </div>

            <div class="dbg-sec-title">SAVE</div>
            <div class="dbg-grid">
              <button type="button" class="dbg-btn" id="dbg-save-now">SAVE NOW</button>
              <button type="button" class="dbg-btn dbg-btn-warn" id="dbg-reset-save">RESET SAVE</button>
            </div>
          </div>
          <button type="button" class="shop-close-btn" id="btn-debug-close">CLOSE DEBUG [\` / ESC]</button>
        `;

        document.body.appendChild(toggleBtn);
        document.body.appendChild(modal);

        let resetConfirmTimer = null;
        let resetArmed = false;

        function updateStatus() {
          const st = document.getElementById('dbg-status');
          if (st) st.textContent = `${(activeAreaId || 'home_lake').toUpperCase()} • ${game.phase}`;
        }

        function setOpen(open) {
          modal.classList.toggle('show', Boolean(open));
          if (open) updateStatus();
          if (typeof AudioEngine !== 'undefined' && typeof AudioEngine.reelClick === 'function') {
            AudioEngine.reelClick();
          }
        }

        toggleBtn.addEventListener('click', () => {
          setOpen(!modal.classList.contains('show'));
        });
        document.getElementById('btn-debug-close').addEventListener('click', () => setOpen(false));

        window.addEventListener('keydown', (e) => {
          if (e.code === 'Backquote' && !e.repeat) {
            e.preventDefault();
            setOpen(!modal.classList.contains('show'));
          } else if (e.code === 'Escape' && modal.classList.contains('show')) {
            setOpen(false);
          }
        });

        // 1. RESOURCES
        document.getElementById('dbg-cash-100k').addEventListener('click', () => {
          game.cash = Math.max(0, Math.floor((game.cash || 0) + 100000));
          refreshDebugUI(true);
          toast('DBG: +$100K', `CASH: $${game.cash}`);
        });

        document.getElementById('dbg-cash-1m').addEventListener('click', () => {
          game.cash = Math.max(0, Math.floor((game.cash || 0) + 1000000));
          refreshDebugUI(true);
          toast('DBG: +$1M', `CASH: $${game.cash}`);
        });

        document.getElementById('dbg-ich-100').addEventListener('click', () => {
          game.ichtyum = Math.max(0, Math.floor((game.ichtyum || 0) + 100));
          refreshDebugUI(true);
          toast('DBG: +100 ICH', `ICHTYUM: ${game.ichtyum}`);
        });

        document.getElementById('dbg-streak-5').addEventListener('click', () => {
          game.streak = Math.max(0, Math.floor((game.streak || 0) + 5));
          if (game.stats && game.streak > (game.stats.bestStreak || 0)) {
            game.stats.bestStreak = game.streak;
          }
          refreshDebugUI(true);
          toast('DBG: STREAK +5', `STREAK: x${game.streak}`);
        });

        // 2. UNLOCKS & GEAR
        document.getElementById('dbg-suits').addEventListener('click', () => {
          ensureSuits();
          refreshDebugUI(true);
          toast('DBG: SUITS + TOOLS', 'MK.I/II + DREDGE/BEACON/RESONATOR');
        });

        document.getElementById('dbg-max-gear').addEventListener('click', () => {
          if (Array.isArray(ROD_TYPES) && ROD_TYPES.length > 0) {
            ROD_TYPES.forEach((r) => { r.owned = true; });
            game.equippedRod = ROD_TYPES.length - 1;
          }
          if (Array.isArray(GEAR)) {
            GEAR.forEach((g) => { g.owned = true; });
          }
          if (Array.isArray(HOOK_TYPES) && HOOK_TYPES.length > 0) {
            HOOK_TYPES.forEach((h) => { h.owned = true; });
            game.equippedHook = HOOK_TYPES.length - 1;
          }
          if (Array.isArray(LINE_TYPES) && LINE_TYPES.length > 0) {
            LINE_TYPES.forEach((l) => { l.stockM = Math.max(l.stockM || 0, 250); });
            game.equippedLine = LINE_TYPES.length - 1;
          }
          if (Array.isArray(BAIT_TYPES)) {
            BAIT_TYPES.forEach((b) => {
              b.tier = 2;
              if (b.stock !== undefined) b.stock = Math.max(b.stock || 0, 50);
            });
          }
          game.specialBaitStock = Math.max(game.specialBaitStock || 0, 25);
          if (typeof syncRuntimeToAreaState === 'function') syncRuntimeToAreaState(activeAreaId);
          if (typeof getAreaUpgrades === 'function') {
            const up = getAreaUpgrades(activeAreaId);
            if (up) {
              up.smallFryer = true;
              up.chumScent = true;
              up.sonarPulse = true;
              up.lineWax = true;
              up.trophyBox = true;
            }
          }
          refreshDebugUI(true);
          toast('DBG: MAX AREA GEAR', `${activeAreaId.toUpperCase()} MAXED`);
        });

        document.getElementById('dbg-unlock-zones').addEventListener('click', () => {
          ensureSuits();
          if (!game.fishLog || typeof game.fishLog !== 'object') game.fishLog = {};
          SPECIES_TABLE.forEach((sp) => {
            if (!sp.secretReturn && !game.fishLog[sp.id]) {
              game.fishLog[sp.id] = {
                count: 1,
                bestWeight: sp.avgKg || 1,
                minWeight: sp.minKg || 0.5,
                bestLength: sp.avgCm || 30,
                monsterCount: 0,
                ancientCount: 0
              };
            }
          });
          refreshDebugUI(true);
          toast('DBG: 7 ZONES UNLOCKED', 'ALL AREAS OPEN IN MAP');
        });

        document.getElementById('dbg-max-dex').addEventListener('click', () => {
          ensureSuits();
          if (!game.fishLog || typeof game.fishLog !== 'object') game.fishLog = {};
          SPECIES_TABLE.forEach((sp) => {
            game.fishLog[sp.id] = {
              count: 25,
              bestWeight: Number(((sp.wrKg || sp.avgKg || 1) * 1.15).toFixed(2)),
              minWeight: sp.minKg || 0.5,
              bestLength: Number(((sp.avgCm || 30) * 1.3).toFixed(1)),
              monsterCount: 3,
              ancientCount: 1
            };
          });
          refreshDebugUI(true);
          toast(`DBG: MAX ALL ${typeof SPECIES_TABLE !== 'undefined' ? SPECIES_TABLE.length : 104} DEX`, 'ALL SPECIES ★★★★ MASTERED');
        });

        // 3. TELEPORT
        modal.querySelectorAll('button[data-dbg-tp]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const aid = btn.dataset.dbgTp;
            if (game.titleOpen && typeof closeTitleScreen === 'function') closeTitleScreen();
            if (game.shopOpen && typeof toggleShop === 'function') toggleShop(false);
            if (game.encycOpen && typeof toggleEncyclopedia === 'function') toggleEncyclopedia(false);
            if (game.boardOpen && typeof toggleChallengeBoard === 'function') toggleChallengeBoard(false);
            if (game.travelOpen && typeof toggleTravelModal === 'function') toggleTravelModal(false);
            if (game.trophyOpen && typeof closeTrophyRoom === 'function') closeTrophyRoom();
            if (game.phase !== 'AIM' && typeof resetToAim === 'function') resetToAim();
            if (typeof switchArea === 'function') switchArea(aid, { force: true });
            setOpen(false);
            updateStatus();
          });
        });

        // 4. LIVE TRIGGERS
        document.getElementById('dbg-spawn-boil').addEventListener('click', () => {
          game.feedingBoil = {
            active: true,
            x: 0,
            z: -14,
            radius: 4.5,
            timer: 25,
            cooldown: 0,
            areaId: activeAreaId
          };
          if (typeof updateBoilVisual === 'function') updateBoilVisual(0, true, 0, -14, 4.5);
          setOpen(false);
          toast('DBG: BOIL SPAWNED', 'CAST DEAD AHEAD (14m)');
        });

        document.getElementById('dbg-force-bite').addEventListener('click', () => {
          if (game.phase !== 'WAITING') {
            toast('CAST FIRST!', 'MUST BE IN WAITING PHASE');
            return;
          }
          if (Array.isArray(ambientFish) && ambientFish.length > 0) {
            let best = ambientFish[0];
            let bestD = Infinity;
            ambientFish.forEach((f) => {
              const p = f.mesh ? f.mesh.position : f.anchor;
              const d = p ? Math.hypot(p.x - game.lurePos.x, p.z - game.lurePos.z) : Infinity;
              if (d < bestD) { bestD = d; best = f; }
            });
            best.spookTimer = 0;
            best.spookMeter = 0;
            game.hooker = best;
            game.fishInterest = 100;
          }
          if (typeof triggerBite === 'function') triggerBite();
          setOpen(false);
        });

        document.getElementById('dbg-insta-land').addEventListener('click', () => {
          if (game.phase !== 'FIGHT') {
            toast('NOT IN FIGHT!', 'HOOK A FISH FIRST');
            return;
          }
          game.strain = 0;
          game.slack = 0;
          game.jumpStrain = 0;
          game.fishDistance = 0.05;
          game.fishStamina = 0;
          setOpen(false);
          toast('DBG: INSTA-LAND', 'FISH AT PIER');
        });

        document.getElementById('dbg-next-weather').addEventListener('click', () => {
          if (typeof WEATHER_TYPES !== 'undefined' && Array.isArray(WEATHER_TYPES) && WEATHER_TYPES.length > 0) {
            const idx = WEATHER_TYPES.findIndex((w) => w.id === game.weatherId);
            const next = WEATHER_TYPES[(idx + 1) % WEATHER_TYPES.length];
            game.weatherId = next.id;
            if (typeof updateEnvUI === 'function') updateEnvUI();
            if (typeof applyEnvironmentImmediate === 'function') applyEnvironmentImmediate();
            toast(`WEATHER: ${next.id}`, 'DBG CYCLE');
          }
        });

        document.getElementById('dbg-wait-4h').addEventListener('click', () => {
          if (typeof advanceTimeAndWeather === 'function') advanceTimeAndWeather(4);
          updateStatus();
        });

        document.getElementById('dbg-clear-spooks').addEventListener('click', () => {
          if (Array.isArray(ambientFish)) {
            ambientFish.forEach((f) => {
              f.spookTimer = 0;
              f.spookMeter = 0;
            });
          }
          toast('DBG: SPOOKS CLEARED', `${Array.isArray(ambientFish) ? ambientFish.length : 0} FISH CALM`);
        });

        // 5. SAVE
        document.getElementById('dbg-save-now').addEventListener('click', () => {
          if (typeof saveGame === 'function') saveGame();
          toast('DBG: SAVED', 'LOCALSTORAGE UPDATED');
        });

        const resetBtn = document.getElementById('dbg-reset-save');
        resetBtn.addEventListener('click', () => {
          if (!resetArmed) {
            resetArmed = true;
            resetBtn.textContent = 'TAP AGAIN TO WIPE';
            if (resetConfirmTimer) clearTimeout(resetConfirmTimer);
            resetConfirmTimer = setTimeout(() => {
              resetArmed = false;
              resetBtn.textContent = 'RESET SAVE';
            }, 4000);
            return;
          }
          if (resetConfirmTimer) clearTimeout(resetConfirmTimer);
          resetArmed = false;
          resetBtn.textContent = 'RESET SAVE';
          if (typeof resetSave === 'function') resetSave();
          setOpen(false);
          toast('DBG: SAVE WIPED', 'FRESH START');
        });
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', buildUI);
      } else {
        buildUI();
      }
    })();
