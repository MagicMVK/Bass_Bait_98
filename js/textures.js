    // =========================================================================
    // 2. PS1 VISUAL SETTINGS & PROCEDURAL PIXEL-ART TEXTURE FACTORY
    // =========================================================================
    const AREA_ORDER = [
      'home_lake',
      'frost_fjord',
      'misty_bayou',
      'dead_sea',
      'brine_pool',
      'monolith_basin',
      'deepsea_trench'
    ];
    const AREA_DEFS = {
      home_lake: {
        id: 'home_lake',
        name: 'HOME LAKE',
        short: 'LAKE',
        subtitle: 'Warm Freshwater Bass & Abyss Pond',
        tier: 1,
        draft: false,
        fantasy: false,
        maxDepth: 12.5,
        maxCastR: 80,
        priceMult: 1.0,
        waterTint: 0xffffff,
        accentColor: '#ffe059',
        reqSuitLevel: 0,
        weatherLabels: { CLEAR: 'CLEAR', OVERCAST: 'CLOUDY', RAIN: 'RAIN', STORM: 'STORM' }
      },
      frost_fjord: {
        id: 'frost_fjord',
        name: 'FROST FJORD',
        short: 'FJORD',
        subtitle: 'Freezing Arctic Fjord & Leviathan Trench',
        tier: 2,
        draft: false,
        fantasy: false,
        maxDepth: 22.0,
        maxCastR: 84,
        priceMult: 1.6,
        waterTint: 0xffffff,
        accentColor: '#63f5ff',
        unlockPrevArea: 'home_lake',
        unlockPrevCoreReq: 15,
        reqSuitLevel: 0,
        weatherLabels: { CLEAR: 'CRISP', OVERCAST: 'FOGGY', RAIN: 'SNOW', STORM: 'BLIZZARD' }
      },
      misty_bayou: {
        id: 'misty_bayou',
        name: 'MISTY BAYOU [DRAFT]',
        short: 'BAYOU',
        subtitle: 'Murky Cypress Swamp & Foggy Channels (Draft Template)',
        tier: 3,
        draft: true,
        fantasy: false,
        maxDepth: 14.0,
        maxCastR: 82,
        priceMult: 2.4,
        waterTint: 0x6f9e52,
        accentColor: '#8ae868',
        unlockPrevArea: 'frost_fjord',
        unlockPrevCoreReq: 15,
        reqSuitLevel: 0,
        weatherLabels: { CLEAR: 'HUMID', OVERCAST: 'SWAMP FOG', RAIN: 'DRIZZLE', STORM: 'SQUALL' },
        baitNames: [
          ['MUD DOUGH', 'SWAMP WORMS', 'LEECH BUNDLE', 'BOG LARVAE'],
          ['CYPRESS PLUG', 'BAYOU POPPER', 'GATOR POPPER', 'SWAMP KING POP'],
          ['BRASS SPOON', 'MUD CRANK', 'CYPRESS CRANK', 'BAYOU CRANK'],
          ['SINKER JIG', 'BAYOU JIG', 'SNAG JIG', 'SWAMP JIG']
        ]
      },
      dead_sea: {
        id: 'dead_sea',
        name: 'THE DEAD SEA [DRAFT]',
        short: 'DEAD SEA',
        subtitle: 'Hyper-Saline Salt Spires & Crystal Basin (Draft Template)',
        tier: 4,
        draft: true,
        fantasy: false,
        maxDepth: 26.0,
        maxCastR: 84,
        priceMult: 3.6,
        waterTint: 0x8ef5ee,
        accentColor: '#8ef5ee',
        unlockPrevArea: 'misty_bayou',
        unlockPrevCoreReq: 10,
        reqSuitLevel: 0,
        weatherLabels: { CLEAR: 'SCORCHING', OVERCAST: 'SALT HAZE', RAIN: 'BRINE MIST', STORM: 'SAND GALE' },
        baitNames: [
          ['SALT CAKE', 'BRINE SHRIMP', 'HALITE WORMS', 'CRYSTAL BAIT'],
          ['SALT PLUG', 'SALINE POPPER', 'CRYSTAL POPPER', 'MIRAGE POPPER'],
          ['TIN FLASHER', 'HALITE CRANK', 'SALT CRANK', 'DESERT CRANK'],
          ['SALT JIG', 'BASIN JIG', 'HALITE JIG', 'CRYSTAL JIG']
        ]
      },
      brine_pool: {
        id: 'brine_pool',
        name: 'THE BRINE POOL [DRAFT]',
        short: 'BRINE',
        subtitle: 'Subsea Halocline Fantasy Lake — Requires Diving Suit Mk.I (Draft)',
        tier: 5,
        draft: true,
        fantasy: true,
        maxDepth: 42.0,
        maxCastR: 86,
        priceMult: 5.5,
        waterTint: 0xb67aff,
        accentColor: '#d98aff',
        unlockPrevArea: 'dead_sea',
        unlockPrevCoreReq: 10,
        reqSuitLevel: 1,
        weatherLabels: { CLEAR: 'HALOCLINE', OVERCAST: 'BIOLUME', RAIN: 'BRINE DRIFT', STORM: 'RIFT SURGE' },
        baitNames: [
          ['BRINE PELLET', 'GLOW SHRIMP', 'HALO WORMS', 'ETHER LARVAE'],
          ['GLASS PLUG', 'PRISM POPPER', 'MIRAGE POPPER', 'ASTRAL POPPER'],
          ['QUARTZ SPOON', 'BRINE CRANK', 'PHANTOM CRANK', 'VOID CRANK'],
          ['DENSE JIG', 'HALO JIG', 'PRISM JIG', 'BRINE JIG']
        ]
      },
      monolith_basin: {
        id: 'monolith_basin',
        name: 'MONOLITH BASIN [DRAFT]',
        short: 'MONOLITH',
        subtitle: 'Sunken Obsidian Obelisks & Eldritch Ruins (Draft Template)',
        tier: 6,
        draft: true,
        fantasy: true,
        maxDepth: 62.0,
        maxCastR: 88,
        priceMult: 8.5,
        waterTint: 0x6c75d9,
        accentColor: '#ffd24c',
        unlockPrevArea: 'brine_pool',
        unlockPrevCoreReq: 10,
        reqSuitLevel: 1,
        weatherLabels: { CLEAR: 'STILL VOID', OVERCAST: 'RUNE HAZE', RAIN: 'ASH FALL', STORM: 'OBELISK HUM' },
        baitNames: [
          ['SLATE BIT', 'RUNE GRUB', 'OBELISK WORM', 'GLYPH CORE'],
          ['OBSIDIAN PLUG', 'RUNE POPPER', 'SOLAR POPPER', 'MONOLITH POP'],
          ['GOLD SPOON', 'GLYPH CRANK', 'OBELISK CRANK', 'RELIC CRANK'],
          ['IRON JIG', 'RUNE JIG', 'MONOLITH JIG', 'WARDEN JIG']
        ]
      },
      deepsea_trench: {
        id: 'deepsea_trench',
        name: 'DEEPSEA TRENCH [DRAFT]',
        short: 'TRENCH',
        subtitle: 'Hadal Hydrothermal Abyss — Requires Hadal Exosuit Mk.II (Draft)',
        tier: 7,
        draft: true,
        fantasy: true,
        maxDepth: 95.0,
        maxCastR: 92,
        priceMult: 14.0,
        waterTint: 0x22386e,
        accentColor: '#ff6e42',
        unlockPrevArea: 'monolith_basin',
        unlockPrevCoreReq: 10,
        reqSuitLevel: 2,
        weatherLabels: { CLEAR: 'HADAL CALM', OVERCAST: 'VENT PLUME', RAIN: 'MARINE SNOW', STORM: 'THERMAL SURGE' },
        baitNames: [
          ['VENT CRUMB', 'TUBE WORM', 'HADAL SHRIMP', 'ABYSSAL CORE'],
          ['FLARE PLUG', 'VENT POPPER', 'MAGMA POPPER', 'HADAL POPPER'],
          ['TITAN SPOON', 'TRENCH CRANK', 'THERMAL CRANK', 'VOID CRANK'],
          ['BALLAST JIG', 'VENT JIG', 'HADAL JIG', 'TITAN JIG']
        ]
      }
    };
    let activeAreaId = 'home_lake';

    const ps1State = {
      lowres: true,
      jitter: true,
      scanlines: true,
      camMode: 'THIRD',
      fightCamPref: 'AUTO',
      lureCamPref: 'AUTO'
    };

    const gteUniforms = {
      uJitterEnabled: { value: 1.0 },
      uTime: { value: 0 },
      uUnder: { value: 0 },
      uGridRes: { value: new THREE.Vector2(160.0, 120.0) }
    };

    function makePixelTexture(w, h, drawFn, repeatX = 1, repeatY = 1) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      drawFn(ctx, w, h);
      const tex = new THREE.CanvasTexture(c);
      tex.magFilter = THREE.NearestFilter;
      tex.minFilter = THREE.NearestFilter;
      tex.generateMipmaps = false;
      if (repeatX > 1 || repeatY > 1) {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(repeatX, repeatY);
      }
      tex.needsUpdate = true;
      return tex;
    }

    const woodPlankTex = makePixelTexture(64, 64, (ctx, w, h) => {
      ctx.fillStyle = '#755338';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 8) {
        ctx.fillStyle = (y % 16 === 0) ? '#825d40' : '#6b4a31';
        ctx.fillRect(0, y, w, 7);
        ctx.fillStyle = '#3d2819';
        ctx.fillRect(0, y + 7, w, 1);
        for (let x = 0; x < w; x += 4) {
          if ((x + y) % 12 === 0) {
            ctx.fillStyle = '#573b26';
            ctx.fillRect(x, y + 2, 3, 2);
          }
        }
      }
    }, 1, 3);

    const pilingTex = makePixelTexture(32, 64, (ctx, w, h) => {
      ctx.fillStyle = '#543b29';
      ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 4) {
        ctx.fillStyle = x % 8 === 0 ? '#634632' : '#453021';
        ctx.fillRect(x, 0, 2, h);
      }
      ctx.fillStyle = '#2d5c38';
      ctx.fillRect(0, h - 22, w, 22);
      for (let i = 0; i < 24; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#3e7a49' : '#214529';
        ctx.fillRect((i * 7) % w, h - 26 + (i % 10), 3, 3);
      }
    });

    const lakeWaterTex = makePixelTexture(64, 64, (ctx, w, h) => {
      ctx.fillStyle = '#1d7a99';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 4) {
        for (let x = 0; x < w; x += 8) {
          const offset = (y % 8 === 0) ? 0 : 4;
          const m = (x + y * 3) % 24;
          ctx.fillStyle = m === 0 ? '#ffd89b' : m < 8 ? '#4cc8e0' : '#145f7a';
          ctx.fillRect((x + offset) % w, y, m === 0 ? 4 : 6, 2);
        }
      }
    }, 16, 16);

    const bedTex = makePixelTexture(64, 64, (ctx, w, h) => {
      ctx.fillStyle = '#a89b7c';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 4) {
        for (let x = 0; x < w; x += 4) {
          const r = (x * 17 + y * 31) % 7;
          ctx.fillStyle = r === 0 ? '#8c7e62' : r === 1 ? '#bfb293' : '#9c8f70';
          ctx.fillRect(x, y, 3, 3);
        }
      }
    }, 12, 12);

    const boatHullTex = makePixelTexture(64, 64, (ctx, w, h) => {
      ctx.fillStyle = '#d9dee6';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#c42b23';
      ctx.fillRect(0, 22, w, 14);
      ctx.fillStyle = '#ffe059';
      ctx.fillRect(0, 36, w, 4);
      ctx.fillStyle = '#26344d';
      ctx.fillRect(0, 40, w, 24);
    });

    const bobberTex = makePixelTexture(32, 32, (ctx, w, h) => {
      ctx.fillStyle = '#e02822';
      ctx.fillRect(0, 0, w, h / 2);
      ctx.fillStyle = '#f5f5f5';
      ctx.fillRect(0, h / 2, w, h / 2);
      ctx.fillStyle = '#111';
      ctx.fillRect(0, h / 2 - 1, w, 2);
    });

    const cliffTex = makePixelTexture(64, 64, (ctx, w, h) => {
      ctx.fillStyle = '#2a543f';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const n = (x * 11 + y * 23) % 4;
          ctx.fillStyle = n === 0 ? '#1d3d2d' : n === 1 ? '#376b4f' : '#4a5c55';
          ctx.fillRect(x, y, 2, 2);
        }
      }
    });

    const bankGrassTex = makePixelTexture(32, 32, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const blades = [
        [2, 32, 5, 10, '#3a7a2c'], [7, 32, 8, 5, '#4f9c38'], [12, 32, 13, 12, '#2d6322'],
        [16, 32, 17, 4, '#66b543'], [21, 32, 24, 9, '#448a30'], [26, 32, 29, 14, '#326e26']
      ];
      blades.forEach(([x0, y0, x1, y1, col]) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      });
      ctx.fillStyle = '#a9d459';
      ctx.fillRect(7, 4, 2, 3);
      ctx.fillRect(16, 3, 2, 3);
      ctx.fillRect(23, 8, 2, 3);
    });

    const seaGrassTex = makePixelTexture(32, 32, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const stalks = [
        [4, 32, 7, 6, '#1f6e3f'], [11, 32, 9, 2, '#2b8f4e'],
        [18, 32, 21, 4, '#247d44'], [26, 32, 23, 9, '#195932']
      ];
      stalks.forEach(([x0, y0, x1, y1, col]) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo((x0 + x1) * 0.5 + 3, 18, x1, y1);
        ctx.stroke();
      });
    });

    // --- Frost Fjord Arctic Pixel Textures ---
    const fjordWaterTex = makePixelTexture(64, 64, (ctx, w, h) => {
      ctx.fillStyle = '#104466';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 4) {
        for (let x = 0; x < w; x += 8) {
          const offset = (y % 8 === 0) ? 0 : 4;
          const m = (x + y * 5) % 24;
          ctx.fillStyle = m === 0 ? '#d4f2ff' : m < 8 ? '#48b8e0' : '#0b2e47';
          ctx.fillRect((x + offset) % w, y, m === 0 ? 4 : 6, 2);
        }
      }
    }, 16, 16);

    const fjordBedTex = makePixelTexture(64, 64, (ctx, w, h) => {
      ctx.fillStyle = '#4c5866';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 4) {
        for (let x = 0; x < w; x += 4) {
          const r = (x * 13 + y * 29) % 7;
          ctx.fillStyle = r === 0 ? '#36404c' : r === 1 ? '#6e7e91' : '#44505e';
          ctx.fillRect(x, y, 3, 3);
        }
      }
    }, 12, 12);

    const fjordCliffTex = makePixelTexture(64, 64, (ctx, w, h) => {
      ctx.fillStyle = '#2b3440';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const n = (x * 7 + y * 19) % 9;
          ctx.fillStyle = n === 0 ? '#c9dce8' : n < 3 ? '#1e2630' : n < 6 ? '#3a4656' : '#2f3a48';
          ctx.fillRect(x, y, 2, 2);
        }
      }
    });

    const iceTex = makePixelTexture(32, 32, (ctx, w, h) => {
      ctx.fillStyle = '#bfeaff';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 4) {
        for (let x = 0; x < w; x += 4) {
          const r = (x * 11 + y * 17) % 5;
          ctx.fillStyle = r === 0 ? '#e8f8ff' : r === 1 ? '#7ec8eb' : '#d2f2ff';
          ctx.fillRect(x, y, 4, 4);
        }
      }
      ctx.strokeStyle = '#62a9cf';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(4, 2); ctx.lineTo(14, 18); ctx.lineTo(28, 12);
      ctx.stroke();
    });

    const kelpTex = makePixelTexture(32, 32, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const fronds = [
        [6, 32, 9, 4, '#2d4724'], [13, 32, 11, 2, '#5e5624'],
        [20, 32, 22, 6, '#3a5429'], [26, 32, 24, 10, '#4c4620']
      ];
      fronds.forEach(([x0, y0, x1, y1, col]) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo((x0 + x1) * 0.5 + 4, 17, x1, y1);
        ctx.stroke();
        ctx.fillStyle = '#75682a';
        ctx.fillRect(x1 - 1, y1 + 4, 3, 2);
      });
    });

    const fjordBoatTex = makePixelTexture(64, 64, (ctx, w, h) => {
      ctx.fillStyle = '#e8f0f7';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ff6a1a';
      ctx.fillRect(0, 18, w, 12);
      ctx.fillStyle = '#182b42';
      ctx.fillRect(0, 30, w, 34);
      ctx.fillStyle = '#63d8ff';
      ctx.fillRect(0, 14, w, 3);
    });

