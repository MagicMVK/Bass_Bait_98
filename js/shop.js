    function renderShop() {
      elShopCash.textContent = `$${game.cash}`;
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

      // 3. Premium Bait Packs
      const baitHdr = document.createElement('div');
      baitHdr.className = 'shop-sec-title';
      baitHdr.textContent = 'PREMIUM BAIT PACKS (FREE FALLBACKS ALWAYS AVAILABLE)';
      elShopList.appendChild(baitHdr);

      BAIT_TYPES.forEach((b) => {
        const card = document.createElement('div');
        card.className = 'rod-card' + (b.stock > 0 ? ' equipped' : '');
        const disabled = game.cash < b.packPrice;
        card.innerHTML = `
          <div>
            <div class="rod-info-name">${b.premName} (OWNED: ${b.stock})</div>
            <div class="rod-info-stats">Attracts picky big fish &amp; rares | Free fallback: ${b.freeName}</div>
          </div>
          <button class="rod-buy-btn" data-bait-pack="${b.id}" ${disabled ? 'disabled' : ''}>+${b.packQty} ($${b.packPrice})</button>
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

      // 5. Lake Rumours
      const rumHdr = document.createElement('div');
      rumHdr.className = 'shop-sec-title';
      rumHdr.textContent = 'LAKE RUMOURS';
      elShopList.appendChild(rumHdr);

      const tips = document.createElement('div');
      tips.className = 'rod-info-stats';
      tips.innerHTML = 'Golden Bass hits PRO POPPER (M/L hook) in the lilies. Ghost Koi takes NIGHTCRAWLERS (M/L hook) by the bridge. Old Moss sleeps in the Abyss for a TROPHY JIG (L hook).';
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
          if (game.cash >= b.packPrice) {
            game.cash -= b.packPrice;
            b.stock += b.packQty;
            applyRodVisuals();
            saveGame();
            AudioEngine.reelClick();
            renderShop();
          }
        });
      });
    }

    function toggleShop(forceState = null) {
      if (game.phase === 'FIGHT' || game.phase === 'CASTING') return;
      const next = forceState !== null ? forceState : !game.shopOpen;
      if (next && game.encycOpen) {
        game.encycOpen = false;
        const em = document.getElementById('encyc-modal');
        if (em) em.classList.remove('show');
      }
      game.shopOpen = next;
      elShopModal.classList.toggle('show', game.shopOpen);
      if (game.shopOpen) renderShop();
      AudioEngine.reelClick();
    }
