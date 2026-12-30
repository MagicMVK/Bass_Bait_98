    // =========================================================================
    // 6c. FISH ENCYCLOPEDIA (LOG WITH REAL PS1 ART & SILHOUETTES)
    // =========================================================================
    const elEncycModal = document.getElementById('encyc-modal');
    const elEncycGrid = document.getElementById('encyc-grid');
    const elEncycProgress = document.getElementById('encyc-progress');
    const elEncycSubbar = document.getElementById('encyc-subbar');

    function getRecommendedHookLabel(sp) {
      if (sp.hooks && sp.hooks.length > 0) {
        return sp.hooks.map((h) => HOOK_TYPES[h].code).join('/');
      }
      if (sp.minHook === 2) return 'L';
      if (sp.minHook === 1 || sp.sizeClass === 2) return 'M/L';
      if (sp.sizeClass === 1) return 'S/M';
      return 'S';
    }

    function renderEncyclopedia() {
      if (!elEncycGrid) return;
      const log = (game.fishLog && typeof game.fishLog === 'object') ? game.fishLog : {};
      let caughtSpecies = 0;
      let caughtRares = 0;
      let caughtAncients = 0;

      SPECIES_TABLE.forEach((sp) => {
        const rec = log[sp.id];
        if (rec) {
          caughtSpecies += 1;
          if (sp.rare) caughtRares += 1;
          if (rec.ancientCount > 0) caughtAncients += rec.ancientCount;
        }
      });

      const totalRares = SPECIES_TABLE.filter((sp) => sp.rare).length;
      elEncycProgress.textContent = `${caughtSpecies} / ${SPECIES_TABLE.length} CAUGHT`;
      elEncycSubbar.textContent = `RARES: ${caughtRares} / ${totalRares} • ABYSSALS: ${caughtAncients} • CATCHES: ${game.caughtCount}`;
      elEncycGrid.innerHTML = '';

      SPECIES_TABLE.forEach((sp) => {
        const rec = log[sp.id];
        const caught = Boolean(rec);
        const texSrc = (typeof FISH_TEX_DATA !== 'undefined' && FISH_TEX_DATA[sp.id]) ? FISH_TEX_DATA[sp.id].src : '';
        const beh = getSpeciesBehavior(sp);
        const envInfo = (typeof SPECIES_ENV !== 'undefined' && SPECIES_ENV[sp.id]) ? SPECIES_ENV[sp.id] : null;
        const envNow = (typeof getSpeciesEnvFactor === 'function' && typeof getCurrentTimePeriod === 'function')
          ? getSpeciesEnvFactor(sp, getCurrentTimePeriod(), game.weatherId)
          : { status: 'NORMAL' };
        const statusTxt = envNow.status === 'IMPOSSIBLE' ? ' • INACTIVE NOW' : (envNow.status === 'BOOSTED' ? ' • ACTIVE!' : (envNow.status === 'ULTRA_RARE' ? ' • RARE NOW' : ''));
        const hookLbl = getRecommendedHookLabel(sp);
        const favNames = sp.favBaits.map((bid) => {
          const b = BAIT_TYPES[bid];
          return b ? (b.stock > 0 || sp.picky ? b.premName : b.freeName) : '';
        }).filter(Boolean);

        const card = document.createElement('div');
        card.className = 'encyc-card' + (caught ? ' caught' : ' uncaught') + (sp.rare ? ' rare' : '');

        if (caught) {
          const badge = rec.ancientCount > 0
            ? `<div class="encyc-badge ancient abyssal-gothic">Abyssal x${rec.ancientCount}</div>`
            : rec.monsterCount > 0
              ? `<div class="encyc-badge monster">MONSTER x${rec.monsterCount}</div>`
              : (sp.rare ? `<div class="encyc-badge rare-tag">RARE</div>` : '');
          card.innerHTML = `
            ${badge}
            <div class="encyc-art-wrap">
              ${texSrc ? `<img class="encyc-img" src="${texSrc}" alt="${sp.name}" />` : ''}
            </div>
            <div class="encyc-name">${sp.rare ? '&#9733; ' : ''}${sp.name}</div>
            <div class="encyc-meta">${sp.zone} &bull; ${sp.habit}</div>
            <div class="encyc-stats">
              <span>BIG: <b>${formatWeightKg(rec.bestWeight)}</b></span>
              <span>MIN: <b>${formatWeightKg(rec.minWeight ?? rec.bestWeight)}</b></span>
              <span>LEN: <b>${Number(rec.bestLength).toFixed(1)}cm</b></span>
              <span>CNT: <b>${rec.count}</b></span>
            </div>
            <div class="encyc-clue">FAV: ${favNames.join(' / ')} &bull; HOOK: ${hookLbl} &bull; WR: ${formatWeightKg(sp.wrKg)}</div>
            ${envInfo ? `<div class="encyc-clue">PEAK: ${envInfo.peakTip}${statusTxt}</div>` : ''}
            <div class="encyc-tech">TECH: ${beh.techTip}</div>
            <button class="encyc-3d-btn" data-view-3d="${sp.id}">3D VIEW</button>
          `;
        } else {
          const baitClue = sp.picky ? 'PREM BAIT' : 'ANY BAIT';
          const hookClue = sp.minHook > 0 ? `HOOK: ${hookLbl}` : `${hookLbl} HOOK`;
          card.innerHTML = `
            ${sp.rare ? `<div class="encyc-badge rare-tag">RARE</div>` : ''}
            <div class="encyc-art-wrap">
              ${texSrc ? `<img class="encyc-img" src="${texSrc}" alt="Uncaught species silhouette" />` : ''}
            </div>
            <div class="encyc-name">${sp.rare ? '&#9733; ???' : '???'}</div>
            <div class="encyc-meta">${sp.zone} &bull; ${sp.habit}</div>
            <div class="encyc-clue">${baitClue} &bull; ${hookClue} &bull; WR: ${formatWeightKg(sp.wrKg)}</div>
            ${envInfo ? `<div class="encyc-clue">CONDITIONS: ${envInfo.peakTip}${statusTxt}</div>` : ''}
            <div class="encyc-tech">${beh.uncaughtClue}</div>
          `;
        }
        elEncycGrid.appendChild(card);
      });

      elEncycGrid.querySelectorAll('button[data-view-3d]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (typeof openTrophyRoom === 'function') openTrophyRoom(btn.dataset.view3d);
        });
      });
    }

    function toggleEncyclopedia(forceState = null) {
      if (game.phase === 'FIGHT' || game.phase === 'CASTING' || game.titleOpen || game.eventSummaryOpen) return;
      const next = forceState !== null ? forceState : !game.encycOpen;
      if (next) {
        if (game.shopOpen) {
          game.shopOpen = false;
          elShopModal.classList.remove('show');
        }
        if (game.boardOpen && typeof toggleChallengeBoard === 'function') {
          toggleChallengeBoard(false);
        }
        if (game.modeSelectOpen && typeof closeModeSelect === 'function') {
          closeModeSelect();
        }
      }
      game.encycOpen = next;
      elEncycModal.classList.toggle('show', game.encycOpen);
      if (game.encycOpen) renderEncyclopedia();
      AudioEngine.reelClick();
    }
