    // =========================================================================
    // 6f. TROPHY ROOM — INTERACTIVE 3D PS1 FISH MODEL VIEWER
    // =========================================================================
    let trophyScene = null;
    let trophyCamera = null;
    let trophyBgCol = null;
    let trophyAbyssBgCol = null;
    let trophyMeshes = {};
    let trophyActiveId = null;
    let trophyMode = 'INSPECT';
    let trophyInspectGroup = null;
    let trophyTankGroup = null;
    let trophyTankFish = [];
    let trophyTankMotes = null;
    let trophyYaw = Math.PI * 0.48;
    let trophyPitch = 0.08;
    let trophyZoom = 4.2;
    let trophyAutoSpin = true;
    let trophyDragging = false;
    let trophyLastX = 0;
    let trophyLastY = 0;
    let trophyDragPointerId = null;

    function ensureTrophyScene() {
      if (trophyScene) return;
      trophyScene = new THREE.Scene();
      trophyBgCol = new THREE.Color(0x0c1b2e);
      trophyAbyssBgCol = new THREE.Color(0x1b0b2e);
      trophyScene.background = trophyBgCol.clone();
      trophyScene.fog = new THREE.Fog(0x0c1b2e, 10, 28);

      trophyCamera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 60);
      trophyCamera.position.set(0, 0.4, trophyZoom);

      const hemi = new THREE.HemisphereLight(0xcbe8ff, 0x1d354d, 1.15);
      trophyScene.add(hemi);
      const key = new THREE.DirectionalLight(0xfff0d4, 1.35);
      key.position.set(4, 6, 5);
      trophyScene.add(key);
      const rim = new THREE.DirectionalLight(0x63d8ff, 0.75);
      rim.position.set(-5, -2, -4);
      trophyScene.add(rim);

      trophyInspectGroup = new THREE.Group();
      trophyScene.add(trophyInspectGroup);

      // Subtle PS1 aquarium pedestal disc (Inspect mode)
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(1.75, 2.05, 0.16, 16),
        createPS1Lambert({ color: 0x1a2a47, emissive: 0x0b162a, emissiveIntensity: 0.4 })
      );
      base.position.set(0, -1.05, 0);
      trophyInspectGroup.add(base);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.52, 1.72, 24),
        new THREE.MeshBasicMaterial({ color: 0xffe059, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(0, -0.96, 0);
      trophyInspectGroup.add(ring);

      // Live Tank Group (Aquarium mode)
      trophyTankGroup = new THREE.Group();
      trophyTankGroup.visible = false;
      const tankW = 7.4, tankH = 3.8, tankD = 4.6;
      const glassEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(tankW, tankH, tankD)),
        new THREE.LineBasicMaterial({ color: 0x63f5ff, transparent: true, opacity: 0.72 })
      );
      trophyTankGroup.add(glassEdges);
      const glassBox = new THREE.Mesh(
        new THREE.BoxGeometry(tankW, tankH, tankD),
        new THREE.MeshBasicMaterial({ color: 0x1e6b8f, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false })
      );
      trophyTankGroup.add(glassBox);
      const sand = new THREE.Mesh(
        new THREE.BoxGeometry(tankW - 0.1, 0.28, tankD - 0.1),
        new THREE.MeshLambertMaterial({ color: 0xa68e5e, flatShading: true })
      );
      sand.position.y = -tankH * 0.5 + 0.15;
      trophyTankGroup.add(sand);
      const kelpMat = new THREE.MeshLambertMaterial({ color: 0x2c8c54, flatShading: true, side: THREE.DoubleSide });
      [[-2.8, -1.2], [-1.9, 1.4], [2.4, -1.1], [2.9, 0.9]].forEach(([kx, kz], i) => {
        const frond = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.7 + (i % 2) * 0.6, 3), kelpMat);
        frond.position.set(kx, -tankH * 0.5 + 1.0, kz);
        trophyTankGroup.add(frond);
      });
      const tankMotePts = Array.from({ length: 40 }, () => new THREE.Vector3((Math.random() - 0.5) * 6.8, (Math.random() - 0.5) * 3.2, (Math.random() - 0.5) * 3.8));
      trophyTankMotes = new THREE.Points(
        new THREE.BufferGeometry().setFromPoints(tankMotePts),
        new THREE.PointsMaterial({ color: 0xd9faff, size: 2.0, sizeAttenuation: false, transparent: true, opacity: 0.6 })
      );
      trophyTankGroup.add(trophyTankMotes);
      trophyScene.add(trophyTankGroup);

      // Subtle floating water motes
      const motePts = [];
      for (let i = 0; i < 65; i++) {
        motePts.push(new THREE.Vector3((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 7));
      }
      const motes = new THREE.Points(
        new THREE.BufferGeometry().setFromPoints(motePts),
        new THREE.PointsMaterial({ color: 0x9be8ff, size: 1.8, sizeAttenuation: false, transparent: true, opacity: 0.45 })
      );
      trophyScene.add(motes);
    }

    function getOrBuildTrophyMesh(sp) {
      if (trophyMeshes[sp.id]) return trophyMeshes[sp.id];
      const m = buildFishMesh(sp, 1.0);
      // Reparent from main lake scene into dedicated trophyInspectGroup (zero extra WebGL contexts)
      if (m.parent) m.parent.remove(m);
      const len = LOOKS[sp.id][4] || 1.5;
      const displayScale = 3.0 / Math.max(0.8, len);
      m.scale.setScalar(displayScale);
      m.position.set(0, 0.05, 0);
      m.visible = false;
      trophyInspectGroup.add(m);
      trophyMeshes[sp.id] = m;
      return m;
    }

    function rebuildTrophyTank() {
      ensureTrophyScene();
      trophyTankFish.forEach((tf) => {
        if (tf.mesh && tf.mesh.parent) tf.mesh.parent.remove(tf.mesh);
      });
      trophyTankFish = [];
      const log = game.fishLog || {};
      const caught = SPECIES_TABLE
        .filter((sp) => log[sp.id])
        .sort((a, b) => {
          const rDiff = (b.rare ? 1 : 0) - (a.rare ? 1 : 0);
          if (rDiff !== 0) return rDiff;
          return (log[b.id].bestWeight || 0) - (log[a.id].bestWeight || 0);
        })
        .slice(0, 8);
      const totalKg = caught.reduce((sum, sp) => sum + (log[sp.id].bestWeight || 0), 0);
      caught.forEach((sp, i) => {
        const mesh = buildFishMesh(sp, 1.0);
        if (mesh.parent) mesh.parent.remove(mesh);
        const len = (LOOKS[sp.id] && LOOKS[sp.id][4]) ? LOOKS[sp.id][4] : 1.5;
        mesh.scale.setScalar(1.35 / Math.max(0.8, len));
        trophyTankGroup.add(mesh);
        trophyTankFish.push({
          mesh,
          sp,
          phase: i * 1.15,
          spd: 0.35 + (i % 3) * 0.14,
          ampX: 1.9 + (i % 2) * 0.65,
          ampZ: 1.05 + (i % 3) * 0.25,
          baseY: -0.9 + (i % 4) * 0.56
        });
      });

      const nameEl = document.getElementById('trophy-name');
      const badgesEl = document.getElementById('trophy-badges');
      const statsEl = document.getElementById('trophy-stats');
      const hintEl = document.getElementById('trophy-hint');
      if (nameEl) { nameEl.textContent = 'LIVE TROPHY TANK'; nameEl.classList.remove('abyssal-gothic'); }
      if (badgesEl) badgesEl.innerHTML = `<span class="trophy-badge wr">${caught.length}/8 SWIMMING</span>`;
      if (statsEl) {
        statsEl.innerHTML = caught.length > 0
          ? `<span>DISPLAYING: <b>${caught.length} TROPHIES</b></span><span>TOTAL PB WT: <b>${formatWeightKg(totalKg)}</b></span>`
          : `<span>EMPTY TANK &mdash; CATCH FISH TO POPULATE!</span>`;
      }
      if (hintEl) hintEl.textContent = 'DRAG TO ORBIT TANK • WHEEL OR -/+ TO ZOOM';
      if (trophyScene) {
        trophyScene.background.copy(trophyBgCol);
        trophyScene.fog.color.copy(trophyBgCol);
      }
    }

    function toggleTrophyMode(forceMode = null) {
      trophyMode = forceMode ? forceMode : (trophyMode === 'INSPECT' ? 'TANK' : 'INSPECT');
      const btn = document.getElementById('btn-trophy-mode');
      if (btn) btn.textContent = trophyMode === 'TANK' ? 'MODE: LIVE TANK' : 'MODE: INSPECT';
      ensureTrophyScene();
      if (trophyInspectGroup) trophyInspectGroup.visible = (trophyMode === 'INSPECT');
      if (trophyTankGroup) trophyTankGroup.visible = (trophyMode === 'TANK');
      if (trophyMode === 'TANK') {
        trophyZoom = Math.max(getTrophyDefaultZoom(), 6.8);
        rebuildTrophyTank();
      } else {
        trophyZoom = getTrophyDefaultZoom();
        selectTrophySpecies(trophyActiveId || SPECIES_TABLE[0].id);
      }
      AudioEngine.reelClick();
    }

    function renderTrophySpeciesInfo(sp) {
      const log = (game.fishLog && game.fishLog[sp.id]) || null;
      const caught = Boolean(log);
      const hasAbyssal = Boolean(log && (log.ancientCount || 0) > 0);
      const nameEl = document.getElementById('trophy-name');
      const badgesEl = document.getElementById('trophy-badges');
      const statsEl = document.getElementById('trophy-stats');
      const hintEl = document.getElementById('trophy-hint');

      if (nameEl) {
        nameEl.textContent = caught ? (hasAbyssal ? `Abyssal ${sp.name}` : sp.name) : '??? (UNCAUGHT)';
        nameEl.classList.toggle('abyssal-gothic', hasAbyssal);
      }
      if (badgesEl) {
        const b = [];
        if (sp.rare) b.push('<span class="trophy-badge rare">RARE</span>');
        if (sp.secretReturn) b.push('<span class="trophy-badge mon">SECRET</span>');
        if (sp.isDraft) b.push('<span class="trophy-badge wr">DRAFT</span>');
        if (hasAbyssal) b.push(`<span class="trophy-badge abyssal abyssal-gothic">Abyssal x${log.ancientCount}</span>`);
        if (log && log.monsterCount > 0) b.push(`<span class="trophy-badge mon">MONSTER x${log.monsterCount}</span>`);
        if (log && log.bestWeight > sp.wrKg) b.push('<span class="trophy-badge wr">WR!</span>');
        if (caught && typeof getSpeciesMastery === 'function') {
          const mst = getSpeciesMastery(sp, log);
          b.push(`<span class="trophy-badge mastery-badge" style="color:${mst.color};border-color:${mst.color};">${mst.stars} ${mst.label}</span>`);
        }
        badgesEl.innerHTML = b.join(' ');
      }
      if (statsEl) {
        if (caught) {
          statsEl.innerHTML = `
            <span>BIG: <b>${formatWeightKg(log.bestWeight)}</b></span>
            <span>MIN: <b>${formatWeightKg(log.minWeight ?? log.bestWeight)}</b></span>
            <span>LEN: <b>${Number(log.bestLength).toFixed(1)} cm</b></span>
            <span>CNT: <b>${log.count}</b></span>
            <span>WR: <b>${formatWeightKg(sp.wrKg)}</b></span>
            <span>ZONE: <b>${sp.zone}</b></span>
          `;
        } else {
          statsEl.innerHTML = `
            <span>ZONE: <b>${sp.zone}</b></span>
            <span>HABIT: <b>${sp.habit}</b></span>
            <span>WR: <b>${formatWeightKg(sp.wrKg)}</b></span>
            <span>STATUS: <b>NOT CAUGHT</b></span>
          `;
        }
      }
      if (hintEl) {
        hintEl.textContent = caught
          ? 'DRAG TO ORBIT • WHEEL OR -/+ TO ZOOM'
          : 'CATCH THIS SPECIES TO UNLOCK FULL MODEL';
      }

      if (trophyScene) {
        const bg = hasAbyssal ? trophyAbyssBgCol : trophyBgCol;
        trophyScene.background.copy(bg);
        trophyScene.fog.color.copy(bg);
      }
    }

    function renderTrophyPills() {
      const strip = document.getElementById('trophy-pills');
      if (!strip) return;
      strip.innerHTML = '';
      const activeSp = SPECIES_TABLE.find((s) => s.id === trophyActiveId);
      const pillArea = activeSp ? activeSp.area : (activeAreaId || 'home_lake');
      const order = (typeof AREA_ORDER !== 'undefined' && Array.isArray(AREA_ORDER)) ? AREA_ORDER : ['home_lake', 'frost_fjord'];
      order.forEach((id) => {
        const def = (typeof AREA_DEFS !== 'undefined' && AREA_DEFS[id]) ? AREA_DEFS[id] : null;
        const b = document.createElement('button');
        b.className = 'trophy-pill caught' + (pillArea === id ? ' active' : '');
        b.textContent = def ? def.short : id.toUpperCase();
        b.addEventListener('click', () => {
          const first = SPECIES_TABLE.find((s) => s.area === id);
          if (first) {
            if (trophyMode === 'TANK') toggleTrophyMode('INSPECT');
            selectTrophySpecies(first.id);
          }
        });
        strip.appendChild(b);
      });
      SPECIES_TABLE.filter((sp) => sp.area === pillArea).forEach((sp) => {
        const caught = Boolean(game.fishLog && game.fishLog[sp.id]);
        const btn = document.createElement('button');
        btn.className = 'trophy-pill' + (sp.id === trophyActiveId ? ' active' : '') + (caught ? ' caught' : '');
        btn.textContent = caught ? sp.name.replace(' [TMP]', '').replace(' [SECRET]', '').split(' ').pop() : '???';
        btn.title = caught ? sp.name : 'Uncaught';
        btn.addEventListener('click', () => {
          if (trophyMode === 'TANK') toggleTrophyMode('INSPECT');
          selectTrophySpecies(sp.id);
        });
        strip.appendChild(btn);
      });
    }

    function selectTrophySpecies(speciesId) {
      ensureTrophyScene();
      const sp = SPECIES_TABLE.find((s) => s.id === speciesId) || SPECIES_TABLE[0];
      trophyActiveId = sp.id;
      Object.keys(trophyMeshes).forEach((k) => { trophyMeshes[k].visible = false; });
      const mesh = getOrBuildTrophyMesh(sp);
      mesh.visible = true;
      // Show subtle dark silhouette tint for uncaught species inside the viewer
      const caught = Boolean(game.fishLog && game.fishLog[sp.id]);
      mesh.traverse((child) => {
        if (child.isMesh && child.material && child.material.color) {
          if (sp.isGeometric || sp.isDraft) {
            if (child.userData._origTriCol === undefined) child.userData._origTriCol = child.material.color.getHex();
            child.material.color.setHex(caught ? child.userData._origTriCol : 0x162235);
          } else {
            child.material.color.setHex(caught ? 0xffffff : 0x162235);
          }
          if (child.material.emissiveIntensity !== undefined) {
            child.material.emissiveIntensity = caught ? 0.28 : 0.04;
          }
        }
      });
      renderTrophySpeciesInfo(sp);
      renderTrophyPills();
      AudioEngine.reelClick();
    }

    function stepTrophySpecies(delta) {
      const idx = SPECIES_TABLE.findIndex((s) => s.id === trophyActiveId);
      const next = (idx + delta + SPECIES_TABLE.length) % SPECIES_TABLE.length;
      if (trophyMode === 'TANK') toggleTrophyMode('INSPECT');
      selectTrophySpecies(SPECIES_TABLE[next].id);
    }

    let trophyLastPortrait = false;

    function getTrophyDefaultZoom() {
      const aspect = Math.max(0.35, window.innerWidth / Math.max(1, window.innerHeight));
      const fov = aspect < 0.85 ? 52 : 42;
      if (aspect < 0.85) {
        const halfTan = Math.tan((fov * Math.PI) / 360);
        return Math.min(12.5, Math.max(5.5, 1.85 / (halfTan * aspect)));
      }
      return 4.2;
    }

    function adjustTrophyZoom(delta) {
      trophyZoom = Math.max(2.6, Math.min(14.5, trophyZoom + delta));
    }

    function toggleTrophySpin() {
      trophyAutoSpin = !trophyAutoSpin;
      const btn = document.getElementById('btn-trophy-spin');
      if (btn) btn.textContent = trophyAutoSpin ? 'SPIN: ON' : 'SPIN: OFF';
      AudioEngine.reelClick();
    }

    function openTrophyRoom(speciesId = null) {
      if (game.phase === 'FIGHT' || game.phase === 'CASTING') return;
      if (game.mode !== 'FREE') {
        showCallout('FINISH EVENT FIRST', 'TROPHY ROOM IN FREE FISH', 1100);
        return;
      }
      if (game.titleOpen && typeof closeTitleScreen === 'function') closeTitleScreen();
      if (game.shopOpen && typeof toggleShop === 'function') toggleShop(false);
      if (game.encycOpen && typeof toggleEncyclopedia === 'function') toggleEncyclopedia(false);
      if (game.boardOpen && typeof toggleChallengeBoard === 'function') toggleChallengeBoard(false);
      if (game.travelOpen && typeof toggleTravelModal === 'function') toggleTravelModal(false);
      if (game.modeSelectOpen && typeof closeModeSelect === 'function') closeModeSelect();

      ensureTrophyScene();
      trophyMode = 'INSPECT';
      if (trophyInspectGroup) trophyInspectGroup.visible = true;
      if (trophyTankGroup) trophyTankGroup.visible = false;
      const modeBtn = document.getElementById('btn-trophy-mode');
      if (modeBtn) modeBtn.textContent = 'MODE: INSPECT';

      const areaFirstCaught = SPECIES_TABLE.find((s) => s.area === activeAreaId && game.fishLog && game.fishLog[s.id]);
      const anyFirstCaught = SPECIES_TABLE.find((s) => game.fishLog && game.fishLog[s.id]);
      const areaFirst = SPECIES_TABLE.find((s) => s.area === activeAreaId);
      const startId = speciesId || (areaFirstCaught ? areaFirstCaught.id : (anyFirstCaught ? anyFirstCaught.id : (areaFirst ? areaFirst.id : SPECIES_TABLE[0].id)));
      trophyYaw = Math.PI * 0.48;
      trophyPitch = 0.08;
      trophyLastPortrait = (window.innerWidth / Math.max(1, window.innerHeight)) < 0.85;
      trophyZoom = getTrophyDefaultZoom();
      game.trophyOpen = true;
      if (document.body && document.body.classList) document.body.classList.add('trophy-open');

      const overlay = document.getElementById('trophy-overlay');
      if (overlay) overlay.classList.add('show');
      selectTrophySpecies(startId);
    }

    function closeTrophyRoom() {
      game.trophyOpen = false;
      trophyDragging = false;
      trophyDragPointerId = null;
      if (document.body && document.body.classList) document.body.classList.remove('trophy-open');
      const overlay = document.getElementById('trophy-overlay');
      if (overlay) overlay.classList.remove('show');
      AudioEngine.reelClick();
    }

    function updateTrophyRoom(dt, t) {
      if (!trophyScene || !trophyCamera) return;
      if (trophyAutoSpin && !trophyDragging) {
        trophyYaw += dt * (trophyMode === 'TANK' ? 0.16 : 0.42);
      }
      if (trophyMode === 'TANK' && trophyTankGroup) {
        trophyTankGroup.rotation.set(trophyPitch * 0.45, trophyYaw * 0.55, 0);
        trophyTankFish.forEach((tf) => {
          const a = t * tf.spd + tf.phase;
          const nx = Math.sin(a) * tf.ampX;
          const nz = Math.sin(a * 2) * tf.ampZ * 0.72;
          const dx = Math.cos(a) * tf.ampX;
          const dz = Math.cos(a * 2) * 2 * tf.ampZ * 0.72;
          tf.mesh.position.set(nx, tf.baseY + Math.sin(t * 1.4 + tf.phase) * 0.16, nz);
          tf.mesh.rotation.y = Math.atan2(dx, dz);
          if (tf.mesh.userData && tf.mesh.userData.tailPivot) {
            tf.mesh.userData.tailPivot.rotation.y = Math.sin(t * 4.5 + tf.phase) * 0.3;
          }
        });
        if (trophyTankMotes) {
          const mp = trophyTankMotes.geometry.attributes.position;
          for (let i = 0; i < mp.count; i++) {
            let y = mp.getY(i) + dt * 0.35;
            if (y > 1.7) y = -1.6;
            mp.setY(i, y);
          }
          mp.needsUpdate = true;
        }
      } else {
        const mesh = trophyMeshes[trophyActiveId];
        if (mesh && mesh.visible) {
          mesh.rotation.set(trophyPitch, trophyYaw, 0);
          if (mesh.userData && mesh.userData.tailPivot) {
            mesh.userData.tailPivot.rotation.y = Math.sin(t * 2.8) * 0.22;
          }
        }
      }
      const aspect = Math.max(0.35, window.innerWidth / Math.max(1, window.innerHeight));
      const isPortrait = aspect < 0.85;
      if (isPortrait !== trophyLastPortrait) {
        trophyLastPortrait = isPortrait;
        trophyZoom = trophyMode === 'TANK' ? Math.max(getTrophyDefaultZoom(), 6.8) : getTrophyDefaultZoom();
      }
      trophyCamera.fov = isPortrait ? 52 : 42;
      trophyCamera.aspect = aspect;
      trophyCamera.updateProjectionMatrix();
      trophyCamera.position.set(0, 0.35 + trophyPitch * 0.4, trophyZoom);
      trophyCamera.lookAt(0, 0.0, 0);
      gteUniforms.uTime.value = t;
      gteUniforms.uUnder.value = 0;
      renderer.render(trophyScene, trophyCamera);
    }

    // Orbit drag & wheel listeners on the main canvas (active only when game.trophyOpen === true)
    canvas.addEventListener('pointerdown', (e) => {
      if (!game.trophyOpen || trophyDragPointerId !== null) return;
      trophyDragging = true;
      trophyDragPointerId = e.pointerId;
      trophyLastX = e.clientX;
      trophyLastY = e.clientY;
    });
    window.addEventListener('pointermove', (e) => {
      if (!game.trophyOpen || !trophyDragging || e.pointerId !== trophyDragPointerId) return;
      const dx = e.clientX - trophyLastX;
      const dy = e.clientY - trophyLastY;
      trophyLastX = e.clientX;
      trophyLastY = e.clientY;
      trophyYaw += dx * 0.011;
      trophyPitch = Math.max(-0.95, Math.min(0.95, trophyPitch + dy * 0.009));
    });
    const endTrophyDrag = (e) => {
      if (trophyDragPointerId !== null && e.pointerId === trophyDragPointerId) {
        trophyDragging = false;
        trophyDragPointerId = null;
      }
    };
    window.addEventListener('pointerup', endTrophyDrag);
    window.addEventListener('pointercancel', endTrophyDrag);
    canvas.addEventListener('wheel', (e) => {
      if (!game.trophyOpen) return;
      e.preventDefault();
      adjustTrophyZoom(e.deltaY > 0 ? 0.35 : -0.35);
    }, { passive: false });
