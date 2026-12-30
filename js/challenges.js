    // =========================================================================
    // 6d. PERMANENT CHALLENGE & BOUNTY BOARD (STREAKS, MONSTERS, BOUNTIES, EVENTS)
    // =========================================================================
    let activeBoardTab = 'ALL';

    function getLoggedSpeciesCount() {
      return (game.fishLog && typeof game.fishLog === 'object') ? Object.keys(game.fishLog).length : 0;
    }

    function getLoggedRaresCount() {
      const log = game.fishLog || {};
      return SPECIES_TABLE.filter((sp) => sp.rare && log[sp.id]).length;
    }

    function getOwnedRodsCount() {
      return ROD_TYPES.filter((r) => r.owned).length;
    }

    function getUpgradedBaitsCount() {
      return BAIT_TYPES.filter((b) => (b.tier || 0) >= 1).length;
    }

    function getUniqueBaitsUsedCount() {
      const m = (game.stats && game.stats.baitsUsed) || {};
      return Object.keys(m).filter((k) => m[k] > 0).length;
    }

    function getSilverPlusTtCount() {
      if (typeof EVENT_SETUPS === 'undefined' || !game.stats || !game.stats.ttBest) return 0;
      return EVENT_SETUPS.filter((s) => (game.stats.ttBest[s.id] || 0) >= s.ttTargets[1]).length;
    }

    function getGoldCount(mapObj) {
      if (!mapObj || typeof mapObj !== 'object') return 0;
      return Object.keys(mapObj).filter((k) => mapObj[k]).length;
    }

    const CHALLENGES = [
      // --- STREAKS ---
      { id: 'str_5',   cat: 'STREAK', title: 'WARM HANDS',       desc: 'Reach a 5-catch streak',          target: 5,   cur: () => Math.max(game.streak, (game.stats && game.stats.bestStreak) || 0), reward: { cash: 120,  ichtyum: 0 } },
      { id: 'str_10',  cat: 'STREAK', title: 'HOT LINE',         desc: 'Reach a 10-catch streak',         target: 10,  cur: () => Math.max(game.streak, (game.stats && game.stats.bestStreak) || 0), reward: { cash: 250,  ichtyum: 1, skin: 'bob_gold' } },
      { id: 'str_20',  cat: 'STREAK', title: 'UNSTOPPABLE',      desc: 'Reach a 20-catch streak',         target: 20,  cur: () => Math.max(game.streak, (game.stats && game.stats.bestStreak) || 0), reward: { cash: 500,  ichtyum: 2, skin: 'hook_gold' } },
      { id: 'str_35',  cat: 'STREAK', title: 'STEEL NERVES',     desc: 'Reach a 35-catch streak',         target: 35,  cur: () => Math.max(game.streak, (game.stats && game.stats.bestStreak) || 0), reward: { cash: 850,  ichtyum: 3 } },
      { id: 'str_50',  cat: 'STREAK', title: 'DOCK LEGEND',      desc: 'Reach a 50-catch streak',         target: 50,  cur: () => Math.max(game.streak, (game.stats && game.stats.bestStreak) || 0), reward: { cash: 1600, ichtyum: 5 } },
      { id: 'str_100', cat: 'STREAK', title: 'CENTURION ANGLER', desc: 'Reach a 100-catch streak',        target: 100, cur: () => Math.max(game.streak, (game.stats && game.stats.bestStreak) || 0), reward: { cash: 5000, ichtyum: 10 } },

      // --- CATCHES & PROGRESSION ---
      { id: 'cat_10',    cat: 'CATCH', title: 'FIRST TEN',       desc: 'Land 10 fish in Free Fish',       target: 10,  cur: () => game.caughtCount, reward: { cash: 100,  ichtyum: 0 } },
      { id: 'cat_25',    cat: 'CATCH', title: 'STEADY ANGLER',   desc: 'Land 25 fish in Free Fish',       target: 25,  cur: () => game.caughtCount, reward: { cash: 220,  ichtyum: 1 } },
      { id: 'cat_50',    cat: 'CATCH', title: 'HALF CENTURY',    desc: 'Land 50 fish in Free Fish',       target: 50,  cur: () => game.caughtCount, reward: { cash: 450,  ichtyum: 2, skin: 'lure_chrome' } },
      { id: 'cat_100',   cat: 'CATCH', title: 'LAKE REGULAR',    desc: 'Land 100 fish in Free Fish',      target: 100, cur: () => game.caughtCount, reward: { cash: 900,  ichtyum: 3 } },
      { id: 'cat_250',   cat: 'CATCH', title: 'MASTER CASTER',   desc: 'Land 250 fish in Free Fish',      target: 250, cur: () => game.caughtCount, reward: { cash: 2200, ichtyum: 6 } },
      { id: 'cat_500',   cat: 'CATCH', title: 'LIVING MYTH',     desc: 'Land 500 fish in Free Fish',      target: 500, cur: () => game.caughtCount, reward: { cash: 4500, ichtyum: 10 } },
      { id: 'spec_5',    cat: 'CATCH', title: 'FIELD GUIDE I',   desc: 'Log 5 unique species',            target: 5,   cur: getLoggedSpeciesCount, reward: { cash: 150,  ichtyum: 1 } },
      { id: 'spec_10',   cat: 'CATCH', title: 'FIELD GUIDE II',  desc: 'Log 10 unique species',           target: 10,  cur: getLoggedSpeciesCount, reward: { cash: 400,  ichtyum: 2 } },
      { id: 'spec_15',   cat: 'CATCH', title: 'HOME LAKE DEX',   desc: 'Log all 15 Home Lake species',    target: 15,  cur: getLoggedSpeciesCount, reward: { cash: 1500, ichtyum: 5 } },
      { id: 'spec_rares',cat: 'CATCH', title: 'TRIO OF LEGENDS', desc: 'Log all 3 rare species',          target: 3,   cur: getLoggedRaresCount,   reward: { cash: 1200, ichtyum: 4, skin: 'bob_koi' } },
      { id: 'rods_3',    cat: 'CATCH', title: 'TACKLE RACK',     desc: 'Own 3 different rods',            target: 3,   cur: getOwnedRodsCount,     reward: { cash: 300,  ichtyum: 1 } },
      { id: 'rods_6',    cat: 'CATCH', title: 'FULL ARSENAL',    desc: 'Own all 6 rods',                  target: 6,   cur: getOwnedRodsCount,     reward: { cash: 2000, ichtyum: 5 } },
      { id: 'bait_up1',  cat: 'CATCH', title: 'ICHTYUM INFUSED', desc: 'Upgrade 1 bait tier (5 ICH)',     target: 1,   cur: getUpgradedBaitsCount, reward: { cash: 400,  ichtyum: 0 } },
      { id: 'bait_up4',  cat: 'CATCH', title: 'APEX TACKLE BOX', desc: 'Upgrade all 4 bait tiers',        target: 4,   cur: getUpgradedBaitsCount, reward: { cash: 2500, ichtyum: 5 } },

      // --- MONSTERS & ABYSSALS ---
      { id: 'mon_1',   cat: 'MONSTER', title: 'MONSTER HUNTER',  desc: 'Land 1 Monster fish',             target: 1,   cur: () => (game.stats && game.stats.totalMonsters) || 0, reward: { cash: 250,  ichtyum: 1 } },
      { id: 'mon_5',   cat: 'MONSTER', title: 'TROPHY TRACKER',  desc: 'Land 5 Monster fish',             target: 5,   cur: () => (game.stats && game.stats.totalMonsters) || 0, reward: { cash: 650,  ichtyum: 2, skin: 'hook_crimson' } },
      { id: 'mon_15',  cat: 'MONSTER', title: 'GIANT SLAYER',    desc: 'Land 15 Monster fish',            target: 15,  cur: () => (game.stats && game.stats.totalMonsters) || 0, reward: { cash: 1500, ichtyum: 4 } },
      { id: 'mon_30',  cat: 'MONSTER', title: 'APEX ANGLER',     desc: 'Land 30 Monster fish',            target: 30,  cur: () => (game.stats && game.stats.totalMonsters) || 0, reward: { cash: 3000, ichtyum: 8 } },
      { id: 'anc_1',   cat: 'MONSTER', title: 'ABYSS GAZES BACK',desc: 'Land 1 Abyssal Monster',          target: 1,   cur: () => (game.stats && game.stats.totalAncients) || 0, reward: { cash: 800,  ichtyum: 2, skin: 'bob_abyss' } },
      { id: 'anc_3',   cat: 'MONSTER', title: 'VOID HARVESTER',  desc: 'Land 3 Abyssal Monsters',         target: 3,   cur: () => (game.stats && game.stats.totalAncients) || 0, reward: { cash: 2000, ichtyum: 5 } },
      { id: 'anc_10',  cat: 'MONSTER', title: 'DEEP SOVEREIGN',  desc: 'Land 10 Abyssal Monsters',        target: 10,  cur: () => (game.stats && game.stats.totalAncients) || 0, reward: { cash: 5000, ichtyum: 12 } },
      { id: 'wt_5',    cat: 'MONSTER', title: 'HEAVY BEND',      desc: 'Land a fish 5 kg or heavier',     target: 5,   cur: () => Math.floor((game.stats && game.stats.heaviestKg) || 0), reward: { cash: 150,  ichtyum: 0 } },
      { id: 'wt_15',   cat: 'MONSTER', title: 'DRAG SCREAMER',   desc: 'Land a fish 15 kg or heavier',    target: 15,  cur: () => Math.floor((game.stats && game.stats.heaviestKg) || 0), reward: { cash: 350,  ichtyum: 1 } },
      { id: 'wt_40',   cat: 'MONSTER', title: 'PIER SHAKER',     desc: 'Land a fish 40 kg or heavier',    target: 40,  cur: () => Math.floor((game.stats && game.stats.heaviestKg) || 0), reward: { cash: 800,  ichtyum: 2 } },
      { id: 'wt_80',   cat: 'MONSTER', title: 'TITAN WEIGHT',    desc: 'Land a fish 80 kg or heavier',    target: 80,  cur: () => Math.floor((game.stats && game.stats.heaviestKg) || 0), reward: { cash: 1600, ichtyum: 3 } },
      { id: 'wt_100',  cat: 'MONSTER', title: 'TRIPLE DIGITS',   desc: 'Land a fish 100 kg or heavier',   target: 100, cur: () => Math.floor((game.stats && game.stats.heaviestKg) || 0), reward: { cash: 2800, ichtyum: 5 } },
      { id: 'wr_1',    cat: 'MONSTER', title: 'RECORD BREAKER',  desc: 'Beat any species World Record',   target: 1,   cur: () => (game.stats && game.stats.wrBroken) || 0, reward: { cash: 900,  ichtyum: 3 } },

      // --- HOME LAKE BOUNTIES ---
      { id: 'bounty_swamp_carp',  cat: 'BOUNTY', title: 'SWAMP TANK',        desc: '5kg+ Mirror Carp in Stump Swamp',     target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.swamp_carp) ? 1 : 0, reward: { cash: 350,  ichtyum: 1 } },
      { id: 'bounty_night_eye',   cat: 'BOUNTY', title: 'MIDNIGHT EYES',     desc: 'Catch a Walleye at Night',            target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.night_walleye) ? 1 : 0, reward: { cash: 300,  ichtyum: 1 } },
      { id: 'bounty_storm_cat',   cat: 'BOUNTY', title: 'THUNDER WHISKERS',  desc: 'Channel Catfish in Rain or Storm',    target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.storm_cat) ? 1 : 0, reward: { cash: 400,  ichtyum: 1 } },
      { id: 'bounty_topwater_3',  cat: 'BOUNTY', title: 'SURFACE EXPLOSION', desc: 'Land 3 fish on Topwater Popper',      target: 3, cur: () => (game.stats && game.stats.topwaterCatches) || 0, reward: { cash: 250,  ichtyum: 1 } },
      { id: 'bounty_abyss_sturg', cat: 'BOUNTY', title: 'IRON SCUTES',       desc: 'Lake Sturgeon in The Abyss',          target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.abyss_sturg) ? 1 : 0, reward: { cash: 650,  ichtyum: 2 } },
      { id: 'bounty_golden_hour', cat: 'BOUNTY', title: 'GOLDEN HOUR',       desc: 'Golden Bass in Shallows (Dawn/Dusk)', target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.golden_hour) ? 1 : 0, reward: { cash: 900,  ichtyum: 3 } },
      { id: 'bounty_bridge_koi',  cat: 'BOUNTY', title: 'BRIDGE PHANTOM',    desc: 'Ghost Koi at Old Bridge',             target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.bridge_koi) ? 1 : 0, reward: { cash: 900,  ichtyum: 3 } },
      { id: 'bounty_storm_moss',  cat: 'BOUNTY', title: 'TEMPEST TITAN',     desc: 'Old Moss in Rain or Storm',           target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.storm_moss) ? 1 : 0, reward: { cash: 1800, ichtyum: 5 } },
      { id: 'bounty_finesse_3kg', cat: 'BOUNTY', title: 'FINESSE MASTER',    desc: 'Land a 3kg+ fish on an S Hook',       target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.finesse_3kg) ? 1 : 0, reward: { cash: 450,  ichtyum: 2 } },
      { id: 'bounty_all_baits',   cat: 'BOUNTY', title: 'VERSATILE ANGLER',  desc: 'Catch fish on all 4 bait types',      target: 4, cur: getUniqueBaitsUsedCount, reward: { cash: 350,  ichtyum: 1 } },

      // --- TOURNAMENT & TIME ATTACK EVENTS ---
      { id: 'ev_first_tourney',   cat: 'EVENT', title: 'TOURNEY DEBUT',      desc: 'Finish any Tournament',               target: 1, cur: () => (game.stats && game.stats.tourneysPlayed) || 0, reward: { cash: 300,  ichtyum: 1 } },
      { id: 'ev_first_tt',        cat: 'EVENT', title: 'BEAT THE CLOCK',     desc: 'Finish any Time Attack run',          target: 1, cur: () => (game.stats && game.stats.ttPlayed) || 0,       reward: { cash: 300,  ichtyum: 1 } },
      { id: 'ev_tourney_panfish', cat: 'EVENT', title: 'PANFISH CHAMPION',   desc: 'Gold: Pond Panfish Cup',              target: 1, cur: () => (game.stats && game.stats.tourneysGold && game.stats.tourneysGold.panfish_cup) ? 1 : 0, reward: { cash: 450,  ichtyum: 2 } },
      { id: 'ev_tourney_timber',  cat: 'EVENT', title: 'TIMBER PRO',         desc: 'Gold: Timber Bass Open',              target: 1, cur: () => (game.stats && game.stats.tourneysGold && game.stats.tourneysGold.timber_open) ? 1 : 0, reward: { cash: 650,  ichtyum: 2, skin: 'lure_firetiger' } },
      { id: 'ev_tourney_swamp',   cat: 'EVENT', title: 'BAYOU BOSS',         desc: 'Gold: Swamp & Rocks Classic',         target: 1, cur: () => (game.stats && game.stats.tourneysGold && game.stats.tourneysGold.swamp_classic) ? 1 : 0, reward: { cash: 900,  ichtyum: 3, skin: 'hook_void' } },
      { id: 'ev_tourney_abyss',   cat: 'EVENT', title: 'SYNDICATE CROWN',    desc: 'Gold: Abyssal Invitational',          target: 1, cur: () => (game.stats && game.stats.tourneysGold && game.stats.tourneysGold.abyss_invitational) ? 1 : 0, reward: { cash: 1400, ichtyum: 4, skin: 'lure_abyssal' } },
      { id: 'ev_tt_silver2',      cat: 'EVENT', title: 'SPEED DEMON',        desc: 'Silver+ in 2 Time Attacks',           target: 2, cur: getSilverPlusTtCount, reward: { cash: 500,  ichtyum: 2, skin: 'bob_neon' } },
      { id: 'ev_tt_gold4',        cat: 'EVENT', title: 'BLITZ GRANDMASTER',  desc: 'Gold in all 4 Time Attacks',          target: 4, cur: () => getGoldCount(game.stats && game.stats.ttGold), reward: { cash: 1500, ichtyum: 5, skin: 'lure_bone' } },
      { id: 'ev_prize_catch',     cat: 'EVENT', title: 'PRIZE SNIPER',       desc: 'Land 3 Prize Fish in Events',         target: 3, cur: () => (game.stats && game.stats.eventPrizeCatches) || 0, reward: { cash: 500,  ichtyum: 2 } },
      { id: 'ev_bonus_sweep',     cat: 'EVENT', title: 'CLEAN SWEEP',        desc: 'Land all 3 Bonus Fish in one Event',  target: 1, cur: () => (game.stats && game.stats.eventBonusSweeps) || 0,  reward: { cash: 750,  ichtyum: 3, skin: 'hook_jade' } }
    ];

    function getChallengeProgress(ch) {
      const raw = Number(ch.cur()) || 0;
      const cur = Math.min(ch.target, Math.max(0, raw));
      const done = raw >= ch.target;
      const claimed = Boolean(game.claimedChallenges && game.claimedChallenges[ch.id]);
      return { cur, target: ch.target, done, claimed };
    }

    function getUnclaimedChallengeCount() {
      return CHALLENGES.filter((ch) => {
        const p = getChallengeProgress(ch);
        return p.done && !p.claimed;
      }).length;
    }

    function updateChallengeBadge() {
      const n = getUnclaimedChallengeCount();
      const btn = document.getElementById('btn-open-board');
      if (btn) {
        btn.textContent = n > 0 ? `BOARD (${n})` : 'BOARD [C]';
        btn.classList.toggle('has-ready', n > 0);
      }
      const titleBtn = document.getElementById('btn-title-board');
      if (titleBtn) {
        titleBtn.textContent = n > 0 ? `BOUNTY BOARD (${n} READY!)` : 'BOUNTY BOARD';
      }
      const claimAllBtn = document.getElementById('btn-claim-all');
      if (claimAllBtn) {
        claimAllBtn.disabled = n === 0;
        claimAllBtn.textContent = n > 0 ? `CLAIM ALL (${n})` : 'ALL CLAIMED';
      }
    }

    function formatChallengeReward(reward) {
      const parts = [];
      if (reward.cash) parts.push(`<span class="rew-cash">+$${reward.cash}</span>`);
      if (reward.ichtyum) parts.push(`<span class="rew-ich">+${reward.ichtyum} ICH</span>`);
      if (reward.skin && typeof SKIN_CATALOG !== 'undefined') {
        const sk = SKIN_CATALOG.find((s) => s.id === reward.skin);
        if (sk) parts.push(`<span class="rew-skin">SKIN: ${sk.name}</span>`);
      }
      return parts.join(' ');
    }

    function applyChallengeReward(ch) {
      game.claimedChallenges[ch.id] = true;
      const r = ch.reward || {};
      if (r.cash) game.cash += r.cash;
      if (r.ichtyum) game.ichtyum = (game.ichtyum || 0) + r.ichtyum;
      if (r.skin && !game.ownedSkins.includes(r.skin)) {
        game.ownedSkins.push(r.skin);
      }
    }

    function claimChallenge(id) {
      const ch = CHALLENGES.find((c) => c.id === id);
      if (!ch) return false;
      const p = getChallengeProgress(ch);
      if (!p.done || p.claimed) return false;
      applyChallengeReward(ch);
      elHudCash.textContent = `$${game.cash}`;
      updateIchtyumUI();
      updateChallengeBadge();
      if (game.mode === 'FREE') saveGame();
      AudioEngine.challengeClaim();
      showCallout('REWARD CLAIMED!', `${ch.title}`, 1400);
      renderChallengeBoard(activeBoardTab);
      return true;
    }

    function claimAllChallenges() {
      let count = 0;
      CHALLENGES.forEach((ch) => {
        const p = getChallengeProgress(ch);
        if (p.done && !p.claimed) {
          applyChallengeReward(ch);
          count += 1;
        }
      });
      if (count === 0) return 0;
      elHudCash.textContent = `$${game.cash}`;
      updateIchtyumUI();
      updateChallengeBadge();
      if (game.mode === 'FREE') saveGame();
      AudioEngine.challengeClaim();
      showCallout(`CLAIMED ${count}!`, 'REWARDS ADDED TO CAMPAIGN', 1600);
      renderChallengeBoard(activeBoardTab);
      return count;
    }

    function recordCatchChallengeStats(sp, weightKg, isMonster, isAncient) {
      const beforeReady = getUnclaimedChallengeCount();
      if (!game.stats) return 0;
      const s = game.stats;
      const period = getCurrentTimePeriod();
      const wId = game.weatherId;

      s.bestStreak = Math.max(s.bestStreak || 0, game.streak);
      if (isMonster) s.totalMonsters = (s.totalMonsters || 0) + 1;
      if (isAncient) s.totalAncients = (s.totalAncients || 0) + 1;
      if (weightKg > (s.heaviestKg || 0)) s.heaviestKg = weightKg;
      if (weightKg > sp.wrKg) s.wrBroken = (s.wrBroken || 0) + 1;

      if (!s.baitsUsed) s.baitsUsed = {};
      s.baitsUsed[game.selectedBait] = (s.baitsUsed[game.selectedBait] || 0) + 1;
      if (game.selectedBait === 1) s.topwaterCatches = (s.topwaterCatches || 0) + 1;
      if (period === 'NIGHT') s.nightCatches = (s.nightCatches || 0) + 1;
      if (wId === 'RAIN' || wId === 'STORM') s.rainStormCatches = (s.rainStormCatches || 0) + 1;

      if (!s.bountyFlags) s.bountyFlags = {};
      const f = s.bountyFlags;
      if (sp.id === 'carp' && weightKg >= 5.0 && game.currentZone === 'STUMP SWAMP') f.swamp_carp = true;
      if (sp.id === 'walleye' && period === 'NIGHT') f.night_walleye = true;
      if (sp.id === 'catfish' && (wId === 'RAIN' || wId === 'STORM')) f.storm_cat = true;
      if (sp.id === 'sturgeon' && game.currentZone === 'THE ABYSS') f.abyss_sturg = true;
      if (sp.id === 'goldbass' && game.currentZone === 'LILY SHALLOWS' && (period === 'DAWN' || period === 'DUSK')) f.golden_hour = true;
      if (sp.id === 'ghostkoi' && game.currentZone === 'OLD BRIDGE') f.bridge_koi = true;
      if (sp.id === 'oldmoss' && (wId === 'RAIN' || wId === 'STORM')) f.storm_moss = true;
      if (game.equippedHook === 0 && weightKg >= 3.0) f.finesse_3kg = true;

      const afterReady = getUnclaimedChallengeCount();
      return Math.max(0, afterReady - beforeReady);
    }

    function renderChallengeBoard(tab = null) {
      if (tab !== null) activeBoardTab = tab;
      const listEl = document.getElementById('board-list');
      const progEl = document.getElementById('board-progress');
      if (!listEl) return;

      updateIchtyumUI();
      updateChallengeBadge();

      document.querySelectorAll('.board-tab').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.tab === activeBoardTab);
      });

      const claimedCount = CHALLENGES.filter((c) => game.claimedChallenges && game.claimedChallenges[c.id]).length;
      if (progEl) progEl.textContent = `${claimedCount} / ${CHALLENGES.length} DONE`;

      const filtered = activeBoardTab === 'ALL'
        ? CHALLENGES
        : CHALLENGES.filter((c) => c.cat === activeBoardTab);

      // Sort: ready-to-claim first, then in-progress, then claimed
      filtered.sort((a, b) => {
        const pa = getChallengeProgress(a);
        const pb = getChallengeProgress(b);
        const rank = (p) => (p.done && !p.claimed) ? 0 : (!p.done ? 1 : 2);
        return rank(pa) - rank(pb);
      });

      listEl.innerHTML = '';
      filtered.forEach((ch) => {
        const p = getChallengeProgress(ch);
        const pct = Math.min(100, Math.round((p.cur / Math.max(1, p.target)) * 100));
        const card = document.createElement('div');
        card.className = 'board-card' + (p.claimed ? ' claimed' : (p.done ? ' ready' : ''));
        const btnHtml = p.claimed
          ? `<button class="rod-buy-btn equipped" disabled>CLAIMED</button>`
          : p.done
            ? `<button class="rod-buy-btn board-claim-btn" data-claim-id="${ch.id}">CLAIM!</button>`
            : `<button class="rod-buy-btn" disabled>${p.cur}/${p.target}</button>`;
        card.innerHTML = `
          <div class="board-card-main">
            <div class="board-card-head">
              <span class="board-cat-tag cat-${ch.cat.toLowerCase()}">${ch.cat}</span>
              <span class="rod-info-name" style="margin:0;">${ch.title}</span>
            </div>
            <div class="rod-info-stats">${ch.desc}</div>
            <div class="board-prog-track"><div class="board-prog-fill" style="width:${pct}%;"></div></div>
            <div class="board-rew-row">${formatChallengeReward(ch.reward)}</div>
          </div>
          <div class="board-card-action">${btnHtml}</div>
        `;
        listEl.appendChild(card);
      });

      listEl.querySelectorAll('button[data-claim-id]').forEach((btn) => {
        btn.addEventListener('click', () => claimChallenge(btn.dataset.claimId));
      });
    }

    function toggleChallengeBoard(forceState = null) {
      if (game.phase === 'FIGHT' || game.phase === 'CASTING' || game.eventSummaryOpen) return;
      const modal = document.getElementById('board-modal');
      if (!modal) return;
      const next = forceState !== null ? forceState : !game.boardOpen;
      if (next) {
        if (game.shopOpen) {
          game.shopOpen = false;
          elShopModal.classList.remove('show');
        }
        if (game.encycOpen) {
          game.encycOpen = false;
          const em = document.getElementById('encyc-modal');
          if (em) em.classList.remove('show');
        }
        if (game.modeSelectOpen && typeof closeModeSelect === 'function') {
          closeModeSelect();
        }
      }
      game.boardOpen = next;
      modal.classList.toggle('show', game.boardOpen);
      if (game.boardOpen) renderChallengeBoard(activeBoardTab);
      AudioEngine.reelClick();
    }
