    // =========================================================================
    // 8. MAIN ANIMATION & SIMULATION LOOP
    // =========================================================================
    const clock = new THREE.Clock();
    const camPosTarget = new THREE.Vector3(2.5, 3.05, 4.5);
    const camLookTarget = new THREE.Vector3(0, 0.55, -8.1);
    const camLookCurrent = new THREE.Vector3(0, 0.55, -8.1);
    const lineStart = new THREE.Vector3();
    const lineMid = new THREE.Vector3();
    const yAxis = new THREE.Vector3(0, 1, 0);
    const anglerXZ = new THREE.Vector3();

    const silt = new THREE.Points(
      new THREE.BufferGeometry().setFromPoints(Array.from({ length: 180 }, () => new THREE.Vector3((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 14))),
      new THREE.PointsMaterial({ color: 0xbfe8d8, size: 1.5, sizeAttenuation: false, transparent: true, opacity: 0.6 })
    );
    scene.add(silt);

    const ENV_PALETTES = {
      DAWN:  { sFog: 0xd9a18e, uFog: 0x1d6a7c, hemiSky: 0xffe4c4, hemiGnd: 0x3b6375, hemiI: 1.05, sunCol: 0xffd199, sunI: 1.15, sunPos: [-24, 15, -18], lanternI: 0.75, cloudCol: 0xffd2b8, cloudOp: 0.72, rayOp: 0.085 },
      DAY:   { sFog: 0x99cce6, uFog: 0x1a788c, hemiSky: 0xe8f6ff, hemiGnd: 0x457882, hemiI: 1.28, sunCol: 0xfff8dc, sunI: 1.45, sunPos: [8, 32, -16],   lanternI: 0.15, cloudCol: 0xffffff, cloudOp: 0.80, rayOp: 0.105 },
      DUSK:  { sFog: 0xc98a6b, uFog: 0x165e73, hemiSky: 0xffdfb0, hemiGnd: 0x3b6375, hemiI: 1.08, sunCol: 0xffcf87, sunI: 1.25, sunPos: [-14, 24, -22], lanternI: 1.20, cloudCol: 0xffc794, cloudOp: 0.72, rayOp: 0.075 },
      NIGHT: { sFog: 0x182542, uFog: 0x0c2c3d, hemiSky: 0x627ab0, hemiGnd: 0x182c3a, hemiI: 0.58, sunCol: 0x9ebcff, sunI: 0.55, sunPos: [18, 26, -20],  lanternI: 2.35, cloudCol: 0x3e4d6b, cloudOp: 0.48, rayOp: 0.032 }
    };
    const FJORD_ENV_PALETTES = {
      DAWN:  { sFog: 0x9eb2cc, uFog: 0x0d3f5e, hemiSky: 0xe6e8fa, hemiGnd: 0x2c4a63, hemiI: 1.05, sunCol: 0xf5d6e6, sunI: 1.08, sunPos: [-24, 13, -18], lanternI: 1.15, cloudCol: 0xe4e6f5, cloudOp: 0.76, rayOp: 0.068 },
      DAY:   { sFog: 0x94bfd9, uFog: 0x0d4f73, hemiSky: 0xeef9ff, hemiGnd: 0x3a647d, hemiI: 1.25, sunCol: 0xf0f8ff, sunI: 1.32, sunPos: [6, 26, -16],   lanternI: 0.40, cloudCol: 0xf5fbff, cloudOp: 0.84, rayOp: 0.085 },
      DUSK:  { sFog: 0x5c7596, uFog: 0x09354f, hemiSky: 0xbcd4eb, hemiGnd: 0x223b52, hemiI: 0.96, sunCol: 0xb8d4ff, sunI: 0.95, sunPos: [-14, 18, -22], lanternI: 1.75, cloudCol: 0x9eb4cc, cloudOp: 0.76, rayOp: 0.058 },
      NIGHT: { sFog: 0x0f1f36, uFog: 0x061f33, hemiSky: 0x58a8a0, hemiGnd: 0x102236, hemiI: 0.68, sunCol: 0x8ef5d4, sunI: 0.58, sunPos: [14, 28, -20],  lanternI: 2.65, cloudCol: 0x2b455e, cloudOp: 0.42, rayOp: 0.036 }
    };
    const envSFogTmp = new THREE.Color();
    const envUFogTmp = new THREE.Color();
    const envHemiSkyTmp = new THREE.Color();
    const envHemiGndTmp = new THREE.Color();
    const envSunColTmp = new THREE.Color();
    const envCloudColTmp = new THREE.Color();
    const envSkyTintTmp = new THREE.Color();
    const envSunPosTmp = new THREE.Vector3();
    const envFlashColTmp = new THREE.Color(0xdde8ff);
    const envWhiteColTmp = new THREE.Color(0xffffff);
    const rainRipplePosTmp = new THREE.Vector3();
    const rainRippleVelTmp = new THREE.Vector3();
    let lastAppliedPeriod = 'DUSK';
    let lastAppliedArea = 'home_lake';
    let lastClockBucket = -1;
    let rainRippleTimer = 0;
    let waterWaveAccum = 0.034;

    const AREA_ENV_PALETTES = {
      misty_bayou: {
        DAWN:  { sFog: 0x99a87a, uFog: 0x26381c, hemiSky: 0xd9e8b8, hemiGnd: 0x2e3b22, hemiI: 1.00, sunCol: 0xebe0a4, sunI: 1.00, sunPos: [-20, 14, -18], lanternI: 1.1, cloudCol: 0xc2cc9f, cloudOp: 0.80, rayOp: 0.055 },
        DAY:   { sFog: 0x8ea880, uFog: 0x2c4220, hemiSky: 0xd6e8c8, hemiGnd: 0x354728, hemiI: 1.12, sunCol: 0xf2f0cf, sunI: 1.15, sunPos: [8, 28, -16],   lanternI: 0.35, cloudCol: 0xd9e3c8, cloudOp: 0.85, rayOp: 0.065 },
        DUSK:  { sFog: 0x6e6945, uFog: 0x1f2e17, hemiSky: 0xbaa870, hemiGnd: 0x24301b, hemiI: 0.88, sunCol: 0xd9b366, sunI: 0.90, sunPos: [-14, 18, -22], lanternI: 1.55, cloudCol: 0x9e9468, cloudOp: 0.82, rayOp: 0.045 },
        NIGHT: { sFog: 0x142419, uFog: 0x0b1a10, hemiSky: 0x5c8566, hemiGnd: 0x111f14, hemiI: 0.56, sunCol: 0xa4d9b2, sunI: 0.50, sunPos: [16, 26, -20],  lanternI: 2.40, cloudCol: 0x2d4233, cloudOp: 0.55, rayOp: 0.025 }
      },
      dead_sea: {
        DAWN:  { sFog: 0xe3b899, uFog: 0x2e7d82, hemiSky: 0xffe8cc, hemiGnd: 0x709996, hemiI: 1.22, sunCol: 0xffd9a8, sunI: 1.30, sunPos: [-20, 18, -18], lanternI: 0.4, cloudCol: 0xffe0c4, cloudOp: 0.65, rayOp: 0.095 },
        DAY:   { sFog: 0xd6e8ea, uFog: 0x3b969c, hemiSky: 0xfff8ed, hemiGnd: 0x82b8b5, hemiI: 1.38, sunCol: 0xfffbe6, sunI: 1.55, sunPos: [10, 34, -14],  lanternI: 0.1, cloudCol: 0xffffff, cloudOp: 0.55, rayOp: 0.115 },
        DUSK:  { sFog: 0xc98d6f, uFog: 0x246b70, hemiSky: 0xffd2b0, hemiGnd: 0x5e8280, hemiI: 1.10, sunCol: 0xffbf80, sunI: 1.20, sunPos: [-16, 22, -22], lanternI: 1.0, cloudCol: 0xf2c29e, cloudOp: 0.68, rayOp: 0.080 },
        NIGHT: { sFog: 0x1e334a, uFog: 0x103b45, hemiSky: 0x78a8c9, hemiGnd: 0x264852, hemiI: 0.68, sunCol: 0xc4e0ff, sunI: 0.62, sunPos: [16, 28, -20],  lanternI: 1.9, cloudCol: 0x455f78, cloudOp: 0.45, rayOp: 0.042 }
      },
      brine_pool: {
        DAWN:  { sFog: 0x3b1f66, uFog: 0x220d42, hemiSky: 0xb68aff, hemiGnd: 0x225a70, hemiI: 0.96, sunCol: 0x7ce8ff, sunI: 0.92, sunPos: [-18, 22, -18], lanternI: 1.8, cloudCol: 0x7d48b8, cloudOp: 0.60, rayOp: 0.090 },
        DAY:   { sFog: 0x442a75, uFog: 0x2c1454, hemiSky: 0xd0a8ff, hemiGnd: 0x30708a, hemiI: 1.08, sunCol: 0x9bf5ff, sunI: 1.05, sunPos: [4, 28, -16],   lanternI: 1.3, cloudCol: 0x9e6ed9, cloudOp: 0.65, rayOp: 0.105 },
        DUSK:  { sFog: 0x2a144a, uFog: 0x190933, hemiSky: 0x9966e0, hemiGnd: 0x1a4254, hemiI: 0.88, sunCol: 0xff7ae0, sunI: 0.85, sunPos: [-14, 20, -22], lanternI: 2.2, cloudCol: 0x623699, cloudOp: 0.58, rayOp: 0.080 },
        NIGHT: { sFog: 0x120824, uFog: 0x0b041c, hemiSky: 0x7848cc, hemiGnd: 0x143347, hemiI: 0.72, sunCol: 0x52f0ff, sunI: 0.65, sunPos: [14, 28, -20],  lanternI: 2.7, cloudCol: 0x331c59, cloudOp: 0.48, rayOp: 0.060 }
      },
      monolith_basin: {
        DAWN:  { sFog: 0x2c2f52, uFog: 0x13152e, hemiSky: 0xa6a8d9, hemiGnd: 0x332d22, hemiI: 0.92, sunCol: 0xffd97d, sunI: 1.02, sunPos: [-20, 20, -18], lanternI: 1.6, cloudCol: 0x66648a, cloudOp: 0.62, rayOp: 0.072 },
        DAY:   { sFog: 0x454a73, uFog: 0x1a1e3d, hemiSky: 0xc8cceb, hemiGnd: 0x423a2c, hemiI: 1.05, sunCol: 0xffe49e, sunI: 1.18, sunPos: [8, 28, -16],   lanternI: 1.1, cloudCol: 0x878aa8, cloudOp: 0.68, rayOp: 0.085 },
        DUSK:  { sFog: 0x232240, uFog: 0x0e0f24, hemiSky: 0x8d85b8, hemiGnd: 0x2b2419, hemiI: 0.85, sunCol: 0xf0be59, sunI: 0.90, sunPos: [-14, 18, -22], lanternI: 2.1, cloudCol: 0x4d4666, cloudOp: 0.60, rayOp: 0.060 },
        NIGHT: { sFog: 0x0c0d1f, uFog: 0x060714, hemiSky: 0x666099, hemiGnd: 0x241d12, hemiI: 0.64, sunCol: 0xffd24c, sunI: 0.58, sunPos: [14, 28, -20],  lanternI: 2.6, cloudCol: 0x25223d, cloudOp: 0.45, rayOp: 0.042 }
      },
      deepsea_trench: {
        DAWN:  { sFog: 0x0d152e, uFog: 0x060b1f, hemiSky: 0x4266a3, hemiGnd: 0x3b1812, hemiI: 0.72, sunCol: 0xff7a4d, sunI: 0.72, sunPos: [-18, 16, -18], lanternI: 2.5, cloudCol: 0x1e2c4d, cloudOp: 0.50, rayOp: 0.045 },
        DAY:   { sFog: 0x142247, uFog: 0x09122b, hemiSky: 0x5c84c9, hemiGnd: 0x471d14, hemiI: 0.82, sunCol: 0xff9466, sunI: 0.82, sunPos: [6, 22, -16],   lanternI: 2.2, cloudCol: 0x293b63, cloudOp: 0.55, rayOp: 0.055 },
        DUSK:  { sFog: 0x0a1026, uFog: 0x04081a, hemiSky: 0x38528a, hemiGnd: 0x3d140e, hemiI: 0.66, sunCol: 0xff6233, sunI: 0.68, sunPos: [-14, 16, -22], lanternI: 2.8, cloudCol: 0x18223d, cloudOp: 0.48, rayOp: 0.040 },
        NIGHT: { sFog: 0x050817, uFog: 0x02040d, hemiSky: 0x2a4475, hemiGnd: 0x45120a, hemiI: 0.58, sunCol: 0xff5a26, sunI: 0.60, sunPos: [14, 24, -20],  lanternI: 3.1, cloudCol: 0x0f162e, cloudOp: 0.42, rayOp: 0.032 }
      }
    };

    function applyEnvironment(dt, instant = false) {
      const period = getCurrentTimePeriod();
      const weather = getCurrentWeather();
      const isFjord = activeAreaId === 'frost_fjord';
      const palSet = isFjord ? FJORD_ENV_PALETTES : (AREA_ENV_PALETTES[activeAreaId] || ENV_PALETTES);
      const pal = palSet[period] || palSet.DUSK;
      if (period !== lastAppliedPeriod || activeAreaId !== lastAppliedArea) {
        skyMat.map = getAreaSkyTexture(period);
        skyMat.needsUpdate = true;
        if (typeof lanternGlass !== 'undefined' && lanternGlass.material) {
          lanternGlass.material.color.setHex(isFjord ? 0xaef6ff : (activeAreaId === 'brine_pool' ? 0xd98aff : (activeAreaId === 'deepsea_trench' ? 0xff7a4d : 0xffdf7a)));
        }
        if (typeof lanternLight !== 'undefined') {
          lanternLight.color.setHex(isFjord ? 0x72e6ff : (activeAreaId === 'brine_pool' ? 0xb642ff : (activeAreaId === 'deepsea_trench' ? 0xff5a26 : 0xffaa44)));
        }
        lastAppliedPeriod = period;
        lastAppliedArea = activeAreaId;
      }

      const k = instant ? 1 : Math.min(1, 2.2 * dt);
      let fogDim = 1.0;
      let sunMult = 1.0;
      let hemiMult = 1.0;
      let skyTint = 0xffffff;
      let lanternBoost = 1.0;
      let cloudOp = pal.cloudOp;
      let rayOp = pal.rayOp;
      if (weather.id === 'OVERCAST') {
        fogDim = 0.80; sunMult = 0.55; hemiMult = 0.88; skyTint = 0xaab4c2; cloudOp = 0.90; rayOp *= 0.65;
      } else if (weather.id === 'RAIN') {
        fogDim = isFjord ? 0.78 : 0.62; sunMult = isFjord ? 0.48 : 0.35; hemiMult = isFjord ? 0.85 : 0.72; skyTint = isFjord ? 0xc2d4e6 : 0x7b8ea3; lanternBoost = 1.45; cloudOp = 0.94; rayOp *= 0.45;
      } else if (weather.id === 'STORM') {
        fogDim = isFjord ? 0.60 : 0.42; sunMult = isFjord ? 0.30 : 0.22; hemiMult = isFjord ? 0.68 : 0.54; skyTint = isFjord ? 0x8ea4ba : 0x4b586b; lanternBoost = 2.05; cloudOp = 0.96; rayOp *= 0.24;
      }

      if (weather.id === 'STORM' && !instant && !isFjord) {
        game.lightningTimer -= dt;
        if (game.lightningTimer <= 0) {
          game.lightningFlash = 1.0;
          game.lightningTimer = 10 + Math.random() * 10;
          AudioEngine.thunder();
        }
      }
      if (game.lightningFlash > 0) {
        game.lightningFlash = Math.max(0, game.lightningFlash - dt * 5.2);
      }
      const flash = game.lightningFlash > 0 ? Math.pow(game.lightningFlash, 1.4) : 0;

      envSFogTmp.setHex(pal.sFog).multiplyScalar(fogDim);
      envUFogTmp.setHex(pal.uFog).multiplyScalar(Math.max(0.55, fogDim + 0.15));
      envHemiSkyTmp.setHex(pal.hemiSky).multiplyScalar(hemiMult);
      envHemiGndTmp.setHex(pal.hemiGnd).multiplyScalar(hemiMult);
      envSunColTmp.setHex(pal.sunCol);
      envCloudColTmp.setHex(pal.cloudCol).multiplyScalar(Math.max(0.45, fogDim));
      envSkyTintTmp.setHex(skyTint);
      if (flash > 0) {
        envSFogTmp.lerp(envFlashColTmp, flash * 0.65);
        envSkyTintTmp.lerp(envWhiteColTmp, flash);
      }
      envSunPosTmp.set(pal.sunPos[0], pal.sunPos[1], pal.sunPos[2]);

      surfaceFogColor.lerp(envSFogTmp, k);
      underwaterFogColor.lerp(envUFogTmp, k);
      hemiLight.color.lerp(envHemiSkyTmp, k);
      hemiLight.groundColor.lerp(envHemiGndTmp, k);
      hemiLight.intensity += (pal.hemiI * hemiMult + flash * 1.9 - hemiLight.intensity) * k;
      sunLight.color.lerp(envSunColTmp, k);
      sunLight.intensity += (pal.sunI * sunMult + flash * 1.4 - sunLight.intensity) * k;
      sunLight.position.lerp(envSunPosTmp, k);
      lanternLight.intensity += (pal.lanternI * lanternBoost - lanternLight.intensity) * k;
      cloudMat.color.lerp(envCloudColTmp, k);
      cloudMat.opacity += (cloudOp - cloudMat.opacity) * k;
      skyMat.color.lerp(envSkyTintTmp, instant ? 1 : Math.min(1, 3.0 * dt));
      if (typeof rayMat !== 'undefined') rayMat.opacity += (rayOp - rayMat.opacity) * k;
      if (typeof fjordRayMat !== 'undefined') fjordRayMat.opacity += (rayOp - fjordRayMat.opacity) * k;
    }

    function applyEnvironmentImmediate() {
      applyEnvironment(0.016, true);
    }

    function updateWorld(dt, t) {
      // 0. Organic Time-of-Day & Weather Progression
      if (!game.shopOpen && !game.encycOpen && !game.boardOpen && !game.trophyOpen) {
        game.timeOfDayHours = (((game.timeOfDayHours + dt / 45) % 24) + 24) % 24;
        const bucket = Math.floor(game.timeOfDayHours * 12);
        if (bucket !== lastClockBucket) {
          lastClockBucket = bucket;
          updateEnvUI();
        }
        game.weatherTimer -= dt;
        if (game.weatherTimer <= 0) {
          const prevW = game.weatherId;
          game.weatherId = rollNextWeather(prevW);
          game.weatherTimer = 140 + Math.random() * 100;
          updateEnvUI();
          if (game.weatherId !== prevW) {
            showCallout(`WEATHER: ${getAreaWeatherLabel(game.weatherId)}`, `${getCurrentTimePeriod()} ${formatGameClock(game.timeOfDayHours)}`, 1400);
          }
        }
      }
      applyEnvironment(dt, false);

      const isFjord = activeAreaId === 'frost_fjord';
      // 1. Animate Shimmering Waves (throttled to ~30 Hz for smooth mobile perf) & Bobbing Boat/Ice
      const weather = getCurrentWeather();
      const wMult = weather.waveMult || 1.0;
      waterWaveAccum += dt;
      if (waterWaveAccum >= 0.033) {
        waterWaveAccum = 0;
        const wPos = waterGeo.attributes.position;
        const f1 = Math.min(1.4, wMult);
        for (let i = 0; i < wPos.count; i++) {
          const vx = wPos.getX(i);
          const vz = wPos.getZ(i);
          const wave = (Math.sin(vx * 0.35 + t * 1.9 * f1) * 0.08 + Math.cos(vz * 0.4 + t * 1.6 * f1) * 0.08) * wMult;
          wPos.setY(i, waterBaseY[i] + wave);
        }
        wPos.needsUpdate = true;
      }
      const wTex = isFjord ? fjordWaterTex : lakeWaterTex;
      wTex.offset.x = (t * 0.025 * wMult) % 1;
      wTex.offset.y = (t * 0.015 * wMult) % 1;

      if (camera.position.y >= -0.5) {
        if (isFjord) {
          if (typeof fjordBoatGroup !== 'undefined') {
            fjordBoatGroup.position.y = 0.14 + Math.sin(t * 1.55) * 0.07 * wMult;
            fjordBoatGroup.rotation.z = Math.sin(t * 1.25) * 0.045 * wMult;
            fjordBoatGroup.rotation.x = Math.cos(t * 1.1) * 0.028 * wMult;
          }
          if (typeof fjordIceFloes !== 'undefined') {
            for (let i = 0; i < fjordIceFloes.length; i++) {
              const fl = fjordIceFloes[i];
              fl.mesh.position.y = fl.baseY + Math.sin(t * 1.25 + fl.phase) * 0.06 * wMult;
              fl.mesh.rotation.z = Math.sin(t * 0.8 + fl.phase) * 0.03 * wMult;
            }
          }
          if (typeof swayingFjordKelp !== 'undefined') {
            for (let i = 0; i < swayingFjordKelp.length; i++) {
              const sg = swayingFjordKelp[i];
              sg.group.rotation.z = Math.sin(t * 1.45 * Math.min(1.5, wMult) + sg.phase) * sg.amp * Math.min(1.7, wMult);
            }
          }
          if (typeof fjordLighthouseBeacon !== 'undefined') {
            fjordLighthouseBeacon.rotation.y = t * 0.72;
          }
          if (typeof fjordAuroraGroup !== 'undefined' && typeof auroraRibbons !== 'undefined') {
            const periodNow = getCurrentTimePeriod();
            const targetOp = periodNow === 'NIGHT' ? 0.34 : (periodNow === 'DUSK' ? 0.14 : 0.0);
            fjordAuroraGroup.visible = targetOp > 0.01 || (auroraRibbons[0] && auroraRibbons[0].mesh.material.opacity > 0.01);
            if (fjordAuroraGroup.visible) {
              for (let i = 0; i < auroraRibbons.length; i++) {
                const ar = auroraRibbons[i];
                ar.mesh.material.opacity += (targetOp - ar.mesh.material.opacity) * Math.min(1, 2.0 * dt);
                const posA = ar.mesh.geometry.attributes.position;
                const base = ar.baseArr;
                for (let v = 0; v < posA.count; v++) {
                  const bx = base[v * 3];
                  const by = base[v * 3 + 1];
                  const bz = base[v * 3 + 2];
                  posA.setZ(v, bz + Math.sin(bx * 0.06 + t * 0.65 + ar.phase) * 7.5);
                  posA.setY(v, by + Math.cos(bx * 0.05 + t * 0.45 + ar.phase) * 2.2);
                }
                posA.needsUpdate = true;
              }
            }
          }
        } else {
          boatGroup.position.y = 0.14 + Math.sin(t * 1.8) * 0.06 * wMult;
          boatGroup.rotation.z = Math.sin(t * 1.4) * 0.04 * wMult;
          boatGroup.rotation.x = Math.cos(t * 1.2) * 0.025 * wMult;

          for (let i = 0; i < swayingGrasses.length; i++) {
            const sg = swayingGrasses[i];
            sg.group.rotation.z = Math.sin(t * 1.6 * Math.min(1.5, wMult) + sg.phase) * sg.amp * Math.min(1.7, wMult);
          }
          if (typeof homeFireflies !== 'undefined' && typeof fireflyMat !== 'undefined' && typeof fireflyBase !== 'undefined') {
            const periodNow = getCurrentTimePeriod();
            const ffTargetOp = periodNow === 'NIGHT' ? 0.88 : (periodNow === 'DUSK' ? 0.52 : 0.0);
            fireflyMat.opacity += (ffTargetOp - fireflyMat.opacity) * Math.min(1, 2.0 * dt);
            homeFireflies.visible = fireflyMat.opacity > 0.02;
            if (homeFireflies.visible) {
              const fPos = homeFireflies.geometry.attributes.position;
              for (let i = 0; i < fireflyBase.length; i++) {
                const fb = fireflyBase[i];
                fPos.setXYZ(
                  i,
                  fb.x + Math.sin(t * fb.spd * 0.55 + fb.phase) * 1.1,
                  fb.y + Math.sin(t * fb.spd + fb.phase * 1.7) * 0.45,
                  fb.z + Math.cos(t * fb.spd * 0.45 + fb.phase) * 1.0
                );
              }
              fPos.needsUpdate = true;
            }
          }
        }
        // Animate Return-Later Rift & Fissure beacons
        if (typeof riftPulseProps !== 'undefined') {
          for (let i = 0; i < riftPulseProps.length; i++) {
            const rp = riftPulseProps[i];
            if (rp.area !== activeAreaId) continue;
            rp.mesh.position.y = rp.baseY + Math.sin(t * 1.4 + rp.phase) * 0.55;
            rp.mesh.rotation.y = t * 0.9 + rp.phase;
            if (rp.ring) rp.ring.rotation.z = t * 0.35 + rp.phase;
            if (rp.beacon && rp.beacon.material) rp.beacon.material.opacity = 0.28 + Math.sin(t * 2.2 + rp.phase) * 0.16;
          }
        }
        // Animate Draft Template floating props
        if (typeof draftAnimProps !== 'undefined') {
          for (let i = 0; i < draftAnimProps.length; i++) {
            const dp = draftAnimProps[i];
            if (dp.area !== activeAreaId) continue;
            dp.mesh.position.y = dp.baseY + Math.sin(t * 1.3 + dp.phase) * (dp.amp || 0.5);
            dp.mesh.rotation.y = t * (dp.spin || 0.5) + dp.phase;
          }
        }
      }

      // Dynamic Feeding Boil Lifecycle
      if (game.feedingBoil && typeof updateBoilVisual === 'function') {
        const boil = game.feedingBoil;
        const simActive = !game.titleOpen && !game.shopOpen && !game.encycOpen && !game.boardOpen && !game.trophyOpen && game.phase !== 'CATCH';
        if (boil.active && boil.areaId !== activeAreaId) {
          boil.active = false;
          boil.cooldown = 10;
        }
        if (simActive) {
          if (boil.active) {
            boil.timer -= dt;
            if (boil.timer <= 0) {
              boil.active = false;
              const boilCdMult = typeof getRelicBonus === 'function' ? getRelicBonus('boilCdMult') : 1.0;
              boil.cooldown = (22 + Math.random() * 14) * boilCdMult;
            }
          } else {
            boil.cooldown -= dt;
            if (boil.cooldown <= 0) {
              const rod = getCurrentRod();
              const maxD = Math.min(58, Math.max(18, getCastDistance(rod, 0.88)));
              for (let tries = 0; tries < 10; tries++) {
                const ang = (Math.random() - 0.5) * 2.6;
                const dist = 9 + Math.random() * (maxD - 9);
                const bx = Math.sin(ang) * dist;
                const bz = -Math.cos(ang) * dist;
                if (getLakebedY(bx, bz) <= -1.2) {
                  boil.x = bx; boil.z = bz; boil.radius = 4.5; boil.timer = 22;
                  boil.active = true; boil.areaId = activeAreaId;
                  if (typeof spawnSplashBurst === 'function') spawnSplashBurst(new THREE.Vector3(bx, 0.05, bz), 10);
                  if (game.phase === 'AIM') {
                    showCallout('FEEDING BOIL!', 'CAST INTO THE SPLASHING RINGS!', 1550);
                  }
                  break;
                }
              }
              if (!boil.active) boil.cooldown = 8;
            }
          }
        }
        updateBoilVisual(t, boil.active && boil.areaId === activeAreaId, boil.x, boil.z, boil.radius);
      }

      // Animate 3D PS1 Rain Streaks (Home Lake) or Snow / Blizzard Flakes (Frost Fjord)
      if ((weather.id === 'RAIN' || weather.id === 'STORM') && rainSystem.visible) {
        const isStorm = weather.id === 'STORM';
        rainMat.color.setHex(isFjord ? 0xeef8ff : 0xb8dcff);
        rainMat.opacity = isFjord ? (isStorm ? 0.82 : 0.72) : 0.45;
        const rAttr = rainGeo.attributes.position;
        const arr = rAttr.array;
        const slantX = isFjord ? (isStorm ? -1.45 : -0.45) : (isStorm ? -0.35 : -0.06);
        const dropLen = isFjord ? (isStorm ? 0.34 : 0.20) : (isStorm ? 0.95 : 0.65);
        const speedMult = isFjord ? (isStorm ? 0.52 : 0.32) : (isStorm ? 1.35 : 1.0);
        const driftX = isFjord ? (isStorm ? 6.5 : 1.8) : 0;
        const cx = camera.position.x, cz = camera.position.z;
        for (let i = 0; i < RAIN_COUNT; i++) {
          const d = rainData[i];
          d.y -= d.spd * speedMult * dt;
          if (driftX > 0) d.x -= driftX * dt;
          if (d.y < -0.5 || d.x < -12) {
            d.y = 14 + Math.random() * 2;
            d.x = (Math.random() - 0.5) * 22 + (driftX > 0 ? 4 : 0);
            d.z = (Math.random() - 0.5) * 22;
          }
          const idx = i * 6;
          const rx = cx + d.x, rz = cz + d.z;
          arr[idx] = rx;
          arr[idx + 1] = d.y + dropLen;
          arr[idx + 2] = rz;
          arr[idx + 3] = rx + slantX;
          arr[idx + 4] = d.y;
          arr[idx + 5] = rz;
        }
        rAttr.needsUpdate = true;
        if (!isFjord) {
          rainRippleTimer -= dt;
          if (rainRippleTimer <= 0 && camera.position.y > 0) {
            rainRippleTimer = isStorm ? 0.08 : 0.16;
            spawnParticle(
              rainRipplePosTmp.set(cx + (Math.random() - 0.5) * 14, 0.04, cz - 4 + (Math.random() - 0.5) * 14),
              rainRippleVelTmp.set(0, 0.8 + Math.random() * 0.4, 0),
              0.22,
              true
            );
          }
        }
      }

      // Update PS1 Bubbles & Splash Particles
      for (let i = particlePool.length - 1; i >= 0; i--) {
        const p = particlePool[i];
        p.life -= dt;
        if (p.life <= 0) {
          scene.remove(p.mesh);
          spareDrops.push(p.mesh);
          particlePool.splice(i, 1);
          continue;
        }
        if (p.isSplash) {
          p.vel.y -= 9.5 * dt;
        } else {
          p.vel.y += 0.6 * dt;
          if (p.mesh.position.y >= -0.05) p.life = 0;
        }
        p.mesh.position.addScaledVector(p.vel, dt);
        const s = Math.max(0.2, p.life / p.maxLife);
        p.mesh.scale.setScalar(s);
      }
    }

    function updateAim(dt, t) {
      // 2. Aiming Rotation, Cast Target Reticle & Predicted Pond Zone
      if (game.phase === 'AIM' || game.phase === 'CHARGING') {
        if (!game.shopOpen && !game.encycOpen) {
          if (keys.left) game.aimAngle = Math.max(-2.0, game.aimAngle - 1.15 * dt);
          if (keys.right) game.aimAngle = Math.min(2.0, game.aimAngle + 1.15 * dt);
        }
        anglerGroup.rotation.y = -game.aimAngle;

        const rod = getCurrentRod();
        const rawPreviewDist = getCastDistance(rod, game.phase === 'CHARGING' ? game.castPower : 0.35);
        const previewDist = clampCastDistance(game.aimAngle, rawPreviewDist);
        const rx = Math.sin(game.aimAngle) * previewDist;
        const rz = -Math.cos(game.aimAngle) * previewDist;

        castReticle.visible = true;
        castReticle.position.set(rx, 0.08, rz);
        castReticle.rotation.y = t * 1.8;
        const inBoil = Boolean(game.feedingBoil && game.feedingBoil.active && game.feedingBoil.areaId === activeAreaId &&
          Math.hypot(rx - game.feedingBoil.x, rz - game.feedingBoil.z) <= game.feedingBoil.radius + 1.5);
        const pulse = (inBoil ? 1.25 : 1.0) + Math.sin(t * (inBoil ? 10.0 : 6.0)) * 0.12;
        castReticle.scale.set(pulse, 1, pulse);
        if (castReticle.children) {
          castReticle.traverse((ch) => {
            if (ch.isMesh && ch.material && ch.material.color) {
              if (ch.userData._origCol === undefined) ch.userData._origCol = ch.material.color.getHex();
              ch.material.color.setHex(inBoil ? 0xffe84d : ch.userData._origCol);
            }
          });
        }

        const predZone = determinePondZone(rx, rz);
        const zoneTxt = inBoil ? `${predZone} ★ BOIL!` : predZone;
        if (elHudZone.textContent !== zoneTxt) {
          game.currentZone = predZone;
          elHudZone.textContent = zoneTxt;
          elHudZone.style.color = inBoil ? '#ffe84d' : '';
        }
        updateLureHangingAtRodTip(t);
      } else {
        castReticle.visible = false;
      }
    }
