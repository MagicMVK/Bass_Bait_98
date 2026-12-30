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

    let activeEncycArea = 'home_lake';

    function renderEncyclopedia() {
      if (!elEncycGrid) return;
      const log = (game.fishLog && typeof game.fishLog === 'object') ? game.fishLog : {};
      const list = activeEncycArea === 'ALL'
        ? SPECIES_TABLE
        : SPECIES_TABLE.filter((sp) => sp.area === activeEncycArea);

      let caughtSpecies = 0;
      let caughtRares = 0;
      let caughtAncients = 0;

      list.forEach((sp) => {
        const rec = log[sp.id];
        if (rec) {
          caughtSpecies += 1;
          if (sp.rare) caughtRares += 1;
          if (rec.ancientCount > 0) caughtAncients += rec.ancientCount;
        }
      });

      const coreList = list.filter((sp) => !sp.secretReturn);
      const secretList = list.filter((sp) => sp.secretReturn);
      const caughtCore = coreList.filter((sp) => log[sp.id]).length;
      const caughtSecret = secretList.filter((sp) => log[sp.id]).length;
      const totalRares = coreList.filter((sp) => sp.rare).length;
      elEncycProgress.textContent = secretList.length > 0
        ? `${caughtCore}/${coreList.length} CORE • ${caughtSecret}/${secretList.length} SEC`
        : `${caughtSpecies} / ${list.length} CAUGHT`;
      const relSt = (activeEncycArea !== 'ALL' && typeof getZoneRelicStatus === 'function') ? getZoneRelicStatus(activeEncycArea) : null;
      const relicSubTxt = (relSt && relSt.relic)
        ? ` • RELIC: ${relSt.level >= 2 ? `${relSt.relic.name} II` : (relSt.level === 1 ? `${relSt.relic.name} I` : 'DORMANT')}`
        : '';
      elEncycSubbar.textContent = `RARES: ${caughtRares} / ${totalRares} • ABYSSALS: ${caughtAncients} • TOTAL CATCHES: ${game.caughtCount}${relicSubTxt}`;

      const tabsEl = document.getElementById('encyc-tabs');
      if (tabsEl) {
        tabsEl.querySelectorAll('.board-tab').forEach((btn) => {
          btn.classList.toggle('active', btn.dataset.area === activeEncycArea);
        });
      }

      const makeTriSvg = (sp, isCaught) => {
        const fill = isCaught ? ('#' + (sp.triCol || 0x63f5ff).toString(16).padStart(6, '0')) : '#101829';
        const acc = isCaught ? ('#' + (sp.triAccent || 0xffe059).toString(16).padStart(6, '0')) : '#1c2842';
        return `<svg class="encyc-svg" viewBox="0 0 80 42" width="80" height="42"><polygon points="62,21 26,7 26,35" fill="${fill}" stroke="${acc}" stroke-width="2"/><polygon points="26,21 10,11 10,31" fill="${acc}"/><circle cx="48" cy="18" r="2.2" fill="${isCaught ? '#fff' : '#263859'}"/></svg>`;
      };

      elEncycGrid.innerHTML = '';

      list.forEach((sp) => {
        const rec = log[sp.id];
        const caught = Boolean(rec);
        const texSrc = (typeof FISH_TEX_DATA !== 'undefined' && FISH_TEX_DATA[sp.id]) ? FISH_TEX_DATA[sp.id].src : '';
        const artHtml = texSrc ? `<img class="encyc-img" src="${texSrc}" alt="${caught ? sp.name : 'Uncaught species silhouette'}" />` : makeTriSvg(sp, caught);
        const beh = getSpeciesBehavior(sp);
        const envInfo = (typeof SPECIES_ENV !== 'undefined' && SPECIES_ENV[sp.id]) ? SPECIES_ENV[sp.id] : null;
        const envNow = (typeof getSpeciesEnvFactor === 'function' && typeof getCurrentTimePeriod === 'function')
          ? getSpeciesEnvFactor(sp, getCurrentTimePeriod(), game.weatherId)
          : { status: 'NORMAL' };
        const statusTxt = envNow.status === 'IMPOSSIBLE' ? ' • INACTIVE NOW' : (envNow.status === 'BOOSTED' ? ' • ACTIVE!' : (envNow.status === 'ULTRA_RARE' ? ' • RARE NOW' : ''));
        const hookLbl = getRecommendedHookLabel(sp);
        const favNames = sp.favBaits.map((bid) => {
          const b = BAIT_TYPES[bid];
          if (!b) return '';
          return typeof getBaitTierName === 'function'
            ? getBaitTierName(b, (b.stock > 0 || sp.picky) ? 1 : 0, sp.area)
            : (b.stock > 0 || sp.picky ? b.premName : b.freeName);
        }).filter(Boolean);
        const specialNote = sp.requiresSpecialBait ? ' • ★ BUTTERED KRILL + SUCTION-BRAID' : '';
        const reqInfo = sp.secretReturn && typeof getSpeciesRequirementStatus === 'function' ? getSpeciesRequirementStatus(sp) : null;
        const secretHintTags = [];
        if (sp.secretReturn) {
          if (sp.reqSuitLevel >= 2) secretHintTags.push('SUIT MK.II');
          else if (sp.reqSuitLevel === 1) secretHintTags.push('SUIT MK.I');
          const rTools = Array.isArray(sp.reqTool) ? sp.reqTool : (sp.reqTool ? [sp.reqTool] : []);
          rTools.forEach((tk) => secretHintTags.push(tk === 'dredge' ? 'DREDGE' : tk === 'beacon' ? 'BEACON' : tk === 'resonator' ? 'RESONATOR' : String(tk).toUpperCase()));
        }
        const secretHint = sp.secretReturn
          ? ` • ${secretHintTags.map((t) => `<span class="secret-tag">${t}</span>`).join(' ')}`
          : '';
        const mst = (caught && typeof getSpeciesMastery === 'function') ? getSpeciesMastery(sp, rec) : null;
        const masteryHtml = mst
          ? `<div class="encyc-mastery" style="color:${mst.color};">${mst.stars} ${mst.label} (+${Math.round(mst.cashBonus * 100)}% $)</div>`
          : '';

        const card = document.createElement('div');
        card.className = 'encyc-card' + (caught ? ' caught' : ' uncaught') + (sp.rare ? ' rare' : '');

        if (caught) {
          const badge = rec.ancientCount > 0
            ? `<div class="encyc-badge ancient abyssal-gothic">Abyssal x${rec.ancientCount}</div>`
            : rec.monsterCount > 0
              ? `<div class="encyc-badge monster">MONSTER x${rec.monsterCount}</div>`
              : (sp.secretReturn ? `<div class="encyc-badge monster">SECRET</div>`
                : (sp.isDraft ? `<div class="encyc-badge rare-tag">DRAFT</div>`
                  : (sp.rare ? `<div class="encyc-badge rare-tag">RARE</div>` : '')));
          card.innerHTML = `
            ${badge}
            <div class="encyc-art-wrap">
              ${artHtml}
            </div>
            <div class="encyc-name">${sp.rare ? '&#9733; ' : ''}${sp.name}</div>
            ${masteryHtml}
            <div class="encyc-meta">${sp.zone} &bull; ${sp.habit}${secretHint}</div>
            <div class="encyc-stats">
              <span>BIG: <b>${formatWeightKg(rec.bestWeight)}</b></span>
              <span>MIN: <b>${formatWeightKg(rec.minWeight ?? rec.bestWeight)}</b></span>
              <span>LEN: <b>${Number(rec.bestLength).toFixed(1)}cm</b></span>
              <span>CNT: <b>${rec.count}</b></span>
            </div>
            <div class="encyc-clue">FAV: ${favNames.join(' / ')} &bull; HOOK: ${hookLbl} &bull; WR: ${formatWeightKg(sp.wrKg)}${specialNote}</div>
            ${envInfo ? `<div class="encyc-clue">PEAK: ${envInfo.peakTip}${statusTxt}</div>` : ''}
            <div class="encyc-tech">TECH: ${beh.techTip}</div>
            <button class="encyc-3d-btn" data-view-3d="${sp.id}">3D VIEW</button>
          `;
        } else {
          const baitClue = sp.secretReturn
            ? `RETURN LATER • SUIT MK.${sp.reqSuitLevel >= 2 ? 'II' : 'I'}`
            : (sp.requiresSpecialBait ? 'SPECIAL BAIT + LINE' : (sp.picky ? 'PREM BAIT' : 'ANY BAIT'));
          const hookClue = sp.minHook > 0 ? `HOOK: ${hookLbl}` : `${hookLbl} HOOK`;
          const badgeHtml = sp.secretReturn
            ? `<div class="encyc-badge monster">SECRET</div>`
            : (sp.isDraft ? `<div class="encyc-badge rare-tag">DRAFT</div>`
              : (sp.rare ? `<div class="encyc-badge rare-tag">RARE</div>` : ''));
          card.innerHTML = `
            ${badgeHtml}
            <div class="encyc-art-wrap">
              ${artHtml}
            </div>
            <div class="encyc-name">${sp.rare ? '&#9733; ???' : '???'}</div>
            <div class="encyc-meta">${sp.zone} &bull; ${sp.habit}${secretHint}</div>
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
        if (game.travelOpen && typeof toggleTravelModal === 'function') {
          toggleTravelModal(false);
        }
        if (game.modeSelectOpen && typeof closeModeSelect === 'function') {
          closeModeSelect();
        }
        activeEncycArea = activeAreaId || 'home_lake';
      }
      game.encycOpen = next;
      elEncycModal.classList.toggle('show', game.encycOpen);
      if (game.encycOpen) renderEncyclopedia();
      AudioEngine.reelClick();
    }

    const encycTabsEl = document.getElementById('encyc-tabs');
    if (encycTabsEl) {
      encycTabsEl.querySelectorAll('.board-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeEncycArea = btn.dataset.area || 'home_lake';
          renderEncyclopedia();
          AudioEngine.reelClick();
        });
      });
    }
