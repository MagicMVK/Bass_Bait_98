    // --- 13 Rods, 5 Hook Sizes, 4 Consumable Baits (+ Special Bait), 13 Lines, 8 Gear Items (incl. 2 Suits + 3 Exploration Tools) & 6 Zone Relics ---
    const ROD_TYPES = [
      { id: 0,  name: 'BAMBOO POLE',     short: 'BAMBOO',   price: 0,      owned: true,  castMult: 1.00, reelMult: 1.00, tensionDamp: 1.00, staminaMult: 1.00, dragPower: 0.85,  maxKg: 4.5,     color: 0xc29859, lengthScale: 1.00, desc: 'Cast 30m | Max 4.5kg | Light Drag' },
      { id: 1,  name: 'FIBERGLASS SPIN', short: 'FIBER',    price: 180,    owned: false, castMult: 1.28, reelMult: 1.20, tensionDamp: 0.86, staminaMult: 1.22, dragPower: 1.15,  maxKg: 14.0,    color: 0x3a7be0, lengthScale: 1.08, desc: 'Cast 38m | Max 14kg | Overpowers Panfish' },
      { id: 2,  name: 'GRAPHITE PRO',    short: 'GRAPHITE', price: 520,    owned: false, castMult: 1.56, reelMult: 1.42, tensionDamp: 0.74, staminaMult: 1.48, dragPower: 1.50,  maxKg: 30.0,    color: 0x383e4a, lengthScale: 1.16, desc: 'Cast 47m | Max 30kg | Overpowers Light' },
      { id: 3,  name: 'TITANIUM TROPHY', short: 'TITANIUM', price: 1250,   owned: false, castMult: 1.88, reelMult: 1.68, tensionDamp: 0.60, staminaMult: 1.80, dragPower: 1.95,  maxKg: 50.0,    color: 0xd9342b, lengthScale: 1.24, desc: 'Cast 57m | Max 50kg | Heavy Drag' },
      { id: 4,  name: 'CARBON SURF',     short: 'CARBON',   price: 2800,   owned: false, castMult: 2.15, reelMult: 2.00, tensionDamp: 0.50, staminaMult: 2.20, dragPower: 2.50,  maxKg: 95.0,    color: 0x22c4a8, lengthScale: 1.30, desc: 'Cast 65m | Max 95kg | Built for Abyss' },
      { id: 5,  name: 'LEGEND ROD',      short: 'LEGEND',   price: 6500,   owned: false, castMult: 2.40, reelMult: 2.35, tensionDamp: 0.40, staminaMult: 2.75, dragPower: 3.25,  maxKg: 160.0,   color: 0xffc21e, lengthScale: 1.36, desc: 'Max 160kg | Hauls Small, Built for Old Moss' },
      { id: 6,  name: 'FJORD WHALER',    short: 'WHALER',   price: 12000,  owned: false, castMult: 2.50, reelMult: 2.65, tensionDamp: 0.34, staminaMult: 3.30, dragPower: 4.10,  maxKg: 450.0,   color: 0x4ca6e8, lengthScale: 1.40, desc: 'Cast 80m | Max 450kg | Arctic Drag for Werewolffish & Sharks' },
      { id: 7,  name: 'GLACIER CRANE',   short: 'GLACIER',  price: 26000,  owned: false, castMult: 2.62, reelMult: 3.00, tensionDamp: 0.28, staminaMult: 4.00, dragPower: 5.20,  maxKg: 1150.0,  color: 0x9cf0ff, lengthScale: 1.44, desc: 'Cast 84m | Max 1,150kg | Lands Giant Greenland Sharks' },
      { id: 8,  name: 'LEVIATHAN WINCH', short: 'WINCH',    price: 55000,  owned: false, castMult: 2.75, reelMult: 3.45, tensionDamp: 0.23, staminaMult: 4.90, dragPower: 6.80,  maxKg: 2600.0,  color: 0xc93b2b, lengthScale: 1.48, desc: 'Cast 88m | Max 2,600kg | Forged for the Abyssal Redwood Shark' },
      { id: 9,  name: 'BRINE HARPOON',   short: 'BRINE',    price: 110000, owned: false, castMult: 2.85, reelMult: 3.85, tensionDamp: 0.19, staminaMult: 5.80, dragPower: 8.50,  maxKg: 4800.0,  color: 0xb642ff, lengthScale: 1.52, desc: 'Cast 91m | Max 4,800kg | Brine Pool & Home Lake Rift' },
      { id: 10, name: 'MONOLITH COIL',   short: 'MONOLITH', price: 240000, owned: false, castMult: 2.95, reelMult: 4.30, tensionDamp: 0.16, staminaMult: 6.90, dragPower: 11.00, maxKg: 8500.0,  color: 0xffc836, lengthScale: 1.56, desc: 'Cast 94m | Max 8,500kg | Monolith Basin & Obsidian Beasts' },
      { id: 11, name: 'HADAL DERRICK',   short: 'HADAL',    price: 520000, owned: false, castMult: 3.10, reelMult: 4.85, tensionDamp: 0.13, staminaMult: 8.20, dragPower: 15.00, maxKg: 15000.0, color: 0xff4b2b, lengthScale: 1.60, desc: 'Cast 99m | Max 15,000kg | Deepsea Trench & Fjord Fissure' },
      { id: 12, name: 'RELIC SOVEREIGN', short: 'RELIC',    price: 950000, owned: false, reqRelics: 3, castMult: 3.22, reelMult: 5.35, tensionDamp: 0.11, staminaMult: 9.50, dragPower: 18.50, maxKg: 22000.0, color: 0xffe059, lengthScale: 1.65, desc: 'Requires 3+ Zone Relics! Cast 103m | Max 22,000kg | Forged from Ancient Relics' }
    ];

    const HOOK_TYPES = [
      { id: 0, code: 'S',   name: 'S (SMALL)',   fjordName: 'S (ICE SMALL)',  price: 0,     fjordPrice: 0,     owned: true,  holdBonus: 0.90, desc: 'Panfish & small/med S/M fish; blocks heavy M/L & L species' },
      { id: 1, code: 'M',   name: 'M (MEDIUM)',  fjordName: 'M (FROST MED)',  price: 85,    fjordPrice: 1200,  owned: false, holdBonus: 1.15, desc: 'Med/big S/M fish & small/med M/L fish; skips panfish & Abyss' },
      { id: 2, code: 'L',   name: 'L (LARGE)',   fjordName: 'L (WHALER LRG)', price: 380,   fjordPrice: 4800,  owned: false, holdBonus: 1.40, desc: 'Big M/L trophies, Sturgeon, Old Moss, Cod & Halibut' },
      { id: 3, code: 'XL',  name: 'XL (TITAN)',  fjordName: 'XL (TITAN)',     price: 1850,  fjordPrice: 16500, owned: false, fjordOnly: true, returnUnlockSuit: 1, holdBonus: 1.65, desc: 'Forged shark hook — Werewolffish, Greenland/Redwood Sharks & Rift' },
      { id: 4, code: 'XXL', name: 'XXL (HADAL)', fjordName: 'XXL (RIFT)',     price: 42000, fjordPrice: 48000, owned: false, minTier: 5, returnUnlockSuit: 1, holdBonus: 1.90, desc: 'Pressure-forged giant hook — Brine/Monolith/Trench & Return-Later Secrets' }
    ];

    const LINE_TYPES = [
      { id: 0,  name: 'MONO 0.16mm',            short: '0.16mm',  maxKg: 4.5,     mm: 0.16, spoolM: 100, stockM: 100, price: 20,    fjordPrice: 35,    avoidBelowKg: 0,     desc: 'Max 4.5kg | 100m | Invisible to all fish' },
      { id: 1,  name: 'FLUORO 0.24mm',          short: '0.24mm',  maxKg: 12.0,    mm: 0.24, spoolM: 120, stockM: 0,   price: 45,    fjordPrice: 75,    avoidBelowKg: 0.35,  desc: 'Max 12kg | 120m | Low vis, skips tiny <350g' },
      { id: 2,  name: 'MONO 0.32mm',            short: '0.32mm',  maxKg: 25.0,    mm: 0.32, spoolM: 140, stockM: 0,   price: 90,    fjordPrice: 140,   avoidBelowKg: 1.2,   desc: 'Max 25kg | 140m | Thick — panfish wary' },
      { id: 3,  name: 'BRAID 0.42mm',           short: '0.42mm',  maxKg: 48.0,    mm: 0.42, spoolM: 160, stockM: 0,   price: 180,   fjordPrice: 280,   avoidBelowKg: 3.5,   desc: 'Max 48kg | 160m | Heavy — skips panfish' },
      { id: 4,  name: 'HEAVY BRAID 0.55mm',     short: '0.55mm',  maxKg: 90.0,    mm: 0.55, spoolM: 180, stockM: 0,   price: 360,   fjordPrice: 540,   avoidBelowKg: 10.0,  desc: 'Max 90kg | 180m | Very thick — targets big fish' },
      { id: 5,  name: 'ABYSS WIRE 0.75mm',      short: '0.75mm',  maxKg: 160.0,   mm: 0.75, spoolM: 220, stockM: 0,   price: 720,   fjordPrice: 1080,  avoidBelowKg: 25.0,  desc: 'Max 160kg | 220m | Heavy cable — giants only' },
      { id: 6,  name: 'SUCTION-BRAID 0.34mm',   short: 'SUCTION', maxKg: 32.0,    mm: 0.34, spoolM: 150, stockM: 0,   price: 420,   fjordPrice: 420,   fjordOnly: true, avoidBelowKg: 0.8,   specialTag: 'popcorn', desc: 'SPECIAL LINE | Max 32kg | 150m | Required to hook & pry Popcorn Lumpfish' },
      { id: 7,  name: 'FJORD STEEL 0.95mm',     short: '0.95mm',  maxKg: 420.0,   mm: 0.95, spoolM: 260, stockM: 0,   price: 1450,  fjordPrice: 1450,  fjordOnly: true, returnUnlockSuit: 1, avoidBelowKg: 18.0,  desc: 'Max 420kg | 260m | Anti-fray steel — Werewolffish & Greenland Shark' },
      { id: 8,  name: 'GLACIER CABLE 1.30mm',   short: '1.30mm',  maxKg: 1100.0,  mm: 1.30, spoolM: 320, stockM: 0,   price: 3200,  fjordPrice: 3200,  fjordOnly: true, returnUnlockSuit: 1, avoidBelowKg: 60.0,  desc: 'Max 1,100kg | 320m | Deep shark cable — Giant Greenland Sharks' },
      { id: 9,  name: 'LEVIATHAN CHAIN 1.75mm', short: '1.75mm',  maxKg: 2600.0,  mm: 1.75, spoolM: 400, stockM: 0,   price: 6800,  fjordPrice: 6800,  fjordOnly: true, returnUnlockSuit: 1, avoidBelowKg: 220.0, desc: 'Max 2,600kg | 400m | Forged titan chain — Redwood Shark Leviathan' },
      { id: 10, name: 'BRINE TETHER 2.20mm',    short: 'TETHER',  maxKg: 5500.0,  mm: 2.20, spoolM: 480, stockM: 0,   price: 14000, fjordPrice: 14000, minTier: 5, returnUnlockSuit: 1, avoidBelowKg: 600.0, desc: 'Max 5,500kg | 480m | Brine Pool, Monolith & Home Lake Rift' },
      { id: 11, name: 'HADAL TITANIUM 3.00mm',  short: 'HADAL',   maxKg: 14000.0, mm: 3.00, spoolM: 560, stockM: 0,   price: 34000, fjordPrice: 34000, minTier: 7, returnUnlockSuit: 2, avoidBelowKg: 1800.0, desc: 'Max 14,000kg | 560m | Deepsea Trench & Fjord Fissure Leviathans' },
      { id: 12, name: 'RELIC FILAMENT 3.60mm',  short: 'RELIC',   maxKg: 22000.0, mm: 3.60, spoolM: 640, stockM: 0,   price: 62000, fjordPrice: 62000, minTier: 7, reqRelics: 2, avoidBelowKg: 2800.0, desc: 'Max 22,000kg | 640m | Requires 2+ Relics or Trench Suit Mk.II — Apex Secret Bosses' }
    ];

    const SPECIAL_BAIT = {
      id: 'buttered_krill',
      name: 'BUTTERED KRILL',
      packPrice: 260,
      packQty: 5,
      desc: 'SPECIAL BAIT | Buttery Arctic scent coat required to lure Popcorn Lumpfish'
    };

    const SMALL_FRYER_COST = 50;

    const AREA_ICH_UPGRADES = [
      { key: 'chumScent',  name: 'SCENT DISPENSER',   cost: 10, desc: 'Per-area! +25% fish interest build & +2.2m lure detection range.' },
      { key: 'sonarPulse', name: 'DEEP SONAR',        cost: 16, desc: 'Per-area! Reveals species & depth band on Interest Meter + +0.45s bite window.' },
      { key: 'lineWax',    name: 'CRYO-WAXED GUIDES', cost: 22, desc: 'Per-area! -12% fight tension, +15% stamina drain & 35% less line lost on snap.' },
      { key: 'trophyBox',  name: 'TROPHY ICEBOX',     cost: 30, desc: 'Per-area! +30% cash payout & higher weight rolls in this area.' }
    ];

    const GEAR = [
      { name: 'FISH FINDER',        price: 320,    owned: false, desc: 'Marks rare fish spots on the water' },
      { name: 'LUCKY CHARM',        price: 750,    owned: false, desc: '+25% prize money on every catch' },
      { name: 'SHOCK LEADER',       price: 1100,   owned: false, desc: 'Survives peak strain twice as long' },
      { id: 'suit_mk1', name: 'PRESSURE SUIT MK.I',  price: 125000, owned: false, suitLevel: 1, desc: 'Unlocks THE BRINE POOL (Z5), MONOLITH BASIN (Z6) & Home Lake Sunken Rift!' },
      { id: 'suit_mk2', name: 'HADAL EXOSUIT MK.II', price: 450000, owned: false, suitLevel: 2, reqGearIdx: 3, desc: 'Requires Suit Mk.I! Unlocks DEEPSEA TRENCH (Z7) & Frost Fjord Fissure!' },
      { id: 'dredge_winch',   name: 'DREDGE ANCHOR',       price: 24000,  owned: false, toolTag: 'dredge',    reqArea: 'misty_bayou',    desc: 'Discovered in Misty Bayou (Z3)! Breaks silt beds — awakens buried secrets in Home Lake!' },
      { id: 'salt_beacon',    name: 'HALITE SONAR BEACON', price: 68000,  owned: false, toolTag: 'beacon',    reqArea: 'dead_sea',       desc: 'Discovered in Dead Sea (Z4)! Cracks crystal seals — awakens secrets in Frost Fjord & Misty Bayou!' },
      { id: 'rune_resonator', name: 'RUNE RESONATOR',      price: 285000, owned: false, toolTag: 'resonator', reqArea: 'monolith_basin', reqGearIdx: 3, desc: 'Discovered in Monolith Basin (Z6)! Awakens Relic Altars & Monolith Guardians across Zones 1, 3, 4, 5 & 6!' }
    ];

    const ZONE_RELICS = {
      home_lake:      { id: 'relic_lake',     area: 'home_lake',      name: 'RELIC OF THE RIFT', color: '#b642ff', bonusI: '+8% Cast & 18% Faster Boils',         bonusII: '+16% Cast & 35% Faster Boils',         statsI: { castMult: 1.08, boilCdMult: 0.82 },          statsII: { castMult: 1.16, boilCdMult: 0.65 } },
      frost_fjord:    { id: 'relic_fjord',    area: 'frost_fjord',    name: 'CRYO HEART',        color: '#63f5ff', bonusI: '-8% Fight Tension & +15% Spool Size', bonusII: '-16% Fight Tension & +30% Spool Size', statsI: { tensionMult: 0.92, spoolBonus: 0.15 },       statsII: { tensionMult: 0.84, spoolBonus: 0.30 } },
      misty_bayou:    { id: 'relic_bayou',    area: 'misty_bayou',    name: 'SWAMP ROOT CHARM',  color: '#8ae868', bonusI: '+12% Interest Speed & +1.5m Detect',  bonusII: '+25% Interest Speed & +3.0m Detect',   statsI: { interestMult: 1.12, detectBonus: 1.5 },      statsII: { interestMult: 1.25, detectBonus: 3.0 } },
      dead_sea:       { id: 'relic_deadsea',  area: 'dead_sea',       name: 'HALITE CROWN',      color: '#8ef5ee', bonusI: '+15% Global Catch Cash',              bonusII: '+30% Global Catch Cash',               statsI: { cashMult: 1.15 },                            statsII: { cashMult: 1.30 } },
      brine_pool:     { id: 'relic_brine',    area: 'brine_pool',     name: 'HALOCLINE LENS',    color: '#d98aff', bonusI: '+6% Global Weight & Monster Rolls',   bonusII: '+12% Global Weight & Monster Rolls',   statsI: { weightBonus: 0.06 },                         statsII: { weightBonus: 0.12 } },
      monolith_basin: { id: 'relic_monolith', area: 'monolith_basin', name: 'OBELISK SIGIL',     color: '#ffd24c', bonusI: '+15% Fish Stamina Drain & +1 Abyss ICH', bonusII: '+30% Fish Stamina Drain & +2 Abyss ICH', statsI: { staminaDrainMult: 1.15, abyssalIchBonus: 1 }, statsII: { staminaDrainMult: 1.30, abyssalIchBonus: 2 } }
    };

    const RETRIEVE_SPEEDS = [
      { id: 0, label: 'SLOW', pull: 1.05, crankPull: 1.50, flashRate: 0.08, noiseRate: 0.10, cls: 'spd-slow' },
      { id: 1, label: 'MED',  pull: 2.10, crankPull: 3.05, flashRate: 0.28, noiseRate: 0.25, cls: 'spd-med'  },
      { id: 2, label: 'FAST', pull: 3.55, crankPull: 4.55, flashRate: 0.65, noiseRate: 0.65, cls: 'spd-fast' }
    ];

    const BAIT_TYPES = [
      {
        id: 0, freeName: 'BREAD BALL', premName: 'NIGHTCRAWLERS', packPrice: 45, packQty: 10, stock: 3,
        tier: 0, upgradeCost: 5, tier2Name: 'BLOODWORMS', tier2Price: 120, tier2Qty: 8,
        tier3Cost: 15, tier3Name: 'ABYSSAL WORMS', tier3Price: 320, tier3Qty: 6,
        fjordNames: ['SALT CRUST', 'SAND SHRIMP', 'ICE WORMS', 'ABYSSAL SHRIMP'],
        fjordPrices: [70, 180, 460],
        favZones: ['LILY SHALLOWS', 'STUMP SWAMP', 'OLD BRIDGE', 'ICE SHELF', 'KELP COVE'],
        targetDepth: 0.02, sinkRate: 0, riseRate: 2.0,
        rhythmHint: 'SOAK STILL OR [W] LIGHT TAP'
      },
      {
        id: 1, freeName: 'CORK PLUG', premName: 'PRO POPPER', packPrice: 75, packQty: 6, stock: 2,
        tier: 0, upgradeCost: 5, tier2Name: 'SILVER POPPER', tier2Price: 165, tier2Qty: 6,
        tier3Cost: 15, tier3Name: 'GOLD POPPER', tier3Price: 440, tier3Qty: 5,
        fjordNames: ['DRIFTWOOD PLUG', 'FJORD POPPER', 'FROST POPPER', 'AURORA POPPER'],
        fjordPrices: [115, 245, 620],
        favZones: ['LILY SHALLOWS', 'STUMP SWAMP', 'SUNKEN TIMBER', 'ICE SHELF', 'GLACIER RUNOFF'],
        targetDepth: 0.02, sinkRate: 0, riseRate: 2.5,
        rhythmHint: '[W] POP + PAUSE ON SURFACE'
      },
      {
        id: 2, freeName: 'TIN SPOON', premName: 'DIVE CRANK', packPrice: 110, packQty: 6, stock: 0,
        tier: 0, upgradeCost: 5, tier2Name: 'SILVER CRANK', tier2Price: 220, tier2Qty: 6,
        tier3Cost: 15, tier3Name: 'GOLD CRANK', tier3Price: 580, tier3Qty: 5,
        fjordNames: ['NICKEL SPOON', 'ICE CRANK', 'GLACIER CRANK', 'TITAN CRANK'],
        fjordPrices: [165, 325, 820],
        favZones: ['SUNKEN TIMBER', 'DEEP ROCKS', 'OLD BRIDGE', 'GLACIER RUNOFF', 'FROST NARROWS', 'BASALT REEF'],
        targetDepth: -2.4, sinkRate: 0, riseRate: 0.7,
        rhythmHint: 'HOLD REEL TO DIVE / [W] JERK'
      },
      {
        id: 3, freeName: 'RUSTY JIG', premName: 'PRO JIG', packPrice: 160, packQty: 6, stock: 0,
        tier: 0, upgradeCost: 5, tier2Name: 'TROPHY JIG', tier2Price: 300, tier2Qty: 6,
        tier3Cost: 15, tier3Name: 'ABYSSAL JIG', tier3Price: 780, tier3Qty: 5,
        fjordNames: ['LEAD JIG', 'FJORD JIG', 'WHALER JIG', 'TRENCH JIG'],
        fjordPrices: [240, 440, 1100],
        favZones: ['DEEP ROCKS', 'THE ABYSS', 'OLD BRIDGE', 'KELP COVE', 'BASALT REEF', 'FJORD TRENCH'],
        targetDepth: -11.5, sinkRate: 2.1, riseRate: 0,
        rhythmHint: 'LET SINK, [W] HOP OR SOAK'
      }
    ];

    const SKIN_CATALOG = [
      // Bobber Skins
      { id: 'bob_classic', slot: 'bobber', name: 'CLASSIC RED/WHT', desc: 'Old reliable dock float', unlockHint: 'DEFAULT', primary: 0xe63a2e, accent: 0xffd21e },
      { id: 'bob_gold',    slot: 'bobber', name: 'GOLD CROWN',      desc: 'Shining gold tournament float', unlockHint: '10 CATCH STREAK', primary: 0xffc824, accent: 0xfff5a8 },
      { id: 'bob_neon',    slot: 'bobber', name: 'CYBER NEON',      desc: 'Electric cyan PS1 float', unlockHint: 'SILVER+ IN 2 TIME ATTACKS', primary: 0x16e8ff, accent: 0xff3ee0 },
      { id: 'bob_abyss',   slot: 'bobber', name: 'ABYSSAL VIOLET',  desc: 'Deep-lake purple orb', unlockHint: 'LAND 1 ABYSSAL MONSTER', primary: 0x8f24ff, accent: 0xe09cff },
      { id: 'bob_koi',     slot: 'bobber', name: 'GHOST KOI FLOAT', desc: 'Porcelain white & vermilion', unlockHint: 'LOG ALL 3 RARE SPECIES', primary: 0xeef3f7, accent: 0xff5436 },
      { id: 'bob_glacier', slot: 'bobber', name: 'GLACIER CRYSTAL', desc: 'Frosted Arctic ice float', unlockHint: 'LOG ALL 15 FROST FJORD SPECIES', primary: 0x9cf0ff, accent: 0xffffff },
      { id: 'bob_master',  slot: 'bobber', name: 'MASTER STAR',     desc: 'Radiant starlight mastery float', unlockHint: 'GOLD MASTERY ON 10 SPECIES', primary: 0xffe059, accent: 0x63f5ff },
      { id: 'bob_hadal',   slot: 'bobber', name: 'HADAL CORE',      desc: 'Thermal abyss reactor float', unlockHint: 'LOG 12 DEEPSEA TRENCH SPECIES', primary: 0xff4b2b, accent: 0x3df5ff },
      // Hook Skins
      { id: 'hook_classic',   slot: 'hook', name: 'STEEL HOOK',   desc: 'Standard forged steel', unlockHint: 'DEFAULT', primary: 0xd8dee8 },
      { id: 'hook_gold',      slot: 'hook', name: 'GILDED HOOK',  desc: '24k streak-forged treble', unlockHint: '20 CATCH STREAK', primary: 0xffd233 },
      { id: 'hook_crimson',   slot: 'hook', name: 'BLOODHOOK',    desc: 'Monster hunter crimson steel', unlockHint: 'LAND 5 MONSTERS', primary: 0xd92626 },
      { id: 'hook_jade',      slot: 'hook', name: 'EMERALD JADE', desc: 'Lucky carved jade hook', unlockHint: 'BONUS SWEEP IN AN EVENT', primary: 0x2de07d },
      { id: 'hook_void',      slot: 'hook', name: 'OBSIDIAN VOID', desc: 'Dark forged abyssal metal', unlockHint: 'GOLD: SWAMP & ROCKS CLASSIC', primary: 0x4b247a },
      { id: 'hook_frostbite', slot: 'hook', name: 'FROSTBITE ICE', desc: 'Cryo-tempered fjord steel', unlockHint: 'LAND A WEREWOLFFISH', primary: 0x7ae6ff },
      { id: 'hook_relic',     slot: 'hook', name: 'RELIC GOLD',    desc: 'Ancient multi-zone relic treble', unlockHint: 'FORGE 3 ZONE RELICS', primary: 0xffd24c },
      // Lure Skins
      { id: 'lure_classic',   slot: 'lure', name: 'CLASSIC LURES',   desc: 'Factory Home Lake finish', unlockHint: 'DEFAULT', pop: 0xffd21e, popRim: 0xe82a1a, crank: 0x28c878, stripe: 0x123a22, jigHead: 0xff7a1a, skirtA: 0x7a2fc0, skirtB: 0x1a1030 },
      { id: 'lure_firetiger', slot: 'lure', name: 'FIRETIGER',       desc: 'Hot chartreuse & tiger bars', unlockHint: 'GOLD: TIMBER BASS OPEN', pop: 0xaaff22, popRim: 0xff5500, crank: 0xc8ff1a, stripe: 0x1b4212, jigHead: 0xff4500, skirtA: 0xc8ff1a, skirtB: 0x1c4a12 },
      { id: 'lure_chrome',    slot: 'lure', name: 'PS1 CHROME',      desc: 'Mirror-flash retro silver', unlockHint: '50 TOTAL CATCHES', pop: 0xdde8f5, popRim: 0x3b8eff, crank: 0xc2d8eb, stripe: 0x274c78, jigHead: 0x67b7ff, skirtA: 0xdde8f5, skirtB: 0x3b8eff },
      { id: 'lure_bone',      slot: 'lure', name: 'PHANTOM BONE',    desc: 'Ivory glow predator pack', unlockHint: 'GOLD IN ALL 4 TIME ATTACKS', pop: 0xf4edd2, popRim: 0xc92a2a, crank: 0xe6dec2, stripe: 0x4a3b2e, jigHead: 0xefe7cc, skirtA: 0xd9d0b4, skirtB: 0x5c2020 },
      { id: 'lure_abyssal',   slot: 'lure', name: 'ABYSSAL PRISM',   desc: 'Eldritch violet/magenta finish', unlockHint: 'GOLD: ABYSSAL INVITATIONAL', pop: 0xb642ff, popRim: 0x3df5ff, crank: 0x7928ca, stripe: 0x240b36, jigHead: 0xc855ff, skirtA: 0x9932ff, skirtB: 0x3df5ff },
      { id: 'lure_aurora',    slot: 'lure', name: 'AURORA BOREALIS', desc: 'Northern lights shimmer pack', unlockHint: 'LAND A REDWOOD SHARK', pop: 0x42ffa8, popRim: 0x52d1ff, crank: 0x2ed8c8, stripe: 0x2a1452, jigHead: 0x58ffbb, skirtA: 0x42ffa8, skirtB: 0x9e5bff },
      { id: 'lure_master',    slot: 'lure', name: 'RIFT PRISM',      desc: 'Return-later rift crystal pack', unlockHint: 'LAND A SECRET RETURN BOSS', pop: 0xff42b8, popRim: 0x63f5ff, crank: 0x6c24ff, stripe: 0xffe059, jigHead: 0x3df5ff, skirtA: 0xff42b8, skirtB: 0x260c4a }
    ];

    const lureGroup = new THREE.Group();
    scene.add(lureGroup);

    const lureMeshes = [];
    const paint = (color, extra = {}) => createPS1Lambert({ color, emissive: color, emissiveIntensity: 0.25, ...extra });
    const steel = paint(0xd8dee8);
    function add(group, geo, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); group.add(m); return m; }
    const wire = (g, pts, r, mat) => add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 16, r, 5), mat);
    const hook = (g, y, z) => [0, 2.1, 4.2].forEach((a) => wire(g, [[0, y, z], [0, y - 0.1, z], [Math.sin(a) * 0.05, y - 0.15, z + Math.cos(a) * 0.05], [Math.sin(a) * 0.08, y - 0.09, z + Math.cos(a) * 0.08]], 0.007, steel));
    const eyes = (g, x, y, z) => [-x, x].forEach((ex) => { add(g, new THREE.SphereGeometry(0.028, 8, 6), paint(0xffffff), ex, y, z); add(g, new THREE.SphereGeometry(0.016, 6, 5), paint(0x101010), ex * 1.25, y, z + 0.006); });
    function body(g, profile, mat) { const m = add(g, new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 12), mat); m.rotation.x = Math.PI / 2; return m; }
    function newLure() { const g = new THREE.Group(); g.visible = lureMeshes.length === 0; lureGroup.add(g); lureMeshes.push(g); return g; }

    const bobberSphereMat = matBobber.clone();
    const bobberTipMat = paint(0xffd21e);
    const bob = newLure();
    add(bob, new THREE.SphereGeometry(0.17, 14, 10), bobberSphereMat);
    add(bob, new THREE.CylinderGeometry(0.02, 0.02, 0.2, 6), bobberTipMat, 0, 0.24);
    add(bob, new THREE.CylinderGeometry(0.006, 0.006, 0.3, 4), steel, 0, -0.3);
    wire(bob, [[0, -0.45, 0], [0.07, -0.52, 0.02], [-0.05, -0.58, 0], [0.06, -0.66, -0.02], [0, -0.72, 0]], 0.028, paint(0xe86a80));
    hook(bob, -0.44, 0);

    const popBodyMat = paint(0xffd21e);
    const popRimMat = paint(0xe82a1a);
    const pop = newLure();
    body(pop, [[0.001, -0.24], [0.04, -0.2], [0.085, -0.05], [0.11, 0.14], [0.115, 0.2], [0.07, 0.17], [0.001, 0.15]], popBodyMat);
    add(pop, new THREE.TorusGeometry(0.095, 0.018, 6, 14), popRimMat, 0, 0, 0.2);
    eyes(pop, 0.08, 0.045, 0.11); hook(pop, -0.08, 0.02);
    [-0.04, 0, 0.04].forEach((x) => wire(pop, [[0, 0, -0.23], [x, 0.02, -0.34], [x * 2, 0, -0.43]], 0.012, popRimMat));

    const crankBodyMat = paint(0x28c878);
    const crankStripeMat = paint(0x123a22);
    const crank = newLure();
    body(crank, [[0.001, -0.22], [0.04, -0.17], [0.1, -0.02], [0.12, 0.09], [0.08, 0.18], [0.001, 0.22]], crankBodyMat).scale.set(0.8, 1, 1.2);
    const bill = add(crank, new THREE.CylinderGeometry(0.09, 0.09, 0.012, 12), paint(0xd9f7ff, { transparent: true, opacity: 0.7 }), 0, -0.09, 0.28);
    bill.scale.z = 1.6; bill.rotation.x = 0.5;
    [-0.09, -0.01, 0.07].forEach((z) => add(crank, new THREE.BoxGeometry(0.175, 0.09, 0.028), crankStripeMat, 0, 0.05, z));
    eyes(crank, 0.085, 0.03, 0.15); hook(crank, -0.11, 0.04); hook(crank, -0.06, -0.18);

    const jigHeadMat = paint(0xff7a1a);
    const jigSkirtMatA = paint(0x7a2fc0);
    const jigSkirtMatB = paint(0x1a1030);
    const jig = newLure();
    add(jig, new THREE.SphereGeometry(0.12, 12, 9), jigHeadMat);
    eyes(jig, 0.095, 0.03, 0.06);
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * Math.PI * 2, cx = Math.cos(a), cz = Math.sin(a);
      wire(jig, [[cx * 0.05, -0.07, cz * 0.05], [cx * 0.13, -0.2, cz * 0.13], [cx * 0.11, -0.36 - (i % 3) * 0.04, cz * 0.11]], 0.011, i % 2 ? jigSkirtMatA : jigSkirtMatB);
    }
    wire(jig, [[0, -0.05, 0], [0, -0.3, 0], [0, -0.38, 0.09], [0, -0.25, 0.13]], 0.011, steel);
    lureGroup.scale.setScalar(1.35);

    function applyEquippedSkins() {
      if (typeof game === 'undefined' || !game.equippedSkins) return;
      const findSkin = (id, fallbackId) => SKIN_CATALOG.find((s) => s.id === id) || SKIN_CATALOG.find((s) => s.id === fallbackId);
      const bobSkin = findSkin(game.equippedSkins.bobber, 'bob_classic');
      if (bobSkin) {
        if (bobSkin.id === 'bob_classic') {
          bobberSphereMat.map = matBobber.map;
          bobberSphereMat.color.setHex(0xffffff);
          bobberSphereMat.emissive.setHex(0x000000);
          bobberSphereMat.emissiveIntensity = 0;
        } else {
          bobberSphereMat.map = null;
          bobberSphereMat.color.setHex(bobSkin.primary);
          bobberSphereMat.emissive.setHex(bobSkin.primary);
          bobberSphereMat.emissiveIntensity = 0.25;
        }
        bobberSphereMat.needsUpdate = true;
        bobberTipMat.color.setHex(bobSkin.accent);
        bobberTipMat.emissive.setHex(bobSkin.accent);
      }
      const hkSkin = findSkin(game.equippedSkins.hook, 'hook_classic');
      if (hkSkin) {
        steel.color.setHex(hkSkin.primary);
        steel.emissive.setHex(hkSkin.primary);
      }
      const lureSkin = findSkin(game.equippedSkins.lure, 'lure_classic');
      if (lureSkin) {
        popBodyMat.color.setHex(lureSkin.pop); popBodyMat.emissive.setHex(lureSkin.pop);
        popRimMat.color.setHex(lureSkin.popRim); popRimMat.emissive.setHex(lureSkin.popRim);
        crankBodyMat.color.setHex(lureSkin.crank); crankBodyMat.emissive.setHex(lureSkin.crank);
        crankStripeMat.color.setHex(lureSkin.stripe); crankStripeMat.emissive.setHex(lureSkin.stripe);
        jigHeadMat.color.setHex(lureSkin.jigHead); jigHeadMat.emissive.setHex(lureSkin.jigHead);
        jigSkirtMatA.color.setHex(lureSkin.skirtA); jigSkirtMatA.emissive.setHex(lureSkin.skirtA);
        jigSkirtMatB.color.setHex(lureSkin.skirtB); jigSkirtMatB.emissive.setHex(lureSkin.skirtB);
      }
    }
