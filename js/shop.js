    let activeShopTab = 'RODS';

    function makeShopSection(title, extraClass = '') {
      const hdr = document.createElement('div');
      hdr.className = 'shop-sec-title' + (extraClass ? ' ' + extraClass : '');
      hdr.textContent = title;
      elShopList.appendChild(hdr);
      const grid = document.createElement('div');
      grid.className = 'shop-grid';
      elShopList.appendChild(grid);
      return grid;
    }

    function renderShop() {
      elShopCash.textContent = `$${game.cash}`;
      const elShopIch = document.getElementById('shop-ichtyum');
      if (elShopIch) elShopIch.textContent = `${game.ichtyum || 0} ICH`;

      const isFjord = activeAreaId === 'frost_fjord';
      const areaName = (typeof AREA_DEFS !== 'undefined' && AREA_DEFS[activeAreaId]) ? AREA_DEFS[activeAreaId].name : 'HOME LAKE';
      const areaBar = document.getElementById('shop-area-bar');
      if (areaBar) {
        areaBar.textContent = `${areaName} SHOP • HOOKS, LINES, BAITS & PERKS ARE AREA-SPECIFIC`;
        areaBar.style.color = isFjord ? '#63f5ff' : '#ffe059';
        areaBar.style.borderColor = isFjord ? '#63f5ff' : '#4e73c9';
      }

      const shopTabsEl = document.getElementById('shop-tabs');
      if (shopTabsEl) {
        shopTabsEl.querySelectorAll('button[data-shop-tab]').forEach((btn) => {
          btn.classList.toggle('active', btn.dataset.shopTab === activeShopTab);
        });
      }

      elShopList.innerHTML = '';

      if (activeShopTab === 'RODS') {
        const grid = makeShopSection('RODS (GLOBAL — TRAVEL WITH YOU)');
        const forgedRelics = (typeof getForgedRelicsCount === 'function') ? getForgedRelicsCount() : 0;
        ROD_TYPES.forEach((rod) => {
          const isEquipped = game.equippedRod === rod.id;
          const relicsMet = !rod.reqRelics || forgedRelics >= rod.reqRelics;
          const card = document.createElement('div');
          card.className = 'rod-card' + (isEquipped ? ' equipped' : (rod.reqRelics ? ' ich-card' : ''));
          const btnClass = isEquipped ? 'rod-buy-btn equipped' : (rod.owned ? 'rod-buy-btn owned' : (rod.reqRelics ? 'rod-buy-btn ich-buy-btn' : 'rod-buy-btn'));
          const btnLabel = isEquipped ? 'EQUIPPED' : (rod.owned ? 'EQUIP' : (!relicsMet ? `NEED ${forgedRelics}/${rod.reqRelics} RELICS` : `BUY $${rod.price}`));
          const disabled = !rod.owned && (!relicsMet || game.cash < rod.price);
          card.innerHTML = `
            <div>
              <div class="rod-info-name" style="${rod.reqRelics ? 'color:#ffe059;' : ''}">${rod.name}</div>
              <div class="rod-info-stats">${rod.desc}</div>
            </div>
            <button class="${btnClass}" data-rod-id="${rod.id}" ${disabled ? 'disabled' : ''}>${btnLabel}</button>
          `;
          grid.appendChild(card);
        });
      } else if (activeShopTab === 'TACKLE') {
        const suitLv = typeof getDivingSuitLevel === 'function' ? getDivingSuitLevel() : 0;
        const suitNote = ((activeAreaId === 'home_lake' || activeAreaId === 'frost_fjord') && suitLv >= 1) ? ' • SUIT HEAVY TACKLE UNLOCKED' : '';
        const spoolBonus = (typeof getRelicBonus === 'function') ? getRelicBonus('spoolBonus') : 0;
        const hkGrid = makeShopSection(`${areaName} HOOKS (INDEPENDENT • [H] TO SWITCH)${suitNote}`);
        HOOK_TYPES.filter((hk) => isHookAvailableInArea(hk, activeAreaId)).forEach((hk) => {
          const isEq = game.equippedHook === hk.id;
          const price = getHookPrice(hk, activeAreaId);
          const displayName = getHookDisplayName(hk, activeAreaId);
          const card = document.createElement('div');
          card.className = 'rod-card' + (isEq ? ' equipped' : (hk.fjordOnly ? ' ich-card' : ''));
          const btnClass = isEq ? 'rod-buy-btn equipped' : (hk.owned ? 'rod-buy-btn owned' : 'rod-buy-btn');
          const btnLabel = isEq ? 'EQUIPPED' : (hk.owned ? 'EQUIP' : `BUY $${price}`);
          const disabled = !hk.owned && game.cash < price;
          card.innerHTML = `
            <div>
              <div class="rod-info-name" style="${hk.fjordOnly ? 'color:#63f5ff;' : ''}">HOOK ${displayName}</div>
              <div class="rod-info-stats">${hk.desc}</div>
            </div>
            <button class="${btnClass}" data-hook-id="${hk.id}" ${disabled ? 'disabled' : ''}>${btnLabel}</button>
          `;
          hkGrid.appendChild(card);
        });

        const lnGrid = makeShopSection(`${areaName} LINES (INDEPENDENT SPOOLS • [L] TO SWITCH)${spoolBonus > 0 ? ` • +${Math.round(spoolBonus * 100)}% SPOOL` : ''}`);
        LINE_TYPES.filter((ln) => isLineAvailableInArea(ln, activeAreaId)).forEach((ln) => {
          const isEq = game.equippedLine === ln.id;
          const canEquip = ln.stockM >= 12;
          const price = getLinePrice(ln, activeAreaId);
          const buyMeters = Math.round(ln.spoolM * (1 + spoolBonus));
          const card = document.createElement('div');
          card.className = 'rod-card' + (isEq ? ' equipped' : (ln.specialTag || ln.fjordOnly || ln.reqRelics ? ' ich-card' : ''));
          const eqHtml = canEquip
            ? `<button class="${isEq ? 'rod-buy-btn equipped' : 'rod-buy-btn owned'}" data-line-equip="${ln.id}">${isEq ? 'EQUIPPED' : 'EQUIP'}</button>`
            : '';
          const buyDisabled = game.cash < price;
          const nameStyle = ln.specialTag ? 'color:#63f5ff;' : (ln.reqRelics ? 'color:#ffe059;' : (ln.fjordOnly ? 'color:#9be8ff;' : ''));
          card.innerHTML = `
            <div>
              <div class="rod-info-name" style="${nameStyle}">${ln.name} (${Math.floor(ln.stockM)}m)</div>
              <div class="rod-info-stats">${ln.desc}</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;align-items:stretch;">
              ${eqHtml}
              <button class="rod-buy-btn" data-line-buy="${ln.id}" ${buyDisabled ? 'disabled' : ''}>+${buyMeters}m ($${price})</button>
            </div>
          `;
          lnGrid.appendChild(card);
        });
      } else if (activeShopTab === 'BAITS') {
        const bGrid = makeShopSection(`${areaName} BAIT PACKS (INDEPENDENT • FREE TIER ∞)`);
        BAIT_TYPES.forEach((b) => {
          const paidName = getBaitPaidName(b, activeAreaId);
          const freeName = getBaitFreeName(b, activeAreaId);
          const price = getBaitPackPrice(b, activeAreaId);
          const qty = getBaitPackQty(b);
          const tier = b.tier || 0;
          const tagTxt = tier >= 2 ? ' [T3]' : (tier === 1 ? ' [T2]' : '');
          const tagStyle = tier >= 2 ? 'color:#ffe059;' : (tier === 1 ? 'color:#d98aff;' : '');
          const effectDesc = tier >= 2
            ? 'T3: +10–15% wt &amp; Monster/Abyssal rolls (cap-locked)! '
            : (tier === 1 ? 'T2: +5–8% wt &amp; Monster/Abyssal rolls! ' : 'Attracts picky big fish &amp; rares. ');
          const card = document.createElement('div');
          card.className = 'rod-card' + (b.stock > 0 ? ' equipped' : '');
          const disabled = game.cash < price;
          card.innerHTML = `
            <div>
              <div class="rod-info-name" style="${tagStyle}">${paidName}${tagTxt} (x${b.stock})</div>
              <div class="rod-info-stats">${effectDesc}Free: ${freeName}</div>
            </div>
            <button class="rod-buy-btn" data-bait-pack="${b.id}" ${disabled ? 'disabled' : ''}>+${qty} ($${price})</button>
          `;
          bGrid.appendChild(card);
        });

        if (isFjord && typeof SPECIAL_BAIT !== 'undefined') {
          const spGrid = makeShopSection('FJORD SPECIALTY BAIT');
          const spStock = game.specialBaitStock || 0;
          const spEq = Boolean(game.specialBaitEquipped && spStock > 0);
          const spCard = document.createElement('div');
          spCard.className = 'rod-card ich-card' + (spEq ? ' equipped' : '');
          const spEqBtn = spStock > 0
            ? `<button class="rod-buy-btn ${spEq ? 'equipped' : 'owned'}" data-special-equip="1">${spEq ? 'ACTIVE' : 'EQUIP'}</button>`
            : '';
          spCard.innerHTML = `
            <div>
              <div class="rod-info-name" style="color:#ffe059;">★ ${SPECIAL_BAIT.name} (x${spStock})</div>
              <div class="rod-info-stats">${SPECIAL_BAIT.desc}</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;align-items:stretch;">
              ${spEqBtn}
              <button class="rod-buy-btn" data-special-buy="1" ${game.cash < SPECIAL_BAIT.packPrice ? 'disabled' : ''}>+${SPECIAL_BAIT.packQty} ($${SPECIAL_BAIT.packPrice})</button>
            </div>
          `;
          spGrid.appendChild(spCard);
        }
      } else if (activeShopTab === 'ICHTYUM') {
        const tierGrid = makeShopSection(`BAIT TIER UPGRADES (${areaName} — PER AREA)`, 'ich-sec');
        BAIT_TYPES.forEach((b) => {
          const tier = b.tier || 0;
          const cost = getBaitNextUpgradeCost(b);
          const maxed = tier >= 2;
          const card = document.createElement('div');
          card.className = 'rod-card ich-card' + (maxed ? ' equipped' : '');
          const disabled = maxed || (game.ichtyum || 0) < cost;
          const n0 = getBaitTierName(b, 0, activeAreaId);
          const n1 = getBaitTierName(b, 1, activeAreaId);
          const n2 = getBaitTierName(b, 2, activeAreaId);
          const n3 = getBaitTierName(b, 3, activeAreaId);
          let titleTxt = '';
          let descTxt = '';
          if (tier === 0) {
            titleTxt = `${n0} &rarr; ${n1} (&infin;)`;
            descTxt = `Permanent free ${n1} (this area). Paid becomes ${n2}. Old paid stock removed!`;
          } else if (tier === 1) {
            titleTxt = `${n1} &rarr; ${n2} (&infin;)`;
            descTxt = `Permanent free ${n2} (this area). Paid becomes ${n3}. Old paid stock removed!`;
          } else {
            titleTxt = `${n2} (&infin;) / ${n3}`;
            descTxt = 'MAX TIER UNLOCKED FOR THIS AREA!';
          }
          card.innerHTML = `
            <div>
              <div class="rod-info-name" style="color:${maxed ? '#5eff82' : '#d98aff'};">${titleTxt}</div>
              <div class="rod-info-stats">${descTxt}</div>
            </div>
            <button class="rod-buy-btn ${maxed ? 'equipped' : 'ich-buy-btn'}" data-bait-upgrade="${b.id}" ${disabled ? 'disabled' : ''}>${maxed ? 'MAXED' : `${cost} ICH`}</button>
          `;
          tierGrid.appendChild(card);
        });

        const perkGrid = makeShopSection(`PERMANENT ZONE PERKS (${areaName} — PER AREA)`, 'ich-sec');
        const areaUp = getCurrentAreaUpgrades();
        if (typeof AREA_ICH_UPGRADES !== 'undefined' && Array.isArray(AREA_ICH_UPGRADES)) {
          AREA_ICH_UPGRADES.forEach((pk) => {
            const owned = Boolean(areaUp[pk.key]);
            const card = document.createElement('div');
            card.className = 'rod-card ich-card' + (owned ? ' equipped' : '');
            card.innerHTML = `
              <div>
                <div class="rod-info-name" style="color:${owned ? '#5eff82' : '#d98aff'};">${pk.name}</div>
                <div class="rod-info-stats">${pk.desc}</div>
              </div>
              <button class="rod-buy-btn ${owned ? 'equipped' : 'ich-buy-btn'}" data-area-perk="${pk.key}" ${(owned || (game.ichtyum || 0) < pk.cost) ? 'disabled' : ''}>${owned ? 'OWNED' : `${pk.cost} ICH`}</button>
            `;
            perkGrid.appendChild(card);
          });
        }

        const fryerOwned = Boolean(areaUp.smallFryer);
        const fryerOn = areaUp.smallFryerEnabled !== false;
        const fryerCard = document.createElement('div');
        fryerCard.className = 'rod-card ich-card' + (fryerOwned && fryerOn ? ' equipped' : '');
        const fryerBtnHtml = fryerOwned
          ? `<button class="rod-buy-btn ${fryerOn ? 'equipped' : 'owned'}" data-toggle-fryer="1">${fryerOn ? 'ACTIVE' : 'PAUSED'}</button>`
          : `<button class="rod-buy-btn ich-buy-btn" data-buy-fryer="1" ${(game.ichtyum || 0) < SMALL_FRYER_COST ? 'disabled' : ''}>${SMALL_FRYER_COST} ICH</button>`;
        fryerCard.innerHTML = `
          <div>
            <div class="rod-info-name" style="color:${fryerOwned ? '#5eff82' : '#ffe059'};">SMALL FRYER</div>
            <div class="rod-info-stats">Per-area! Instantly hauls weak regular fish (-20% wt, 50% $). Never fries Monsters, Abyssals, or Rares.</div>
          </div>
          ${fryerBtnHtml}
        `;
        perkGrid.appendChild(fryerCard);
      } else if (activeShopTab === 'GEAR') {
        const suitItems = GEAR.filter((g) => g.suitLevel);
        if (suitItems.length > 0) {
          const sGrid = makeShopSection('DIVING SUITS & DEEP ACCESS (GLOBAL)', 'ich-sec');
          suitItems.forEach((item) => {
            const reqMet = item.reqGearIdx === undefined || (GEAR[item.reqGearIdx] && GEAR[item.reqGearIdx].owned);
            const card = document.createElement('div');
            card.className = 'rod-card ich-card' + (item.owned ? ' equipped' : '');
            const btnTxt = item.owned ? 'OWNED' : (!reqMet ? 'NEED MK.I' : `BUY $${item.price.toLocaleString()}`);
            card.innerHTML = `<div><div class="rod-info-name" style="color:${item.owned ? '#5eff82' : '#d98aff'};">${item.name}</div><div class="rod-info-stats">${item.desc}</div></div>
              <button class="rod-buy-btn ${item.owned ? 'equipped' : 'ich-buy-btn'}" ${item.owned || !reqMet || game.cash < item.price ? 'disabled' : ''}>${btnTxt}</button>`;
            card.querySelector('button').onclick = () => {
              if (game.phase !== 'AIM' || item.owned || !reqMet || game.cash < item.price) return;
              game.cash -= item.price; item.owned = true;
              applyRodVisuals(); saveGame();
              if (typeof updateAreaUI === 'function') updateAreaUI();
              if (typeof updateChallengeBadge === 'function') updateChallengeBadge();
              AudioEngine.abyssalFanfare();
              showCallout(`${item.name} ACQUIRED!`, 'CHECK WORLD MAP [V] & TACKLE SHOP!', 1900);
              renderShop();
            };
            sGrid.appendChild(card);
          });
        }
        const toolItems = GEAR.filter((g) => g.toolTag);
        if (toolItems.length > 0) {
          const tGrid = makeShopSection('EXPLORATION TOOLS & BACKTRACKING (GLOBAL)', 'ich-sec');
          toolItems.forEach((item) => {
            const areaOk = !item.reqArea || (typeof isAreaUnlocked === 'function' ? isAreaUnlocked(item.reqArea) : true);
            const reqMet = areaOk && (item.reqGearIdx === undefined || (GEAR[item.reqGearIdx] && GEAR[item.reqGearIdx].owned));
            const areaLbl = (item.reqArea && typeof AREA_DEFS !== 'undefined' && AREA_DEFS[item.reqArea]) ? AREA_DEFS[item.reqArea].short : 'LATER ZONE';
            const card = document.createElement('div');
            card.className = 'rod-card ich-card' + (item.owned ? ' equipped' : '');
            const btnTxt = item.owned ? 'OWNED' : (!areaOk ? `UNLOCK ${areaLbl}` : (!reqMet ? 'NEED MK.I' : `BUY $${item.price.toLocaleString()}`));
            card.innerHTML = `<div><div class="rod-info-name" style="color:${item.owned ? '#5eff82' : '#ffe059'};">${item.name}</div><div class="rod-info-stats">${item.desc}</div></div>
              <button class="rod-buy-btn ${item.owned ? 'equipped' : 'ich-buy-btn'}" ${item.owned || !reqMet || game.cash < item.price ? 'disabled' : ''}>${btnTxt}</button>`;
            card.querySelector('button').onclick = () => {
              if (game.phase !== 'AIM' || item.owned || !reqMet || game.cash < item.price) return;
              game.cash -= item.price; item.owned = true;
              applyRodVisuals(); saveGame();
              if (typeof updateAreaUI === 'function') updateAreaUI();
              if (typeof updateChallengeBadge === 'function') updateChallengeBadge();
              const readyNow = typeof getReadyReturnSecretsCount === 'function' ? getReadyReturnSecretsCount() : 0;
              AudioEngine.abyssalFanfare();
              showCallout(`${item.name} ACQUIRED!`, readyNow > 0 ? `${readyNow} RETURN SECRET${readyNow > 1 ? 'S' : ''} AWAKENED — CHECK MAP [V]!` : 'CHECK WORLD MAP [V]!', 2100);
              renderShop();
            };
            tGrid.appendChild(card);
          });
        }
        const gGrid = makeShopSection('GLOBAL GEAR (TRAVEL WITH YOU)');
        GEAR.filter((g) => !g.suitLevel && !g.toolTag).forEach((item) => {
          const card = document.createElement('div');
          card.className = 'rod-card' + (item.owned ? ' equipped' : '');
          card.innerHTML = `<div><div class="rod-info-name">${item.name}</div><div class="rod-info-stats">${item.desc}</div></div>
            <button class="rod-buy-btn" ${item.owned || game.cash < item.price ? 'disabled' : ''}>${item.owned ? 'OWNED' : 'BUY $' + item.price}</button>`;
          card.querySelector('button').onclick = () => {
            if (game.phase !== 'AIM') return;
            game.cash -= item.price; item.owned = true; applyRodVisuals(); saveGame(); AudioEngine.catchFanfare(); renderShop();
          };
          gGrid.appendChild(card);
        });
      } else if (activeShopTab === 'SKINS' && typeof SKIN_CATALOG !== 'undefined' && Array.isArray(SKIN_CATALOG)) {
        [['bobber', 'BOBBER SKINS'], ['hook', 'HOOK SKINS'], ['lure', 'LURE SKINS']].forEach(([slot, label]) => {
          const sGrid = makeShopSection(`${label} (UNLOCK VIA BOARD [C])`);
          SKIN_CATALOG.filter((s) => s.slot === slot).forEach((sk) => {
            const owned = game.ownedSkins.includes(sk.id);
            const eq = game.equippedSkins[slot] === sk.id;
            const card = document.createElement('div');
            card.className = 'rod-card' + (eq ? ' equipped' : '');
            const swHex = '#' + (sk.primary !== undefined ? sk.primary : sk.pop).toString(16).padStart(6, '0');
            const btnClass = eq ? 'rod-buy-btn equipped' : (owned ? 'rod-buy-btn owned' : 'rod-buy-btn');
            const btnLabel = eq ? 'EQUIPPED' : (owned ? 'EQUIP' : 'LOCKED');
            card.innerHTML = `
              <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <span class="skin-swatch" style="background:${swHex};"></span>
                <div style="min-width:0;">
                  <div class="rod-info-name">${sk.name}</div>
                  <div class="rod-info-stats">${owned ? sk.desc : `Unlock: ${sk.unlockHint}`}</div>
                </div>
              </div>
              <button class="${btnClass}" data-skin-id="${sk.id}" data-skin-slot="${slot}" ${owned ? '' : 'disabled'}>${btnLabel}</button>
            `;
            sGrid.appendChild(card);
          });
        });
      }

      // Bind handlers for active tab buttons
      elShopList.querySelectorAll('button[data-rod-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (game.phase !== 'AIM') return;
          const id = Number(btn.dataset.rodId);
          const rod = ROD_TYPES[id];
          if (rod.owned) {
            game.equippedRod = id;
            applyRodVisuals();
            saveGame();
            AudioEngine.reelClick();
            renderShop();
          } else if (game.cash >= rod.price && (!rod.reqRelics || ((typeof getForgedRelicsCount === 'function' ? getForgedRelicsCount() : 0) >= rod.reqRelics))) {
            game.cash -= rod.price;
            rod.owned = true;
            game.equippedRod = id;
            applyRodVisuals();
            saveGame();
            AudioEngine.catchFanfare();
            renderShop();
          }
        });
      });

      elShopList.querySelectorAll('button[data-hook-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (game.phase !== 'AIM') return;
          const hk = HOOK_TYPES[Number(btn.dataset.hookId)];
          if (!hk || !isHookAvailableInArea(hk, activeAreaId)) return;
          const price = getHookPrice(hk, activeAreaId);
          if (hk.owned) {
            game.equippedHook = hk.id;
            syncRuntimeToAreaState(activeAreaId);
            applyRodVisuals();
            saveGame();
            AudioEngine.reelClick();
            renderShop();
          } else if (game.cash >= price) {
            game.cash -= price;
            hk.owned = true;
            game.equippedHook = hk.id;
            syncRuntimeToAreaState(activeAreaId);
            applyRodVisuals();
            saveGame();
            AudioEngine.catchFanfare();
            renderShop();
          }
        });
      });

      elShopList.querySelectorAll('button[data-line-equip]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (game.phase !== 'AIM') return;
          const ln = LINE_TYPES[Number(btn.dataset.lineEquip)];
          if (ln && isLineAvailableInArea(ln, activeAreaId) && ln.stockM >= 12) {
            game.equippedLine = ln.id;
            syncRuntimeToAreaState(activeAreaId);
            applyRodVisuals();
            saveGame();
            AudioEngine.reelClick();
            renderShop();
          }
        });
      });

      elShopList.querySelectorAll('button[data-line-buy]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (game.phase !== 'AIM') return;
          const ln = LINE_TYPES[Number(btn.dataset.lineBuy)];
          if (!ln || !isLineAvailableInArea(ln, activeAreaId)) return;
          const price = getLinePrice(ln, activeAreaId);
          const spoolBonus = (typeof getRelicBonus === 'function') ? getRelicBonus('spoolBonus') : 0;
          if (game.cash >= price) {
            game.cash -= price;
            ln.stockM += Math.round(ln.spoolM * (1 + spoolBonus));
            game.equippedLine = ln.id;
            syncRuntimeToAreaState(activeAreaId);
            applyRodVisuals();
            saveGame();
            AudioEngine.catchFanfare();
            renderShop();
          }
        });
      });

      elShopList.querySelectorAll('button[data-bait-pack]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (game.phase !== 'AIM') return;
          const b = BAIT_TYPES[Number(btn.dataset.baitPack)];
          const price = getBaitPackPrice(b, activeAreaId);
          const qty = getBaitPackQty(b);
          if (game.cash >= price) {
            game.cash -= price;
            b.stock += qty;
            syncRuntimeToAreaState(activeAreaId);
            applyRodVisuals();
            saveGame();
            AudioEngine.reelClick();
            renderShop();
          }
        });
      });

      const spBuyBtn = elShopList.querySelector('button[data-special-buy]');
      if (spBuyBtn && typeof SPECIAL_BAIT !== 'undefined') {
        spBuyBtn.addEventListener('click', () => {
          if (game.phase !== 'AIM') return;
          if (game.cash >= SPECIAL_BAIT.packPrice) {
            const hadNone = (game.specialBaitStock || 0) <= 0;
            game.cash -= SPECIAL_BAIT.packPrice;
            game.specialBaitStock = (game.specialBaitStock || 0) + SPECIAL_BAIT.packQty;
            if (hadNone) game.specialBaitEquipped = true;
            syncRuntimeToAreaState(activeAreaId);
            applyRodVisuals();
            if (typeof updateSpecialBaitUI === 'function') updateSpecialBaitUI();
            saveGame();
            AudioEngine.catchFanfare();
            renderShop();
          }
        });
      }

      const spEqBtn = elShopList.querySelector('button[data-special-equip]');
      if (spEqBtn && typeof toggleSpecialBait === 'function') {
        spEqBtn.addEventListener('click', () => {
          if (game.phase !== 'AIM') return;
          toggleSpecialBait();
          syncRuntimeToAreaState(activeAreaId);
          renderShop();
        });
      }

      elShopList.querySelectorAll('button[data-bait-upgrade]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const b = BAIT_TYPES[Number(btn.dataset.baitUpgrade)];
          const tier = (b && b.tier) || 0;
          const cost = getBaitNextUpgradeCost(b);
          if (!b || tier >= 2 || cost <= 0 || (game.ichtyum || 0) < cost) return;
          game.ichtyum -= cost;
          b.tier = tier + 1;
          b.stock = 0; // Fresh tier pack must be purchased separately
          syncRuntimeToAreaState(activeAreaId);
          applyRodVisuals();
          updateIchtyumUI();
          saveGame();
          if (typeof updateChallengeBadge === 'function') updateChallengeBadge();
          AudioEngine.ichtyumChime();
          const newFree = getBaitFreeName(b, activeAreaId);
          const newPaid = getBaitPaidName(b, activeAreaId);
          showCallout(`TIER ${b.tier + 1} UNLOCKED!`, `${newFree} IS INFINITE • BUY ${newPaid} IN SHOP`, 2000, { abyssal: true });
          renderShop();
        });
      });

      elShopList.querySelectorAll('button[data-area-perk]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (typeof AREA_ICH_UPGRADES === 'undefined') return;
          const pk = AREA_ICH_UPGRADES.find((p) => p.key === btn.dataset.areaPerk);
          const areaUp = getCurrentAreaUpgrades();
          if (!pk || areaUp[pk.key] || (game.ichtyum || 0) < pk.cost) return;
          game.ichtyum -= pk.cost;
          areaUp[pk.key] = true;
          updateIchtyumUI();
          saveGame();
          if (typeof updateChallengeBadge === 'function') updateChallengeBadge();
          AudioEngine.ichtyumChime();
          showCallout(`${pk.name}!`, `UNLOCKED FOR ${areaName}`, 1800, { abyssal: true });
          renderShop();
        });
      });

      const buyFryerBtn = elShopList.querySelector('button[data-buy-fryer]');
      if (buyFryerBtn) {
        buyFryerBtn.addEventListener('click', () => {
          const areaUp = getCurrentAreaUpgrades();
          if (areaUp.smallFryer || (game.ichtyum || 0) < SMALL_FRYER_COST) return;
          game.ichtyum -= SMALL_FRYER_COST;
          areaUp.smallFryer = true;
          areaUp.smallFryerEnabled = true;
          updateIchtyumUI();
          saveGame();
          if (typeof updateChallengeBadge === 'function') updateChallengeBadge();
          AudioEngine.ichtyumChime();
          showCallout('SMALL FRYER ONLINE!', 'WEAK FISH INSTA-DRAGGED (-20% WT, 50% $)', 2000, { abyssal: true });
          renderShop();
        });
      }

      const toggleFryerBtn = elShopList.querySelector('button[data-toggle-fryer]');
      if (toggleFryerBtn) {
        toggleFryerBtn.addEventListener('click', () => {
          const areaUp = getCurrentAreaUpgrades();
          if (!areaUp.smallFryer) return;
          areaUp.smallFryerEnabled = areaUp.smallFryerEnabled === false;
          saveGame();
          AudioEngine.reelClick();
          renderShop();
        });
      }

      elShopList.querySelectorAll('button[data-skin-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.skinId;
          const slot = btn.dataset.skinSlot;
          if (!game.ownedSkins.includes(id)) return;
          game.equippedSkins[slot] = id;
          if (typeof applyEquippedSkins === 'function') applyEquippedSkins();
          saveGame();
          AudioEngine.reelClick();
          renderShop();
        });
      });
    }

    function toggleShop(forceState = null) {
      if (game.titleOpen || game.eventSummaryOpen) return;
      if (game.mode !== 'FREE') {
        showCallout('SHOP LOCKED', 'ORGANIZER GEAR IN EVENTS', 1100);
        return;
      }
      const next = forceState !== null ? forceState : !game.shopOpen;
      if (next && game.phase !== 'AIM') {
        if (game.phase === 'WAITING' || game.phase === 'BITE') {
          showCallout('LINE IN WATER', 'REEL IN [X] TO OPEN SHOP', 1100);
          AudioEngine.reelClick();
        }
        return;
      }
      if (next) {
        if (game.encycOpen) {
          game.encycOpen = false;
          const em = document.getElementById('encyc-modal');
          if (em) em.classList.remove('show');
        }
        if (game.boardOpen && typeof toggleChallengeBoard === 'function') {
          toggleChallengeBoard(false);
        }
        if (game.modeSelectOpen && typeof closeModeSelect === 'function') {
          closeModeSelect();
        }
        if (game.travelOpen && typeof toggleTravelModal === 'function') {
          toggleTravelModal(false);
        }
      }
      game.shopOpen = next;
      elShopModal.classList.toggle('show', game.shopOpen);
      if (game.shopOpen) renderShop();
      AudioEngine.reelClick();
    }

    const shopTabsElInit = document.getElementById('shop-tabs');
    if (shopTabsElInit) {
      shopTabsElInit.querySelectorAll('button[data-shop-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeShopTab = btn.dataset.shopTab || 'RODS';
          elShopList.scrollTop = 0;
          renderShop();
          AudioEngine.reelClick();
        });
      });
    }
