    function renderShop() {
      elShopCash.textContent = `$${game.cash}`;
      const elShopIch = document.getElementById('shop-ichtyum');
      if (elShopIch) elShopIch.textContent = `${game.ichtyum || 0} ICH`;
      elShopList.innerHTML = '';

      // 1. Rods
      const rodHdr = document.createElement('div');
      rodHdr.className = 'shop-sec-title';
      rodHdr.textContent = 'RODS';
      elShopList.appendChild(rodHdr);

      ROD_TYPES.forEach((rod) => {
        const isEquipped = game.equippedRod === rod.id;
        const card = document.createElement('div');
        card.className = 'rod-card' + (isEquipped ? ' equipped' : '');
        const btnClass = isEquipped ? 'rod-buy-btn equipped' : (rod.owned ? 'rod-buy-btn owned' : 'rod-buy-btn');
        const btnLabel = isEquipped ? 'EQUIPPED' : (rod.owned ? 'EQUIP' : `BUY $${rod.price}`);
        const disabled = !rod.owned && game.cash < rod.price;
        card.innerHTML = `
          <div>
            <div class="rod-info-name">${rod.name}</div>
            <div class="rod-info-stats">${rod.desc}</div>
          </div>
          <button class="${btnClass}" data-rod-id="${rod.id}" ${disabled ? 'disabled' : ''}>${btnLabel}</button>
        `;
        elShopList.appendChild(card);
      });

      // 2. Hook Sizes (S / M / L)
      const hookHdr = document.createElement('div');
      hookHdr.className = 'shop-sec-title';
      hookHdr.textContent = 'HOOK SIZES (PRESS [H] TO SWITCH)';
      elShopList.appendChild(hookHdr);

      HOOK_TYPES.forEach((hk) => {
        const isEq = game.equippedHook === hk.id;
        const card = document.createElement('div');
        card.className = 'rod-card' + (isEq ? ' equipped' : '');
        const btnClass = isEq ? 'rod-buy-btn equipped' : (hk.owned ? 'rod-buy-btn owned' : 'rod-buy-btn');
        const btnLabel = isEq ? 'EQUIPPED' : (hk.owned ? 'EQUIP' : `BUY $${hk.price}`);
        const disabled = !hk.owned && game.cash < hk.price;
        card.innerHTML = `
          <div>
            <div class="rod-info-name">HOOK ${hk.name}</div>
            <div class="rod-info-stats">${hk.desc}</div>
          </div>
          <button class="${btnClass}" data-hook-id="${hk.id}" ${disabled ? 'disabled' : ''}>${btnLabel}</button>
        `;
        elShopList.appendChild(card);
      });

      // 2b. Fishing Line (Consumable Spools)
      const lineHdr = document.createElement('div');
      lineHdr.className = 'shop-sec-title';
      lineHdr.textContent = 'FISHING LINE (CONSUMABLE SPOOLS — [L] TO SWITCH)';
      elShopList.appendChild(lineHdr);

      LINE_TYPES.forEach((ln) => {
        const isEq = game.equippedLine === ln.id;
        const canEquip = ln.stockM >= 12;
        const card = document.createElement('div');
        card.className = 'rod-card' + (isEq ? ' equipped' : (ln.specialTag ? ' ich-card' : ''));
        const eqHtml = canEquip
          ? `<button class="${isEq ? 'rod-buy-btn equipped' : 'rod-buy-btn owned'}" data-line-equip="${ln.id}" style="min-width:74px;padding:6px 6px;">${isEq ? 'EQUIPPED' : 'EQUIP'}</button>`
          : '';
        const buyDisabled = game.cash < ln.price;
        const nameStyle = ln.specialTag ? 'color:#63f5ff;' : '';
        card.innerHTML = `
          <div>
            <div class="rod-info-name" style="${nameStyle}">${ln.name} (LEFT: ${Math.floor(ln.stockM)}m)</div>
            <div class="rod-info-stats">${ln.desc}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;align-items:stretch;">
            ${eqHtml}
            <button class="rod-buy-btn" data-line-buy="${ln.id}" ${buyDisabled ? 'disabled' : ''} style="min-width:74px;padding:6px 6px;">+${ln.spoolM}m ($${ln.price})</button>
          </div>
        `;
        elShopList.appendChild(card);
      });

      // 3. Premium / Tier-2 / Tier-3 Bait Packs
      const baitHdr = document.createElement('div');
      baitHdr.className = 'shop-sec-title';
      baitHdr.textContent = 'BAIT PACKS (FREE TIER ALWAYS INFINITE)';
      elShopList.appendChild(baitHdr);

      BAIT_TYPES.forEach((b) => {
        const paidName = getBaitPaidName(b);
        const freeName = getBaitFreeName(b);
        const price = getBaitPackPrice(b);
        const qty = getBaitPackQty(b);
        const tier = b.tier || 0;
        const tagTxt = tier >= 2 ? ' [T3]' : (tier === 1 ? ' [T2]' : '');
        const tagStyle = tier >= 2 ? 'color:#ffe059;' : (tier === 1 ? 'color:#d98aff;' : '');
        const effectDesc = tier >= 2
          ? 'Tier-3: +10–15% wt boost &amp; Monster/Abyssal rolls (cap-locked)! '
          : (tier === 1 ? 'Tier-2: +5–8% wt boost &amp; Monster/Abyssal rolls! ' : 'Attracts picky big fish &amp; rares. ');
        const card = document.createElement('div');
        card.className = 'rod-card' + (b.stock > 0 ? ' equipped' : '');
        const disabled = game.cash < price;
        card.innerHTML = `
          <div>
            <div class="rod-info-name" style="${tagStyle}">${paidName}${tagTxt} (OWNED: ${b.stock})</div>
            <div class="rod-info-stats">${effectDesc}Free: ${freeName}</div>
          </div>
          <button class="rod-buy-btn" data-bait-pack="${b.id}" ${disabled ? 'disabled' : ''}>+${qty} ($${price})</button>
        `;
        elShopList.appendChild(card);
      });

      // 3a. Frost Fjord Specialty Bait (Buttered Krill)
      if (typeof SPECIAL_BAIT !== 'undefined') {
        const spStock = game.specialBaitStock || 0;
        const spEq = Boolean(game.specialBaitEquipped && spStock > 0);
        const spHdr = document.createElement('div');
        spHdr.className = 'shop-sec-title';
        spHdr.style.color = '#ffe059';
        spHdr.textContent = 'FJORD SPECIALTY BAIT';
        elShopList.appendChild(spHdr);

        const spCard = document.createElement('div');
        spCard.className = 'rod-card ich-card' + (spEq ? ' equipped' : '');
        const spEqBtn = spStock > 0
          ? `<button class="rod-buy-btn ${spEq ? 'equipped' : 'owned'}" data-special-equip="1" style="min-width:74px;padding:6px 6px;">${spEq ? 'ACTIVE' : 'EQUIP'}</button>`
          : '';
        spCard.innerHTML = `
          <div>
            <div class="rod-info-name" style="color:#ffe059;">★ ${SPECIAL_BAIT.name} (OWNED: ${spStock})</div>
            <div class="rod-info-stats">${SPECIAL_BAIT.desc}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;align-items:stretch;">
            ${spEqBtn}
            <button class="rod-buy-btn" data-special-buy="1" ${game.cash < SPECIAL_BAIT.packPrice ? 'disabled' : ''} style="min-width:74px;padding:6px 6px;">+${SPECIAL_BAIT.packQty} ($${SPECIAL_BAIT.packPrice})</button>
          </div>
        `;
        elShopList.appendChild(spCard);
      }

      // 3b. Ichtyum Area Upgrades (Per Area: T2/T3 Baits + Small Fryer)
      const areaName = (typeof AREA_DEFS !== 'undefined' && AREA_DEFS[game.currentArea]) ? AREA_DEFS[game.currentArea].name : 'HOME LAKE';
      const ichHdr = document.createElement('div');
      ichHdr.className = 'shop-sec-title ich-sec';
      ichHdr.textContent = `ICHTYUM AREA UPGRADES (${areaName} — PER AREA)`;
      elShopList.appendChild(ichHdr);

      BAIT_TYPES.forEach((b) => {
        const tier = b.tier || 0;
        const cost = getBaitNextUpgradeCost(b);
        const maxed = tier >= 2;
        const card = document.createElement('div');
        card.className = 'rod-card ich-card' + (maxed ? ' equipped' : '');
        const disabled = maxed || (game.ichtyum || 0) < cost;
        let titleTxt = '';
        let descTxt = '';
        if (tier === 0) {
          titleTxt = `${b.freeName} &rarr; ${b.premName} (&infin;)`;
          descTxt = `Permanent free ${b.premName} (this area). Paid becomes ${b.tier2Name} (+5–8% wt). Old paid stock removed!`;
        } else if (tier === 1) {
          titleTxt = `${b.premName} &rarr; ${b.tier2Name} (&infin;)`;
          descTxt = `Permanent free ${b.tier2Name} (this area). Paid becomes ${b.tier3Name} (+10–15% wt, cap-locked). Old paid stock removed!`;
        } else {
          titleTxt = `${b.tier2Name} (&infin;) / ${b.tier3Name}`;
          descTxt = 'MAX TIER UNLOCKED FOR THIS AREA!';
        }
        card.innerHTML = `
          <div>
            <div class="rod-info-name" style="color:${maxed ? '#5eff82' : '#d98aff'};">${titleTxt}</div>
            <div class="rod-info-stats">${descTxt}</div>
          </div>
          <button class="rod-buy-btn ${maxed ? 'equipped' : 'ich-buy-btn'}" data-bait-upgrade="${b.id}" ${disabled ? 'disabled' : ''}>${maxed ? 'MAXED' : `${cost} ICH`}</button>
        `;
        elShopList.appendChild(card);
      });

      const areaUp = getCurrentAreaUpgrades();
      const fryerOwned = Boolean(areaUp.smallFryer);
      const fryerOn = areaUp.smallFryerEnabled !== false;
      const fryerCard = document.createElement('div');
      fryerCard.className = 'rod-card ich-card' + (fryerOwned && fryerOn ? ' equipped' : '');
      const fryerBtnHtml = fryerOwned
        ? `<button class="rod-buy-btn ${fryerOn ? 'equipped' : 'owned'}" data-toggle-fryer="1">${fryerOn ? 'ACTIVE' : 'PAUSED'}</button>`
        : `<button class="rod-buy-btn ich-buy-btn" data-buy-fryer="1" ${(game.ichtyum || 0) < SMALL_FRYER_COST ? 'disabled' : ''}>${SMALL_FRYER_COST} ICH</button>`;
      fryerCard.innerHTML = `
        <div>
          <div class="rod-info-name" style="color:${fryerOwned ? '#5eff82' : '#ffe059'};">SMALL FRYER (PER AREA)</div>
          <div class="rod-info-stats">Per-area! Instantly hauls weak regular fish (-20% weight, 50% cash). Never fries Monsters, Abyssals, or Rares.</div>
        </div>
        ${fryerBtnHtml}
      `;
      elShopList.appendChild(fryerCard);

      // 4. Gear
      const gearHdr = document.createElement('div');
      gearHdr.className = 'shop-sec-title';
      gearHdr.textContent = 'GEAR';
      elShopList.appendChild(gearHdr);

      GEAR.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'rod-card' + (item.owned ? ' equipped' : '');
        card.innerHTML = `<div><div class="rod-info-name">${item.name}</div><div class="rod-info-stats">${item.desc}</div></div>
          <button class="rod-buy-btn" ${item.owned || game.cash < item.price ? 'disabled' : ''}>${item.owned ? 'OWNED' : 'BUY $' + item.price}</button>`;
        card.querySelector('button').onclick = () => {
          game.cash -= item.price; item.owned = true; applyRodVisuals(); saveGame(); AudioEngine.catchFanfare(); renderShop();
        };
        elShopList.appendChild(card);
      });

      // 4b. Cosmetic Skins (Bobber / Hook / Lure)
      if (typeof SKIN_CATALOG !== 'undefined' && Array.isArray(SKIN_CATALOG)) {
        const skinHdr = document.createElement('div');
        skinHdr.className = 'shop-sec-title';
        skinHdr.textContent = 'COSMETIC SKINS (UNLOCK VIA BOARD [C])';
        elShopList.appendChild(skinHdr);

        ['bobber', 'hook', 'lure'].forEach((slot) => {
          const slotSkins = SKIN_CATALOG.filter((s) => s.slot === slot);
          slotSkins.forEach((sk) => {
            const owned = game.ownedSkins.includes(sk.id);
            const eq = game.equippedSkins[slot] === sk.id;
            const card = document.createElement('div');
            card.className = 'rod-card' + (eq ? ' equipped' : '');
            const swHex = '#' + (sk.primary !== undefined ? sk.primary : sk.pop).toString(16).padStart(6, '0');
            const btnClass = eq ? 'rod-buy-btn equipped' : (owned ? 'rod-buy-btn owned' : 'rod-buy-btn');
            const btnLabel = eq ? 'EQUIPPED' : (owned ? 'EQUIP' : 'LOCKED');
            card.innerHTML = `
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="skin-swatch" style="background:${swHex};"></span>
                <div>
                  <div class="rod-info-name">${slot.toUpperCase()}: ${sk.name}</div>
                  <div class="rod-info-stats">${owned ? sk.desc : `Unlock: ${sk.unlockHint}`}</div>
                </div>
              </div>
              <button class="${btnClass}" data-skin-id="${sk.id}" data-skin-slot="${slot}" ${owned ? '' : 'disabled'}>${btnLabel}</button>
            `;
            elShopList.appendChild(card);
          });
        });
      }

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
          } else if (game.cash >= rod.price) {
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
          if (hk.owned) {
            game.equippedHook = hk.id;
            applyRodVisuals();
            saveGame();
            AudioEngine.reelClick();
            renderShop();
          } else if (game.cash >= hk.price) {
            game.cash -= hk.price;
            hk.owned = true;
            game.equippedHook = hk.id;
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
          if (ln && ln.stockM >= 12) {
            game.equippedLine = ln.id;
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
          if (ln && game.cash >= ln.price) {
            game.cash -= ln.price;
            ln.stockM += ln.spoolM;
            game.equippedLine = ln.id;
            applyRodVisuals();
            saveGame();
            AudioEngine.catchFanfare();
            renderShop();
          }
        });
      });

      elShopList.querySelectorAll('button[data-bait-pack]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const b = BAIT_TYPES[Number(btn.dataset.baitPack)];
          const price = getBaitPackPrice(b);
          const qty = getBaitPackQty(b);
          if (game.cash >= price) {
            game.cash -= price;
            b.stock += qty;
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
          b.stock = 0; // Do NOT convert previous paid lure stock — player buys fresh tier packs!
          getCurrentAreaUpgrades().baitTiers[b.id] = b.tier;
          applyRodVisuals();
          updateIchtyumUI();
          saveGame();
          if (typeof updateChallengeBadge === 'function') updateChallengeBadge();
          AudioEngine.ichtyumChime();
          const newFree = getBaitFreeName(b);
          const newPaid = getBaitPaidName(b);
          showCallout(`TIER ${b.tier + 1} UNLOCKED!`, `${newFree} IS INFINITE • BUY ${newPaid} IN SHOP`, 2000, { abyssal: true });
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
