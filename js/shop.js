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
        card.className = 'rod-card' + (isEq ? ' equipped' : '');
        const eqHtml = canEquip
          ? `<button class="${isEq ? 'rod-buy-btn equipped' : 'rod-buy-btn owned'}" data-line-equip="${ln.id}" style="min-width:74px;padding:6px 6px;">${isEq ? 'EQUIPPED' : 'EQUIP'}</button>`
          : '';
        const buyDisabled = game.cash < ln.price;
        card.innerHTML = `
          <div>
            <div class="rod-info-name">${ln.name} (LEFT: ${Math.floor(ln.stockM)}m)</div>
            <div class="rod-info-stats">${ln.desc}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;align-items:stretch;">
            ${eqHtml}
            <button class="rod-buy-btn" data-line-buy="${ln.id}" ${buyDisabled ? 'disabled' : ''} style="min-width:74px;padding:6px 6px;">+${ln.spoolM}m ($${ln.price})</button>
          </div>
        `;
        elShopList.appendChild(card);
      });

      // 3. Premium / Tier-2 Bait Packs
      const baitHdr = document.createElement('div');
      baitHdr.className = 'shop-sec-title';
      baitHdr.textContent = 'BAIT PACKS (FREE TIER ALWAYS INFINITE)';
      elShopList.appendChild(baitHdr);

      BAIT_TYPES.forEach((b) => {
        const paidName = getBaitPaidName(b);
        const freeName = getBaitFreeName(b);
        const price = getBaitPackPrice(b);
        const qty = getBaitPackQty(b);
        const isT2 = (b.tier || 0) >= 1;
        const card = document.createElement('div');
        card.className = 'rod-card' + (b.stock > 0 ? ' equipped' : '');
        const disabled = game.cash < price;
        card.innerHTML = `
          <div>
            <div class="rod-info-name" style="${isT2 ? 'color:#d98aff;' : ''}">${paidName}${isT2 ? ' [T2]' : ''} (OWNED: ${b.stock})</div>
            <div class="rod-info-stats">${isT2 ? 'Tier-2: +5–8% wt boost &amp; Monster/Abyssal upgrade chance! ' : 'Attracts picky big fish &amp; rares. '}Free: ${freeName}</div>
          </div>
          <button class="rod-buy-btn" data-bait-pack="${b.id}" ${disabled ? 'disabled' : ''}>+${qty} ($${price})</button>
        `;
        elShopList.appendChild(card);
      });

      // 3b. Ichtyum Permanent Bait Tier Upgrades
      const ichHdr = document.createElement('div');
      ichHdr.className = 'shop-sec-title ich-sec';
      ichHdr.textContent = 'ICHTYUM BAIT UPGRADES (PERMANENT — 5 ICH EACH)';
      elShopList.appendChild(ichHdr);

      BAIT_TYPES.forEach((b) => {
        const upgraded = (b.tier || 0) >= 1;
        const cost = b.upgradeCost || 5;
        const card = document.createElement('div');
        card.className = 'rod-card ich-card' + (upgraded ? ' equipped' : '');
        const disabled = upgraded || (game.ichtyum || 0) < cost;
        card.innerHTML = `
          <div>
            <div class="rod-info-name" style="color:${upgraded ? '#5eff82' : '#d98aff'};">${b.freeName} &rarr; ${b.premName} (&infin;)</div>
            <div class="rod-info-stats">${upgraded ? `UNLOCKED! Paid tier: ${b.tier2Name} (+5–8% wt boost, 1/4 Monster &amp; 1/3 Abyssal roll)` : `Permanent free ${b.premName}! Paid becomes ${b.tier2Name} (+2 starter pack)`}</div>
          </div>
          <button class="rod-buy-btn ${upgraded ? 'equipped' : 'ich-buy-btn'}" data-bait-upgrade="${b.id}" ${disabled ? 'disabled' : ''}>${upgraded ? 'MAXED' : `${cost} ICH`}</button>
        `;
        elShopList.appendChild(card);
      });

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

      // 5. Lake Rumours
      const rumHdr = document.createElement('div');
      rumHdr.className = 'shop-sec-title';
      rumHdr.textContent = 'LAKE RUMOURS';
      elShopList.appendChild(rumHdr);

      const tips = document.createElement('div');
      tips.className = 'rod-info-stats';
      tips.innerHTML = 'Golden Bass hits PRO POPPER (M/L hook) in the lilies. Ghost Koi takes NIGHTCRAWLERS (M/L hook) by the bridge. Old Moss sleeps in the Abyss for a TROPHY JIG (L hook). Monsters give 1 Ichtyum (first per species); Abyssal Monsters give 3!';
      elShopList.appendChild(tips);

      elShopList.querySelectorAll('button[data-rod-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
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

      elShopList.querySelectorAll('button[data-bait-upgrade]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const b = BAIT_TYPES[Number(btn.dataset.baitUpgrade)];
          const cost = b.upgradeCost || 5;
          if (!b || (b.tier || 0) >= 1 || (game.ichtyum || 0) < cost) return;
          game.ichtyum -= cost;
          b.tier = 1;
          b.stock += 2;
          applyRodVisuals();
          updateIchtyumUI();
          saveGame();
          if (typeof updateChallengeBadge === 'function') updateChallengeBadge();
          AudioEngine.ichtyumChime();
          showCallout('BAIT UPGRADED!', `${b.premName} IS NOW INFINITE! +2 ${b.tier2Name}`, 1800, { abyssal: true });
          renderShop();
        });
      });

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
      if (game.phase === 'FIGHT' || game.phase === 'CASTING' || game.titleOpen || game.eventSummaryOpen) return;
      if (game.mode !== 'FREE') {
        showCallout('SHOP LOCKED', 'ORGANIZER GEAR IN EVENTS', 1100);
        return;
      }
      const next = forceState !== null ? forceState : !game.shopOpen;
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
      }
      game.shopOpen = next;
      elShopModal.classList.toggle('show', game.shopOpen);
      if (game.shopOpen) renderShop();
      AudioEngine.reelClick();
    }
