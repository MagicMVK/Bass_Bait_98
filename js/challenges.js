    // =========================================================================
    // 6d. PERMANENT CHALLENGE & BOUNTY BOARD (STREAKS, MONSTERS, BOUNTIES, EVENTS)
    // =========================================================================
    let activeBoardTab = 'ALL';

    function getLoggedSpeciesCount(areaId = null) {
      if (!game.fishLog || typeof game.fishLog !== 'object') return 0;
      if (!areaId) return Object.keys(game.fishLog).length;
      return SPECIES_TABLE.filter((sp) => sp.area === areaId && !sp.secretReturn && game.fishLog[sp.id]).length;
    }

    function getLoggedRaresCount(areaId = null) {
      const log = game.fishLog || {};
      return SPECIES_TABLE.filter((sp) => sp.rare && !sp.secretReturn && (!areaId || sp.area === areaId) && log[sp.id]).length;
    }

    function getOwnedRodsCount() {
      return ROD_TYPES.filter((r) => r.owned).length;
    }

    function getUpgradedBaitsCount() {
      return BAIT_TYPES.filter((b) => (b.tier || 0) >= 1).length;
    }

    function getTotalAreaPerksCount() {
      const keys = ['chumScent', 'sonarPulse', 'lineWax', 'trophyBox', 'smallFryer'];
      let total = 0;
      if (game.areaUpgrades && typeof game.areaUpgrades === 'object') {
        Object.values(game.areaUpgrades).forEach((area) => {
          if (!area || typeof area !== 'object') return;
          keys.forEach((k) => { if (area[k]) total += 1; });
        });
      }
      return total;
    }

    function getUniqueBaitsUsedCount() {
      const m = (game.stats && game.stats.baitsUsed) || {};
      return Object.keys(m).filter((k) => m[k] > 0).length;
    }

    function getSilverPlusTtCount() {
      if (typeof EVENT_SETUPS === 'undefined' || !game.stats || !game.stats.ttBest) return 0;
      return EVENT_SETUPS.filter((s) => (game.stats.ttBest[s.id] || 0) >= s.ttTargets[1]).length;
    }

    function getGoldCount(mapObj, areaId = null) {
      if (!mapObj || typeof mapObj !== 'object') return 0;
      if (!areaId || typeof EVENT_SETUPS === 'undefined') return Object.keys(mapObj).filter((k) => mapObj[k]).length;
      return EVENT_SETUPS.filter((s) => s.area === areaId && mapObj[s.id]).length;
    }

    const CHALLENGES = [
      // --- STREAKS ---
      { id: 'str_5',   cat: 'STREAK', title: 'WARM HANDS',       desc: 'Reach a 5-catch streak',          target: 5,   cur: () => Math.max(game.streak, (game.stats && game.stats.bestStreak) || 0), reward: { cash: 25,  ichtyum: 0 } },
      { id: 'str_10',  cat: 'STREAK', title: 'HOT LINE',         desc: 'Reach a 10-catch streak',         target: 10,  cur: () => Math.max(game.streak, (game.stats && game.stats.bestStreak) || 0), reward: { cash: 50,  ichtyum: 0, skin: 'bob_gold' } },
      { id: 'str_20',  cat: 'STREAK', title: 'UNSTOPPABLE',      desc: 'Reach a 20-catch streak',         target: 20,  cur: () => Math.max(game.streak, (game.stats && game.stats.bestStreak) || 0), reward: { cash: 100, ichtyum: 0, skin: 'hook_gold' } },
      { id: 'str_35',  cat: 'STREAK', title: 'STEEL NERVES',     desc: 'Reach a 35-catch streak',         target: 35,  cur: () => Math.max(game.streak, (game.stats && game.stats.bestStreak) || 0), reward: { cash: 180, ichtyum: 0 } },
      { id: 'str_50',  cat: 'STREAK', title: 'DOCK LEGEND',      desc: 'Reach a 50-catch streak',         target: 50,  cur: () => Math.max(game.streak, (game.stats && game.stats.bestStreak) || 0), reward: { cash: 320, ichtyum: 1 } },
      { id: 'str_100', cat: 'STREAK', title: 'CENTURION ANGLER', desc: 'Reach a 100-catch streak',        target: 100, cur: () => Math.max(game.streak, (game.stats && game.stats.bestStreak) || 0), reward: { cash: 850, ichtyum: 2 } },

      // --- CATCHES & PROGRESSION ---
      { id: 'cat_10',     cat: 'CATCH', title: 'FIRST TEN',       desc: 'Land 10 fish in Free Fish',       target: 10,  cur: () => game.caughtCount, reward: { cash: 20,  ichtyum: 0 } },
      { id: 'cat_25',     cat: 'CATCH', title: 'STEADY ANGLER',   desc: 'Land 25 fish in Free Fish',       target: 25,  cur: () => game.caughtCount, reward: { cash: 40,  ichtyum: 0 } },
      { id: 'cat_50',     cat: 'CATCH', title: 'HALF CENTURY',    desc: 'Land 50 fish in Free Fish',       target: 50,  cur: () => game.caughtCount, reward: { cash: 80,  ichtyum: 0, skin: 'lure_chrome' } },
      { id: 'cat_100',    cat: 'CATCH', title: 'LAKE REGULAR',    desc: 'Land 100 fish in Free Fish',      target: 100, cur: () => game.caughtCount, reward: { cash: 160, ichtyum: 0 } },
      { id: 'cat_250',    cat: 'CATCH', title: 'MASTER CASTER',   desc: 'Land 250 fish in Free Fish',      target: 250, cur: () => game.caughtCount, reward: { cash: 380, ichtyum: 1 } },
      { id: 'cat_500',    cat: 'CATCH', title: 'LIVING MYTH',     desc: 'Land 500 fish in Free Fish',      target: 500, cur: () => game.caughtCount, reward: { cash: 750, ichtyum: 2 } },
      { id: 'spec_5',     cat: 'CATCH', title: 'FIELD GUIDE I',   desc: 'Log 5 unique species',            target: 5,   cur: () => getLoggedSpeciesCount(), reward: { cash: 30,  ichtyum: 0 } },
      { id: 'spec_10',    cat: 'CATCH', title: 'FIELD GUIDE II',  desc: 'Log 10 unique species',           target: 10,  cur: () => getLoggedSpeciesCount(), reward: { cash: 80,  ichtyum: 0 } },
      { id: 'spec_15',    cat: 'CATCH', title: 'HOME LAKE DEX',   desc: 'Log all 15 Home Lake species',    target: 15,  cur: () => getLoggedSpeciesCount('home_lake'), reward: { cash: 280, ichtyum: 1 } },
      { id: 'fjord_unlock', cat: 'CATCH', title: 'NORTHWARD BOUND', desc: 'Unlock Frost Fjord (15/15 Lake)', target: 1,   cur: () => (typeof isFjordUnlocked === 'function' && isFjordUnlocked()) ? 1 : 0, reward: { cash: 500, ichtyum: 1 } },
      { id: 'spec_rares', cat: 'CATCH', title: 'TRIO OF LEGENDS', desc: 'Log all 3 Home Lake rare species',target: 3,   cur: () => getLoggedRaresCount('home_lake'),   reward: { cash: 240, ichtyum: 1, skin: 'bob_koi' } },
      { id: 'fjord_dex5', cat: 'CATCH', title: 'ARCTIC SURVEY I', desc: 'Log 5 Frost Fjord species',       target: 5,   cur: () => getLoggedSpeciesCount('frost_fjord'), reward: { cash: 180, ichtyum: 0 } },
      { id: 'fjord_dex10',cat: 'CATCH', title: 'ARCTIC SURVEY II',desc: 'Log 10 Frost Fjord species',      target: 10,  cur: () => getLoggedSpeciesCount('frost_fjord'), reward: { cash: 420, ichtyum: 1 } },
      { id: 'fjord_dex15',cat: 'CATCH', title: 'FROST FJORD DEX', desc: 'Log all 15 Frost Fjord species',  target: 15,  cur: () => getLoggedSpeciesCount('frost_fjord'), reward: { cash: 1200, ichtyum: 2, skin: 'bob_glacier' } },
      { id: 'fjord_rares',cat: 'CATCH', title: 'FJORD MYTHS',     desc: 'Log all 3 Frost Fjord bosses',    target: 3,   cur: () => getLoggedRaresCount('frost_fjord'),   reward: { cash: 1500, ichtyum: 2 } },
      { id: 'rods_3',     cat: 'CATCH', title: 'TACKLE RACK',     desc: 'Own 3 different rods',            target: 3,   cur: getOwnedRodsCount,     reward: { cash: 55,  ichtyum: 0 } },
      { id: 'rods_6',     cat: 'CATCH', title: 'FULL ARSENAL',    desc: 'Own 6 different rods',            target: 6,   cur: getOwnedRodsCount,     reward: { cash: 350, ichtyum: 1 } },
      { id: 'rods_9',     cat: 'CATCH', title: 'LEVIATHAN RACK',  desc: 'Own all 9+ rods (incl. Winch)',   target: 9,   cur: getOwnedRodsCount,     reward: { cash: 1800, ichtyum: 2 } },
      { id: 'bait_up1',   cat: 'CATCH', title: 'ICHTYUM INFUSED', desc: 'Upgrade any bait tier',           target: 1,   cur: getUpgradedBaitsCount, reward: { cash: 65,  ichtyum: 0 } },
      { id: 'bait_up4',   cat: 'CATCH', title: 'APEX TACKLE BOX', desc: 'Upgrade all 4 baits to T2+',      target: 4,   cur: getUpgradedBaitsCount, reward: { cash: 400, ichtyum: 1 } },
      { id: 'area_up_1',  cat: 'CATCH', title: 'ZONE OUTFITTER',  desc: 'Buy any per-area Ichtyum perk',   target: 1,   cur: getTotalAreaPerksCount, reward: { cash: 250, ichtyum: 1 } },
      { id: 'area_up_4',  cat: 'CATCH', title: 'MASTER OUTFITTER',desc: 'Own 4 per-area Ichtyum perks',    target: 4,   cur: getTotalAreaPerksCount, reward: { cash: 900, ichtyum: 1 } },
      { id: 'boil_1',     cat: 'BOUNTY', title: 'BOIL SNIPER',    desc: 'Catch a fish inside a Feeding Boil', target: 1, cur: () => (game.stats && game.stats.boilCatches) || 0, reward: { cash: 120, ichtyum: 0 } },
      { id: 'boil_5',     cat: 'BOUNTY', title: 'FRENZY MASTER',  desc: 'Catch 5 fish inside Feeding Boils',  target: 5, cur: () => (game.stats && game.stats.boilCatches) || 0, reward: { cash: 450, ichtyum: 1 } },
      { id: 'mastery_5',  cat: 'CATCH', title: 'SILVER STUDENT',  desc: 'Reach Silver+ mastery on 5 species', target: 5, cur: () => (typeof getMasteredSpeciesCount === 'function' ? getMasteredSpeciesCount(2) : 0), reward: { cash: 320, ichtyum: 1 } },
      { id: 'mastery_10g',cat: 'CATCH', title: 'GOLDEN MASTER',   desc: 'Reach Gold+ mastery on 10 species',  target: 10, cur: () => (typeof getMasteredSpeciesCount === 'function' ? getMasteredSpeciesCount(3) : 0), reward: { cash: 1200, ichtyum: 2, skin: 'bob_master' } },
      { id: 'suit_mk1',   cat: 'CATCH', title: 'HALOCLINE DIVER', desc: 'Buy the Pressure Suit Mk.I',         target: 1, cur: () => (typeof getDivingSuitLevel === 'function' && getDivingSuitLevel() >= 1) ? 1 : 0, reward: { cash: 4500, ichtyum: 2 } },
      { id: 'suit_mk2',   cat: 'CATCH', title: 'HADAL PIONEER',   desc: 'Buy the Hadal Exosuit Mk.II',        target: 1, cur: () => (typeof getDivingSuitLevel === 'function' && getDivingSuitLevel() >= 2) ? 1 : 0, reward: { cash: 12000, ichtyum: 3 } },
      { id: 'secret_return_1', cat: 'MONSTER', title: 'RIFT RETURNEE', desc: 'Land any secret return-later boss', target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.secret_return) ? 1 : 0, reward: { cash: 8500, ichtyum: 3, skin: 'lure_master' } },
      // --- v4.9 PROGRESSION, TOOLS, RELICS & RETURN SECRETS (14 NEW -> 94 TOTAL) ---
      { id: 'bayou_dex',         cat: 'CATCH',   title: 'BAYOU SURVEYOR',    desc: 'Log all 12 Misty Bayou core species',    target: 12, cur: () => getLoggedSpeciesCount('misty_bayou'),    reward: { cash: 2200,  ichtyum: 1 } },
      { id: 'deadsea_dex',       cat: 'CATCH',   title: 'HALITE SCHOLAR',    desc: 'Log all 12 Dead Sea core species',       target: 12, cur: () => getLoggedSpeciesCount('dead_sea'),       reward: { cash: 4800,  ichtyum: 1 } },
      { id: 'brine_dex',         cat: 'CATCH',   title: 'BRINE DIVER',       desc: 'Log all 12 Brine Pool core species',     target: 12, cur: () => getLoggedSpeciesCount('brine_pool'),     reward: { cash: 11000, ichtyum: 2 } },
      { id: 'monolith_dex',      cat: 'CATCH',   title: 'OBELISK ARCHIVIST', desc: 'Log all 12 Monolith Basin core species', target: 12, cur: () => getLoggedSpeciesCount('monolith_basin'), reward: { cash: 24000, ichtyum: 2 } },
      { id: 'trench_dex',        cat: 'CATCH',   title: 'HADAL CARTOGRAPHER',desc: 'Log all 12 Deepsea Trench core species', target: 12, cur: () => getLoggedSpeciesCount('deepsea_trench'), reward: { cash: 55000, ichtyum: 3, skin: 'bob_hadal' } },
      { id: 'tool_dredge',       cat: 'BOUNTY',  title: 'SILT BREAKER',      desc: 'Acquire the Dredge Anchor (Zone 3)',     target: 1,  cur: () => (typeof hasExplorationTool === 'function' && hasExplorationTool('dredge')) ? 1 : 0,    reward: { cash: 3200,  ichtyum: 1 } },
      { id: 'tool_beacon',       cat: 'BOUNTY',  title: 'CRYSTAL CRACKER',   desc: 'Acquire the Halite Sonar Beacon (Z4)',   target: 1,  cur: () => (typeof hasExplorationTool === 'function' && hasExplorationTool('beacon')) ? 1 : 0,    reward: { cash: 8500,  ichtyum: 1 } },
      { id: 'tool_resonator',    cat: 'BOUNTY',  title: 'RUNE AWAKENER',     desc: 'Acquire the Rune Resonator (Zone 6)',    target: 1,  cur: () => (typeof hasExplorationTool === 'function' && hasExplorationTool('resonator')) ? 1 : 0, reward: { cash: 22000, ichtyum: 2 } },
      { id: 'relic_1',           cat: 'BOUNTY',  title: 'FIRST RELIC',       desc: 'Awaken any 1 Zone Relic',                target: 1,  cur: () => (typeof getForgedRelicsCount === 'function' ? getForgedRelicsCount() : 0),              reward: { cash: 6500,  ichtyum: 2 } },
      { id: 'relic_3',           cat: 'BOUNTY',  title: 'RELIC COLLECTOR',   desc: 'Awaken 3 Zone Relics (unlocks Rod)',     target: 3,  cur: () => (typeof getForgedRelicsCount === 'function' ? getForgedRelicsCount() : 0),              reward: { cash: 28000, ichtyum: 3, skin: 'hook_relic' } },
      { id: 'relic_6',           cat: 'BOUNTY',  title: 'RELIC SOVEREIGN',   desc: 'Awaken all 6 Zone Relics',               target: 6,  cur: () => (typeof getForgedRelicsCount === 'function' ? getForgedRelicsCount() : 0),              reward: { cash: 95000, ichtyum: 5 } },
      { id: 'relic_master_3',    cat: 'MONSTER', title: 'RELIC ASCENDANT',   desc: 'Master 3 Zone Relics to Tier II',        target: 3,  cur: () => (typeof getMasteredRelicsCount === 'function' ? getMasteredRelicsCount() : 0),          reward: { cash: 75000, ichtyum: 4 } },
      { id: 'secret_return_5',   cat: 'MONSTER', title: 'SEAL HUNTER',       desc: 'Log 5 secret return-later bosses',       target: 5,  cur: () => { const lg = game.fishLog || {}; return SPECIES_TABLE.filter((s) => s.secretReturn && lg[s.id]).length; }, reward: { cash: 32000, ichtyum: 3 } },
      { id: 'secret_return_all', cat: 'MONSTER', title: 'KEEPER OF SEALS',   desc: 'Log all 14 secret return-later bosses',  target: 14, cur: () => { const lg = game.fishLog || {}; return SPECIES_TABLE.filter((s) => s.secretReturn && lg[s.id]).length; }, reward: { cash: 180000, ichtyum: 8 } },

      // --- MONSTERS & ABYSSALS ---
      { id: 'mon_1',   cat: 'MONSTER', title: 'MONSTER HUNTER',  desc: 'Land 1 Monster fish',             target: 1,    cur: () => (game.stats && game.stats.totalMonsters) || 0, reward: { cash: 45,  ichtyum: 0 } },
      { id: 'mon_5',   cat: 'MONSTER', title: 'TROPHY TRACKER',  desc: 'Land 5 Monster fish',             target: 5,    cur: () => (game.stats && game.stats.totalMonsters) || 0, reward: { cash: 120, ichtyum: 0, skin: 'hook_crimson' } },
      { id: 'mon_15',  cat: 'MONSTER', title: 'GIANT SLAYER',    desc: 'Land 15 Monster fish',            target: 15,   cur: () => (game.stats && game.stats.totalMonsters) || 0, reward: { cash: 280, ichtyum: 1 } },
      { id: 'mon_30',  cat: 'MONSTER', title: 'APEX ANGLER',     desc: 'Land 30 Monster fish',            target: 30,   cur: () => (game.stats && game.stats.totalMonsters) || 0, reward: { cash: 560, ichtyum: 2 } },
      { id: 'anc_1',   cat: 'MONSTER', title: 'ABYSS GAZES BACK',desc: 'Land 1 Abyssal Monster',          target: 1,    cur: () => (game.stats && game.stats.totalAncients) || 0, reward: { cash: 160, ichtyum: 1, skin: 'bob_abyss' } },
      { id: 'anc_3',   cat: 'MONSTER', title: 'VOID HARVESTER',  desc: 'Land 3 Abyssal Monsters',         target: 3,    cur: () => (game.stats && game.stats.totalAncients) || 0, reward: { cash: 380, ichtyum: 1 } },
      { id: 'anc_10',  cat: 'MONSTER', title: 'DEEP SOVEREIGN',  desc: 'Land 10 Abyssal Monsters',        target: 10,   cur: () => (game.stats && game.stats.totalAncients) || 0, reward: { cash: 950, ichtyum: 2 } },
      { id: 'wt_5',    cat: 'MONSTER', title: 'HEAVY BEND',      desc: 'Land a fish 5 kg or heavier',     target: 5,    cur: () => Math.floor((game.stats && game.stats.heaviestKg) || 0), reward: { cash: 30,  ichtyum: 0 } },
      { id: 'wt_15',   cat: 'MONSTER', title: 'DRAG SCREAMER',   desc: 'Land a fish 15 kg or heavier',    target: 15,   cur: () => Math.floor((game.stats && game.stats.heaviestKg) || 0), reward: { cash: 65,  ichtyum: 0 } },
      { id: 'wt_40',   cat: 'MONSTER', title: 'PIER SHAKER',     desc: 'Land a fish 40 kg or heavier',    target: 40,   cur: () => Math.floor((game.stats && game.stats.heaviestKg) || 0), reward: { cash: 140, ichtyum: 0 } },
      { id: 'wt_80',   cat: 'MONSTER', title: 'TITAN WEIGHT',    desc: 'Land a fish 80 kg or heavier',    target: 80,   cur: () => Math.floor((game.stats && game.stats.heaviestKg) || 0), reward: { cash: 280, ichtyum: 0 } },
      { id: 'wt_100',  cat: 'MONSTER', title: 'TRIPLE DIGITS',   desc: 'Land a fish 100 kg or heavier',   target: 100,  cur: () => Math.floor((game.stats && game.stats.heaviestKg) || 0), reward: { cash: 480, ichtyum: 1 } },
      { id: 'wt_250',  cat: 'MONSTER', title: 'WHALER CLASS',    desc: 'Land a fish 250 kg or heavier',   target: 250,  cur: () => Math.floor((game.stats && game.stats.heaviestKg) || 0), reward: { cash: 750, ichtyum: 0 } },
      { id: 'wt_500',  cat: 'MONSTER', title: 'HALF-TON HAUL',   desc: 'Land a fish 500 kg or heavier',   target: 500,  cur: () => Math.floor((game.stats && game.stats.heaviestKg) || 0), reward: { cash: 1200, ichtyum: 1 } },
      { id: 'wt_1000', cat: 'MONSTER', title: 'METRIC TON',      desc: 'Land a fish 1,000 kg or heavier', target: 1000, cur: () => Math.floor((game.stats && game.stats.heaviestKg) || 0), reward: { cash: 2200, ichtyum: 1 } },
      { id: 'wt_1500', cat: 'MONSTER', title: 'BARK OF TITANS',  desc: 'Land a fish 1,500 kg or heavier', target: 1500, cur: () => Math.floor((game.stats && game.stats.heaviestKg) || 0), reward: { cash: 3600, ichtyum: 2 } },
      { id: 'wr_1',    cat: 'MONSTER', title: 'RECORD BREAKER',  desc: 'Beat any species World Record',   target: 1,    cur: () => (game.stats && game.stats.wrBroken) || 0, reward: { cash: 160, ichtyum: 1 } },

      // --- HOME LAKE & FROST FJORD BOUNTIES ---
      { id: 'bounty_swamp_carp',   cat: 'BOUNTY', title: 'SWAMP TANK',        desc: '5kg+ Mirror Carp in Stump Swamp',       target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.swamp_carp) ? 1 : 0, reward: { cash: 65,  ichtyum: 0 } },
      { id: 'bounty_night_eye',    cat: 'BOUNTY', title: 'MIDNIGHT EYES',     desc: 'Catch a Walleye at Night',              target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.night_walleye) ? 1 : 0, reward: { cash: 60,  ichtyum: 0 } },
      { id: 'bounty_storm_cat',    cat: 'BOUNTY', title: 'THUNDER WHISKERS',  desc: 'Channel Catfish in Rain or Storm',      target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.storm_cat) ? 1 : 0, reward: { cash: 70,  ichtyum: 0 } },
      { id: 'bounty_topwater_3',   cat: 'BOUNTY', title: 'SURFACE EXPLOSION', desc: 'Land 3 fish on Topwater Popper',        target: 3, cur: () => (game.stats && game.stats.topwaterCatches) || 0, reward: { cash: 45,  ichtyum: 0 } },
      { id: 'bounty_abyss_sturg',  cat: 'BOUNTY', title: 'IRON SCUTES',       desc: 'Lake Sturgeon in The Abyss',            target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.abyss_sturg) ? 1 : 0, reward: { cash: 120, ichtyum: 0 } },
      { id: 'bounty_golden_hour',  cat: 'BOUNTY', title: 'GOLDEN HOUR',       desc: 'Golden Bass in Shallows (Dawn/Dusk)',   target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.golden_hour) ? 1 : 0, reward: { cash: 175, ichtyum: 0 } },
      { id: 'bounty_bridge_koi',   cat: 'BOUNTY', title: 'BRIDGE PHANTOM',    desc: 'Ghost Koi at Old Bridge',               target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.bridge_koi) ? 1 : 0, reward: { cash: 175, ichtyum: 0 } },
      { id: 'bounty_storm_moss',   cat: 'BOUNTY', title: 'TEMPEST TITAN',     desc: 'Old Moss in Rain or Storm',             target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.storm_moss) ? 1 : 0, reward: { cash: 340, ichtyum: 1 } },
      { id: 'bounty_finesse_3kg',  cat: 'BOUNTY', title: 'FINESSE MASTER',    desc: 'Land a 3kg+ fish on an S Hook',         target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.finesse_3kg) ? 1 : 0, reward: { cash: 85,  ichtyum: 0 } },
      { id: 'bounty_all_baits',    cat: 'BOUNTY', title: 'VERSATILE ANGLER',  desc: 'Catch fish on all 4 bait types',        target: 4, cur: getUniqueBaitsUsedCount, reward: { cash: 60,  ichtyum: 0 } },
      { id: 'bounty_popcorn_lump', cat: 'BOUNTY', title: 'MOVIE SNACK',       desc: 'Land a Popcorn Lumpfish',               target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.popcorn_lump) ? 1 : 0, reward: { cash: 650, ichtyum: 1 } },
      { id: 'bounty_werewolf',     cat: 'BOUNTY', title: 'FULL MOON FANGS',   desc: 'Land a Werewolffish',                   target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.werewolf_catch) ? 1 : 0, reward: { cash: 900, ichtyum: 1, skin: 'hook_frostbite' } },
      { id: 'bounty_redwood',      cat: 'BOUNTY', title: 'TIMBER OF THE DEEP',desc: 'Land the Redwood Shark Leviathan',      target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.redwood_catch) ? 1 : 0, reward: { cash: 2500, ichtyum: 2, skin: 'lure_aurora' } },
      { id: 'bounty_aurora',       cat: 'BOUNTY', title: 'NORTHERN LIGHTS',   desc: 'Land any Frost Fjord fish at Night',    target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.aurora_catch) ? 1 : 0, reward: { cash: 220, ichtyum: 0 } },
      { id: 'bounty_blizzard',     cat: 'BOUNTY', title: 'WHITE-OUT ANGLER',  desc: 'Land any Frost Fjord fish in Blizzard', target: 1, cur: () => (game.stats && game.stats.bountyFlags && game.stats.bountyFlags.blizzard_catch) ? 1 : 0, reward: { cash: 320, ichtyum: 1 } },

      // --- TOURNAMENT & TIME ATTACK EVENTS ---
      { id: 'ev_first_tourney',   cat: 'EVENT', title: 'TOURNEY DEBUT',      desc: 'Finish any Tournament',               target: 1, cur: () => (game.stats && game.stats.tourneysPlayed) || 0, reward: { cash: 40,  ichtyum: 0 } },
      { id: 'ev_first_tt',        cat: 'EVENT', title: 'BEAT THE CLOCK',     desc: 'Finish any Time Attack run',          target: 1, cur: () => (game.stats && game.stats.ttPlayed) || 0,       reward: { cash: 40,  ichtyum: 0 } },
      { id: 'ev_tourney_panfish', cat: 'EVENT', title: 'PANFISH CHAMPION',   desc: 'Gold: Pond Panfish Cup',              target: 1, cur: () => (game.stats && game.stats.tourneysGold && game.stats.tourneysGold.panfish_cup) ? 1 : 0, reward: { cash: 65,  ichtyum: 0 } },
      { id: 'ev_tourney_timber',  cat: 'EVENT', title: 'TIMBER PRO',         desc: 'Gold: Timber Bass Open',              target: 1, cur: () => (game.stats && game.stats.tourneysGold && game.stats.tourneysGold.timber_open) ? 1 : 0, reward: { cash: 95,  ichtyum: 0, skin: 'lure_firetiger' } },
      { id: 'ev_tourney_swamp',   cat: 'EVENT', title: 'BAYOU BOSS',         desc: 'Gold: Swamp & Rocks Classic',         target: 1, cur: () => (game.stats && game.stats.tourneysGold && game.stats.tourneysGold.swamp_classic) ? 1 : 0, reward: { cash: 150, ichtyum: 0, skin: 'hook_void' } },
      { id: 'ev_tourney_abyss',   cat: 'EVENT', title: 'SYNDICATE CROWN',    desc: 'Gold: Abyssal Invitational',          target: 1, cur: () => (game.stats && game.stats.tourneysGold && game.stats.tourneysGold.abyss_invitational) ? 1 : 0, reward: { cash: 250, ichtyum: 1, skin: 'lure_abyssal' } },
      { id: 'ev_tourney_ice',     cat: 'EVENT', title: 'ICE SHELF ACE',      desc: 'Gold: Ice Shelf Classic',             target: 1, cur: () => (game.stats && game.stats.tourneysGold && game.stats.tourneysGold.fjord_ice_classic) ? 1 : 0, reward: { cash: 280, ichtyum: 0 } },
      { id: 'ev_tourney_reef',    cat: 'EVENT', title: 'WHALER CAPTAIN',     desc: 'Gold: Basalt Reef Brawl',             target: 1, cur: () => (game.stats && game.stats.tourneysGold && game.stats.tourneysGold.fjord_reef_brawl) ? 1 : 0, reward: { cash: 480, ichtyum: 1 } },
      { id: 'ev_tourney_lev',     cat: 'EVENT', title: 'ARCTIC SOVEREIGN',   desc: 'Gold: Leviathan Trench Open',         target: 1, cur: () => (game.stats && game.stats.tourneysGold && game.stats.tourneysGold.fjord_leviathan_open) ? 1 : 0, reward: { cash: 1200, ichtyum: 2 } },
      { id: 'ev_tt_silver2',      cat: 'EVENT', title: 'SPEED DEMON',        desc: 'Silver+ in 2 Time Attacks',           target: 2, cur: getSilverPlusTtCount, reward: { cash: 80,  ichtyum: 0, skin: 'bob_neon' } },
      { id: 'ev_tt_gold4',        cat: 'EVENT', title: 'BLITZ GRANDMASTER',  desc: 'Gold in all 4 Home Lake Time Attacks',target: 4, cur: () => getGoldCount(game.stats && game.stats.ttGold, 'home_lake'), reward: { cash: 290, ichtyum: 1, skin: 'lure_bone' } },
      { id: 'ev_prize_catch',     cat: 'EVENT', title: 'PRIZE SNIPER',       desc: 'Land 3 Prize Fish in Events',         target: 3, cur: () => (game.stats && game.stats.eventPrizeCatches) || 0, reward: { cash: 80,  ichtyum: 0 } },
      { id: 'ev_bonus_sweep',     cat: 'EVENT', title: 'CLEAN SWEEP',        desc: 'Land all 3 Bonus Fish in one Event',  target: 1, cur: () => (game.stats && game.stats.eventBonusSweeps) || 0,  reward: { cash: 120, ichtyum: 0, skin: 'hook_jade' } }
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
      if (sp.id === 'popcornlump') f.popcorn_lump = true;
      if (sp.id === 'werewolffish') f.werewolf_catch = true;
      if (sp.id === 'redwoodshark') f.redwood_catch = true;
      if (sp.area === 'frost_fjord' && period === 'NIGHT') f.aurora_catch = true;
      if (sp.area === 'frost_fjord' && wId === 'STORM') f.blizzard_catch = true;
      if (sp.secretReturn) f.secret_return = true;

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

      document.querySelectorAll('#board-tabs .board-tab').forEach((btn) => {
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
        if (game.travelOpen && typeof toggleTravelModal === 'function') {
          toggleTravelModal(false);
        }
      }
      game.boardOpen = next;
      modal.classList.toggle('show', game.boardOpen);
      if (game.boardOpen) renderChallengeBoard(activeBoardTab);
      AudioEngine.reelClick();
    }
