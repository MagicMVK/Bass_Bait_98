    // =========================================================================
    // 6f. TROPHY ROOM — INTERACTIVE 3D PS1 FISH MODEL VIEWER
    // =========================================================================
    let trophyScene = null;
    let trophyCamera = null;
    let trophyBgCol = null;
    let trophyAbyssBgCol = null;
    let trophyMeshes = {};
    let trophyActiveId = null;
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
      trophyScene.fog = new THREE.Fog(0x0c1b2e, 10, 26);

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

      // Subtle PS1 aquarium pedestal disc
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(1.75, 2.05, 0.16, 16),
        createPS1Lambert({ color: 0x1a2a47, emissive: 0x0b162a, emissiveIntensity: 0.4 })
      );
      base.position.set(0, -1.05, 0);
      trophyScene.add(base);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.52, 1.72, 24),
        new THREE.MeshBasicMaterial({ color: 0xffe059, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(0, -0.96, 0);
      trophyScene.add(ring);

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
      // Reparent from main lake scene into dedicated trophyScene (zero extra WebGL contexts)
      if (m.parent) m.parent.remove(m);
      const len = LOOKS[sp.id][4] || 1.5;
      const displayScale = 3.0 / Math.max(0.8, len);
      m.scale.setScalar(displayScale);
      m.position.set(0, 0.05, 0);
      m.visible = false;
      trophyScene.add(m);
      trophyMeshes[sp.id] = m;
      return m;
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
        if (hasAbyssal) b.push(`<span class="trophy-badge abyssal abyssal-gothic">Abyssal x${log.ancientCount}</span>`);
        if (log && log.monsterCount > 0) b.push(`<span class="trophy-badge mon">MONSTER x${log.monsterCount}</span>`);
        if (log && log.bestWeight > sp.wrKg) b.push('<span class="trophy-badge wr">WR!</span>');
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
      const areaBtn = (id, label) => {
        const b = document.createElement('button');
        b.className = 'trophy-pill caught' + (pillArea === id ? ' active' : '');
        b.textContent = label;
        b.addEventListener('click', () => {
          const first = SPECIES_TABLE.find((s) => s.area === id);
          if (first) selectTrophySpecies(first.id);
        });
        strip.appendChild(b);
      };
      areaBtn('home_lake', 'LAKE');
      areaBtn('frost_fjord', 'FJORD');
      SPECIES_TABLE.filter((sp) => sp.area === pillArea).forEach((sp) => {
        const caught = Boolean(game.fishLog && game.fishLog[sp.id]);
        const btn = document.createElement('button');
        btn.className = 'trophy-pill' + (sp.id === trophyActiveId ? ' active' : '') + (caught ? ' caught' : '');
        btn.textContent = caught ? sp.name.split(' ').pop() : '???';
        btn.title = caught ? sp.name : 'Uncaught';
        btn.addEventListener('click', () => selectTrophySpecies(sp.id));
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
          child.material.color.setHex(caught ? 0xffffff : 0x162235);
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
      trophyZoom = Math.max(2.6, Math.min(13.5, trophyZoom + delta));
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
        trophyYaw += dt * 0.42;
      }
      const mesh = trophyMeshes[trophyActiveId];
      if (mesh && mesh.visible) {
        mesh.rotation.set(trophyPitch, trophyYaw, 0);
        if (mesh.userData && mesh.userData.tailPivot) {
          mesh.userData.tailPivot.rotation.y = Math.sin(t * 2.8) * 0.22;
        }
      }
      const aspect = Math.max(0.35, window.innerWidth / Math.max(1, window.innerHeight));
      const isPortrait = aspect < 0.85;
      if (isPortrait !== trophyLastPortrait) {
        trophyLastPortrait = isPortrait;
        trophyZoom = getTrophyDefaultZoom();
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
