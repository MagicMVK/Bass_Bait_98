    // =========================================================================
    // 2. PS1 VISUAL SETTINGS & PROCEDURAL PIXEL-ART TEXTURE FACTORY
    // =========================================================================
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
