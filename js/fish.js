    // =========================================================================
    // 5. 30 DISTINCT REALISTIC PS1 FISH MODELS (HOME LAKE + FROST FJORD)
    // =========================================================================
    const SPECIES_TABLE = [
      // --- HOME LAKE (15 SPECIES) ---
      { area: 'home_lake', id: 'bluegill', name: 'COPPER BLUEGILL', zone: 'LILY SHALLOWS', prefDepth: -1.1,     bottomOffset: 0.55, jumpChance: 0.08, habit: 'SCHOOLER', favBaits: [0, 1], sizeClass: 0, picky: false, rare: false, minHook: 0, hooks: [0],    staminaScale: 1.00, minKg: 0.12,  avgKg: 0.35,  wrKg: 2.15,   avgCm: 22,  power: 0.72, scale: 0.84, priceMult: 1.4 },
      { area: 'home_lake', id: 'crappie',  name: 'BLACK CRAPPIE',   zone: 'LILY SHALLOWS', prefDepth: -1.4,     bottomOffset: 0.60, jumpChance: 0.10, habit: 'SCHOOLER', favBaits: [0, 2], sizeClass: 0, picky: false, rare: false, minHook: 0, hooks: [0],    staminaScale: 1.00, minKg: 0.15,  avgKg: 0.45,  wrKg: 2.47,   avgCm: 28,  power: 0.82, scale: 0.94, priceMult: 1.7 },
      { area: 'home_lake', id: 'perch',    name: 'YELLOW PERCH',    zone: 'LILY SHALLOWS', prefDepth: -1.6,     bottomOffset: 0.60, jumpChance: 0.05, habit: 'SCHOOLER', favBaits: [0, 2], sizeClass: 0, picky: false, rare: false, minHook: 0, hooks: [0],    staminaScale: 1.00, minKg: 0.12,  avgKg: 0.35,  wrKg: 1.90,   avgCm: 26,  power: 0.75, scale: 0.85, priceMult: 1.6 },
      { area: 'home_lake', id: 'bass',     name: 'LARGEMOUTH BASS', zone: 'SUNKEN TIMBER', prefDepth: -2.0,     bottomOffset: 0.75, jumpChance: 0.28, habit: 'AMBUSH',   favBaits: [1, 2], sizeClass: 1, picky: false, rare: false, minHook: 0, hooks: [0, 1], staminaScale: 1.35, minKg: 0.45,  avgKg: 1.80,  wrKg: 10.12,  avgCm: 48,  power: 1.00, scale: 1.18, priceMult: 1.9 },
      { area: 'home_lake', id: 'pickerel', name: 'CHAIN PICKEREL',  zone: 'SUNKEN TIMBER', prefDepth: -1.8,     bottomOffset: 0.70, jumpChance: 0.22, habit: 'AMBUSH',   favBaits: [1, 2], sizeClass: 1, picky: false, rare: false, minHook: 0, hooks: [0, 1], staminaScale: 1.35, minKg: 0.40,  avgKg: 1.10,  wrKg: 4.25,   avgCm: 52,  power: 1.08, scale: 1.22, priceMult: 1.8 },
      { area: 'home_lake', id: 'trout',    name: 'RAINBOW TROUT',   zone: 'OLD BRIDGE',    prefDepth: -2.2,     bottomOffset: 0.80, jumpChance: 0.36, habit: 'JUMPER',   favBaits: [0, 2], sizeClass: 1, picky: false, rare: false, minHook: 0, hooks: [0, 1], staminaScale: 1.35, minKg: 0.45,  avgKg: 2.20,  wrKg: 21.77,  avgCm: 54,  power: 1.00, scale: 1.05, priceMult: 1.6 },
      { area: 'home_lake', id: 'walleye',  name: 'WALLEYE',         zone: 'DEEP ROCKS',    prefDepth: 'BOTTOM', bottomOffset: 0.95, jumpChance: 0.04, habit: 'BOTTOM',   favBaits: [2, 3], sizeClass: 1, picky: true,  rare: false, minHook: 0, hooks: [0, 1], staminaScale: 1.50, minKg: 0.50,  avgKg: 1.80,  wrKg: 11.34,  avgCm: 54,  power: 1.05, scale: 1.15, priceMult: 2.1 },
      { area: 'home_lake', id: 'carp',     name: 'MIRROR CARP',     zone: 'STUMP SWAMP',   prefDepth: 'BOTTOM', bottomOffset: 0.85, jumpChance: 0.06, habit: 'BOTTOM',   favBaits: [0, 3], sizeClass: 2, picky: false, rare: false, minHook: 1, hooks: [1, 2], staminaScale: 1.65, minKg: 1.50,  avgKg: 6.50,  wrKg: 34.33,  avgCm: 68,  power: 1.15, scale: 1.35, priceMult: 1.1 },
      { area: 'home_lake', id: 'gar',      name: 'LONGNOSE GAR',    zone: 'STUMP SWAMP',   prefDepth: -1.2,     bottomOffset: 0.65, jumpChance: 0.30, habit: 'AMBUSH',   favBaits: [1, 2], sizeClass: 2, picky: true,  rare: false, minHook: 1, hooks: [1, 2], staminaScale: 1.65, minKg: 1.20,  avgKg: 5.50,  wrKg: 19.50,  avgCm: 108, power: 1.20, scale: 1.25, priceMult: 1.7 },
      { area: 'home_lake', id: 'catfish',  name: 'CHANNEL CATFISH', zone: 'DEEP ROCKS',    prefDepth: 'BOTTOM', bottomOffset: 0.65, jumpChance: 0.00, habit: 'BOTTOM',   favBaits: [0, 3], sizeClass: 2, picky: true,  rare: false, minHook: 1, hooks: [1, 2], staminaScale: 1.75, minKg: 1.00,  avgKg: 4.50,  wrKg: 26.31,  avgCm: 70,  power: 1.22, scale: 1.40, priceMult: 1.4 },
      { area: 'home_lake', id: 'striper',  name: 'TROPHY STRIPER',  zone: 'DEEP ROCKS',    prefDepth: -4.2,     bottomOffset: 1.10, jumpChance: 0.15, habit: 'AMBUSH',   favBaits: [2, 3], sizeClass: 2, picky: true,  rare: false, minHook: 1, hooks: [1, 2], staminaScale: 1.85, minKg: 1.80,  avgKg: 7.50,  wrKg: 30.62,  avgCm: 86,  power: 1.34, scale: 1.56, priceMult: 1.8 },
      { area: 'home_lake', id: 'sturgeon', name: 'LAKE STURGEON',   zone: 'THE ABYSS',     prefDepth: 'BOTTOM', bottomOffset: 0.85, jumpChance: 0.12, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 2, picky: true,  rare: false, minHook: 2, hooks: [2],    staminaScale: 2.05, minKg: 5.00,  avgKg: 22.00, wrKg: 76.20,  avgCm: 148, power: 1.38, scale: 1.60, priceMult: 1.2 },
      { area: 'home_lake', id: 'goldbass', name: 'GOLDEN BASS',     zone: 'LILY SHALLOWS', prefDepth: -1.6,     bottomOffset: 0.70, jumpChance: 0.32, habit: 'JUMPER',   favBaits: [1],    sizeClass: 2, picky: true,  rare: true,  minHook: 1, hooks: [1, 2], staminaScale: 2.30, minKg: 5.90,  avgKg: 8.90,  wrKg: 13.15,  avgCm: 64,  power: 1.58, scale: 1.30, priceMult: 3.2 },
      { area: 'home_lake', id: 'ghostkoi', name: 'GHOST KOI',       zone: 'OLD BRIDGE',    prefDepth: -1.5,     bottomOffset: 0.75, jumpChance: 0.18, habit: 'SCHOOLER', favBaits: [0],    sizeClass: 2, picky: true,  rare: true,  minHook: 1, hooks: [1, 2], staminaScale: 2.60, minKg: 4.50,  avgKg: 11.50, wrKg: 20.41,  avgCm: 82,  power: 1.68, scale: 1.40, priceMult: 3.4 },
      { area: 'home_lake', id: 'oldmoss',  name: 'OLD MOSS',        zone: 'THE ABYSS',     prefDepth: 'BOTTOM', bottomOffset: 1.00, jumpChance: 0.08, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 2, picky: true,  rare: true,  minHook: 2, hooks: [2],    staminaScale: 1.70, minKg: 55.00, avgKg: 82.00, wrKg: 113.40, avgCm: 195, power: 2.20, scale: 2.30, priceMult: 1.5 },

      // --- FROST FJORD (15 SPECIES: 12 REAL ARCTIC + 3 FANTASY BOSSES) ---
      { area: 'frost_fjord', id: 'capelin',      name: 'CAPELIN',           zone: 'ICE SHELF',      prefDepth: -1.1,     bottomOffset: 0.55, jumpChance: 0.14, habit: 'SCHOOLER', favBaits: [0, 1], sizeClass: 0, picky: false, rare: false, minHook: 0, hooks: [0],    staminaScale: 0.90, minKg: 0.015,  avgKg: 0.03,   wrKg: 0.052,   avgCm: 16,  power: 0.58, scale: 0.74, priceMult: 6.5 },
      { area: 'frost_fjord', id: 'polarcod',     name: 'POLAR COD',         zone: 'ICE SHELF',      prefDepth: -1.5,     bottomOffset: 0.60, jumpChance: 0.06, habit: 'SCHOOLER', favBaits: [0, 2], sizeClass: 0, picky: false, rare: false, minHook: 0, hooks: [0],    staminaScale: 0.95, minKg: 0.025,  avgKg: 0.065,  wrKg: 0.43,    avgCm: 20,  power: 0.65, scale: 0.80, priceMult: 4.5 },
      { area: 'frost_fjord', id: 'mackerel',     name: 'ATLANTIC MACKEREL', zone: 'ICE SHELF',      prefDepth: -1.6,     bottomOffset: 0.70, jumpChance: 0.24, habit: 'SCHOOLER', favBaits: [1, 2], sizeClass: 0, picky: false, rare: false, minHook: 0, hooks: [0],    staminaScale: 1.15, minKg: 0.22,   avgKg: 0.62,   wrKg: 3.40,    avgCm: 36,  power: 0.92, scale: 0.98, priceMult: 2.4 },
      { area: 'frost_fjord', id: 'haddock',      name: 'HADDOCK',           zone: 'KELP COVE',      prefDepth: 'BOTTOM', bottomOffset: 0.75, jumpChance: 0.03, habit: 'BOTTOM',   favBaits: [0, 3], sizeClass: 1, picky: false, rare: false, minHook: 0, hooks: [0, 1], staminaScale: 1.35, minKg: 0.55,   avgKg: 1.90,   wrKg: 6.80,    avgCm: 52,  power: 0.98, scale: 1.12, priceMult: 2.2 },
      { area: 'frost_fjord', id: 'lumpfish',     name: 'LUMPFISH',          zone: 'KELP COVE',      prefDepth: 'BOTTOM', bottomOffset: 0.65, jumpChance: 0.02, habit: 'BOTTOM',   favBaits: [0, 3], sizeClass: 1, picky: false, rare: false, minHook: 0, hooks: [0, 1], staminaScale: 1.70, minKg: 1.10,   avgKg: 3.00,   wrKg: 9.50,    avgCm: 42,  power: 1.18, scale: 1.08, priceMult: 2.4 },
      { area: 'frost_fjord', id: 'char',         name: 'ARCTIC CHAR',       zone: 'GLACIER RUNOFF', prefDepth: -2.0,     bottomOffset: 0.80, jumpChance: 0.38, habit: 'JUMPER',   favBaits: [1, 2], sizeClass: 1, picky: false, rare: false, minHook: 0, hooks: [0, 1], staminaScale: 1.50, minKg: 0.60,   avgKg: 2.50,   wrKg: 14.77,   avgCm: 56,  power: 1.14, scale: 1.15, priceMult: 2.5 },
      { area: 'frost_fjord', id: 'redfish',      name: 'GOLDEN REDFISH',    zone: 'BASALT REEF',    prefDepth: -4.6,     bottomOffset: 1.10, jumpChance: 0.05, habit: 'AMBUSH',   favBaits: [2, 3], sizeClass: 1, picky: true,  rare: false, minHook: 0, hooks: [0, 1], staminaScale: 1.55, minKg: 0.60,   avgKg: 2.00,   wrKg: 15.00,   avgCm: 48,  power: 1.12, scale: 1.10, priceMult: 2.8 },
      { area: 'frost_fjord', id: 'pollock',      name: 'POLLOCK / SAITHE',  zone: 'FROST NARROWS',  prefDepth: -3.8,     bottomOffset: 1.05, jumpChance: 0.14, habit: 'AMBUSH',   favBaits: [2, 3], sizeClass: 1, picky: false, rare: false, minHook: 0, hooks: [0, 1], staminaScale: 1.65, minKg: 0.50,   avgKg: 2.60,   wrKg: 22.70,   avgCm: 64,  power: 1.24, scale: 1.26, priceMult: 2.3 },
      { area: 'frost_fjord', id: 'wolffish',     name: 'ATLANTIC WOLFFISH', zone: 'BASALT REEF',    prefDepth: 'BOTTOM', bottomOffset: 0.80, jumpChance: 0.06, habit: 'BOTTOM',   favBaits: [2, 3], sizeClass: 2, picky: true,  rare: false, minHook: 1, hooks: [1, 2], staminaScale: 1.85, minKg: 0.90,   avgKg: 3.00,   wrKg: 23.58,   avgCm: 76,  power: 1.38, scale: 1.36, priceMult: 2.9 },
      { area: 'frost_fjord', id: 'halibut',      name: 'GREENLAND HALIBUT', zone: 'FJORD TRENCH',   prefDepth: 'BOTTOM', bottomOffset: 0.70, jumpChance: 0.03, habit: 'BOTTOM',   favBaits: [3, 0], sizeClass: 2, picky: true,  rare: false, minHook: 1, hooks: [1, 2], staminaScale: 2.05, minKg: 2.50,   avgKg: 9.50,   wrKg: 25.00,   avgCm: 82,  power: 1.48, scale: 1.48, priceMult: 2.5 },
      { area: 'frost_fjord', id: 'cod',          name: 'ATLANTIC COD',      zone: 'BASALT REEF',    prefDepth: 'BOTTOM', bottomOffset: 0.95, jumpChance: 0.04, habit: 'BOTTOM',   favBaits: [3, 2], sizeClass: 2, picky: false, rare: false, minHook: 1, hooks: [1, 2], staminaScale: 1.90, minKg: 1.50,   avgKg: 6.50,   wrKg: 47.03,   avgCm: 85,  power: 1.34, scale: 1.44, priceMult: 2.2 },
      { area: 'frost_fjord', id: 'gshark',       name: 'GREENLAND SHARK',   zone: 'FJORD TRENCH',   prefDepth: 'BOTTOM', bottomOffset: 1.30, jumpChance: 0.02, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: true,  rare: false, minHook: 2, hooks: [2, 3], staminaScale: 2.50, minKg: 140.00, avgKg: 400.00, wrKg: 775.00,  avgCm: 390, power: 2.55, scale: 2.35, priceMult: 1.55, bossTrait: 'SLEEPER_GIANT' },
      { area: 'frost_fjord', id: 'popcornlump',  name: 'POPCORN LUMPFISH',  zone: 'KELP COVE',      prefDepth: 'BOTTOM', bottomOffset: 0.65, jumpChance: 0.04, habit: 'BOTTOM',   favBaits: [0],    sizeClass: 2, picky: true,  rare: true,  minHook: 1, hooks: [1, 2], staminaScale: 3.30, minKg: 1.40,   avgKg: 3.20,   wrKg: 15.00,   avgCm: 44,  power: 1.78, scale: 1.25, priceMult: 4.8,  bossTrait: 'SUCTION_ANCHOR', requiresSpecialBait: true, requiresSpecialLine: 'popcorn' },
      { area: 'frost_fjord', id: 'werewolffish', name: 'WEREWOLFFISH',      zone: 'BASALT REEF',    prefDepth: 'BOTTOM', bottomOffset: 0.90, jumpChance: 0.14, habit: 'AMBUSH',   favBaits: [2, 3], sizeClass: 2, picky: true,  rare: true,  minHook: 2, hooks: [2, 3], staminaScale: 2.40, minKg: 4.20,   avgKg: 9.00,   wrKg: 70.74,   avgCm: 138, power: 2.15, scale: 1.78, priceMult: 4.2,  bossTrait: 'FRAY_BRUISER' },
      { area: 'frost_fjord', id: 'redwoodshark', name: 'REDWOOD SHARK',     zone: 'FJORD TRENCH',   prefDepth: 'BOTTOM', bottomOffset: 1.45, jumpChance: 0.01, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: true,  rare: true,  minHook: 3, hooks: [3],    staminaScale: 3.00, minKg: 900.00, avgKg: 1400.0, wrKg: 2000.0,  avgCm: 540, power: 3.35, scale: 2.75, priceMult: 2.10, bossTrait: 'LEVIATHAN' },

      // --- RETURN-LATER SECRET BOSSES: HOME LAKE (3) & FROST FJORD (3) ---
      { area: 'home_lake',   id: 'lake_dredger',  name: 'BURIED SILT GAR [SECRET]',     zone: 'STUMP SWAMP',  prefDepth: 'BOTTOM', bottomOffset: 1.00, jumpChance: 0.06, habit: 'BOTTOM', favBaits: [3, 0], sizeClass: 3, picky: true, rare: true, secretReturn: true, isGeometric: true, reqTool: 'dredge',                   minHook: 2, hooks: [2, 3], staminaScale: 2.85, minKg: 110,  avgKg: 190,  wrKg: 360,   avgCm: 240, power: 2.65, scale: 2.05, priceMult: 3.1, bossTrait: 'FRAY_BRUISER',  triShape: 'long',  triCol: 0x6b5636, triAccent: 0x8ae868 },
      { area: 'home_lake',   id: 'rift_angler',   name: 'RIFT LANTERN [SECRET]',        zone: 'THE ABYSS',    prefDepth: 'BOTTOM', bottomOffset: 1.40, jumpChance: 0.03, habit: 'BOTTOM', favBaits: [3],    sizeClass: 3, picky: true, rare: true, secretReturn: true, isGeometric: true, reqSuitLevel: 1,                  minHook: 3, hooks: [3, 4], staminaScale: 3.10, minKg: 950,  avgKg: 1650, wrKg: 3400,  avgCm: 310, power: 3.60, scale: 2.20, priceMult: 3.2, bossTrait: 'SLEEPER_GIANT', triShape: 'weird', triCol: 0xb642ff, triAccent: 0x3df5ff },
      { area: 'home_lake',   id: 'lake_monolith', name: 'SUNKEN MONOLITH EEL [SECRET]', zone: 'THE ABYSS',    prefDepth: 'BOTTOM', bottomOffset: 1.50, jumpChance: 0.02, habit: 'BOTTOM', favBaits: [3],    sizeClass: 3, picky: true, rare: true, secretReturn: true, isGeometric: true, reqSuitLevel: 1, reqTool: 'resonator', minHook: 4, hooks: [4],    staminaScale: 3.45, minKg: 2400, avgKg: 3800, wrKg: 6800,  avgCm: 520, power: 4.50, scale: 2.60, priceMult: 3.6, bossTrait: 'LEVIATHAN',     triShape: 'long',  triCol: 0x26293d, triAccent: 0xffd24c },
      { area: 'frost_fjord', id: 'fjord_halite',  name: 'GLACIAL SALT SHARK [SECRET]',  zone: 'BASALT REEF',  prefDepth: 'BOTTOM', bottomOffset: 1.35, jumpChance: 0.04, habit: 'BOTTOM', favBaits: [3, 2], sizeClass: 3, picky: true, rare: true, secretReturn: true, isGeometric: true, reqTool: 'beacon',                   minHook: 3, hooks: [3],    staminaScale: 3.25, minKg: 1100, avgKg: 1950, wrKg: 3200,  avgCm: 440, power: 3.70, scale: 2.40, priceMult: 3.8, bossTrait: 'FRAY_BRUISER',  triShape: 'disc',  triCol: 0x8ef5ee, triAccent: 0xffffff },
      { area: 'frost_fjord', id: 'cryo_seraph',   name: 'CRYO HALOCLINE RAY [SECRET]',  zone: 'FJORD TRENCH', prefDepth: 'BOTTOM', bottomOffset: 1.60, jumpChance: 0.04, habit: 'BOTTOM', favBaits: [3],    sizeClass: 3, picky: true, rare: true, secretReturn: true, isGeometric: true, reqSuitLevel: 2,                  minHook: 4, hooks: [4],    staminaScale: 3.60, minKg: 3400, avgKg: 5200, wrKg: 8900,  avgCm: 480, power: 5.20, scale: 2.50, priceMult: 4.0, bossTrait: 'SLEEPER_GIANT', triShape: 'weird', triCol: 0x63f5ff, triAccent: 0xff42b8 },
      { area: 'frost_fjord', id: 'hadal_kraken',  name: 'TRENCH SPINE [SECRET]',        zone: 'FJORD TRENCH', prefDepth: 'BOTTOM', bottomOffset: 1.80, jumpChance: 0.02, habit: 'BOTTOM', favBaits: [3],    sizeClass: 3, picky: true, rare: true, secretReturn: true, isGeometric: true, reqSuitLevel: 2, reqTool: 'resonator', minHook: 4, hooks: [4],    staminaScale: 4.00, minKg: 6000, avgKg: 8500, wrKg: 13500, avgCm: 720, power: 6.40, scale: 2.90, priceMult: 4.5, bossTrait: 'LEVIATHAN',     triShape: 'long',  triCol: 0x1e2b45, triAccent: 0xff5a36 },

      // --- ZONE 3: MISTY BAYOU [DRAFT] (12 CORE + 2 SECRET = 14) ---
      { area: 'misty_bayou', id: 'by_minnow',  name: 'SWAMP DART [TMP]',       zone: 'CYPRESS SHALLOWS', prefDepth: -1.1,     bottomOffset: 0.5, jumpChance: 0.14, habit: 'SCHOOLER', favBaits: [0, 1], sizeClass: 0, picky: false, rare: false, isDraft: true, isGeometric: true, minHook: 0, hooks: [0],    staminaScale: 1.2, minKg: 0.4,   avgKg: 1.1,   wrKg: 3.5,    avgCm: 28,  power: 1.00, scale: 0.90, priceMult: 2.8, triShape: 'dart',  triCol: 0x6ea64c, triAccent: 0xd9e878 },
      { area: 'misty_bayou', id: 'by_shad',    name: 'CYPRESS SHAD [TMP]',     zone: 'CYPRESS SHALLOWS', prefDepth: -1.3,     bottomOffset: 0.5, jumpChance: 0.18, habit: 'SCHOOLER', favBaits: [0, 2], sizeClass: 0, picky: false, rare: false, isDraft: true, isGeometric: true, minHook: 0, hooks: [0],    staminaScale: 1.3, minKg: 0.5,   avgKg: 1.6,   wrKg: 5.2,    avgCm: 34,  power: 1.08, scale: 0.96, priceMult: 2.7, triShape: 'dart',  triCol: 0x7cb868, triAccent: 0xf0ffaa },
      { area: 'misty_bayou', id: 'by_bowfin',  name: 'MUD BOWFIN [TMP]',       zone: 'CYPRESS SHALLOWS', prefDepth: -1.8,     bottomOffset: 0.6, jumpChance: 0.18, habit: 'AMBUSH',   favBaits: [1, 2], sizeClass: 1, picky: false, rare: false, isDraft: true, isGeometric: true, minHook: 0, hooks: [0, 1], staminaScale: 1.6, minKg: 1.2,   avgKg: 3.8,   wrKg: 12.0,   avgCm: 62,  power: 1.35, scale: 1.20, priceMult: 2.6, triShape: 'long',  triCol: 0x4b5c2c, triAccent: 0xa8c254 },
      { area: 'misty_bayou', id: 'by_drum',    name: 'MARSH DRUM [TMP]',       zone: 'CYPRESS SHALLOWS', prefDepth: -2.4,     bottomOffset: 0.7, jumpChance: 0.08, habit: 'BOTTOM',   favBaits: [0, 3], sizeClass: 1, picky: false, rare: false, isDraft: true, isGeometric: true, minHook: 0, hooks: [0, 1], staminaScale: 1.8, minKg: 2.5,   avgKg: 8.5,   wrKg: 26.0,   avgCm: 74,  power: 1.50, scale: 1.34, priceMult: 2.6, triShape: 'disc',  triCol: 0x627352, triAccent: 0xd9c282 },
      { area: 'misty_bayou', id: 'by_spoon',   name: 'BOG PADDLE [TMP]',       zone: 'FOG CHANNEL',      prefDepth: -3.2,     bottomOffset: 0.8, jumpChance: 0.08, habit: 'BOTTOM',   favBaits: [2, 3], sizeClass: 2, picky: false, rare: false, isDraft: true, isGeometric: true, minHook: 1, hooks: [1, 2], staminaScale: 2.0, minKg: 4.0,   avgKg: 15.0,  wrKg: 48.0,   avgCm: 118, power: 1.65, scale: 1.55, priceMult: 2.4, triShape: 'long',  triCol: 0x5c6652, triAccent: 0x9eb89c },
      { area: 'misty_bayou', id: 'by_eel',     name: 'REED EEL [TMP]',         zone: 'FOG CHANNEL',      prefDepth: -4.2,     bottomOffset: 0.8, jumpChance: 0.12, habit: 'AMBUSH',   favBaits: [2, 3], sizeClass: 2, picky: false, rare: false, isDraft: true, isGeometric: true, minHook: 1, hooks: [1, 2], staminaScale: 2.1, minKg: 5.5,   avgKg: 19.0,  wrKg: 56.0,   avgCm: 142, power: 1.78, scale: 1.62, priceMult: 2.7, triShape: 'long',  triCol: 0x3a4f38, triAccent: 0xc2ff6e },
      { area: 'misty_bayou', id: 'by_cat',     name: 'BAYOU FLATHEAD [TMP]',   zone: 'MUD HOLLOW',       prefDepth: 'BOTTOM', bottomOffset: 0.8, jumpChance: 0.04, habit: 'BOTTOM',   favBaits: [0, 3], sizeClass: 2, picky: true,  rare: false, isDraft: true, isGeometric: true, minHook: 1, hooks: [1, 2], staminaScale: 2.2, minKg: 6.0,   avgKg: 24.0,  wrKg: 68.0,   avgCm: 110, power: 1.80, scale: 1.60, priceMult: 2.6, triShape: 'disc',  triCol: 0x6b5636, triAccent: 0xc29e5e },
      { area: 'misty_bayou', id: 'by_snapper', name: 'MOSS SNAPPER [TMP]',     zone: 'MUD HOLLOW',       prefDepth: 'BOTTOM', bottomOffset: 0.7, jumpChance: 0.05, habit: 'BOTTOM',   favBaits: [3, 0], sizeClass: 2, picky: false, rare: false, isDraft: true, isGeometric: true, minHook: 2, hooks: [2],    staminaScale: 2.3, minKg: 10.0,  avgKg: 32.0,  wrKg: 88.0,   avgCm: 84,  power: 1.95, scale: 1.48, priceMult: 2.7, triShape: 'disc',  triCol: 0x3c4a2e, triAccent: 0x739c44 },
      { area: 'misty_bayou', id: 'by_gar',     name: 'GATOR GAR [TMP]',        zone: 'FOG CHANNEL',      prefDepth: -1.6,     bottomOffset: 0.7, jumpChance: 0.25, habit: 'AMBUSH',   favBaits: [1, 2], sizeClass: 2, picky: true,  rare: false, isDraft: true, isGeometric: true, minHook: 2, hooks: [2, 3], staminaScale: 2.6, minKg: 32.0,  avgKg: 85.0,  wrKg: 210.0,  avgCm: 230, power: 2.20, scale: 2.10, priceMult: 2.5, triShape: 'long',  triCol: 0x3b4d29, triAccent: 0x85a64e },
      { area: 'misty_bayou', id: 'by_bull',    name: 'SWAMP BULLSHARK [TMP]',  zone: 'MUD HOLLOW',       prefDepth: 'BOTTOM', bottomOffset: 1.0, jumpChance: 0.10, habit: 'AMBUSH',   favBaits: [2, 3], sizeClass: 3, picky: true,  rare: false, isDraft: true, isGeometric: true, minHook: 2, hooks: [2, 3], staminaScale: 2.8, minKg: 160.0, avgKg: 390.0, wrKg: 780.0,  avgCm: 270, power: 2.65, scale: 2.22, priceMult: 2.6, triShape: 'weird', triCol: 0x45543e, triAccent: 0xd9a84c },
      { area: 'misty_bayou', id: 'by_albino',  name: 'PALE CYPRESS KOI [TMP]', zone: 'CYPRESS SHALLOWS', prefDepth: -1.8,     bottomOffset: 0.7, jumpChance: 0.16, habit: 'SCHOOLER', favBaits: [0, 1], sizeClass: 2, picky: true,  rare: true,  isDraft: true, isGeometric: true, minHook: 1, hooks: [1, 2], staminaScale: 2.7, minKg: 18.0,  avgKg: 42.0,  wrKg: 82.0,   avgCm: 112, power: 2.25, scale: 1.65, priceMult: 3.9, triShape: 'disc',  triCol: 0xdce8cc, triAccent: 0x8ae868 },
      { area: 'misty_bayou', id: 'by_boss',    name: 'SWAMP SOVEREIGN [TMP]',  zone: 'MUD HOLLOW',       prefDepth: 'BOTTOM', bottomOffset: 1.2, jumpChance: 0.12, habit: 'AMBUSH',   favBaits: [3, 2], sizeClass: 3, picky: true,  rare: true,  isDraft: true, isGeometric: true, minHook: 3, hooks: [3],    staminaScale: 3.1, minKg: 720.0, avgKg: 1250.0,wrKg: 2100.0, avgCm: 360, power: 3.15, scale: 2.50, priceMult: 3.5, bossTrait: 'FRAY_BRUISER', triShape: 'weird', triCol: 0x2c6e26, triAccent: 0x9eff52 },
      { area: 'misty_bayou', id: 'by_sec_salt',name: 'SALT-SEALED STURGEON [SECRET]', zone: 'MUD HOLLOW', prefDepth: 'BOTTOM', bottomOffset: 1.3, jumpChance: 0.04, habit: 'BOTTOM', favBaits: [3], sizeClass: 3, picky: true, rare: true, secretReturn: true, isGeometric: true, reqTool: 'beacon',    minHook: 3, hooks: [3, 4], staminaScale: 3.3, minKg: 1500, avgKg: 2400, wrKg: 4100, avgCm: 380, power: 3.95, scale: 2.55, priceMult: 3.9, bossTrait: 'SLEEPER_GIANT', triShape: 'long',  triCol: 0x628c68, triAccent: 0x8ef5ee },
      { area: 'misty_bayou', id: 'by_sec_rune',name: 'RUNE-ROOT HYDRA [SECRET]',      zone: 'MUD HOLLOW', prefDepth: 'BOTTOM', bottomOffset: 1.5, jumpChance: 0.05, habit: 'BOTTOM', favBaits: [3], sizeClass: 3, picky: true, rare: true, secretReturn: true, isGeometric: true, reqTool: 'resonator', minHook: 4, hooks: [4],    staminaScale: 3.7, minKg: 4200, avgKg: 6600, wrKg: 9800, avgCm: 520, power: 5.10, scale: 2.80, priceMult: 4.4, bossTrait: 'LEVIATHAN',     triShape: 'weird', triCol: 0x1e401d, triAccent: 0xffd24c },

      // --- ZONE 4: THE DEAD SEA [DRAFT] (12 CORE + 2 SECRET = 14) ---
      { area: 'dead_sea', id: 'ds_brinelet', name: 'SALT BRINELET [TMP]',      zone: 'SALT FLATS',     prefDepth: -1.4,     bottomOffset: 0.5, jumpChance: 0.16, habit: 'SCHOOLER', favBaits: [0, 1], sizeClass: 0, picky: false, rare: false, isDraft: true, isGeometric: true, minHook: 0, hooks: [0],    staminaScale: 1.4, minKg: 1.0,   avgKg: 2.8,   wrKg: 9.0,    avgCm: 34,  power: 1.25, scale: 0.95, priceMult: 3.5, triShape: 'dart',  triCol: 0xb8f0eb, triAccent: 0xffffff },
      { area: 'dead_sea', id: 'ds_glint',    name: 'CRYSTAL GLINT [TMP]',      zone: 'SALT FLATS',     prefDepth: -1.8,     bottomOffset: 0.5, jumpChance: 0.22, habit: 'SCHOOLER', favBaits: [0, 2], sizeClass: 0, picky: false, rare: false, isDraft: true, isGeometric: true, minHook: 0, hooks: [0],    staminaScale: 1.5, minKg: 1.4,   avgKg: 4.2,   wrKg: 13.0,   avgCm: 40,  power: 1.35, scale: 1.02, priceMult: 3.4, triShape: 'dart',  triCol: 0xe6ffff, triAccent: 0x63f5ff },
      { area: 'dead_sea', id: 'ds_shard',    name: 'HALITE SHARD [TMP]',       zone: 'SALT FLATS',     prefDepth: -2.2,     bottomOffset: 0.6, jumpChance: 0.22, habit: 'JUMPER',   favBaits: [1, 2], sizeClass: 1, picky: false, rare: false, isDraft: true, isGeometric: true, minHook: 0, hooks: [0, 1], staminaScale: 1.8, minKg: 3.5,   avgKg: 11.0,  wrKg: 34.0,   avgCm: 56,  power: 1.55, scale: 1.18, priceMult: 3.3, triShape: 'disc',  triCol: 0x73dad6, triAccent: 0xf0ffff },
      { area: 'dead_sea', id: 'ds_skimmer',  name: 'ALKALI SKIMMER [TMP]',     zone: 'SALT FLATS',     prefDepth: -1.5,     bottomOffset: 0.6, jumpChance: 0.26, habit: 'JUMPER',   favBaits: [1, 2], sizeClass: 1, picky: false, rare: false, isDraft: true, isGeometric: true, minHook: 0, hooks: [0, 1], staminaScale: 1.9, minKg: 5.5,   avgKg: 16.0,  wrKg: 46.0,   avgCm: 68,  power: 1.65, scale: 1.28, priceMult: 3.4, triShape: 'dart',  triCol: 0xc2d6cc, triAccent: 0xffd28a },
      { area: 'dead_sea', id: 'ds_drifter',  name: 'ALKALI DRIFTER [TMP]',     zone: 'CRYSTAL SHELF',  prefDepth: -5.5,     bottomOffset: 0.8, jumpChance: 0.08, habit: 'AMBUSH',   favBaits: [2, 3], sizeClass: 2, picky: false, rare: false, isDraft: true, isGeometric: true, minHook: 1, hooks: [1, 2], staminaScale: 2.2, minKg: 14.0,  avgKg: 42.0,  wrKg: 115.0,  avgCm: 92,  power: 1.90, scale: 1.45, priceMult: 3.2, triShape: 'disc',  triCol: 0xd9e8e6, triAccent: 0x52c2cf },
      { area: 'dead_sea', id: 'ds_lance',    name: 'MIRAGE LANCE [TMP]',       zone: 'CRYSTAL SHELF',  prefDepth: -4.2,     bottomOffset: 0.8, jumpChance: 0.18, habit: 'AMBUSH',   favBaits: [2],    sizeClass: 2, picky: true,  rare: false, isDraft: true, isGeometric: true, minHook: 1, hooks: [1, 2], staminaScale: 2.4, minKg: 22.0,  avgKg: 64.0,  wrKg: 165.0,  avgCm: 145, power: 2.15, scale: 1.72, priceMult: 3.5, triShape: 'long',  triCol: 0xe6d4a8, triAccent: 0x63f5ff },
      { area: 'dead_sea', id: 'ds_carapace', name: 'SALT CARAPACE [TMP]',      zone: 'CRYSTAL SHELF',  prefDepth: 'BOTTOM', bottomOffset: 0.8, jumpChance: 0.04, habit: 'BOTTOM',   favBaits: [0, 3], sizeClass: 2, picky: false, rare: false, isDraft: true, isGeometric: true, minHook: 2, hooks: [2],    staminaScale: 2.5, minKg: 35.0,  avgKg: 98.0,  wrKg: 240.0,  avgCm: 132, power: 2.30, scale: 1.76, priceMult: 3.2, triShape: 'disc',  triCol: 0xb0d1ce, triAccent: 0xffe4a8 },
      { area: 'dead_sea', id: 'ds_crust',    name: 'CRUST DEVOURER [TMP]',     zone: 'SINKHOLE BASIN', prefDepth: 'BOTTOM', bottomOffset: 0.9, jumpChance: 0.04, habit: 'BOTTOM',   favBaits: [3, 0], sizeClass: 2, picky: true,  rare: false, isDraft: true, isGeometric: true, minHook: 2, hooks: [2, 3], staminaScale: 2.7, minKg: 75.0,  avgKg: 210.0, wrKg: 460.0,  avgCm: 185, power: 2.50, scale: 1.92, priceMult: 3.1, triShape: 'disc',  triCol: 0x99bfb8, triAccent: 0xf7e7c4 },
      { area: 'dead_sea', id: 'ds_serpent',  name: 'SALT SERPENT [TMP]',       zone: 'SINKHOLE BASIN', prefDepth: 'BOTTOM', bottomOffset: 1.0, jumpChance: 0.08, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: false, rare: false, isDraft: true, isGeometric: true, minHook: 2, hooks: [2, 3], staminaScale: 2.9, minKg: 140.0, avgKg: 360.0, wrKg: 780.0,  avgCm: 280, power: 2.75, scale: 2.20, priceMult: 3.0, triShape: 'long',  triCol: 0xc2e6e3, triAccent: 0xffd28a },
      { area: 'dead_sea', id: 'ds_spirefin', name: 'SPIREFIN TITAN [TMP]',     zone: 'SINKHOLE BASIN', prefDepth: 'BOTTOM', bottomOffset: 1.1, jumpChance: 0.08, habit: 'AMBUSH',   favBaits: [2, 3], sizeClass: 3, picky: true,  rare: false, isDraft: true, isGeometric: true, minHook: 3, hooks: [3],    staminaScale: 3.0, minKg: 320.0, avgKg: 720.0, wrKg: 1450.0, avgCm: 310, power: 3.05, scale: 2.32, priceMult: 3.2, triShape: 'weird', triCol: 0x73c9cf, triAccent: 0xfff0b8 },
      { area: 'dead_sea', id: 'ds_crown',    name: 'OPAL HALITE RAY [TMP]',    zone: 'CRYSTAL SHELF',  prefDepth: -6.0,     bottomOffset: 0.9, jumpChance: 0.14, habit: 'JUMPER',   favBaits: [1, 2], sizeClass: 2, picky: true,  rare: true,  isDraft: true, isGeometric: true, minHook: 2, hooks: [2, 3], staminaScale: 2.9, minKg: 65.0,  avgKg: 150.0, wrKg: 310.0,  avgCm: 175, power: 2.70, scale: 1.88, priceMult: 4.5, triShape: 'disc',  triCol: 0xf0ffff, triAccent: 0xff82e8 },
      { area: 'dead_sea', id: 'ds_boss',     name: 'DEAD SEA LEVIATHAN [TMP]', zone: 'SINKHOLE BASIN', prefDepth: 'BOTTOM', bottomOffset: 1.3, jumpChance: 0.04, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: true,  rare: true,  isDraft: true, isGeometric: true, minHook: 3, hooks: [3, 4], staminaScale: 3.3, minKg: 1050.0,avgKg: 1850.0,wrKg: 3100.0, avgCm: 390, power: 3.45, scale: 2.60, priceMult: 4.1, bossTrait: 'SLEEPER_GIANT', triShape: 'weird', triCol: 0x54f0e8, triAccent: 0xfff3b8 },
      { area: 'dead_sea', id: 'ds_sec_brine',name: 'HALOCLINE SERPENT [SECRET]',zone:'SINKHOLE BASIN', prefDepth: 'BOTTOM', bottomOffset: 1.4, jumpChance: 0.04, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: true,  rare: true,  secretReturn: true, isGeometric: true, reqSuitLevel: 1,                  minHook: 4, hooks: [4], staminaScale: 3.5, minKg: 2200, avgKg: 3600, wrKg: 5800,  avgCm: 480, power: 4.45, scale: 2.70, priceMult: 4.4, bossTrait: 'SLEEPER_GIANT', triShape: 'long',  triCol: 0x8ef5ee, triAccent: 0xb642ff },
      { area: 'dead_sea', id: 'ds_sec_rune', name: 'OBELISK SALT WYRM [SECRET]',zone:'SINKHOLE BASIN', prefDepth: 'BOTTOM', bottomOffset: 1.6, jumpChance: 0.03, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: true,  rare: true,  secretReturn: true, isGeometric: true, reqTool: 'resonator',              minHook: 4, hooks: [4], staminaScale: 3.9, minKg: 5200, avgKg: 7900, wrKg: 11800, avgCm: 620, power: 5.55, scale: 2.90, priceMult: 4.8, bossTrait: 'LEVIATHAN',     triShape: 'weird', triCol: 0xd9f7f4, triAccent: 0xffd24c },

      // --- ZONE 5: THE BRINE POOL [DRAFT - FANTASY, SUIT MK.I] (12 CORE + 2 SECRET = 14) ---
      { area: 'brine_pool', id: 'bp_spark',   name: 'BRINE SPARK [TMP]',       zone: 'CHEMO SHELF',    prefDepth: -1.6,     bottomOffset: 0.5, jumpChance: 0.16, habit: 'SCHOOLER', favBaits: [0, 1], sizeClass: 0, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 0, hooks: [0],    staminaScale: 1.5, minKg: 2.5,    avgKg: 7.5,   wrKg: 22.0,   avgCm: 42,  power: 1.45, scale: 0.96, priceMult: 4.3, triShape: 'dart',  triCol: 0xd98aff, triAccent: 0x63f5ff },
      { area: 'brine_pool', id: 'bp_veil',    name: 'VEIL SPRITE [TMP]',       zone: 'CHEMO SHELF',    prefDepth: -2.2,     bottomOffset: 0.6, jumpChance: 0.18, habit: 'SCHOOLER', favBaits: [0, 2], sizeClass: 1, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 0, hooks: [0, 1], staminaScale: 1.7, minKg: 6.0,    avgKg: 18.0,  wrKg: 48.0,   avgCm: 54,  power: 1.65, scale: 1.08, priceMult: 4.2, triShape: 'weird', triCol: 0xa45eff, triAccent: 0xff7ae0 },
      { area: 'brine_pool', id: 'bp_mote',    name: 'HALO MOTE [TMP]',         zone: 'CHEMO SHELF',    prefDepth: -2.0,     bottomOffset: 0.6, jumpChance: 0.14, habit: 'SCHOOLER', favBaits: [0, 1], sizeClass: 1, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 1, hooks: [1, 2], staminaScale: 1.9, minKg: 15.0,   avgKg: 38.0,  wrKg: 95.0,   avgCm: 66,  power: 1.80, scale: 1.12, priceMult: 4.2, triShape: 'weird', triCol: 0xc97aff, triAccent: 0x63f5ff },
      { area: 'brine_pool', id: 'bp_jelly',   name: 'SPORE DRIFTER [TMP]',     zone: 'CHEMO SHELF',    prefDepth: -3.4,     bottomOffset: 0.7, jumpChance: 0.10, habit: 'BOTTOM',   favBaits: [0, 3], sizeClass: 1, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 1, hooks: [1, 2], staminaScale: 2.1, minKg: 26.0,   avgKg: 68.0,  wrKg: 165.0,  avgCm: 92,  power: 2.00, scale: 1.38, priceMult: 4.1, triShape: 'disc',  triCol: 0x7b42bd, triAccent: 0x52ffca },
      { area: 'brine_pool', id: 'bp_prism',   name: 'PRISM RAY [TMP]',         zone: 'CHEMO SHELF',    prefDepth: -4.8,     bottomOffset: 0.8, jumpChance: 0.20, habit: 'JUMPER',   favBaits: [1, 2], sizeClass: 2, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 2, hooks: [2, 3], staminaScale: 2.3, minKg: 42.0,   avgKg: 110.0, wrKg: 280.0,  avgCm: 135, power: 2.20, scale: 1.55, priceMult: 4.0, triShape: 'disc',  triCol: 0x8c3eff, triAccent: 0x42ffd9 },
      { area: 'brine_pool', id: 'bp_eelp',    name: 'PHANTOM EEL [TMP]',       zone: 'HALOCLINE RIM',  prefDepth: -9.0,     bottomOffset: 1.0, jumpChance: 0.08, habit: 'AMBUSH',   favBaits: [2, 3], sizeClass: 2, picky: true,  rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 2, hooks: [2, 3], staminaScale: 2.7, minKg: 95.0,   avgKg: 240.0, wrKg: 590.0,  avgCm: 240, power: 2.60, scale: 1.95, priceMult: 4.1, triShape: 'long',  triCol: 0x4f2499, triAccent: 0xff62e0 },
      { area: 'brine_pool', id: 'bp_fang',    name: 'RIFT FANG [TMP]',         zone: 'HALOCLINE RIM',  prefDepth: -12.0,    bottomOffset: 1.0, jumpChance: 0.14, habit: 'AMBUSH',   favBaits: [2, 3], sizeClass: 2, picky: true,  rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 3, hooks: [3],    staminaScale: 2.8, minKg: 160.0,  avgKg: 380.0, wrKg: 820.0,  avgCm: 215, power: 2.85, scale: 2.02, priceMult: 4.2, triShape: 'weird', triCol: 0x5c1a8c, triAccent: 0xffe066 },
      { area: 'brine_pool', id: 'bp_maw',     name: 'BRINE MAW [TMP]',         zone: 'HALOCLINE RIM',  prefDepth: 'BOTTOM', bottomOffset: 1.1, jumpChance: 0.05, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: true,  rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 3, hooks: [3, 4], staminaScale: 3.0, minKg: 220.0,  avgKg: 520.0, wrKg: 1150.0, avgCm: 265, power: 3.00, scale: 2.15, priceMult: 3.8, triShape: 'weird', triCol: 0x731d99, triAccent: 0x7ce8ff },
      { area: 'brine_pool', id: 'bp_lantern', name: 'VOID LANTERN [TMP]',      zone: 'BRINE ABYSS',    prefDepth: 'BOTTOM', bottomOffset: 1.2, jumpChance: 0.03, habit: 'BOTTOM',   favBaits: [3, 0], sizeClass: 3, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 3, hooks: [3, 4], staminaScale: 3.2, minKg: 380.0,  avgKg: 840.0, wrKg: 1750.0, avgCm: 290, power: 3.30, scale: 2.25, priceMult: 3.9, triShape: 'disc',  triCol: 0x2f185e, triAccent: 0xffd24c },
      { area: 'brine_pool', id: 'bp_drake',   name: 'ETHER DRAKE [TMP]',       zone: 'BRINE ABYSS',    prefDepth: 'BOTTOM', bottomOffset: 1.3, jumpChance: 0.10, habit: 'AMBUSH',   favBaits: [2, 3], sizeClass: 3, picky: true,  rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 3, hooks: [3, 4], staminaScale: 3.3, minKg: 560.0,  avgKg: 1150.0,wrKg: 2300.0, avgCm: 380, power: 3.50, scale: 2.45, priceMult: 4.0, triShape: 'long',  triCol: 0x6224bd, triAccent: 0x52ffca },
      { area: 'brine_pool', id: 'bp_seraph',  name: 'ASTRAL RAY [TMP]',        zone: 'HALOCLINE RIM',  prefDepth: -10.0,    bottomOffset: 1.1, jumpChance: 0.16, habit: 'JUMPER',   favBaits: [1, 2], sizeClass: 3, picky: true,  rare: true,  isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 3, hooks: [3, 4], staminaScale: 3.4, minKg: 720.0,  avgKg: 1450.0,wrKg: 2600.0, avgCm: 350, power: 3.70, scale: 2.38, priceMult: 5.0, triShape: 'disc',  triCol: 0xff62e0, triAccent: 0x63f5ff },
      { area: 'brine_pool', id: 'bp_boss',    name: 'HALOCLINE HYDRA [TMP]',   zone: 'BRINE ABYSS',    prefDepth: 'BOTTOM', bottomOffset: 1.5, jumpChance: 0.06, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: true,  rare: true,  isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 4, hooks: [4],    staminaScale: 3.6, minKg: 1400.0, avgKg: 2200.0,wrKg: 3200.0, avgCm: 430, power: 3.90, scale: 2.65, priceMult: 4.8, bossTrait: 'LEVIATHAN', triShape: 'weird', triCol: 0xd93eff, triAccent: 0x52f5ff },
      { area: 'brine_pool', id: 'bp_sec_rune', name: 'OBSIDIAN CHIMERA [SECRET]',zone:'BRINE ABYSS',   prefDepth: 'BOTTOM', bottomOffset: 1.6, jumpChance: 0.05, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: true,  rare: true,  secretReturn: true, isGeometric: true, reqSuitLevel: 1, reqTool: 'resonator', minHook: 4, hooks: [4], staminaScale: 3.8, minKg: 3800, avgKg: 5900,  wrKg: 8900,  avgCm: 540, power: 5.20, scale: 2.75, priceMult: 5.0, bossTrait: 'FRAY_BRUISER', triShape: 'weird', triCol: 0x261242, triAccent: 0xffd24c },
      { area: 'brine_pool', id: 'bp_sec_hadal',name: 'THERMAL SERAPH [SECRET]',  zone:'BRINE ABYSS',   prefDepth: 'BOTTOM', bottomOffset: 1.7, jumpChance: 0.03, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: true,  rare: true,  secretReturn: true, isGeometric: true, reqSuitLevel: 2,                      minHook: 4, hooks: [4], staminaScale: 4.2, minKg: 7200, avgKg: 10800, wrKg: 15200, avgCm: 680, power: 6.10, scale: 2.95, priceMult: 5.4, bossTrait: 'LEVIATHAN',    triShape: 'long',  triCol: 0x8f24ff, triAccent: 0xff4b2b },

      // --- ZONE 6: MONOLITH BASIN [DRAFT - FANTASY, SUIT MK.I] (12 CORE + 2 SECRET = 14) ---
      { area: 'monolith_basin', id: 'mb_pebble',   name: 'RUNE PEBBLE [TMP]',     zone: 'PILLAR FIELD',  prefDepth: -1.8,     bottomOffset: 0.5, jumpChance: 0.14, habit: 'SCHOOLER', favBaits: [0, 1], sizeClass: 0, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 0, hooks: [0],    staminaScale: 1.6, minKg: 4.0,    avgKg: 12.0,   wrKg: 35.0,   avgCm: 46,  power: 1.65, scale: 0.98, priceMult: 4.9, triShape: 'dart',  triCol: 0x5c618a, triAccent: 0xffd24c },
      { area: 'monolith_basin', id: 'mb_shard',    name: 'SLATE SHARD [TMP]',     zone: 'PILLAR FIELD',  prefDepth: -2.4,     bottomOffset: 0.6, jumpChance: 0.16, habit: 'SCHOOLER', favBaits: [0, 2], sizeClass: 1, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 0, hooks: [0, 1], staminaScale: 1.9, minKg: 12.0,   avgKg: 32.0,   wrKg: 82.0,   avgCm: 68,  power: 1.90, scale: 1.12, priceMult: 4.8, triShape: 'disc',  triCol: 0x45486e, triAccent: 0x8f9eff },
      { area: 'monolith_basin', id: 'mb_glyph',    name: 'GLYPH SWIMMER [TMP]',   zone: 'PILLAR FIELD',  prefDepth: -2.8,     bottomOffset: 0.7, jumpChance: 0.10, habit: 'SCHOOLER', favBaits: [0, 2], sizeClass: 2, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 2, hooks: [2, 3], staminaScale: 2.4, minKg: 45.0,   avgKg: 120.0,  wrKg: 290.0,  avgCm: 105, power: 2.40, scale: 1.25, priceMult: 4.8, triShape: 'dart',  triCol: 0x3b3f66, triAccent: 0xffd24c },
      { area: 'monolith_basin', id: 'mb_slab',     name: 'OBSIDIAN SLAB [TMP]',   zone: 'PILLAR FIELD',  prefDepth: -6.5,     bottomOffset: 0.9, jumpChance: 0.04, habit: 'BOTTOM',   favBaits: [2, 3], sizeClass: 2, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 2, hooks: [2, 3], staminaScale: 2.8, minKg: 110.0,  avgKg: 280.0,  wrKg: 680.0,  avgCm: 180, power: 2.80, scale: 1.75, priceMult: 4.5, triShape: 'disc',  triCol: 0x1a1c2e, triAccent: 0x8f9eff },
      { area: 'monolith_basin', id: 'mb_bell',     name: 'BRONZE CHORD [TMP]',    zone: 'SUNKEN ARCH',   prefDepth: -9.0,     bottomOffset: 0.9, jumpChance: 0.12, habit: 'JUMPER',   favBaits: [1, 2], sizeClass: 2, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 2, hooks: [2, 3], staminaScale: 2.9, minKg: 180.0,  avgKg: 420.0,  wrKg: 980.0,  avgCm: 205, power: 3.05, scale: 1.88, priceMult: 4.7, triShape: 'weird', triCol: 0x6e5938, triAccent: 0xffe066 },
      { area: 'monolith_basin', id: 'mb_chime',    name: 'RELIC CHIME [TMP]',     zone: 'SUNKEN ARCH',   prefDepth: -12.0,    bottomOffset: 1.0, jumpChance: 0.14, habit: 'JUMPER',   favBaits: [1, 2], sizeClass: 3, picky: true,  rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 3, hooks: [3, 4], staminaScale: 3.1, minKg: 280.0,  avgKg: 650.0,  wrKg: 1450.0, avgCm: 240, power: 3.30, scale: 2.00, priceMult: 4.7, triShape: 'weird', triCol: 0x5c528f, triAccent: 0xffe066 },
      { area: 'monolith_basin', id: 'mb_sentinel', name: 'ARCH SENTINEL [TMP]',   zone: 'SUNKEN ARCH',   prefDepth: 'BOTTOM', bottomOffset: 1.1, jumpChance: 0.06, habit: 'BOTTOM',   favBaits: [2, 3], sizeClass: 3, picky: true,  rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 3, hooks: [3, 4], staminaScale: 3.3, minKg: 440.0,  avgKg: 980.0,  wrKg: 2150.0, avgCm: 295, power: 3.60, scale: 2.18, priceMult: 4.5, triShape: 'disc',  triCol: 0x2c2b4a, triAccent: 0x63f5ff },
      { area: 'monolith_basin', id: 'mb_stalker',  name: 'BASALT STALKER [TMP]',  zone: 'SUNKEN ARCH',   prefDepth: 'BOTTOM', bottomOffset: 1.2, jumpChance: 0.05, habit: 'AMBUSH',   favBaits: [2, 3], sizeClass: 3, picky: true,  rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 3, hooks: [3, 4], staminaScale: 3.4, minKg: 620.0,  avgKg: 1400.0, wrKg: 2900.0, avgCm: 340, power: 3.80, scale: 2.30, priceMult: 4.4, triShape: 'long',  triCol: 0x262638, triAccent: 0xc49eff },
      { area: 'monolith_basin', id: 'mb_golem',    name: 'RUNE COELACANTH [TMP]', zone: 'OBELISK VAULT', prefDepth: 'BOTTOM', bottomOffset: 1.3, jumpChance: 0.02, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 4, hooks: [4],    staminaScale: 3.6, minKg: 1200.0, avgKg: 2500.0, wrKg: 4600.0, avgCm: 390, power: 4.20, scale: 2.45, priceMult: 4.2, triShape: 'disc',  triCol: 0x332d40, triAccent: 0xffc836 },
      { area: 'monolith_basin', id: 'mb_wyrm',     name: 'VOID WYRM [TMP]',       zone: 'OBELISK VAULT', prefDepth: 'BOTTOM', bottomOffset: 1.4, jumpChance: 0.08, habit: 'AMBUSH',   favBaits: [3],    sizeClass: 3, picky: true,  rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 4, hooks: [4],    staminaScale: 3.8, minKg: 1900.0, avgKg: 3600.0, wrKg: 5800.0, avgCm: 510, power: 4.60, scale: 2.65, priceMult: 4.3, triShape: 'long',  triCol: 0x161729, triAccent: 0x63f5ff },
      { area: 'monolith_basin', id: 'mb_oracle',   name: 'GOLD ORACLE [TMP]',     zone: 'OBELISK VAULT', prefDepth: -14.0,    bottomOffset: 1.2, jumpChance: 0.14, habit: 'JUMPER',   favBaits: [1, 3], sizeClass: 3, picky: true,  rare: true,  isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 3, hooks: [3, 4], staminaScale: 3.7, minKg: 1450.0, avgKg: 2800.0, wrKg: 4900.0, avgCm: 410, power: 4.50, scale: 2.52, priceMult: 5.3, triShape: 'weird', triCol: 0xffd24c, triAccent: 0xffffff },
      { area: 'monolith_basin', id: 'mb_boss',     name: 'THE WARDEN [TMP]',      zone: 'OBELISK VAULT', prefDepth: 'BOTTOM', bottomOffset: 1.6, jumpChance: 0.04, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: true,  rare: true,  isDraft: true, isGeometric: true, reqSuitLevel: 1, minHook: 4, hooks: [4],    staminaScale: 4.0, minKg: 3200.0, avgKg: 4900.0, wrKg: 6800.0, avgCm: 560, power: 5.10, scale: 2.85, priceMult: 5.2, bossTrait: 'LEVIATHAN', triShape: 'weird', triCol: 0x1e1f38, triAccent: 0xffd24c },
      { area: 'monolith_basin', id: 'mb_sec_hadal',name: 'SEAL-EATER EEL [SECRET]',zone:'OBELISK VAULT', prefDepth: 'BOTTOM', bottomOffset: 1.7, jumpChance: 0.03, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: true,  rare: true,  secretReturn: true, isGeometric: true, reqSuitLevel: 2,                      minHook: 4, hooks: [4], staminaScale: 4.3, minKg: 7600,  avgKg: 11200, wrKg: 16200, avgCm: 720, power: 6.20, scale: 2.95, priceMult: 5.5, bossTrait: 'SLEEPER_GIANT', triShape: 'long',  triCol: 0x20223d, triAccent: 0xff4b2b },
      { area: 'monolith_basin', id: 'mb_sec_apex', name: 'OBELISK ARCHITECT [SECRET]',zone:'OBELISK VAULT',prefDepth:'BOTTOM',bottomOffset: 1.9, jumpChance: 0.04, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: true,  rare: true,  secretReturn: true, isGeometric: true, reqSuitLevel: 2, reqTool: 'resonator', minHook: 4, hooks: [4], staminaScale: 4.7, minKg: 11500, avgKg: 15800, wrKg: 21500, avgCm: 880, power: 6.85, scale: 3.15, priceMult: 6.0, bossTrait: 'LEVIATHAN',     triShape: 'weird', triCol: 0x141524, triAccent: 0xffe059 },

      // --- ZONE 7: DEEPSEA TRENCH [DRAFT - FANTASY, SUIT MK.II] (12 CORE = 12) ---
      { area: 'deepsea_trench', id: 'dt_ember',   name: 'EMBER MINNOW [TMP]',     zone: 'VENT RIM',      prefDepth: -2.4,     bottomOffset: 0.6, jumpChance: 0.14, habit: 'SCHOOLER', favBaits: [0, 1], sizeClass: 0, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 2, minHook: 0, hooks: [0],    staminaScale: 1.8, minKg: 8.0,    avgKg: 24.0,   wrKg: 68.0,    avgCm: 52,  power: 1.90, scale: 1.00, priceMult: 5.4, triShape: 'dart',  triCol: 0x452624, triAccent: 0xff7a36 },
      { area: 'deepsea_trench', id: 'dt_lantern', name: 'HADAL LANTERN [TMP]',    zone: 'VENT RIM',      prefDepth: -4.0,     bottomOffset: 0.7, jumpChance: 0.12, habit: 'SCHOOLER', favBaits: [0, 2], sizeClass: 1, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 2, minHook: 0, hooks: [0, 1], staminaScale: 2.2, minKg: 28.0,   avgKg: 75.0,   wrKg: 190.0,   avgCm: 86,  power: 2.35, scale: 1.18, priceMult: 5.3, triShape: 'weird', triCol: 0x1d2b4f, triAccent: 0x63f5ff },
      { area: 'deepsea_trench', id: 'dt_spark',   name: 'VENT SPARK [TMP]',       zone: 'VENT RIM',      prefDepth: -6.0,     bottomOffset: 0.8, jumpChance: 0.10, habit: 'SCHOOLER', favBaits: [0, 2], sizeClass: 2, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 2, minHook: 2, hooks: [2, 3], staminaScale: 2.8, minKg: 120.0,  avgKg: 310.0,  wrKg: 760.0,   avgCm: 140, power: 3.00, scale: 1.38, priceMult: 5.2, triShape: 'dart',  triCol: 0x243359, triAccent: 0xff6e42 },
      { area: 'deepsea_trench', id: 'dt_viper',   name: 'PRESSURE VIPER [TMP]',   zone: 'VENT RIM',      prefDepth: -10.5,    bottomOffset: 0.9, jumpChance: 0.16, habit: 'AMBUSH',   favBaits: [2, 3], sizeClass: 2, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 2, minHook: 2, hooks: [2, 3], staminaScale: 3.0, minKg: 240.0,  avgKg: 580.0,  wrKg: 1300.0,  avgCm: 210, power: 3.40, scale: 1.68, priceMult: 5.1, triShape: 'long',  triCol: 0x18213d, triAccent: 0xff5a36 },
      { area: 'deepsea_trench', id: 'dt_fang',    name: 'ABYSSAL FANG [TMP]',     zone: 'VENT RIM',      prefDepth: -14.0,    bottomOffset: 1.0, jumpChance: 0.12, habit: 'AMBUSH',   favBaits: [2, 3], sizeClass: 3, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 2, minHook: 3, hooks: [3, 4], staminaScale: 3.3, minKg: 420.0,  avgKg: 980.0,  wrKg: 2100.0,  avgCm: 245, power: 3.80, scale: 1.90, priceMult: 5.0, triShape: 'weird', triCol: 0x1a2038, triAccent: 0xff4b2b },
      { area: 'deepsea_trench', id: 'dt_plate',   name: 'MAGMA SKATE [TMP]',      zone: 'SULFUR LEDGE',  prefDepth: 'BOTTOM', bottomOffset: 1.1, jumpChance: 0.04, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 2, minHook: 3, hooks: [3, 4], staminaScale: 3.5, minKg: 950.0,  avgKg: 2100.0, wrKg: 4400.0,  avgCm: 360, power: 4.30, scale: 2.25, priceMult: 4.8, triShape: 'disc',  triCol: 0x3b1d1a, triAccent: 0xff8c42 },
      { area: 'deepsea_trench', id: 'dt_oar',     name: 'HADAL OARFISH [TMP]',    zone: 'SULFUR LEDGE',  prefDepth: -22.0,    bottomOffset: 1.3, jumpChance: 0.06, habit: 'AMBUSH',   favBaits: [2, 3], sizeClass: 3, picky: true,  rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 2, minHook: 4, hooks: [4],    staminaScale: 3.8, minKg: 1800.0, avgKg: 3900.0, wrKg: 7600.0,  avgCm: 640, power: 4.90, scale: 2.65, priceMult: 4.7, triShape: 'long',  triCol: 0x1f365c, triAccent: 0x63f5ff },
      { area: 'deepsea_trench', id: 'dt_maw',     name: 'THERMAL GULPER [TMP]',   zone: 'HADAL FLOOR',   prefDepth: 'BOTTOM', bottomOffset: 1.4, jumpChance: 0.02, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: true,  rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 2, minHook: 4, hooks: [4],    staminaScale: 4.1, minKg: 2800.0, avgKg: 5400.0, wrKg: 9600.0,  avgCm: 480, power: 5.50, scale: 2.75, priceMult: 4.6, triShape: 'weird', triCol: 0x291826, triAccent: 0xff5a26 },
      { area: 'deepsea_trench', id: 'dt_goliath', name: 'SULFUR COELACANTH [TMP]',zone: 'SULFUR LEDGE',  prefDepth: 'BOTTOM', bottomOffset: 1.4, jumpChance: 0.03, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 2, minHook: 4, hooks: [4],    staminaScale: 4.2, minKg: 3600.0, avgKg: 6400.0, wrKg: 10800.0, avgCm: 540, power: 5.75, scale: 2.82, priceMult: 4.6, triShape: 'disc',  triCol: 0x2f291c, triAccent: 0xffb836 },
      { area: 'deepsea_trench', id: 'dt_titans',  name: 'CRUSH TITAN [TMP]',      zone: 'HADAL FLOOR',   prefDepth: 'BOTTOM', bottomOffset: 1.5, jumpChance: 0.02, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: false, rare: false, isDraft: true, isGeometric: true, reqSuitLevel: 2, minHook: 4, hooks: [4],    staminaScale: 4.3, minKg: 4200.0, avgKg: 7200.0, wrKg: 11200.0, avgCm: 620, power: 5.90, scale: 2.90, priceMult: 4.5, triShape: 'disc',  triCol: 0x12192e, triAccent: 0x3df5ff },
      { area: 'deepsea_trench', id: 'dt_empress', name: 'PLUME EMPRESS [TMP]',    zone: 'SULFUR LEDGE',  prefDepth: -18.0,    bottomOffset: 1.4, jumpChance: 0.08, habit: 'JUMPER',   favBaits: [1, 3], sizeClass: 3, picky: true,  rare: true,  isDraft: true, isGeometric: true, reqSuitLevel: 2, minHook: 4, hooks: [4],    staminaScale: 4.4, minKg: 5400.0, avgKg: 8400.0, wrKg: 12800.0, avgCm: 690, power: 6.15, scale: 2.98, priceMult: 5.8, triShape: 'weird', triCol: 0xff5a26, triAccent: 0xffe066 },
      { area: 'deepsea_trench', id: 'dt_boss',    name: 'HADAL SOVEREIGN [TMP]',  zone: 'HADAL FLOOR',   prefDepth: 'BOTTOM', bottomOffset: 1.8, jumpChance: 0.03, habit: 'BOTTOM',   favBaits: [3],    sizeClass: 3, picky: true,  rare: true,  isDraft: true, isGeometric: true, reqSuitLevel: 2, minHook: 4, hooks: [4],    staminaScale: 4.6, minKg: 8800.0, avgKg: 12400.0,wrKg: 16500.0, avgCm: 880, power: 6.65, scale: 3.15, priceMult: 5.8, bossTrait: 'LEVIATHAN', triShape: 'weird', triCol: 0x0f1224, triAccent: 0xff4226 }
    ];

    const MONSTER_WR_RATIO = 0.90;        // >= 90% of WR up to ~104.5% is a Monster
    const ANCIENT_WR_RATIO = 1.05;        // Abyssal/Ancient Monsters start at >= 105% of WR
    const ANCIENT_HARD_CAP_MULT = 1.25;   // Hard cap at +25% above WR
    const ANCIENT_LUCKY_CHANCE = 0.0001;  // 0.01% lucky upgrade chance on a Monster catch
    const BASE_PRICE_RATE = 10;           // Global $/weight-unit base rate (easy to tune later)

    function formatWeightKg(kg) {
      if (!Number.isFinite(kg) || kg <= 0) return '0 g';
      if (kg < 1) return `${Math.round(kg * 1000)} g`;
      if (kg < 100) return `${kg.toFixed(2)} kg`;
      return `${kg.toFixed(1)} kg`;
    }

    function sampleStandardNormal() {
      const u1 = Math.max(1e-7, Math.random());
      const u2 = Math.random();
      return Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
    }

    function getSpeciesHookBounds(sp, hookId, lineObj = null) {
      let minAllowed = sp.minKg;
      let maxAllowed = sp.wrKg * 1.045;
      if (sp.hooks && sp.hooks.length === 2) {
        const smallMaxKg = sp.minKg + (sp.avgKg - sp.minKg) * 0.80;
        const bigMinKg = sp.avgKg + (sp.wrKg - sp.avgKg) * 0.30;
        if (hookId === sp.hooks[0]) {
          maxAllowed = bigMinKg;
        } else if (hookId === sp.hooks[1]) {
          minAllowed = smallMaxKg;
        }
      }
      if (lineObj && lineObj.avoidBelowKg > 0) {
        const lineFloor = Math.min(maxAllowed * 0.85, lineObj.avoidBelowKg * 0.65);
        minAllowed = Math.max(minAllowed, lineFloor);
      }
      return { minAllowed, maxAllowed };
    }

    function rollSpeciesWeight(sp, hookId = 0, usedPremium = false, ancientSetupChance = 0, lineObj = null, stormBoost = false, boostTierInput = 0) {
      const lnMin = Math.log(sp.minKg);
      const lnAvg = Math.log(sp.avgKg);
      const lnWr = Math.log(sp.wrKg);
      const sigmaL = Math.max(0.05, (lnAvg - lnMin) / 2.40);
      const sigmaR = Math.max(0.05, (lnWr - lnAvg) / 2.85);
      const trophyBoxBonus = (typeof game !== 'undefined' && game.mode === 'FREE' && typeof hasAreaUpgrade === 'function' && hasAreaUpgrade('trophyBox')) ? 0.08 : 0;
      const boilBonus = (typeof game !== 'undefined' && game.castInBoil) ? 0.18 : 0;
      const relicWeightBonus = (typeof getRelicBonus === 'function') ? getRelicBonus('weightBonus') : 0;
      const zShift = (hookId >= 4 ? 0.42 : hookId === 3 ? 0.36 : hookId === 2 ? 0.28 : hookId === 1 ? 0.12 : 0) + (usedPremium ? 0.16 : 0) + (stormBoost ? 0.10 : 0) + trophyBoxBonus + boilBonus + relicWeightBonus;
      const { minAllowed, maxAllowed } = getSpeciesHookBounds(sp, hookId, lineObj);

      const monsterWrCap = sp.wrKg * 1.045;
      const monsterThresh = sp.wrKg * MONSTER_WR_RATIO;
      const ancientThresh = sp.wrKg * ANCIENT_WR_RATIO;
      const hardCapKg = Math.floor(sp.wrKg * ANCIENT_HARD_CAP_MULT * 1000) / 1000;
      const boostTier = boostTierInput === true ? 2 : (Number(boostTierInput) || 0);

      let w = null;
      for (let attempt = 0; attempt < 20; attempt++) {
        const z = sampleStandardNormal() + zShift;
        const lnW = z < 0 ? (lnAvg + z * sigmaL) : (lnAvg + z * sigmaR);
        let cand = Math.exp(lnW);
        if (cand < sp.minKg) {
          cand = sp.minKg + Math.random() * 0.05 * (sp.avgKg - sp.minKg);
        }
        if (cand > sp.wrKg) {
          cand = Math.min(monsterWrCap, sp.wrKg * (0.98 + 0.065 * Math.random()));
        }
        if (cand >= minAllowed && cand <= maxAllowed) {
          w = cand;
          break;
        }
      }
      if (w === null) {
        const z = sampleStandardNormal() + zShift;
        const lnW = z < 0 ? (lnAvg + z * sigmaL) : (lnAvg + z * sigmaR);
        w = Math.max(minAllowed, Math.min(maxAllowed, Math.exp(lnW)));
      }

      let weightKg = Math.round(w * 1000) / 1000;
      if (weightKg < minAllowed) weightKg = Math.ceil(minAllowed * 1000) / 1000;
      if (weightKg > maxAllowed) weightKg = Math.floor(maxAllowed * 1000) / 1000;
      if (weightKg > monsterWrCap) weightKg = Math.floor(monsterWrCap * 1000) / 1000;
      let isMonster = weightKg >= monsterThresh;
      let isAncient = false;
      const ancientChance = ANCIENT_LUCKY_CHANCE + Math.max(0, ancientSetupChance || 0);
      if (isMonster && Math.random() < ancientChance) {
        isAncient = true;
        const rawAnc = sp.wrKg * (ANCIENT_WR_RATIO + (ANCIENT_HARD_CAP_MULT - ANCIENT_WR_RATIO) * Math.pow(Math.random(), 1.30));
        weightKg = Math.min(hardCapKg, Math.max(Math.ceil(ancientThresh * 1000) / 1000, Math.round(rawAnc * 1000) / 1000));
      }

      let tier2Boosted = false;
      let tier2Transform = null;
      let tierBoostLevel = 0;
      if (boostTier >= 2 && Math.random() < (boostTier >= 3 ? 0.80 : 0.70)) {
        tier2Boosted = true;
        tierBoostLevel = boostTier;
        const bump = boostTier >= 3 ? (1.10 + Math.random() * 0.05) : (1.05 + Math.random() * 0.03);
        const bumpedW = Math.round(weightKg * bump * 1000) / 1000;
        if (!isMonster && !isAncient) {
          if (bumpedW >= monsterThresh) {
            if (Math.random() < 0.25) {
              isMonster = true;
              weightKg = Math.min(Math.floor(monsterWrCap * 1000) / 1000, bumpedW);
              tier2Transform = 'MONSTER';
            } else {
              weightKg = Math.max(weightKg, Math.floor((monsterThresh - 0.01) * 1000) / 1000);
            }
          } else {
            weightKg = bumpedW;
          }
        } else if (isMonster && !isAncient) {
          if (Math.random() < (1 / 3)) {
            isAncient = true;
            const targetAnc = bumpedW >= ancientThresh
              ? bumpedW
              : Math.round(sp.wrKg * (ANCIENT_WR_RATIO + Math.random() * 0.08) * 1000) / 1000;
            weightKg = Math.min(hardCapKg, Math.max(Math.ceil(ancientThresh * 1000) / 1000, targetAnc));
            tier2Transform = 'ANCIENT';
          } else {
            weightKg = Math.min(Math.floor(monsterWrCap * 1000) / 1000, Math.min(Math.floor((ancientThresh - 0.01) * 1000) / 1000, bumpedW));
          }
        } else if (isAncient) {
          weightKg = Math.min(hardCapKg, Math.max(weightKg, bumpedW));
        }
      }

      if (isAncient && weightKg > hardCapKg) weightKg = hardCapKg;
      const lengthCm = Math.round(sp.avgCm * Math.cbrt(weightKg / sp.avgKg) * (0.97 + Math.random() * 0.06) * 10) / 10;
      return { weightKg, lengthCm, isMonster, isAncient, tier2Boosted, tier2Transform, tierBoostLevel };
    }

    function calculateFishPrice(sp, weightKg, opts = {}) {
      const mult = (sp && typeof sp.priceMult === 'number') ? sp.priceMult : 1.5;
      const raw = BASE_PRICE_RATE * mult * Math.pow(Math.max(0.05, weightKg), 0.78);
      const tierMult = opts.isAncient ? 5.0 : (opts.isMonster ? 1.65 : 1.0);
      const charmMult = opts.hasCharm ? 1.25 : 1.0;
      const streakMult = 1 + Math.min(0.35, Math.max(0, (opts.streak || 1) - 1) * 0.05);
      return Math.max(3, Math.round(raw * tierMult * charmMult * streakMult));
    }

    const SPECIES_BEHAVIOR = {
      // Home Lake
      bluegill: { style: 'PECKER',           prefAction: 'GENTLE',       prefSpeed: 0, depthBand: 'SHALLOW',  strikeOnPause: false, spookThresh: 3.2,  sightRange: 7.5,  patrol: 'SCHOOL',        aggression: 0.72, biteBonus: 0.15, fightBias: [0.42, 0.28, 0.30], techTip: 'GENTLE FLOAT TAPS / DEADSTICK',  uncaughtClue: 'CURIOUS — LIGHT TAPS' },
      crappie:  { style: 'SUSPEND',          prefAction: 'SLOW_STEADY',  prefSpeed: 0, depthBand: 'SHALLOW',  strikeOnPause: true,  spookThresh: 2.6,  sightRange: 7.2,  patrol: 'SUSPEND',       aggression: 0.68, biteBonus: 0.15, fightBias: [0.40, 0.32, 0.28], techTip: 'SLOW STEADY REEL OR GENTLE DROP', uncaughtClue: 'SUSPENDS — SLOW FINESSE' },
      perch:    { style: 'DART_PECK',        prefAction: 'TWITCH_STOP',  prefSpeed: 1, depthBand: 'MID',      strikeOnPause: false, spookThresh: 3.6,  sightRange: 8.2,  patrol: 'SCHOOL',        aggression: 0.82, biteBonus: 0.10, fightBias: [0.46, 0.30, 0.24], techTip: 'LIGHT TWITCHES & JIG HOPS',       uncaughtClue: 'ACTIVE — LIGHT TWITCHES' },
      bass:     { style: 'AMBUSH_FLASH',     prefAction: 'FLASH_PAUSE',  prefSpeed: 1, depthBand: 'MID',      strikeOnPause: true,  spookThresh: 5.5,  sightRange: 10.5, patrol: 'COVER_HOLD',    aggression: 1.05, biteBonus: 0.05, fightBias: [0.42, 0.24, 0.34], techTip: 'FLASHY JERK / POP + SHORT PAUSE', uncaughtClue: 'AMBUSH — FLASHY JERK + PAUSE' },
      pickerel: { style: 'SLASH_PREDATOR',   prefAction: 'FAST_FLASH',   prefSpeed: 2, depthBand: 'MID',      strikeOnPause: false, spookThresh: 6.5,  sightRange: 11.5, patrol: 'STALK_HOLD',    aggression: 1.22, biteBonus: 0.0,  fightBias: [0.54, 0.14, 0.32], techTip: 'FAST JITTERY RETRIEVE & JERKS',   uncaughtClue: 'PREDATOR — FAST FLASHY MOTION' },
      trout:    { style: 'CRUISER_FLASH',    prefAction: 'STEADY_FLASH', prefSpeed: 1, depthBand: 'MID',      strikeOnPause: false, spookThresh: 2.8,  sightRange: 10.0, patrol: 'CRUISE',        aggression: 0.90, biteBonus: 0.0,  fightBias: [0.50, 0.20, 0.30], techTip: 'MED STEADY REEL + LIGHT FLASH',   uncaughtClue: 'CRUISER — STEADY FLASH' },
      walleye:  { style: 'BOTTOM_STALK',     prefAction: 'SLOW_JIG',     prefSpeed: 0, depthBand: 'BOTTOM',   strikeOnPause: true,  spookThresh: 2.5,  sightRange: 10.2, patrol: 'BED_PATROL',    aggression: 0.74, biteBonus: 0.10, fightBias: [0.34, 0.46, 0.20], techTip: 'JIG HOP-DROP OR SLOW BOTTOM REEL (S/M)', uncaughtClue: 'DEEP BED — SLOW JIG HOPS' },
      carp:     { style: 'SKITTISH_GRAZER',  prefAction: 'DEADSTICK',    prefSpeed: 0, depthBand: 'BOTTOM',   strikeOnPause: true,  spookThresh: 1.65, sightRange: 7.8,  patrol: 'FORAGE',        aggression: 0.48, biteBonus: 0.25, fightBias: [0.46, 0.40, 0.14], techTip: 'DEADSTICK STILL — DO NOT JERK!',  uncaughtClue: 'SHY GRAZER — KEEP STILL' },
      gar:      { style: 'SURFACE_STALKER',  prefAction: 'FLASH_PAUSE',  prefSpeed: 1, depthBand: 'SURFACE',  strikeOnPause: true,  spookThresh: 3.4,  sightRange: 10.5, patrol: 'SURFACE_DRIFT', aggression: 0.88, biteBonus: 0.20, fightBias: [0.46, 0.16, 0.38], techTip: 'TWITCH NEAR TOP, PAUSE TO CLAMP', uncaughtClue: 'STALKS FLASH — PAUSE TO HIT' },
      catfish:  { style: 'SCENT_FORAGER',    prefAction: 'SOAK_SLOW',    prefSpeed: 0, depthBand: 'BOTTOM',   strikeOnPause: true,  spookThresh: 2.2,  sightRange: 9.2,  patrol: 'FORAGE',        aggression: 0.66, biteBonus: 0.25, fightBias: [0.30, 0.56, 0.14], techTip: 'SOAK ON BOTTOM OR SLOW CRAWL',    uncaughtClue: 'SCENT FEEDER — BOTTOM SOAK' },
      striper:  { style: 'PURSUIT_PREDATOR', prefAction: 'FAST_FLASH',   prefSpeed: 2, depthBand: 'DEEP_MID', strikeOnPause: false, spookThresh: 6.0,  sightRange: 12.5, patrol: 'OPEN_PATROL',   aggression: 1.16, biteBonus: 0.0,  fightBias: [0.58, 0.26, 0.16], techTip: 'BRISK RETRIEVE & FLASHY SWEEPS',  uncaughtClue: 'PURSUER — FAST FLASHY REEL' },
      sturgeon: { style: 'ABYSS_GRAZER',     prefAction: 'SOAK_SLOW',    prefSpeed: 0, depthBand: 'BOTTOM',   strikeOnPause: true,  spookThresh: 2.1,  sightRange: 8.8,  patrol: 'BED_PATROL',    aggression: 0.56, biteBonus: 0.25, fightBias: [0.32, 0.56, 0.12], techTip: 'KEEP ON ABYSS BED — PATIENT SOAK', uncaughtClue: 'ABYSS FLOOR — PATIENT SOAK' },
      goldbass: { style: 'AMBUSH_FLASH',     prefAction: 'FLASH_PAUSE',  prefSpeed: 1, depthBand: 'SURFACE',  strikeOnPause: true,  spookThresh: 3.1,  sightRange: 10.2, patrol: 'COVER_HOLD',    aggression: 1.08, biteBonus: 0.10, fightBias: [0.42, 0.22, 0.36], techTip: 'RHYTHMIC POP-PAUSE ON SURFACE',   uncaughtClue: 'RARE AMBUSH — POP + PAUSE' },
      ghostkoi: { style: 'SKITTISH_GRAZER',  prefAction: 'DEADSTICK',    prefSpeed: 0, depthBand: 'SHALLOW',  strikeOnPause: true,  spookThresh: 1.25, sightRange: 8.6,  patrol: 'CRUISE',        aggression: 0.42, biteBonus: 0.25, fightBias: [0.52, 0.28, 0.20], techTip: 'ULTRA-SHY — DEADSTICK STILL!',    uncaughtClue: 'ULTRA-SHY — NO SPLASHING!' },
      oldmoss:  { style: 'ABYSS_AMBUSH',     prefAction: 'SLOW_JIG',     prefSpeed: 0, depthBand: 'BOTTOM',   strikeOnPause: true,  spookThresh: 2.0,  sightRange: 9.8,  patrol: 'COVER_HOLD',    aggression: 0.72, biteBonus: 0.20, fightBias: [0.28, 0.58, 0.14], techTip: 'DEEP JIG HOP + LONG BED PAUSE',   uncaughtClue: 'ABYSS TITAN — HOP + SOAK' },

      // Frost Fjord
      capelin:      { style: 'PECKER',           prefAction: 'GENTLE',       prefSpeed: 0, depthBand: 'SHALLOW',  strikeOnPause: false, spookThresh: 3.4,  sightRange: 8.0,  patrol: 'SCHOOL',        aggression: 0.80, biteBonus: 0.18, fightBias: [0.52, 0.20, 0.28], techTip: 'GENTLE FLOAT TAPS NEAR ICE',          uncaughtClue: 'SCHOOLS BY ICE — LIGHT TAPS' },
      polarcod:     { style: 'SUSPEND',          prefAction: 'SLOW_STEADY',  prefSpeed: 0, depthBand: 'SHALLOW',  strikeOnPause: true,  spookThresh: 3.0,  sightRange: 8.2,  patrol: 'SUSPEND',       aggression: 0.74, biteBonus: 0.16, fightBias: [0.42, 0.34, 0.24], techTip: 'SLOW FINESSE UNDER ICE SHELF',        uncaughtClue: 'HOVERS COLD — SLOW FINESSE' },
      mackerel:     { style: 'PURSUIT_PREDATOR', prefAction: 'FAST_FLASH',   prefSpeed: 2, depthBand: 'SURFACE',  strikeOnPause: false, spookThresh: 6.2,  sightRange: 11.2, patrol: 'OPEN_PATROL',   aggression: 1.18, biteBonus: 0.08, fightBias: [0.60, 0.16, 0.24], techTip: 'FAST FLASHY POP OR SPOON SWEEP',      uncaughtClue: 'FAST SWIMMER — FLASHY SPEED' },
      haddock:      { style: 'BOTTOM_STALK',     prefAction: 'SOAK_SLOW',    prefSpeed: 0, depthBand: 'BOTTOM',   strikeOnPause: true,  spookThresh: 2.6,  sightRange: 9.2,  patrol: 'BED_PATROL',    aggression: 0.72, biteBonus: 0.18, fightBias: [0.34, 0.46, 0.20], techTip: 'SLOW BOTTOM SOAK IN KELP COVE',       uncaughtClue: 'KELP FLOOR — SLOW SOAK' },
      lumpfish:     { style: 'SKITTISH_GRAZER',  prefAction: 'DEADSTICK',    prefSpeed: 0, depthBand: 'BOTTOM',   strikeOnPause: true,  spookThresh: 2.0,  sightRange: 8.4,  patrol: 'FORAGE',        aggression: 0.56, biteBonus: 0.22, fightBias: [0.22, 0.62, 0.16], techTip: 'STILL SOAK NEAR KELP BOULDERS',       uncaughtClue: 'STUBBORN — PATIENT SOAK' },
      char:         { style: 'CRUISER_FLASH',    prefAction: 'STEADY_FLASH', prefSpeed: 1, depthBand: 'MID',      strikeOnPause: false, spookThresh: 3.4,  sightRange: 11.0, patrol: 'CRUISE',        aggression: 1.02, biteBonus: 0.10, fightBias: [0.46, 0.20, 0.34], techTip: 'MED STEADY REEL + LIGHT FLASH',       uncaughtClue: 'GLACIER JUMPER — STEADY FLASH' },
      redfish:      { style: 'BOTTOM_STALK',     prefAction: 'SLOW_JIG',     prefSpeed: 0, depthBand: 'DEEP_MID', strikeOnPause: true,  spookThresh: 3.2,  sightRange: 10.6, patrol: 'COVER_HOLD',    aggression: 0.84, biteBonus: 0.12, fightBias: [0.36, 0.44, 0.20], techTip: 'SLOW CRANK / JIG ALONG REEF WALLS',   uncaughtClue: 'REEF HUGGER — SLOW JIG' },
      pollock:      { style: 'PURSUIT_PREDATOR', prefAction: 'FAST_FLASH',   prefSpeed: 2, depthBand: 'DEEP_MID', strikeOnPause: false, spookThresh: 5.8,  sightRange: 12.2, patrol: 'OPEN_PATROL',   aggression: 1.15, biteBonus: 0.05, fightBias: [0.54, 0.28, 0.18], techTip: 'BRISK CRANK / JIG THROUGH NARROWS',   uncaughtClue: 'CURRENT RUNNER — FAST FLASH' },
      wolffish:     { style: 'AMBUSH_FLASH',     prefAction: 'SLOW_JIG',     prefSpeed: 0, depthBand: 'BOTTOM',   strikeOnPause: true,  spookThresh: 4.5,  sightRange: 10.2, patrol: 'COVER_HOLD',    aggression: 0.94, biteBonus: 0.14, fightBias: [0.24, 0.32, 0.44], techTip: 'HOP-DROP JIG ON BASALT REEF',         uncaughtClue: 'TOOTHY BRUISER — JIG HOPS' },
      halibut:      { style: 'ABYSS_AMBUSH',     prefAction: 'SOAK_SLOW',    prefSpeed: 0, depthBand: 'BOTTOM',   strikeOnPause: true,  spookThresh: 2.8,  sightRange: 10.5, patrol: 'BED_PATROL',    aggression: 0.78, biteBonus: 0.16, fightBias: [0.28, 0.58, 0.14], techTip: 'SOAK OR DRAG DEEP TRENCH BED',        uncaughtClue: 'FLAT TITAN — DEEP BED SOAK' },
      cod:          { style: 'BOTTOM_STALK',     prefAction: 'SLOW_JIG',     prefSpeed: 0, depthBand: 'BOTTOM',   strikeOnPause: true,  spookThresh: 3.4,  sightRange: 11.0, patrol: 'BED_PATROL',    aggression: 0.88, biteBonus: 0.14, fightBias: [0.34, 0.48, 0.18], techTip: 'DEEP JIG HOPS + PAUSE ON REEF',       uncaughtClue: 'FJORD STAPLE — DEEP JIG' },
      gshark:       { style: 'ABYSS_GRAZER',     prefAction: 'SOAK_SLOW',    prefSpeed: 0, depthBand: 'BOTTOM',   strikeOnPause: true,  spookThresh: 2.2,  sightRange: 10.8, patrol: 'BED_PATROL',    aggression: 0.62, biteBonus: 0.24, fightBias: [0.34, 0.58, 0.08], techTip: 'TRENCH BED SOAK • WHALER/GLACIER ROD',uncaughtClue: 'SLEEPER GIANT — TRENCH SOAK' },
      popcornlump:  { style: 'SKITTISH_GRAZER',  prefAction: 'DEADSTICK',    prefSpeed: 0, depthBand: 'BOTTOM',   strikeOnPause: true,  spookThresh: 1.55, sightRange: 9.2,  patrol: 'FORAGE',        aggression: 0.52, biteBonus: 0.24, fightBias: [0.16, 0.72, 0.12], techTip: 'BUTTERED KRILL + SUCTION-BRAID • PRY [W]!', uncaughtClue: 'NEEDS SPECIAL BAIT & LINE' },
      werewolffish: { style: 'SLASH_PREDATOR',   prefAction: 'FLASH_PAUSE',  prefSpeed: 1, depthBand: 'BOTTOM',   strikeOnPause: true,  spookThresh: 5.2,  sightRange: 11.5, patrol: 'COVER_HOLD',    aggression: 1.18, biteBonus: 0.10, fightBias: [0.28, 0.20, 0.52], techTip: 'FLASHY JIG + HEAVY LEADER (FRYS THIN LINE!)', uncaughtClue: 'RARE BRUISER — SHAKES HARD' },
      redwoodshark: { style: 'ABYSS_AMBUSH',     prefAction: 'SOAK_SLOW',    prefSpeed: 0, depthBand: 'BOTTOM',   strikeOnPause: true,  spookThresh: 2.0,  sightRange: 11.5, patrol: 'BED_PATROL',    aggression: 0.72, biteBonus: 0.22, fightBias: [0.42, 0.52, 0.06], techTip: 'XL HOOK + LEVIATHAN WINCH & CHAIN!',  uncaughtClue: 'LEVIATHAN — MAX TACKLE REQ' }
    };

    function getSpeciesBehavior(sp) {
      return (sp && SPECIES_BEHAVIOR[sp.id]) || SPECIES_BEHAVIOR.bass;
    }

    const TIME_PERIODS = [
      { id: 'DAWN',  label: 'DAWN',  startH: 5,  endH: 9 },
      { id: 'DAY',   label: 'DAY',   startH: 9,  endH: 17 },
      { id: 'DUSK',  label: 'DUSK',  startH: 17, endH: 21 },
      { id: 'NIGHT', label: 'NIGHT', startH: 21, endH: 5 }
    ];

    const WEATHER_TYPES = [
      { id: 'CLEAR',    label: 'CLEAR',  waveMult: 1.00, weight: 38 },
      { id: 'OVERCAST', label: 'CLOUDY', waveMult: 1.15, weight: 28 },
      { id: 'RAIN',     label: 'RAIN',   waveMult: 1.45, weight: 22 },
      { id: 'STORM',    label: 'STORM',  waveMult: 1.85, weight: 12 }
    ];

    function getTimePeriodId(hours) {
      const h = ((Number(hours) || 0) % 24 + 24) % 24;
      if (h >= 5 && h < 9) return 'DAWN';
      if (h >= 9 && h < 17) return 'DAY';
      if (h >= 17 && h < 21) return 'DUSK';
      return 'NIGHT';
    }

    const SPECIES_ENV = {
      // Home Lake
      bluegill: { time: { DAWN: 1.15, DAY: 1.35, DUSK: 1.10, NIGHT: 0.35 }, weather: { CLEAR: 1.20, OVERCAST: 1.00, RAIN: 0.65, STORM: 0    }, impossible: [[null, 'STORM', 'BLUEGILL SHELTER IN STORMS']], peakTip: 'DAY / CLEAR (NO STORMS)' },
      crappie:  { time: { DAWN: 1.40, DAY: 0.85, DUSK: 1.40, NIGHT: 1.20 }, weather: { CLEAR: 0.95, OVERCAST: 1.25, RAIN: 0.90, STORM: 0    }, impossible: [[null, 'STORM', 'CRAPPIE HIDE IN STORMS']], peakTip: 'DAWN / DUSK / CLOUDY (NO STORMS)' },
      perch:    { time: { DAWN: 1.30, DAY: 1.25, DUSK: 1.10, NIGHT: 0.40 }, weather: { CLEAR: 1.10, OVERCAST: 1.20, RAIN: 0.95, STORM: 0.45 }, impossible: [], peakTip: 'DAWN / DAY / CLOUDY' },
      bass:     { time: { DAWN: 1.40, DAY: 0.90, DUSK: 1.40, NIGHT: 0.65 }, weather: { CLEAR: 0.95, OVERCAST: 1.30, RAIN: 1.25, STORM: 0.55 }, impossible: [], peakTip: 'DAWN / DUSK • CLOUDY / RAIN' },
      pickerel: { time: { DAWN: 1.35, DAY: 1.20, DUSK: 1.15, NIGHT: 0.25 }, weather: { CLEAR: 1.10, OVERCAST: 1.25, RAIN: 0.90, STORM: 0.45 }, impossible: [], peakTip: 'DAWN / DAY • CLOUDY' },
      trout:    { time: { DAWN: 1.45, DAY: 0.95, DUSK: 1.20, NIGHT: 0.50 }, weather: { CLEAR: 0.90, OVERCAST: 1.25, RAIN: 1.45, STORM: 0.90 }, impossible: [], peakTip: 'DAWN / RAIN / CLOUDY' },
      walleye:  { time: { DAWN: 1.40, DAY: 0.45, DUSK: 1.50, NIGHT: 1.65 }, weather: { CLEAR: 0.45, OVERCAST: 1.25, RAIN: 1.35, STORM: 1.40 }, impossible: [], peakTip: 'NIGHT / DUSK • CLOUDY / RAIN' },
      carp:     { time: { DAWN: 1.25, DAY: 1.20, DUSK: 1.10, NIGHT: 0.55 }, weather: { CLEAR: 1.20, OVERCAST: 1.00, RAIN: 0.45, STORM: 0.15 }, impossible: [], peakTip: 'DAWN / DAY • CLEAR (SHY IN STORMS)' },
      gar:      { time: { DAWN: 1.00, DAY: 1.45, DUSK: 0.95, NIGHT: 0    }, weather: { CLEAR: 1.35, OVERCAST: 1.00, RAIN: 0.40, STORM: 0    }, impossible: [['NIGHT', null, 'GAR ONLY FEED IN DAYLIGHT'], [null, 'STORM', 'GAR VANISH IN STORMS']], peakTip: 'DAY / CLEAR (NO NIGHT/STORMS)' },
      catfish:  { time: { DAWN: 1.20, DAY: 0.55, DUSK: 1.35, NIGHT: 1.75 }, weather: { CLEAR: 0.80, OVERCAST: 1.10, RAIN: 1.50, STORM: 1.70 }, impossible: [], peakTip: 'NIGHT / RAIN / STORM' },
      striper:  { time: { DAWN: 1.35, DAY: 0.90, DUSK: 1.40, NIGHT: 1.10 }, weather: { CLEAR: 0.90, OVERCAST: 1.15, RAIN: 1.45, STORM: 1.55 }, impossible: [], peakTip: 'DAWN / DUSK • RAIN / STORM' },
      sturgeon: { time: { DAWN: 1.15, DAY: 0.65, DUSK: 1.20, NIGHT: 1.55 }, weather: { CLEAR: 0.75, OVERCAST: 1.05, RAIN: 1.45, STORM: 1.75 }, impossible: [], peakTip: 'NIGHT / RAIN / STORM' },
      goldbass: { time: { DAWN: 1.55, DAY: 1.10, DUSK: 1.55, NIGHT: 0    }, weather: { CLEAR: 1.45, OVERCAST: 1.00, RAIN: 0.25, STORM: 0    }, impossible: [['NIGHT', null, 'GOLDEN BASS SLEEPS AT NIGHT'], [null, 'STORM', 'GOLDEN BASS HIDES IN STORMS']], peakTip: 'DAWN / DUSK • CLEAR (NO NIGHT/STORM)' },
      ghostkoi: { time: { DAWN: 1.20, DAY: 0.50, DUSK: 1.50, NIGHT: 1.70 }, weather: { CLEAR: 0.65, OVERCAST: 1.20, RAIN: 1.50, STORM: 0.25 }, impossible: [['DAY', 'CLEAR', 'GHOST KOI SHUNS BRIGHT CLEAR DAY']], peakTip: 'NIGHT / DUSK • RAIN / CLOUDY' },
      oldmoss:  { time: { DAWN: 1.10, DAY: 0.45, DUSK: 1.20, NIGHT: 1.50 }, weather: { CLEAR: 0.35, OVERCAST: 1.00, RAIN: 1.50, STORM: 2.20 }, impossible: [], peakTip: 'STORM / NIGHT / RAIN (RARE IN CLEAR DAY)' },

      // Frost Fjord
      capelin:      { time: { DAWN: 1.35, DAY: 1.30, DUSK: 1.15, NIGHT: 0.75 }, weather: { CLEAR: 1.20, OVERCAST: 1.15, RAIN: 0.90, STORM: 0.35 }, impossible: [], peakTip: 'DAWN / DAY • CRISP / FOGGY' },
      polarcod:     { time: { DAWN: 1.20, DAY: 1.15, DUSK: 1.25, NIGHT: 1.30 }, weather: { CLEAR: 1.05, OVERCAST: 1.20, RAIN: 1.15, STORM: 0.75 }, impossible: [], peakTip: 'ALL DAY • SNOW / FOGGY' },
      mackerel:     { time: { DAWN: 1.30, DAY: 1.40, DUSK: 1.20, NIGHT: 0.35 }, weather: { CLEAR: 1.30, OVERCAST: 1.10, RAIN: 0.75, STORM: 0.20 }, impossible: [], peakTip: 'DAY / DAWN • CRISP' },
      haddock:      { time: { DAWN: 1.20, DAY: 1.00, DUSK: 1.25, NIGHT: 1.15 }, weather: { CLEAR: 0.95, OVERCAST: 1.20, RAIN: 1.20, STORM: 0.90 }, impossible: [], peakTip: 'DUSK / FOGGY / SNOW' },
      lumpfish:     { time: { DAWN: 1.15, DAY: 1.20, DUSK: 1.15, NIGHT: 0.85 }, weather: { CLEAR: 1.00, OVERCAST: 1.25, RAIN: 1.10, STORM: 0.65 }, impossible: [], peakTip: 'DAY / FOGGY' },
      char:         { time: { DAWN: 1.45, DAY: 1.10, DUSK: 1.35, NIGHT: 0.50 }, weather: { CLEAR: 1.20, OVERCAST: 1.25, RAIN: 1.30, STORM: 0.70 }, impossible: [], peakTip: 'DAWN / DUSK • SNOW / FOGGY' },
      redfish:      { time: { DAWN: 1.20, DAY: 0.85, DUSK: 1.35, NIGHT: 1.45 }, weather: { CLEAR: 0.75, OVERCAST: 1.15, RAIN: 1.35, STORM: 1.45 }, impossible: [], peakTip: 'NIGHT / DUSK • SNOW / BLIZZARD' },
      pollock:      { time: { DAWN: 1.35, DAY: 1.10, DUSK: 1.35, NIGHT: 0.85 }, weather: { CLEAR: 1.00, OVERCAST: 1.25, RAIN: 1.25, STORM: 1.00 }, impossible: [], peakTip: 'DAWN / DUSK • FOGGY / SNOW' },
      wolffish:     { time: { DAWN: 1.20, DAY: 0.85, DUSK: 1.35, NIGHT: 1.40 }, weather: { CLEAR: 0.75, OVERCAST: 1.15, RAIN: 1.30, STORM: 1.35 }, impossible: [], peakTip: 'NIGHT / DUSK • BLIZZARD / SNOW' },
      halibut:      { time: { DAWN: 1.15, DAY: 0.75, DUSK: 1.25, NIGHT: 1.50 }, weather: { CLEAR: 0.70, OVERCAST: 1.10, RAIN: 1.40, STORM: 1.55 }, impossible: [], peakTip: 'NIGHT / SNOW / BLIZZARD' },
      cod:          { time: { DAWN: 1.25, DAY: 1.00, DUSK: 1.30, NIGHT: 1.25 }, weather: { CLEAR: 0.90, OVERCAST: 1.20, RAIN: 1.30, STORM: 1.25 }, impossible: [], peakTip: 'DUSK / NIGHT • SNOW' },
      gshark:       { time: { DAWN: 1.00, DAY: 0.70, DUSK: 1.25, NIGHT: 1.65 }, weather: { CLEAR: 0.65, OVERCAST: 1.05, RAIN: 1.40, STORM: 1.75 }, impossible: [], peakTip: 'NIGHT / BLIZZARD / SNOW' },
      popcornlump:  { time: { DAWN: 1.35, DAY: 1.25, DUSK: 1.35, NIGHT: 0.90 }, weather: { CLEAR: 1.10, OVERCAST: 1.35, RAIN: 1.15, STORM: 0.65 }, impossible: [], peakTip: 'DAWN / DUSK • FOGGY (SPECIAL TACKLE)' },
      werewolffish: { time: { DAWN: 1.10, DAY: 0.35, DUSK: 1.40, NIGHT: 2.00 }, weather: { CLEAR: 0.65, OVERCAST: 1.10, RAIN: 1.45, STORM: 1.90 }, impossible: [], peakTip: 'AURORA NIGHT • BLIZZARD / SNOW' },
      redwoodshark: { time: { DAWN: 1.00, DAY: 0.45, DUSK: 1.25, NIGHT: 1.75 }, weather: { CLEAR: 0.40, OVERCAST: 1.00, RAIN: 1.50, STORM: 2.25 }, impossible: [], peakTip: 'BLIZZARD / AURORA NIGHT' }
    };

    function getSpeciesEnvFactor(sp, timePeriod, weatherId) {
      const env = (sp && SPECIES_ENV[sp.id]) || null;
      if (!env) return { mult: 1.0, status: 'NORMAL', reason: '' };
      if (Array.isArray(env.impossible)) {
        for (const [tRule, wRule, reason] of env.impossible) {
          if ((tRule === null || tRule === timePeriod) && (wRule === null || wRule === weatherId)) {
            return { mult: 0, status: 'IMPOSSIBLE', reason };
          }
        }
      }
      const tMult = env.time[timePeriod] !== undefined ? env.time[timePeriod] : 1.0;
      const wMult = env.weather[weatherId] !== undefined ? env.weather[weatherId] : 1.0;
      const mult = tMult * wMult;
      if (mult <= 0) {
        return { mult: 0, status: 'IMPOSSIBLE', reason: `${sp.name} INACTIVE IN ${timePeriod} / ${weatherId}` };
      }
      const status = mult <= 0.30 ? 'ULTRA_RARE' : (mult < 0.80 ? 'LOW' : (mult >= 1.25 ? 'BOOSTED' : 'NORMAL'));
      return { mult, status, reason: '' };
    }

    // [back, side, belly, finCol, L, H, W, mark]
    const LOOKS = {
      // Home Lake
      bluegill: ['#1c302b', '#4d6f5f', '#d9a452', '#35483a', 1.05, 0.88, 0.21, 'bars'],
      crappie:  ['#2c383a', '#8e9ea3', '#d9e0e0', '#4f5e62', 1.25, 0.76, 0.19, 'calico'],
      bass:     ['#233318', '#5b6f3b', '#d9d8be', '#45542d', 1.65, 0.56, 0.36, 'bassStripe'],
      pickerel: ['#2a3619', '#7b8744', '#d8d8b8', '#685934', 2.45, 0.31, 0.22, 'chain'],
      catfish:  ['#2d332e', '#656c63', '#cfc9b8', '#464a42', 1.90, 0.38, 0.50, 'catSpots'],
      striper:  ['#263742', '#9fb0ba', '#e1e7ea', '#5c6c75', 2.15, 0.55, 0.33, 'lines'],
      perch:    ['#2e3c1b', '#a8963e', '#dfd5a8', '#a35629', 1.25, 0.54, 0.25, 'perchBars'],
      trout:    ['#2c4138', '#8b9991', '#dde1dc', '#5f6b64', 1.75, 0.42, 0.26, 'trout'],
      walleye:  ['#2d2b18', '#7d733d', '#d5cfb0', '#5a522a', 1.95, 0.41, 0.29, 'walleye'],
      carp:     ['#3c2d17', '#8f6f36', '#d6c28f', '#6b4a26', 1.75, 0.64, 0.40, 'carpScales'],
      gar:      ['#2a3322', '#6d7552', '#cfd0bc', '#4f4e32', 3.15, 0.24, 0.22, 'gar'],
      sturgeon: ['#2b3033', '#5c6366', '#c2c5be', '#41474a', 3.00, 0.36, 0.38, 'scutes'],
      goldbass: ['#7a5414', '#c9972c', '#ebd999', '#996a1c', 1.70, 0.58, 0.37, 'bassStripe'],
      ghostkoi: ['#9ea6b2', '#dce1e8', '#eef1f5', '#c9c4bc', 1.90, 0.55, 0.39, 'koi'],
      oldmoss:  ['#18261b', '#394f37', '#8f997a', '#303d2c', 2.80, 0.54, 0.52, 'oldmoss'],
      // Frost Fjord
      capelin:      ['#46585c', '#c8d6db', '#edf4f7', '#9bb0b8', 1.22, 0.30, 0.16, 'trout'],
      polarcod:     ['#4c4f44', '#b8c4c9', '#eef3f5', '#879399', 1.32, 0.36, 0.20, 'walleye'],
      mackerel:     ['#1b4d6e', '#6ea8c2', '#e8f1f5', '#325a70', 1.56, 0.36, 0.22, 'lines'],
      haddock:      ['#3e3a4a', '#b6c0c9', '#edf0f2', '#68727c', 1.80, 0.52, 0.30, 'calico'],
      lumpfish:     ['#34505e', '#6a8796', '#b8cbd4', '#4e6775', 1.38, 0.68, 0.56, 'carpScales'],
      char:         ['#2c424c', '#768c8f', '#d9582e', '#b84220', 1.86, 0.44, 0.28, 'trout'],
      redfish:      ['#a82c1a', '#e05834', '#f29e7e', '#c93c22', 1.55, 0.64, 0.32, 'bars'],
      pollock:      ['#2d3b32', '#9fb0b5', '#e6edf0', '#4d5d58', 1.98, 0.46, 0.29, 'lines'],
      wolffish:     ['#2d3640', '#637180', '#aeb8c2', '#3a4654', 2.28, 0.48, 0.36, 'bars'],
      halibut:      ['#2b2926', '#575148', '#a89f91', '#423d35', 2.18, 0.72, 0.22, 'carpScales'],
      cod:          ['#4f4b2f', '#9c9264', '#dedac2', '#6b6340', 2.15, 0.54, 0.36, 'calico'],
      gshark:       ['#383838', '#66635e', '#8c8882', '#4a4742', 3.45, 0.58, 0.58, 'scutes'],
      popcornlump:  ['#d4a64a', '#f2e8cf', '#fffaf0', '#e8cf82', 1.48, 0.76, 0.62, 'carpScales'],
      werewolffish: ['#1a1e24', '#3f4854', '#7a8494', '#262d36', 2.55, 0.58, 0.44, 'bars'],
      redwoodshark: ['#4d1a14', '#7d3024', '#a65744', '#591e16', 3.75, 0.64, 0.64, 'scutes']
    };

    // Populate LOOKS, SPECIES_BEHAVIOR & SPECIES_ENV for geometric draft & secret return-later species
    SPECIES_TABLE.forEach((sp) => {
      if (!sp.isGeometric && !sp.isDraft) return;
      const hexStr = (n) => '#' + (n || 0x63f5ff).toString(16).padStart(6, '0');
      const colH = hexStr(sp.triCol);
      const accH = hexStr(sp.triAccent);
      if (!LOOKS[sp.id]) {
        const dims = sp.triShape === 'long' ? [2.8, 0.42, 0.34]
          : sp.triShape === 'disc' ? [1.7, 0.85, 0.30]
          : sp.triShape === 'weird' ? [2.1, 0.72, 0.48]
          : [1.45, 0.48, 0.24];
        LOOKS[sp.id] = [colH, colH, accH, accH, dims[0], dims[1], dims[2], 'scutes'];
      }
      if (!SPECIES_BEHAVIOR[sp.id]) {
        const isBot = sp.prefDepth === 'BOTTOM';
        const band = isBot ? 'BOTTOM' : (sp.prefDepth >= -1.8 ? 'SHALLOW' : (sp.prefDepth <= -6.0 ? 'DEEP_MID' : 'MID'));
        const style = isBot ? (sp.rare ? 'ABYSS_AMBUSH' : 'BOTTOM_STALK') : (sp.habit === 'SCHOOLER' ? 'PECKER' : (sp.habit === 'JUMPER' ? 'CRUISER_FLASH' : 'AMBUSH_FLASH'));
        const prefAction = isBot ? (sp.rare ? 'SOAK_SLOW' : 'SLOW_JIG') : (sp.habit === 'SCHOOLER' ? 'GENTLE' : 'FLASH_PAUSE');
        const reqParts = [];
        if (sp.reqSuitLevel >= 2) reqParts.push('SUIT MK.II');
        else if (sp.reqSuitLevel === 1) reqParts.push('SUIT MK.I');
        const toolList = Array.isArray(sp.reqTool) ? sp.reqTool : (sp.reqTool ? [sp.reqTool] : []);
        toolList.forEach((tk) => {
          if (tk === 'dredge') reqParts.push('DREDGE ANCHOR');
          else if (tk === 'beacon') reqParts.push('HALITE BEACON');
          else if (tk === 'resonator') reqParts.push('RUNE RESONATOR');
          else reqParts.push(String(tk).toUpperCase());
        });
        const reqLabel = reqParts.length > 0 ? reqParts.join(' + ') : 'HEAVY GEAR';
        SPECIES_BEHAVIOR[sp.id] = {
          style, prefAction, prefSpeed: prefAction === 'FLASH_PAUSE' ? 1 : 0, depthBand: band,
          strikeOnPause: isBot || sp.rare, spookThresh: sp.rare ? 2.4 : 3.6, sightRange: sp.rare ? 11.5 : 9.8,
          patrol: sp.habit === 'SCHOOLER' ? 'SCHOOL' : 'BED_PATROL', aggression: sp.rare ? 0.92 : 0.78,
          biteBonus: sp.rare ? 0.22 : 0.14, fightBias: isBot ? [0.34, 0.52, 0.14] : [0.44, 0.28, 0.28],
          techTip: sp.secretReturn
            ? `RETURN LATER • ${reqLabel} + DEEP JIG`
            : (isBot ? 'DEEP JIG / SOAK ON BED' : 'WORK LURE IN TARGET ZONE'),
          uncaughtClue: sp.secretReturn
            ? `SECRET BOSS — ${reqLabel}`
            : (sp.isDraft ? 'PLACEHOLDER DRAFT FISH' : 'WORK LURE CAREFULLY')
        };
      }
      if (!SPECIES_ENV[sp.id]) {
        const envReqParts = [];
        if (sp.reqSuitLevel >= 2) envReqParts.push('SUIT MK.II');
        else if (sp.reqSuitLevel === 1) envReqParts.push('SUIT MK.I');
        const envToolList = Array.isArray(sp.reqTool) ? sp.reqTool : (sp.reqTool ? [sp.reqTool] : []);
        envToolList.forEach((tk) => envReqParts.push(tk === 'dredge' ? 'DREDGE' : tk === 'beacon' ? 'BEACON' : tk === 'resonator' ? 'RESONATOR' : String(tk).toUpperCase()));
        SPECIES_ENV[sp.id] = sp.secretReturn
          ? { time: { DAWN: 1.15, DAY: 0.75, DUSK: 1.35, NIGHT: 1.85 }, weather: { CLEAR: 0.75, OVERCAST: 1.10, RAIN: 1.40, STORM: 1.95 }, impossible: [], peakTip: `NIGHT / STORM (${envReqParts.join(' + ') || 'SEALED'})` }
          : { time: { DAWN: 1.25, DAY: 1.15, DUSK: 1.25, NIGHT: 1.25 }, weather: { CLEAR: 1.10, OVERCAST: 1.20, RAIN: 1.15, STORM: 1.10 }, impossible: [], peakTip: 'ALL CONDITIONS (DRAFT)' };
      }
    });

    const FISH_ANATOMY = {
      bluegill: { arch: 'panfish',  eyeCol: 0x9c6d2c, eyeSize: 0.036, eyePos: [0.83, 0.22], dorsal: 'long',    tail: 'emarginate',   pelvic: 'thoracic',  barbels: false },
      crappie:  { arch: 'panfish',  eyeCol: 0x8f9482, eyeSize: 0.036, eyePos: [0.83, 0.20], dorsal: 'long',    tail: 'emarginate',   pelvic: 'thoracic',  barbels: false },
      perch:    { arch: 'fusiform', eyeCol: 0xa87a2e, eyeSize: 0.032, eyePos: [0.84, 0.24], dorsal: 'split',   tail: 'emarginate',   pelvic: 'thoracic',  barbels: false },
      bass:     { arch: 'fusiform', eyeCol: 0x9e5d1e, eyeSize: 0.034, eyePos: [0.85, 0.24], dorsal: 'split',   tail: 'emarginate',   pelvic: 'thoracic',  barbels: false },
      pickerel: { arch: 'torpedo',  eyeCol: 0xa89642, eyeSize: 0.030, eyePos: [0.84, 0.28], dorsal: 'rear',    tail: 'forked',       pelvic: 'abdominal', barbels: false },
      trout:    { arch: 'torpedo',  eyeCol: 0x8e998c, eyeSize: 0.032, eyePos: [0.86, 0.22], dorsal: 'adipose', tail: 'emarginate',   pelvic: 'abdominal', barbels: false },
      walleye:  { arch: 'fusiform', eyeCol: 0xc4b678, eyeSize: 0.038, eyePos: [0.84, 0.24], dorsal: 'split',   tail: 'forked',       pelvic: 'thoracic',  barbels: false },
      carp:     { arch: 'bottom',   eyeCol: 0x9c6d2c, eyeSize: 0.034, eyePos: [0.86, 0.20], dorsal: 'long',    tail: 'forked',       pelvic: 'abdominal', barbels: true  },
      gar:      { arch: 'gar',      eyeCol: 0x8e8648, eyeSize: 0.028, eyePos: [0.76, 0.28], dorsal: 'rear',    tail: 'emarginate',   pelvic: 'abdominal', barbels: false },
      catfish:  { arch: 'bottom',   eyeCol: 0x7e7250, eyeSize: 0.028, eyePos: [0.86, 0.24], dorsal: 'adipose', tail: 'forked',       pelvic: 'abdominal', barbels: true  },
      striper:  { arch: 'fusiform', eyeCol: 0x8e998c, eyeSize: 0.034, eyePos: [0.85, 0.22], dorsal: 'split',   tail: 'forked',       pelvic: 'thoracic',  barbels: false },
      sturgeon: { arch: 'sturgeon', eyeCol: 0x7a7e78, eyeSize: 0.026, eyePos: [0.85, 0.22], dorsal: 'scute',   tail: 'heterocercal', pelvic: 'abdominal', barbels: true  },
      goldbass: { arch: 'fusiform', eyeCol: 0xb87e24, eyeSize: 0.034, eyePos: [0.85, 0.24], dorsal: 'split',   tail: 'emarginate',   pelvic: 'thoracic',  barbels: false },
      ghostkoi: { arch: 'bottom',   eyeCol: 0xb8c4cf, eyeSize: 0.034, eyePos: [0.86, 0.22], dorsal: 'long',    tail: 'forked',       pelvic: 'abdominal', barbels: true  },
      oldmoss:  { arch: 'bottom',   eyeCol: 0x8a3b1a, eyeSize: 0.040, eyePos: [0.85, 0.24], dorsal: 'scute',   tail: 'emarginate',   pelvic: 'abdominal', barbels: true  },
      // Frost Fjord
      capelin:      { arch: 'torpedo',  eyeCol: 0xc2d8e0, eyeSize: 0.032, eyePos: [0.86, 0.22], dorsal: 'adipose', tail: 'forked',       pelvic: 'abdominal', barbels: false },
      polarcod:     { arch: 'fusiform', eyeCol: 0xd0d8de, eyeSize: 0.034, eyePos: [0.85, 0.22], dorsal: 'split',   tail: 'forked',       pelvic: 'thoracic',  barbels: true  },
      mackerel:     { arch: 'torpedo',  eyeCol: 0x8ab8cc, eyeSize: 0.030, eyePos: [0.86, 0.24], dorsal: 'split',   tail: 'forked',       pelvic: 'thoracic',  barbels: false },
      haddock:      { arch: 'fusiform', eyeCol: 0xc8d0d6, eyeSize: 0.034, eyePos: [0.85, 0.22], dorsal: 'split',   tail: 'emarginate',   pelvic: 'thoracic',  barbels: true  },
      lumpfish:     { arch: 'panfish',  eyeCol: 0x7c8f99, eyeSize: 0.032, eyePos: [0.84, 0.20], dorsal: 'long',    tail: 'emarginate',   pelvic: 'thoracic',  barbels: false },
      char:         { arch: 'torpedo',  eyeCol: 0xc2a86e, eyeSize: 0.032, eyePos: [0.86, 0.22], dorsal: 'adipose', tail: 'forked',       pelvic: 'abdominal', barbels: false },
      redfish:      { arch: 'panfish',  eyeCol: 0xe6a83c, eyeSize: 0.042, eyePos: [0.84, 0.24], dorsal: 'long',    tail: 'emarginate',   pelvic: 'thoracic',  barbels: false },
      pollock:      { arch: 'fusiform', eyeCol: 0xc8d4db, eyeSize: 0.034, eyePos: [0.85, 0.22], dorsal: 'split',   tail: 'forked',       pelvic: 'thoracic',  barbels: false },
      wolffish:     { arch: 'bottom',   eyeCol: 0xb8b298, eyeSize: 0.034, eyePos: [0.86, 0.26], dorsal: 'long',    tail: 'emarginate',   pelvic: 'abdominal', barbels: false },
      halibut:      { arch: 'panfish',  eyeCol: 0x999282, eyeSize: 0.030, eyePos: [0.87, 0.28], dorsal: 'long',    tail: 'emarginate',   pelvic: 'thoracic',  barbels: false },
      cod:          { arch: 'fusiform', eyeCol: 0xb8a26a, eyeSize: 0.034, eyePos: [0.85, 0.24], dorsal: 'split',   tail: 'emarginate',   pelvic: 'thoracic',  barbels: true  },
      gshark:       { arch: 'sturgeon', eyeCol: 0xa6c4d4, eyeSize: 0.024, eyePos: [0.88, 0.20], dorsal: 'rear',    tail: 'heterocercal', pelvic: 'abdominal', barbels: false },
      popcornlump:  { arch: 'panfish',  eyeCol: 0x3b2c1a, eyeSize: 0.034, eyePos: [0.84, 0.20], dorsal: 'long',    tail: 'emarginate',   pelvic: 'thoracic',  barbels: false },
      werewolffish: { arch: 'bottom',   eyeCol: 0xffd24c, eyeSize: 0.036, eyePos: [0.86, 0.26], dorsal: 'long',    tail: 'emarginate',   pelvic: 'abdominal', barbels: false },
      redwoodshark: { arch: 'sturgeon', eyeCol: 0xffa633, eyeSize: 0.026, eyePos: [0.88, 0.22], dorsal: 'rear',    tail: 'heterocercal', pelvic: 'abdominal', barbels: false }
    };

    // 14-station asymmetric body profiles: [p, topH, botH, halfW] from p=0 (tail wrist) to p=1 (snout tip)
    const PROFILES = {
      fusiform: [
        [0.00, 0.16, 0.16, 0.12], [0.06, 0.20, 0.20, 0.18], [0.15, 0.36, 0.36, 0.36],
        [0.25, 0.58, 0.56, 0.58], [0.36, 0.80, 0.78, 0.80], [0.47, 0.96, 0.96, 0.96],
        [0.57, 1.00, 1.00, 1.00], [0.66, 0.95, 0.94, 0.98], [0.73, 0.86, 0.86, 0.89],
        [0.80, 0.74, 0.76, 0.84], [0.87, 0.58, 0.62, 0.72], [0.93, 0.40, 0.46, 0.54],
        [0.975, 0.24, 0.28, 0.32], [1.00, 0.10, 0.12, 0.14]
      ],
      panfish: [
        [0.00, 0.14, 0.14, 0.12], [0.06, 0.20, 0.20, 0.20], [0.15, 0.42, 0.40, 0.40],
        [0.26, 0.72, 0.68, 0.64], [0.37, 0.93, 0.90, 0.84], [0.48, 1.00, 1.00, 0.98],
        [0.59, 0.97, 0.98, 1.00], [0.68, 0.88, 0.90, 0.95], [0.74, 0.78, 0.80, 0.86],
        [0.81, 0.66, 0.68, 0.80], [0.88, 0.50, 0.54, 0.64], [0.94, 0.32, 0.36, 0.42],
        [0.98, 0.18, 0.20, 0.24], [1.00, 0.08, 0.09, 0.10]
      ],
      bottom: [
        [0.00, 0.17, 0.15, 0.14], [0.06, 0.22, 0.19, 0.22], [0.15, 0.40, 0.34, 0.44],
        [0.25, 0.62, 0.52, 0.68], [0.36, 0.84, 0.68, 0.88], [0.47, 0.98, 0.80, 1.00],
        [0.58, 1.00, 0.82, 1.00], [0.67, 0.92, 0.78, 0.96], [0.74, 0.82, 0.72, 0.89],
        [0.81, 0.70, 0.64, 0.86], [0.88, 0.54, 0.52, 0.76], [0.94, 0.36, 0.38, 0.58],
        [0.98, 0.20, 0.24, 0.36], [1.00, 0.09, 0.12, 0.16]
      ],
      torpedo: [
        [0.00, 0.18, 0.18, 0.14], [0.07, 0.26, 0.25, 0.24], [0.16, 0.48, 0.46, 0.48],
        [0.27, 0.72, 0.68, 0.72], [0.38, 0.88, 0.86, 0.88], [0.50, 0.98, 0.96, 0.98],
        [0.61, 1.00, 0.98, 1.00], [0.70, 0.92, 0.90, 0.95], [0.76, 0.84, 0.82, 0.86],
        [0.82, 0.72, 0.70, 0.80], [0.89, 0.56, 0.54, 0.66], [0.94, 0.38, 0.36, 0.48],
        [0.98, 0.22, 0.22, 0.28], [1.00, 0.09, 0.10, 0.12]
      ],
      gar: [
        [0.00, 0.20, 0.18, 0.16], [0.06, 0.30, 0.28, 0.26], [0.15, 0.62, 0.58, 0.58],
        [0.26, 0.84, 0.80, 0.80], [0.38, 0.94, 0.90, 0.94], [0.50, 0.98, 0.94, 0.98],
        [0.60, 1.00, 0.96, 1.00], [0.68, 0.92, 0.88, 0.94], [0.73, 0.78, 0.76, 0.84],
        [0.77, 0.62, 0.58, 0.70], [0.81, 0.38, 0.34, 0.44], [0.88, 0.28, 0.24, 0.32],
        [0.95, 0.22, 0.18, 0.22], [1.00, 0.12, 0.10, 0.12]
      ],
      sturgeon: [
        [0.00, 0.18, 0.14, 0.14], [0.06, 0.24, 0.18, 0.20], [0.15, 0.42, 0.32, 0.42],
        [0.26, 0.66, 0.48, 0.64], [0.37, 0.86, 0.62, 0.84], [0.48, 0.98, 0.72, 0.98],
        [0.59, 1.00, 0.74, 1.00], [0.68, 0.92, 0.70, 0.95], [0.75, 0.82, 0.64, 0.88],
        [0.82, 0.68, 0.54, 0.80], [0.88, 0.50, 0.42, 0.64], [0.94, 0.34, 0.30, 0.44],
        [0.98, 0.18, 0.16, 0.24], [1.00, 0.08, 0.08, 0.10]
      ]
    };

    function getFishHalfHeight(sp, scale) {
      return LOOKS[sp.id][5] * 0.5 * scale;
    }

    function sampleProfile(arch, p) {
      const prof = PROFILES[arch];
      for (let i = 0; i < prof.length - 1; i++) {
        const a = prof[i], b = prof[i + 1];
        if (p >= a[0] && p <= b[0]) {
          const t = (p - a[0]) / (b[0] - a[0] || 1);
          return [
            a[1] + (b[1] - a[1]) * t,
            a[2] + (b[2] - a[2]) * t,
            a[3] + (b[3] - a[3]) * t
          ];
        }
      }
      const last = prof[prof.length - 1];
      return [last[1], last[2], last[3]];
    }

    const skinCache = {};
    const finTexCache = {};

    function fishHash(i, n) {
      return ((Math.sin(i * 91.73 + 17.1) * 43758.5453) % 1 + 1) % 1 * n;
    }

    function hexToRgba(hex, alpha) {
      const c = new THREE.Color(hex);
      return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${alpha})`;
    }

    function fishSkin(id) {
      if (skinCache[id]) return skinCache[id];
      const [back, side, belly, , , , , mark] = LOOKS[id];
      const anat = FISH_ANATOMY[id];
      const isFlatHead = mark === 'gar';
      const gillX = isFlatHead ? 174 : 182;

      return (skinCache[id] = makePixelTexture(256, 128, (c, w, h) => {
        // 1. Natural countershading gradient
        const g = c.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0.00, back);
        g.addColorStop(0.24, back);
        g.addColorStop(0.50, side);
        g.addColorStop(0.76, belly);
        g.addColorStop(1.00, belly);
        c.fillStyle = g;
        c.fillRect(0, 0, w, h);

        // 2. Subtle organic pixel-dither grain
        for (let i = 0; i < 420; i++) {
          const x = Math.floor(fishHash(i * 2.1, w));
          const y = Math.floor(fishHash(i * 3.7 + 9, h));
          c.fillStyle = i % 2 ? 'rgba(255,255,240,0.045)' : 'rgba(10,14,10,0.06)';
          c.fillRect(x, y, 2 + (i % 2), 2);
        }

        // 3. Soft dorsal mottling shadow band
        for (let x = 0; x < w; x += 6) {
          const depth = 12 + Math.floor(fishHash(x * 0.7, 16));
          c.fillStyle = hexToRgba(back, 0.25);
          c.fillRect(x, 0, 8, depth);
        }

        // 4. Overlapping diamond scale lattice (omitted on scaleless catfish)
        if (mark !== 'catSpots') {
          const stepX = mark === 'carpScales' ? 12 : (mark === 'scutes' ? 10 : 8);
          const stepY = mark === 'carpScales' ? 11 : 7;
          const rX = stepX * 0.56;
          const rY = stepY * 0.56;
          c.lineWidth = mark === 'carpScales' ? 1.5 : 1;
          for (let y = 10; y < h - 12; y += stepY) {
            const rowShift = (Math.floor(y / stepY) % 2) * (stepX * 0.5);
            for (let x = 6 + rowShift; x < gillX - 6; x += stepX) {
              const fade = y > h * 0.78 ? 0.10 : (mark === 'carpScales' ? 0.34 : 0.20);
              c.strokeStyle = `rgba(14,18,12,${fade})`;
              c.beginPath();
              c.moveTo(x - rX, y);
              c.lineTo(x, y - rY);
              c.lineTo(x + rX, y);
              c.lineTo(x, y + rY);
              c.closePath();
              c.stroke();

              c.strokeStyle = `rgba(240,242,225,${fade * 0.42})`;
              c.beginPath();
              c.moveTo(x - rX * 0.65, y);
              c.lineTo(x, y - rY * 0.65);
              c.stroke();
            }
          }
        }

        // 5. Organic species-specific markings
        if (mark === 'bassStripe') {
          for (let x = 8; x < gillX - 8; x += 5) {
            const cy = 58 + Math.sin(x * 0.08) * 3 + fishHash(x, 6) - 3;
            c.fillStyle = hexToRgba(back, 0.42 + fishHash(x + 11, 0.28));
            c.beginPath();
            c.ellipse(x, cy, 5 + fishHash(x + 3, 4), 6 + fishHash(x + 7, 5), 0.15, 0, Math.PI * 2);
            c.fill();
            if (x % 15 === 0) {
              c.fillStyle = hexToRgba(back, 0.28);
              c.beginPath();
              c.ellipse(x + 2, 26 + fishHash(x + 19, 12), 7, 13, 0.25, 0, Math.PI * 2);
              c.fill();
            }
          }
        } else if (mark === 'bars') {
          for (let x = 22; x < gillX - 10; x += 18) {
            for (let y = 16; y < 86; y += 8) {
              c.fillStyle = hexToRgba(back, 0.26 + fishHash(x + y, 0.18));
              c.beginPath();
              c.ellipse(x + fishHash(y, 4) - 2, y, 5.5, 6.5, 0, 0, Math.PI * 2);
              c.fill();
            }
          }
        } else if (mark === 'perchBars') {
          for (let x = 24; x < gillX - 14; x += 22) {
            for (let k = 0; k < 6; k++) {
              const t = k / 5;
              const y = 10 + t * 62;
              const rx = 8.5 * (1 - t * 0.55);
              c.fillStyle = hexToRgba(back, 0.58 - t * 0.18);
              c.beginPath();
              c.ellipse(x + (t * 4), y, rx, 7, 0.1, 0, Math.PI * 2);
              c.fill();
            }
          }
        } else if (mark === 'calico') {
          for (let i = 0; i < 165; i++) {
            const x = 8 + fishHash(i * 1.3, gillX - 12);
            const y = 8 + fishHash(i * 2.9 + 50, 82);
            const alpha = y < 56 ? 0.50 : 0.24;
            c.fillStyle = `rgba(28,36,36,${alpha})`;
            c.beginPath();
            c.ellipse(x, y, 2.5 + fishHash(i, 4.5), 2 + fishHash(i + 80, 3.5), fishHash(i, 3), 0, Math.PI * 2);
            c.fill();
          }
        } else if (mark === 'trout') {
          // Subtle rose lateral band
          const pink = c.createLinearGradient(0, 44, 0, 74);
          pink.addColorStop(0, 'rgba(182,110,118,0)');
          pink.addColorStop(0.5, 'rgba(182,110,118,0.44)');
          pink.addColorStop(1, 'rgba(182,110,118,0)');
          c.fillStyle = pink;
          c.fillRect(4, 42, gillX + 18, 34);
          // Fine pepper spots concentrated above lateral line
          for (let i = 0; i < 185; i++) {
            const x = 6 + fishHash(i * 1.7, gillX - 6);
            const y = 6 + fishHash(i * 2.3 + 40, 58);
            c.fillStyle = `rgba(20,26,22,${y < 36 ? 0.62 : 0.42})`;
            c.beginPath();
            c.arc(x, y, 1.4 + fishHash(i, 1.8), 0, Math.PI * 2);
            c.fill();
          }
        } else if (mark === 'chain') {
          c.strokeStyle = hexToRgba(back, 0.58);
          c.lineWidth = 2.2;
          for (let x = 14; x < gillX - 10; x += 15) {
            for (let y = 26; y < 86; y += 16) {
              const ox = (Math.floor(y / 16) % 2) * 7;
              c.beginPath();
              c.ellipse(x + ox + fishHash(x + y, 3) - 1.5, y + fishHash(x, 3) - 1.5, 7, 6.5, 0.25, 0, Math.PI * 2);
              c.stroke();
            }
          }
        } else if (mark === 'lines') {
          for (let row = 0; row < 7; row++) {
            const y = 26 + row * 9.5;
            c.fillStyle = hexToRgba(back, 0.58 - row * 0.04);
            for (let x = 8; x < gillX - 10; x += 9) {
              if (row >= 4 && fishHash(x + row * 31, 1) > 0.72) continue;
              c.fillRect(x, y + fishHash(x + row, 1.5) - 0.7, 8, 2.6);
            }
          }
        } else if (mark === 'walleye') {
          for (let x = 16; x < gillX - 12; x += 24) {
            c.fillStyle = hexToRgba(back, 0.36);
            c.beginPath();
            c.ellipse(x, 26, 11, 22, -0.35, 0, Math.PI * 2);
            c.fill();
          }
          for (let i = 0; i < 120; i++) {
            c.fillStyle = 'rgba(218,206,138,0.16)';
            c.fillRect(8 + fishHash(i, gillX - 12), 18 + fishHash(i + 77, 56), 3, 3);
          }
        } else if (mark === 'carpScales') {
          // Bronze sheen along mid-flank + scattered dark mirror scales
          const sheen = c.createLinearGradient(0, 34, 0, 82);
          sheen.addColorStop(0, 'rgba(182,144,68,0)');
          sheen.addColorStop(0.5, 'rgba(182,144,68,0.22)');
          sheen.addColorStop(1, 'rgba(182,144,68,0)');
          c.fillStyle = sheen;
          c.fillRect(0, 34, gillX, 48);
          for (let i = 0; i < 24; i++) {
            const x = 18 + fishHash(i * 4.1, gillX - 28);
            const y = 30 + fishHash(i * 2.7 + 9, 44);
            c.fillStyle = 'rgba(72,48,22,0.52)';
            c.beginPath();
            c.ellipse(x, y, 5.5, 4.5, 0, 0, Math.PI * 2);
            c.fill();
          }
        } else if (mark === 'catSpots') {
          // Smooth matte skin mottling + small channel catfish flank spots
          for (let i = 0; i < 38; i++) {
            const x = 10 + fishHash(i * 1.9, gillX - 16);
            const y = 26 + fishHash(i * 3.1 + 12, 54);
            c.fillStyle = 'rgba(24,26,22,0.48)';
            c.beginPath();
            c.arc(x, y, 1.5 + fishHash(i, 1.8), 0, Math.PI * 2);
            c.fill();
          }
        } else if (mark === 'gar') {
          for (let i = 0; i < 110; i++) {
            const x = 6 + fishHash(i * 2.1, gillX - 10);
            const y = 10 + fishHash(i * 1.4 + 25, 68);
            c.fillStyle = `rgba(30,36,20,${y < 38 ? 0.50 : 0.36})`;
            c.beginPath();
            c.ellipse(x, y, 3.2 + fishHash(i, 3), 2.5 + fishHash(i + 5, 2.5), fishHash(i, 3), 0, Math.PI * 2);
            c.fill();
          }
        } else if (mark === 'scutes') {
          // Subtle lateral & dorsal armor plate rows
          [22, 58, 92].forEach((ry, ri) => {
            for (let x = 14; x < gillX - 12; x += 14) {
              c.fillStyle = ri === 1 ? 'rgba(176,180,170,0.42)' : 'rgba(155,160,152,0.34)';
              c.beginPath();
              c.moveTo(x - 5, ry);
              c.lineTo(x + 1, ry - 4);
              c.lineTo(x + 5, ry);
              c.lineTo(x + 1, ry + 4);
              c.closePath();
              c.fill();
              c.strokeStyle = 'rgba(28,32,34,0.45)';
              c.lineWidth = 1;
              c.stroke();
            }
          });
        } else if (mark === 'koi') {
          // Subtle pearlescent kohaku-inspired muted patches
          const patches = [
            [48, 34, 24, 16, 'rgba(168,72,50,0.72)'],
            [112, 26, 30, 18, 'rgba(158,64,46,0.68)'],
            [154, 42, 18, 13, 'rgba(172,78,54,0.64)'],
            [208, 34, 14, 10, 'rgba(164,70,48,0.60)']
          ];
          patches.forEach(([px, py, rx, ry, col]) => {
            c.fillStyle = col;
            c.beginPath();
            c.ellipse(px, py, rx, ry, 0.15, 0, Math.PI * 2);
            c.fill();
          });
          for (let i = 0; i < 18; i++) {
            c.fillStyle = 'rgba(54,60,68,0.32)';
            c.beginPath();
            c.ellipse(26 + fishHash(i, 150), 16 + fishHash(i + 20, 48), 5, 4, 0, 0, Math.PI * 2);
            c.fill();
          }
        } else if (mark === 'oldmoss') {
          // Aged mossy algae blotches & scarred dark scales
          for (let i = 0; i < 65; i++) {
            const x = 6 + fishHash(i * 2.5, w - 12);
            const y = 8 + fishHash(i * 1.9 + 30, 82);
            c.fillStyle = i % 3 === 0 ? 'rgba(68,94,54,0.42)' : 'rgba(14,22,14,0.52)';
            c.beginPath();
            c.ellipse(x, y, 5 + fishHash(i, 9), 4 + fishHash(i + 9, 6), fishHash(i, 3), 0, Math.PI * 2);
            c.fill();
          }
        }

        // 6. Subtle curved lateral line from gill to tail wrist
        c.strokeStyle = 'rgba(18,24,18,0.34)';
        c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(4, 64);
        c.quadraticCurveTo(gillX * 0.55, 62, gillX - 10, 56);
        c.stroke();

        // 7. Painted operculum (gill plate), cheek sheen, jaw seam & nostril
        const cheekGrad = c.createRadialGradient(gillX + 20, 62, 4, gillX + 20, 62, 28);
        cheekGrad.addColorStop(0, 'rgba(220,224,200,0.16)');
        cheekGrad.addColorStop(1, 'rgba(220,224,200,0)');
        c.fillStyle = cheekGrad;
        c.fillRect(gillX - 6, 30, 56, 62);

        // Dark gill-slit shadow
        c.strokeStyle = 'rgba(10,14,10,0.68)';
        c.lineWidth = 3.5;
        c.beginPath();
        c.arc(gillX + 22, 62, 34, Math.PI * 0.68, Math.PI * 1.32);
        c.stroke();

        // Secondary pre-operculum ridge
        c.strokeStyle = 'rgba(16,20,16,0.34)';
        c.lineWidth = 1.8;
        c.beginPath();
        c.arc(gillX + 34, 62, 28, Math.PI * 0.72, Math.PI * 1.28);
        c.stroke();

        // Jaw / maxillary line
        c.strokeStyle = 'rgba(12,16,12,0.62)';
        c.lineWidth = 2.4;
        c.beginPath();
        c.moveTo(w, 68);
        if (mark === 'bassStripe') {
          c.lineTo(w - 42, 82);
        } else if (mark === 'gar') {
          c.lineTo(w - 64, 70);
        } else {
          c.lineTo(w - 28, 76);
        }
        c.stroke();

        // Nostril pit
        c.fillStyle = 'rgba(14,18,14,0.65)';
        c.beginPath();
        c.ellipse(w - (mark === 'gar' ? 12 : 22), 46, 3, 2, 0.2, 0, Math.PI * 2);
        c.fill();

        // Bluegill dark ear flap
        if (id === 'bluegill') {
          c.fillStyle = 'rgba(14,18,22,0.92)';
          c.beginPath();
          c.ellipse(gillX + 1, 56, 9, 6.5, 0.1, 0, Math.PI * 2);
          c.fill();
          c.strokeStyle = 'rgba(198,136,54,0.55)';
          c.lineWidth = 1.5;
          c.stroke();
        }
        // Pickerel dark sub-ocular teardrop bar
        if (id === 'pickerel') {
          c.fillStyle = 'rgba(18,22,12,0.65)';
          c.fillRect(Math.round(anat.eyePos[0] * w) - 3, 56, 5, 22);
        }
      }));
    }

    function finTex(id) {
      if (finTexCache[id]) return finTexCache[id];
      const [, , , finCol, , , , mark] = LOOKS[id];
      return (finTexCache[id] = makePixelTexture(64, 64, (c, w, h) => {
        c.clearRect(0, 0, w, h);
        // Fleshy base at bottom (v=0) fading to semi-translucent outer membrane at top (v=1)
        const g = c.createLinearGradient(0, h, 0, 0);
        g.addColorStop(0.00, hexToRgba(finCol, 0.96));
        g.addColorStop(0.35, hexToRgba(finCol, 0.78));
        g.addColorStop(0.85, hexToRgba(finCol, 0.56));
        g.addColorStop(1.00, 'rgba(24,28,24,0.68)');
        c.fillStyle = g;
        c.fillRect(0, 0, w, h);

        // Walleye pale lower tail/fin tip accent
        if (mark === 'walleye') {
          const tip = c.createLinearGradient(0, 14, 0, 0);
          tip.addColorStop(0, 'rgba(225,222,195,0)');
          tip.addColorStop(1, 'rgba(225,222,195,0.68)');
          c.fillStyle = tip;
          c.fillRect(0, 0, w, 14);
        }

        // Radiating bony fin rays
        for (let i = 0; i < 11; i++) {
          const bx = 4 + (i / 10) * (w - 8);
          const tx = bx + (bx - w * 0.5) * 0.16;
          c.strokeStyle = 'rgba(20,22,18,0.44)';
          c.lineWidth = 1.4;
          c.beginPath();
          c.moveTo(bx, h);
          c.lineTo(tx, 1);
          c.stroke();

          c.strokeStyle = 'rgba(235,232,210,0.16)';
          c.lineWidth = 1;
          c.beginPath();
          c.moveTo(bx + 1.4, h);
          c.lineTo(tx + 1.4, 2);
          c.stroke();
        }

        // Fine dark outer margin
        c.fillStyle = 'rgba(16,20,16,0.34)';
        c.fillRect(0, 0, w, 3);

        // Species fin spotting
        if (mark === 'trout' || mark === 'chain' || mark === 'gar' || mark === 'calico') {
          for (let i = 0; i < 18; i++) {
            c.fillStyle = 'rgba(22,26,20,0.46)';
            c.beginPath();
            c.arc(6 + fishHash(i * 3.3, w - 12), 6 + fishHash(i * 2.1 + 15, h - 14), 1.8 + fishHash(i, 1.4), 0, Math.PI * 2);
            c.fill();
          }
        }
      }));
    }

    const photoTexCache = {};
    const finPhotoTexCache = {};
    function loadPhotoFishTex(id, src) {
      if (photoTexCache[id]) return photoTexCache[id];
      const img = new Image();
      const tex = new THREE.Texture(img);
      tex.magFilter = THREE.NearestFilter;
      tex.minFilter = THREE.NearestFilter;
      tex.generateMipmaps = false;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      img.onload = () => { tex.needsUpdate = true; };
      img.src = src;
      if (img.complete && img.naturalWidth > 0) tex.needsUpdate = true;
      photoTexCache[id] = tex;
      return tex;
    }

    // Build a dedicated fin-only RGBA CanvasTexture that erases 100% of body-interior pixels
    // and bare belly/back flesh slivers for u >= uSplit, leaving ONLY true projecting fins + tail.
    function loadPhotoFinTex(id, data) {
      if (finPhotoTexCache[id]) return finPhotoTexCache[id];
      if (typeof document === 'undefined' || typeof document.createElement !== 'function') {
        return loadPhotoFishTex(id, data.src);
      }
      const c = document.createElement('canvas');
      if (!c || typeof c.getContext !== 'function') {
        return loadPhotoFishTex(id, data.src);
      }
      c.width = 256;
      c.height = 128;
      const tex = new THREE.Texture(c);
      tex.magFilter = THREE.NearestFilter;
      tex.minFilter = THREE.NearestFilter;
      tex.generateMipmaps = false;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;

      const env = data.bodyEnv;
      const uSplit = data.uSplit;
      const uDorsalEnd = data.uDorsalEnd !== undefined ? data.uDorsalEnd : 0.70;
      const uVentralEnd = data.uVentralEnd !== undefined ? data.uVentralEnd : 0.72;

      function interpEnvUV(u) {
        const cu = Math.max(env[0][0], Math.min(env[env.length - 1][0], u));
        for (let i = 0; i < env.length - 1; i++) {
          const a = env[i], b = env[i + 1];
          if (cu >= a[0] && cu <= b[0]) {
            const t = (cu - a[0]) / ((b[0] - a[0]) || 1);
            return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
          }
        }
        const last = env[env.length - 1];
        return [last[1], last[2]];
      }

      const maskImage = (img) => {
        const w = img.naturalWidth || 256;
        const h = img.naturalHeight || 128;
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const im = ctx.getImageData(0, 0, w, h);
        const d = im.data;

        const vTopArr = new Float32Array(w);
        const vBotArr = new Float32Array(w);
        const belowSpan = new Float32Array(w);
        const aboveSpan = new Float32Array(w);

        for (let x = 0; x < w; x++) {
          const u = x / (w - 1);
          const [vt, vb] = interpEnvUV(u);
          vTopArr[x] = vt;
          vBotArr[x] = vb;
          if (u < uSplit) continue;
          let maxBelow = 0;
          let maxAbove = 0;
          for (let y = 0; y < h; y++) {
            const a = d[(y * w + x) * 4 + 3];
            if (a > 120) {
              const v = 1.0 - y / (h - 1);
              if (v < vb) {
                const db = vb - v;
                if (db > maxBelow) maxBelow = db;
              } else if (v > vt) {
                const da = v - vt;
                if (da > maxAbove) maxAbove = da;
              }
            }
          }
          belowSpan[x] = maxBelow;
          aboveSpan[x] = maxAbove;
        }

        const hasVentralFin = new Uint8Array(w);
        const hasDorsalFin = new Uint8Array(w);
        for (let x = 0; x < w; x++) {
          const u = x / (w - 1);
          if (u < uSplit) continue;
          const x0 = Math.max(0, x - 2);
          const x1 = Math.min(w - 1, x + 2);
          if (u <= uVentralEnd) {
            for (let k = x0; k <= x1; k++) {
              if (belowSpan[k] >= 0.068) { hasVentralFin[x] = 1; break; }
            }
          }
          if (u <= uDorsalEnd) {
            for (let k = x0; k <= x1; k++) {
              if (aboveSpan[k] >= 0.045) { hasDorsalFin[x] = 1; break; }
            }
          }
        }

        for (let x = 0; x < w; x++) {
          const u = x / (w - 1);
          if (u < uSplit) continue;
          const vt = vTopArr[x];
          const vb = vBotArr[x];
          const keepV = hasVentralFin[x] === 1;
          const keepD = hasDorsalFin[x] === 1;
          for (let y = 0; y < h; y++) {
            const idx4 = (y * w + x) * 4 + 3;
            if (d[idx4] === 0) continue;
            const v = 1.0 - y / (h - 1);
            if (v >= vb - 0.008 && v <= vt + 0.008) {
              d[idx4] = 0;
            } else if (v < vb - 0.008 && !keepV) {
              d[idx4] = 0;
            } else if (v > vt + 0.008 && !keepD) {
              d[idx4] = 0;
            }
          }
        }
        ctx.putImageData(im, 0, 0);
        tex.needsUpdate = true;
      };

      const img = new Image();
      img.onload = () => maskImage(img);
      img.src = data.src;
      if (img.complete && img.naturalWidth > 0) maskImage(img);

      finPhotoTexCache[id] = tex;
      return tex;
    }

    function buildTexturedFishMesh(species, scaleOverride = null) {
      const id = species.id;
      const data = FISH_TEX_DATA[id];
      const L = LOOKS[id][4];
      const W = LOOKS[id][6];
      const H_tex = L / data.aspect;
      const uSplit = data.uSplit;
      const uDorsalEnd = data.uDorsalEnd !== undefined ? data.uDorsalEnd : 0.70;
      const uVentralEnd = data.uVentralEnd !== undefined ? data.uVentralEnd : 0.72;
      const isFlatBelly = !!data.flatBelly;
      const tex = loadPhotoFishTex(id, data.src);
      const maskedFinTex = loadPhotoFinTex(id, data);
      const g = new THREE.Group();

      // Helper: interpolate body envelope bounds (matching the full-depth 3D body mesh) at any u
      const env = data.bodyEnv;
      function sampleEnvBounds(u) {
        const clampedU = Math.max(env[0][0], Math.min(env[env.length - 1][0], u));
        let vt = env[env.length - 1][1];
        let vb = env[env.length - 1][2];
        for (let i = 0; i < env.length - 1; i++) {
          const a = env[i], b = env[i + 1];
          if (clampedU >= a[0] && clampedU <= b[0]) {
            const t = (clampedU - a[0]) / ((b[0] - a[0]) || 1);
            vt = a[1] + (b[1] - a[1]) * t;
            vb = a[2] + (b[2] - a[2]) * t;
            break;
          }
        }
        const yMid = ((vt + vb) * 0.5 - 0.5) * H_tex;
        const yRad = Math.max(0.008, (vt - vb) * 0.5) * H_tex;
        const yTop = yMid + yRad;
        const yBot = yMid - yRad * 1.03;
        return {
          yTop,
          yBot,
          vTop: Math.min(0.99, Math.max(0.01, yTop / H_tex + 0.5)),
          vBot: Math.min(0.99, Math.max(0.01, yBot / H_tex + 0.5))
        };
      }

      // 1. Sculpted 3D body mesh lofted along full-depth fleshy-body envelope + closed snout cap
      const N = 16;
      const pos = [], uv = [], idx = [];
      env.forEach(([u, vTop, vBot, halfW]) => {
        const yMid = ((vTop + vBot) * 0.5 - 0.5) * H_tex;
        const yRad = Math.max(0.008, (vTop - vBot) * 0.5) * H_tex;
        const z = (u - 0.5) * L;
        const headBlend = Math.min(1, Math.max(0, (u - 0.70) / 0.18));
        const dorsalPinch = 0.18 * (1 - 0.68 * headBlend);
        for (let k = 0; k <= N; k++) {
          const a = (k / N) * Math.PI * 2;
          const c = Math.cos(a);
          const s = Math.sin(a);
          const sShaped = headBlend > 0 ? Math.sign(s) * Math.pow(Math.abs(s), 1.0 - 0.16 * headBlend) : s;
          let y = yMid + c * yRad;
          let xScale = 1.0;
          if (c >= 0) {
            xScale = 1.0 - dorsalPinch * c;
          } else {
            const dc = -c;
            y = yMid + c * yRad * 1.03;
            xScale = isFlatBelly ? (1.0 + 0.16 * dc) : (1.0 - 0.06 * dc);
          }
          const x = sShaped * halfW * W * 0.5 * xScale;
          pos.push(x, y, z);
          let uvV = Math.min(vTop - 0.006, Math.max(vBot + 0.006, y / H_tex + 0.5));
          if (u > 0.75 && (k === 0 || k === N)) {
            uvV = vTop - 0.004;
          }
          uv.push(u, Math.min(0.99, Math.max(0.01, uvV)));
        }
      });
      for (let r = 0; r < env.length - 1; r++) {
        for (let k = 0; k < N; k++) {
          const a = r * (N + 1) + k;
          const b = a + N + 1;
          idx.push(a, b, a + 1, b, b + 1, a + 1);
        }
      }
      // Cap the very tip of the snout so front 3/4 views never see a hollow tube
      const lastSt = env[env.length - 1];
      const snoutY = ((lastSt[1] + lastSt[2]) * 0.5 - 0.5) * H_tex;
      const snoutZ = (lastSt[0] - 0.5) * L;
      const snoutCenterIdx = pos.length / 3;
      pos.push(0, snoutY, snoutZ);
      uv.push(Math.min(0.99, lastSt[0]), Math.min(0.99, Math.max(0.01, snoutY / H_tex + 0.5)));
      const lastRingStart = (env.length - 1) * (N + 1);
      for (let k = 0; k < N; k++) {
        idx.push(lastRingStart + k, snoutCenterIdx, lastRingStart + k + 1);
      }

      const bodyGeo = new THREE.BufferGeometry();
      const bodyPosAttr = new THREE.Float32BufferAttribute(pos, 3);
      bodyPosAttr.setUsage(THREE.DynamicDrawUsage);
      bodyGeo.setAttribute('position', bodyPosAttr);
      bodyGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      bodyGeo.setIndex(idx);
      bodyGeo.computeVertexNormals();

      const bodyMat = createPS1Lambert({
        map: tex,
        side: THREE.DoubleSide,
        emissive: 0xffffff,
        emissiveIntensity: 0.25
      });
      bodyMat.emissiveMap = tex;
      const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
      bodyMesh.frustumCulled = false;
      g.add(bodyMesh);

      // 2. Two exterior fin-only strips using the pixel-masked fin texture (NO belly/body slivers!)
      const finMat = createPS1Lambert({
        map: maskedFinTex,
        transparent: true,
        alphaTest: 0.45,
        depthWrite: true,
        polygonOffset: true,
        polygonOffsetFactor: 1.5,
        polygonOffsetUnits: 1.5,
        side: THREE.DoubleSide,
        emissive: 0xffffff,
        emissiveIntensity: 0.25
      });
      finMat.emissiveMap = maskedFinTex;

      const uEnd = 0.99;
      const fPos = [], fUv = [], fNorm = [], fIdx = [];
      const envStations = env.map((s) => s[0]);

      function addExteriorFinStrip(uMax, isDorsal) {
        const clampedMax = Math.min(uEnd, uMax);
        if (clampedMax <= uSplit + 0.002) return;
        const uSet = new Set([Number(uSplit.toFixed(4)), Number(clampedMax.toFixed(4))]);
        envStations.forEach((eu) => {
          if (eu > uSplit && eu < clampedMax) uSet.add(Number(eu.toFixed(4)));
        });
        const uList = Array.from(uSet).sort((a, b) => a - b);
        const baseVert = fPos.length / 3;
        uList.forEach((u) => {
          const z = (u - 0.5) * L;
          const bounds = sampleEnvBounds(u);
          if (isDorsal) {
            const yRoot = Math.max(-0.5 * H_tex, bounds.yTop - 0.008 * H_tex);
            const vRoot = Math.min(0.99, Math.max(0.01, yRoot / H_tex + 0.5));
            fPos.push(0, yRoot, z);
            fUv.push(u, vRoot);
            fNorm.push(0.841, 0.541, 0);
            fPos.push(0, 0.5 * H_tex, z);
            fUv.push(u, 1.0);
            fNorm.push(0.841, 0.541, 0);
          } else {
            const yRoot = Math.min(0.5 * H_tex, bounds.yBot + 0.008 * H_tex);
            const vRoot = Math.min(0.99, Math.max(0.01, yRoot / H_tex + 0.5));
            fPos.push(0, -0.5 * H_tex, z);
            fUv.push(u, 0.0);
            fNorm.push(0.841, 0.541, 0);
            fPos.push(0, yRoot, z);
            fUv.push(u, vRoot);
            fNorm.push(0.841, 0.541, 0);
          }
        });
        for (let i = 0; i < uList.length - 1; i++) {
          const a = baseVert + i * 2;
          fIdx.push(a, a + 2, a + 1, a + 2, a + 3, a + 1);
        }
      }

      addExteriorFinStrip(uDorsalEnd, true);
      addExteriorFinStrip(uVentralEnd, false);

      const finPlaneGeo = new THREE.BufferGeometry();
      const finPosAttr = new THREE.Float32BufferAttribute(fPos, 3);
      finPosAttr.setUsage(THREE.DynamicDrawUsage);
      finPlaneGeo.setAttribute('position', finPosAttr);
      finPlaneGeo.setAttribute('uv', new THREE.Float32BufferAttribute(fUv, 2));
      finPlaneGeo.setAttribute('normal', new THREE.Float32BufferAttribute(fNorm, 3));
      finPlaneGeo.setIndex(fIdx);
      const finPlaneMesh = new THREE.Mesh(finPlaneGeo, finMat);
      finPlaneMesh.frustumCulled = false;
      g.add(finPlaneMesh);

      // 3. Animated alpha-cutout caudal tail fin on tailPivot fitted tightly to the tail wrist
      const tailPivot = new THREE.Group();
      const splitZ = (uSplit - 0.5) * L;
      tailPivot.position.set(0, 0, splitZ);
      const tEndU = Math.min(0.95, uSplit + 0.008);
      const wrist = sampleEnvBounds(tEndU);
      const wristBotY = wrist.yBot + 0.012 * H_tex;
      const wristTopY = wrist.yTop - 0.012 * H_tex;
      const wristBotV = Math.min(0.99, Math.max(0.01, wristBotY / H_tex + 0.5));
      const wristTopV = Math.min(0.99, Math.max(0.01, wristTopY / H_tex + 0.5));
      const tZ0 = (0 - 0.5) * L - splitZ;
      const tZ1 = (tEndU - 0.5) * L - splitZ;
      const tailGeo = new THREE.BufferGeometry();
      tailGeo.setAttribute('position', new THREE.Float32BufferAttribute([
        0, -0.5 * H_tex, tZ0,
        0,  0.5 * H_tex, tZ0,
        0, wristBotY, tZ1,
        0, wristTopY, tZ1
      ], 3));
      tailGeo.setAttribute('uv', new THREE.Float32BufferAttribute([
        0, 0,
        0, 1,
        tEndU, wristBotV,
        tEndU, wristTopV
      ], 2));
      tailGeo.setAttribute('normal', new THREE.Float32BufferAttribute([
        0.841, 0.541, 0,
        0.841, 0.541, 0,
        0.841, 0.541, 0,
        0.841, 0.541, 0
      ], 3));
      tailGeo.setIndex([0, 2, 1, 2, 3, 1]);
      const tailMesh = new THREE.Mesh(tailGeo, finMat);
      tailMesh.frustumCulled = false;
      tailPivot.add(tailMesh);
      g.add(tailPivot);

      // 4. Synchronized spine flex animation across body, fin strips & tailPivot
      const bodyRest = bodyGeo.attributes.position.array.slice();
      const finRest = finPlaneGeo.attributes.position.array.slice();
      bodyMesh.onBeforeRender = () => {
        const amp = tailPivot.rotation.y;
        const bend = (z) => { const k = Math.max(0, 0.2 - z / L); return amp * k * k * L * 0.42; };
        const ba = bodyGeo.attributes.position;
        for (let i = 0; i < ba.count; i++) ba.setX(i, bodyRest[i * 3] + bend(bodyRest[i * 3 + 2]));
        ba.needsUpdate = true;
        const fa = finPlaneGeo.attributes.position;
        for (let i = 0; i < fa.count; i++) fa.setX(i, finRest[i * 3] + bend(finRest[i * 3 + 2]));
        fa.needsUpdate = true;
        tailPivot.position.x = bend(splitZ);
      };

      g.userData.tailPivot = tailPivot;
      g.scale.setScalar(scaleOverride !== null ? scaleOverride : species.scale);
      scene.add(g);
      return g;
    }

    function buildDraftFishMesh(species, scaleOverride = null) {
      const g = new THREE.Group();
      const shape = species.triShape || 'dart';
      const bodyCol = species.triCol !== undefined ? species.triCol : 0x63f5ff;
      const accCol = species.triAccent !== undefined ? species.triAccent : 0xffe059;
      const bodyMat = new THREE.MeshLambertMaterial({ color: bodyCol, emissive: bodyCol, emissiveIntensity: species.secretReturn ? 0.25 : 0.14, flatShading: true });
      const accMat = new THREE.MeshLambertMaterial({ color: accCol, emissive: accCol, emissiveIntensity: 0.28, flatShading: true, side: THREE.DoubleSide });
      const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const dims = LOOKS[species.id] || ['#63f5ff', '#63f5ff', '#ffe059', '#ffe059', 1.6, 0.5, 0.3];
      const L = dims[4], H = dims[5], W = dims[6];

      let coreGeo;
      if (shape === 'disc') {
        coreGeo = new THREE.OctahedronGeometry(0.55, 0);
        coreGeo.scale(W * 0.9, H * 1.15, L * 0.9);
      } else if (shape === 'long') {
        coreGeo = new THREE.ConeGeometry(0.32, L * 0.92, 3);
        coreGeo.rotateX(Math.PI / 2);
        coreGeo.scale(W * 1.8, H * 1.8, 1.0);
      } else if (shape === 'weird') {
        coreGeo = new THREE.TetrahedronGeometry(0.62, 0);
        coreGeo.scale(W * 1.6, H * 1.25, L * 0.85);
      } else {
        coreGeo = new THREE.ConeGeometry(0.38, L * 0.86, 4);
        coreGeo.rotateX(Math.PI / 2);
        coreGeo.scale(W * 1.6, H * 1.6, 1.0);
      }
      const coreMesh = new THREE.Mesh(coreGeo, bodyMat);
      g.add(coreMesh);

      // Simple dorsal & side triangle fins
      const dorsalGeo = new THREE.ConeGeometry(0.16 * L, 0.58 * H, 3);
      dorsalGeo.scale(0.28, 1, 1);
      const dorsal = new THREE.Mesh(dorsalGeo, accMat);
      dorsal.position.set(0, H * 0.56, -0.05 * L);
      g.add(dorsal);

      if (shape === 'weird') {
        const wingGeo = new THREE.ConeGeometry(0.26 * L, 0.72 * H, 3);
        wingGeo.rotateZ(Math.PI * 0.5);
        const wingL = new THREE.Mesh(wingGeo, accMat);
        wingL.position.set(-W * 0.72, 0, 0.08 * L);
        const wingR = new THREE.Mesh(wingGeo, accMat);
        wingR.rotation.z = Math.PI;
        wingR.position.set(W * 0.72, 0, 0.08 * L);
        g.add(wingL, wingR);
      }

      // Eyes
      [-1, 1].forEach((sd) => {
        const eye = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), eyeMat);
        eye.position.set(sd * Math.max(0.12, W * 0.42), H * 0.14, L * 0.24);
        g.add(eye);
      });

      // Animated triangle tail pivot
      const tailPivot = new THREE.Group();
      tailPivot.position.set(0, 0, -L * 0.42);
      const tailGeo = new THREE.ConeGeometry(0.32 * H, 0.46 * L, 3);
      tailGeo.rotateX(-Math.PI / 2);
      tailGeo.scale(0.28, 1.35, 1.0);
      const tail = new THREE.Mesh(tailGeo, accMat);
      tail.position.set(0, 0, -0.22 * L);
      tailPivot.add(tail);
      g.add(tailPivot);

      g.userData.tailPivot = tailPivot;
      g.scale.setScalar(scaleOverride !== null ? scaleOverride : species.scale);
      scene.add(g);
      return g;
    }

    function buildFishMesh(species, scaleOverride = null) {
      if (species && (species.isGeometric || species.isDraft)) {
        return buildDraftFishMesh(species, scaleOverride);
      }
      if (typeof FISH_TEX_DATA !== 'undefined' && FISH_TEX_DATA[species.id]) {
        return buildTexturedFishMesh(species, scaleOverride);
      }
      const id = species.id;
      const [, , , finCol, L, H, W] = LOOKS[id];
      const anat = FISH_ANATOMY[id];
      const arch = anat.arch;
      const isFlatBelly = arch === 'bottom' || arch === 'sturgeon';
      const g = new THREE.Group();

      // 1. Asymmetric 14-station x 14-segment lofted body
      const N = 14, pos = [], uv = [], idx = [];
      const prof = PROFILES[arch];
      prof.forEach(([p, topH, botH, halfW]) => {
        for (let k = 0; k <= N; k++) {
          const a = k / N * Math.PI * 2;
          const c = Math.cos(a);
          const s = Math.sin(a);
          let y;
          let xScale = 1.0;
          if (c >= 0) {
            y = c * topH * H * 0.5;
            xScale = 1.0 - 0.22 * c; // crisp dorsal ridge
          } else {
            const dc = -c;
            if (isFlatBelly) {
              y = Math.max(-botH * H * 0.5 * 0.80, c * botH * H * 0.5);
              xScale = 1.0 + 0.14 * dc; // grounded bottom-dweller belly
            } else {
              y = c * botH * H * 0.5;
              xScale = 1.0 - 0.10 * dc;
            }
          }
          pos.push(s * halfW * W * 0.5 * xScale, y, (p - 0.5) * L);
          const v = Math.min(0.98, Math.max(0.02, 0.5 + 0.47 * c));
          uv.push(p, v);
        }
      });
      for (let r = 0; r < prof.length - 1; r++) {
        for (let k = 0; k < N; k++) {
          const a = r * (N + 1) + k, b = a + N + 1;
          idx.push(a, b, a + 1, b, b + 1, a + 1);
        }
      }

      const geo = new THREE.BufferGeometry();
      const posAttr = new THREE.Float32BufferAttribute(pos, 3);
      posAttr.setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute('position', posAttr);
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geo.setIndex(idx);
      geo.computeVertexNormals();

      const skin = fishSkin(id);
      const bodyMesh = new THREE.Mesh(geo, createPS1Lambert({
        map: skin,
        side: THREE.DoubleSide,
        emissive: 0xffffff,
        emissiveIntensity: 0.16
      }));
      bodyMesh.material.emissiveMap = skin;
      bodyMesh.frustumCulled = false;
      g.add(bodyMesh);

      // 2. Rayed translucent fin material & UV-normalized shape builder
      const fTex = finTex(id);
      const finMat = createPS1Lambert({
        map: fTex,
        transparent: true,
        opacity: 0.92,
        alphaTest: 0.08,
        side: THREE.DoubleSide
      });

      const fin = (pts, uvDir = 'up', parent = g) => {
        const sh = new THREE.Shape();
        pts.forEach(([z, y], i) => sh[i ? 'lineTo' : 'moveTo'](z, y));
        const sg = new THREE.ShapeGeometry(sh);
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        pts.forEach(([px, py]) => {
          if (px < minX) minX = px;
          if (px > maxX) maxX = px;
          if (py < minY) minY = py;
          if (py > maxY) maxY = py;
        });
        const spanX = (maxX - minX) || 1;
        const spanY = (maxY - minY) || 1;
        const uvAttr = sg.attributes.uv;
        const posA = sg.attributes.position;
        for (let i = 0; i < posA.count; i++) {
          const nx = (posA.getX(i) - minX) / spanX;
          const ny = (posA.getY(i) - minY) / spanY;
          if (uvDir === 'up') uvAttr.setXY(i, nx, ny);
          else if (uvDir === 'down') uvAttr.setXY(i, nx, 1 - ny);
          else if (uvDir === 'tail') uvAttr.setXY(i, ny, 1 - nx);
          else if (uvDir === 'pec') uvAttr.setXY(i, ny, 1 - nx);
        }
        uvAttr.needsUpdate = true;
        const m = new THREE.Mesh(sg, finMat);
        m.rotation.y = -Math.PI / 2;
        parent.add(m);
        return m;
      };

      const h = H * 0.5;
      const l = L;

      // 3. Dorsal fins by species anatomy
      if (anat.dorsal === 'split') {
        // Spiny anterior dorsal + soft posterior dorsal
        fin([
          [0.14 * l, h * 0.80], [0.10 * l, h * 1.48], [0.05 * l, h * 1.62],
          [-0.01 * l, h * 1.44], [-0.06 * l, h * 1.18], [-0.10 * l, h * 0.84]
        ], 'up');
        fin([
          [-0.12 * l, h * 0.72], [-0.16 * l, h * 1.38], [-0.24 * l, h * 1.34],
          [-0.30 * l, h * 1.06], [-0.31 * l, h * 0.56]
        ], 'up');
      } else if (anat.dorsal === 'long') {
        // Continuous arched dorsal fin
        fin([
          [0.18 * l, h * 0.86], [0.12 * l, h * 1.36], [0.00 * l, h * 1.46],
          [-0.14 * l, h * 1.42], [-0.26 * l, h * 1.24], [-0.33 * l, h * 0.76],
          [-0.31 * l, h * 0.52]
        ], 'up');
      } else if (anat.dorsal === 'rear') {
        // Ambush predator rear-set dorsal
        fin([
          [-0.18 * l, h * 0.54], [-0.23 * l, h * 1.45], [-0.31 * l, h * 1.38],
          [-0.36 * l, h * 0.86], [-0.34 * l, h * 0.34]
        ], 'up');
      } else if (anat.dorsal === 'adipose') {
        // Central dorsal + small fleshy adipose fin near tail
        fin([
          [0.12 * l, h * 0.82], [0.07 * l, h * 1.56], [-0.01 * l, h * 1.48],
          [-0.06 * l, h * 0.90]
        ], 'up');
        fin([
          [-0.25 * l, h * 0.42], [-0.29 * l, h * 0.84], [-0.34 * l, h * 0.70],
          [-0.35 * l, h * 0.28]
        ], 'up');
      } else {
        // Sturgeon / ancient Old Moss dorsal + subtle bony scute ridge
        fin([
          [-0.14 * l, h * 0.58], [-0.19 * l, h * 1.48], [-0.26 * l, h * 1.34],
          [-0.31 * l, h * 0.78], [-0.31 * l, h * 0.36]
        ], 'up');
        const scuteMat = createPS1Lambert({ color: new THREE.Color(finCol).getHex() });
        for (let i = 0; i < 6; i++) {
          const pz = (0.14 - i * 0.055) * l;
          const [topH] = sampleProfile(arch, pz / l + 0.5);
          const sc = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.075, 4), scuteMat);
          sc.position.set(0, topH * h * 0.98, pz);
          sc.rotation.x = -0.35;
          g.add(sc);
        }
      }

      // 4. Anal fin
      fin([
        [-0.12 * l, -h * 0.62], [-0.19 * l, -h * 1.24], [-0.29 * l, -h * 1.18],
        [-0.33 * l, -h * 0.72], [-0.30 * l, -h * 0.38]
      ], 'down');

      // 5. Paired pectoral & pelvic (ventral) fins + flush anatomically shaded eyes + barbels
      const pelvicZ = anat.pelvic === 'thoracic' ? 0.14 * l : -0.02 * l;
      const eyeP = anat.eyePos[0];
      const [eyeTopH, , eyeHalfW] = sampleProfile(arch, eyeP);
      const eyeY = anat.eyePos[1] * h;
      const eyeZ = (eyeP - 0.5) * l;
      const yRatio = Math.min(0.92, Math.abs(eyeY) / (eyeTopH * h || 1));
      const sinT = Math.sqrt(Math.max(0.14, 1 - yRatio * yRatio));
      const pinchX = 1.0 - 0.22 * yRatio;
      const eyeXBase = eyeHalfW * W * 0.5 * sinT * pinchX * 1.05;
      const eyeR = anat.eyeSize * (0.72 + 0.60 * Math.min(1.0, H / 0.65));

      const socketMat = createPS1Lambert({ color: 0x161914 });
      const irisMat = createPS1Lambert({
        color: anat.eyeCol,
        emissive: anat.eyeCol,
        emissiveIntensity: 0.12
      });
      const pupilMat = createPS1Lambert({ color: 0x050606 });
      const glintMat = new THREE.MeshBasicMaterial({ color: 0xe6eef2 });
      const barbelMat = createPS1Lambert({ color: 0x2a2923 });

      [-1, 1].forEach((sd) => {
        // Swept pectoral fin behind gill cover
        const pec = fin([
          [0.02, 0.03], [-0.12 * l, -h * 0.06], [-0.18 * l, -h * 0.34],
          [-0.12 * l, -h * 0.52], [-0.02 * l, -h * 0.26]
        ], 'pec');
        pec.position.set(sd * W * 0.44, -h * 0.20, 0.19 * l);
        pec.rotation.y += sd * 0.38;
        pec.rotation.z = sd * 0.14;

        // Paired pelvic fin angled naturally outward
        const pelv = fin([
          [0.04 * l, 0], [-0.08 * l, -h * 0.52], [-0.14 * l, -h * 0.46],
          [-0.06 * l, -h * 0.12]
        ], 'down');
        pelv.position.set(sd * W * 0.11, -h * (isFlatBelly ? 0.62 : 0.72), pelvicZ);
        pelv.rotation.z = sd * 0.42;

        // Flush shaded eye (socket rim + iris + flattened pupil + subtle wet highlight)
        const ex = sd * eyeXBase;
        const socket = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 1.12, 8, 6), socketMat);
        socket.scale.set(0.30, 1, 1);
        socket.position.set(ex - sd * eyeR * 0.06, eyeY, eyeZ);

        const iris = new THREE.Mesh(new THREE.SphereGeometry(eyeR, 8, 6), irisMat);
        iris.scale.set(0.38, 1, 1);
        iris.position.set(ex, eyeY, eyeZ);

        const pupil = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.54, 7, 5), pupilMat);
        pupil.scale.set(0.42, 1, 1);
        pupil.position.set(ex + sd * eyeR * 0.17, eyeY, eyeZ + eyeR * 0.08);

        const glint = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.17, 5, 4), glintMat);
        glint.position.set(ex + sd * eyeR * 0.26, eyeY + eyeR * 0.26, eyeZ + eyeR * 0.28);

        g.add(socket, iris, pupil, glint);

        // Barbels on bottom dwellers
        if (anat.barbels) {
          [[0.32, 0.03, -0.04], [0.16, -0.14, -0.09]].forEach(([bx, by, bz]) => {
            const curve = new THREE.QuadraticBezierCurve3(
              new THREE.Vector3(sd * W * 0.14, -h * 0.28, 0.47 * l),
              new THREE.Vector3(sd * bx * 0.85, by - 0.04, 0.54 * l),
              new THREE.Vector3(sd * (bx + 0.06) * 0.85, by - 0.12, 0.46 * l + bz)
            );
            g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 6, 0.009, 4), barbelMat));
          });
        }
      });

      // 6. Caudal tail on tailPivot at z = -0.48 * L
      const tailPivot = new THREE.Group();
      tailPivot.position.set(0, 0, -0.48 * l);
      let tailPts;
      if (anat.tail === 'heterocercal') {
        // Classic asymmetric sturgeon shark-like tail
        tailPts = [
          [0.03, h * 0.18], [-0.26 * l, h * 1.18], [-0.21 * l, h * 0.42],
          [-0.12 * l, -h * 0.04], [-0.18 * l, -h * 0.62], [0.03, -h * 0.16]
        ];
      } else if (anat.tail === 'forked') {
        tailPts = [
          [0.03, h * 0.18], [-0.22 * l, h * 0.96], [-0.17 * l, h * 0.42],
          [-0.11 * l, 0], [-0.17 * l, -h * 0.42], [-0.22 * l, -h * 0.96],
          [0.03, -h * 0.18]
        ];
      } else {
        // Emarginate / softly notched realistic freshwater tail
        tailPts = [
          [0.03, h * 0.18], [-0.18 * l, h * 0.86], [-0.21 * l, h * 0.46],
          [-0.16 * l, 0], [-0.21 * l, -h * 0.46], [-0.18 * l, -h * 0.86],
          [0.03, -h * 0.18]
        ];
      }
      fin(tailPts, 'tail', tailPivot);
      g.add(tailPivot);

      // 7. Continuous spine flex animation driven by tailPivot.rotation.y
      const rest = geo.attributes.position.array.slice();
      bodyMesh.onBeforeRender = () => {
        const a = geo.attributes.position, amp = tailPivot.rotation.y;
        const bend = (z) => { const k = Math.max(0, 0.2 - z / L); return amp * k * k * L * 0.42; };
        for (let i = 0; i < a.count; i++) a.setX(i, rest[i * 3] + bend(rest[i * 3 + 2]));
        a.needsUpdate = true;
        tailPivot.position.x = bend(-0.48 * L);
      };

      g.userData.tailPivot = tailPivot;
      g.scale.setScalar(scaleOverride !== null ? scaleOverride : species.scale);
      scene.add(g);
      return g;
    }

    const spot = (deg, d) => ({ x: Math.sin(deg * Math.PI / 180) * d, z: -Math.cos(deg * Math.PI / 180) * d });
    const AREAS = [
      [-112, -72, 10, 40, ['carp', 'gar', 'catfish', 'bluegill', 'carp']],
      [-110, -72, 38, 66, ['carp', 'gar', 'catfish', 'carp']],
      [-68, -28,  10, 34, ['bluegill', 'crappie', 'perch', 'bass', 'pickerel', 'bluegill']],
      [-68, -28,  34, 66, ['bass', 'pickerel', 'perch', 'carp', 'gar']],
      [-22, 22,   11, 30, ['bass', 'pickerel', 'perch', 'crappie', 'bass']],
      [-22, 22,   30, 44, ['walleye', 'striper', 'catfish', 'trout']],
      [28, 68,    12, 42, ['walleye', 'trout', 'striper', 'catfish', 'perch', 'walleye']],
      [28, 68,    42, 70, ['striper', 'catfish', 'walleye', 'sturgeon']],
      [74, 112,   10, 40, ['trout', 'perch', 'walleye', 'pickerel', 'crappie']],
      [74, 110,   38, 66, ['trout', 'striper', 'walleye', 'catfish']],
      [-26, 26,   44, 76, ['sturgeon', 'striper', 'catfish', 'gar', 'sturgeon', 'walleye', 'striper']]
    ];
    const RARES = [
      ['goldbass',      -52, 27, 1],
      ['ghostkoi',      101, 33, 0],
      ['oldmoss',         6, 62, 3],
      ['lake_dredger',  -84, 38, 3],
      ['rift_angler',   -14, 64, 3],
      ['lake_monolith',  22, 58, 3]
    ];

    const FJORD_AREAS = [
      [-112, -72, 10, 40, ['haddock', 'lumpfish', 'capelin', 'haddock', 'lumpfish']],
      [-110, -72, 38, 68, ['haddock', 'lumpfish', 'cod', 'halibut']],
      [-68, -28,  10, 34, ['capelin', 'polarcod', 'mackerel', 'capelin', 'polarcod', 'mackerel']],
      [-68, -28,  36, 70, ['char', 'mackerel', 'pollock', 'cod', 'halibut']],
      [-22, 22,   10, 29, ['char', 'mackerel', 'capelin', 'polarcod', 'char']],
      [-22, 22,   29, 45, ['cod', 'redfish', 'halibut', 'wolffish']],
      [28, 68,    12, 42, ['cod', 'redfish', 'wolffish', 'char', 'pollock', 'cod']],
      [28, 68,    42, 72, ['wolffish', 'halibut', 'cod', 'redfish', 'gshark']],
      [74, 112,   10, 40, ['pollock', 'mackerel', 'char', 'redfish', 'pollock']],
      [74, 110,   38, 68, ['pollock', 'redfish', 'cod', 'wolffish']],
      [-28, 28,   45, 78, ['gshark', 'halibut', 'cod', 'gshark', 'halibut', 'wolffish', 'gshark', 'cod']]
    ];
    const FJORD_RARES = [
      ['popcornlump',  -88, 22, 0],
      ['werewolffish',  48, 36, 3],
      ['redwoodshark',  -4, 62, 3],
      ['fjord_halite',  62, 54, 3],
      ['cryo_seraph',   16, 66, 3],
      ['hadal_kraken', -18, 70, 3]
    ];

    function buildDraftAreaSpawns(areaId) {
      const coreRegular = SPECIES_TABLE.filter((s) => s.area === areaId && !s.rare && !s.secretReturn);
      const coreRares = SPECIES_TABLE.filter((s) => s.area === areaId && s.rare && !s.secretReturn);
      const secrets = SPECIES_TABLE.filter((s) => s.area === areaId && s.secretReturn);
      const shallowPool = coreRegular.filter((s) => s.prefDepth !== 'BOTTOM' && s.prefDepth >= -3.0);
      const midPool = coreRegular.filter((s) => s.prefDepth !== 'BOTTOM' && s.prefDepth < -3.0);
      const deepPool = coreRegular.filter((s) => s.prefDepth === 'BOTTOM');
      const pick = (pool, count, fallback) => {
        const src = pool.length > 0 ? pool : fallback;
        const out = [];
        for (let i = 0; i < count; i++) out.push(src[i % src.length].id);
        return out;
      };
      const defs = [
        [-72, -16, 10, 26, pick(shallowPool, 10, coreRegular)],
        [-28, 28,  26, 44, pick(midPool.length ? midPool : shallowPool, 10, coreRegular)],
        [16, 72,   44, 66, pick(deepPool, 10, coreRegular)]
      ];
      const rares = [];
      coreRares.forEach((r, i) => {
        rares.push([r.id, (i % 2 === 0 ? -36 : 36), 34 + i * 16, (r.favBaits && r.favBaits[0] !== undefined) ? r.favBaits[0] : 3]);
      });
      secrets.forEach((s, i) => {
        rares.push([s.id, (i % 2 === 0 ? -12 : 12), 54 + i * 8, 3]);
      });
      return buildAreaSpawns(defs, rares);
    }

    function buildAreaSpawns(areaDefs, rareDefs) {
      const spawns = [];
      areaDefs.forEach(([a0, a1, d0, d1, list]) => list.forEach((id, i) => {
        const k = (i + 0.5) / list.length;
        spawns.push({ speciesIdx: SPECIES_TABLE.findIndex((s) => s.id === id), depthOffset: 0.7 + (i % 3) * 0.4, ...spot(a0 + (a1 - a0) * k, d0 + (d1 - d0) * ((i * 0.37) % 1)) });
      }));
      rareDefs.forEach(([id, a, d, bait]) => spawns.push({ speciesIdx: SPECIES_TABLE.findIndex((s) => s.id === id), depthOffset: 1.0, rareBait: bait, ...spot(a, d) }));
      return spawns;
    }

    function createAmbientFishList(spawns, areaId) {
      return spawns.map((cfg, i) => {
        const sp = SPECIES_TABLE[cfg.speciesIdx];
        const sc = sp.scale * 0.92;
        const mesh = buildFishMesh(sp, sc);
        const halfH = getFishHalfHeight(sp, sc);
        const patrolCeiling = -(halfH * 1.45 + 0.08);
        const bedY = getAreaBedY(areaId, cfg.x, cfg.z);
        const startY = Math.min(patrolCeiling, Math.max(bedY + halfH + 0.12, bedY + cfg.depthOffset));
        const anchor = new THREE.Vector3(cfg.x, startY, cfg.z);
        mesh.position.copy(anchor);
        mesh.visible = (areaId === activeAreaId);
        return {
          mesh,
          anchor,
          depthOffset: cfg.depthOffset,
          zone: sp.zone,
          speciesIdx: cfg.speciesIdx,
          phase: i * 1.15,
          speed: sp.habit === 'AMBUSH' ? 0.28 : sp.habit === 'BOTTOM' ? 0.36 : 0.54 + (i % 3) * 0.14,
          heading: i * 1.1,
          rareBait: cfg.rareBait,
          interest: 0,
          curious: false,
          spookMeter: 0,
          spookTimer: 0,
          fleeX: 0,
          fleeZ: 0,
          stalkSide: (i % 2 ? 1 : -1),
          reactionBoost: 0,
          pitch: 0,
          cullRadius: LOOKS[sp.id][4] * sc * 0.72,
          inViewport: areaId === activeAreaId
        };
      });
    }

    function createFinderRingList(fishList, colorHex) {
      return fishList.filter((f) => f.rareBait !== undefined).map((f) => {
        const r = new THREE.Mesh(new THREE.RingGeometry(1.5, 1.9, 16), new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide }));
        r.rotation.x = -Math.PI / 2; r.position.set(f.anchor.x, 0.2, f.anchor.z); r.visible = false; scene.add(r); return r;
      });
    }

    const HABITAT_FISH_SPAWNS = buildAreaSpawns(AREAS, RARES);
    const FJORD_FISH_SPAWNS = buildAreaSpawns(FJORD_AREAS, FJORD_RARES);

    const areaAmbientFish = {
      home_lake: createAmbientFishList(HABITAT_FISH_SPAWNS, 'home_lake'),
      frost_fjord: createAmbientFishList(FJORD_FISH_SPAWNS, 'frost_fjord')
    };
    const areaFinderRings = {
      home_lake: createFinderRingList(areaAmbientFish.home_lake, 0xff40ff),
      frost_fjord: createFinderRingList(areaAmbientFish.frost_fjord, 0x63f5ff)
    };
    ['misty_bayou', 'dead_sea', 'brine_pool', 'monolith_basin', 'deepsea_trench'].forEach((aid) => {
      const spList = buildDraftAreaSpawns(aid);
      areaAmbientFish[aid] = createAmbientFishList(spList, aid);
      const col = (typeof AREA_DEFS !== 'undefined' && AREA_DEFS[aid] && AREA_DEFS[aid].waterTint) ? AREA_DEFS[aid].waterTint : 0xffe059;
      areaFinderRings[aid] = createFinderRingList(areaAmbientFish[aid], col);
    });

    let ambientFish = areaAmbientFish.home_lake;
    let finderRings = areaFinderRings.home_lake;

    const fighterMeshes = SPECIES_TABLE.map((sp) => {
      const m = buildFishMesh(sp, sp.scale);
      m.visible = false;
      return m;
    });
    let fighterFishGroup = fighterMeshes[3];

