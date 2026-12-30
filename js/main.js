    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.getElapsedTime();

      if (game.trophyOpen && typeof updateTrophyRoom === 'function') {
        updateTrophyRoom(dt, t);
        return;
      }

      updateWorld(dt, t);
      updateAim(dt, t);
      updatePhase(dt, t);
      updateDepthGauge(dt, t);
      updateLine(dt, t);
      updateResidentFish(dt, t);
      updateCameraAndRender(dt, t);
    }

    window.onload = () => {
      loadGame();
      if (typeof switchArea === 'function' && game.currentArea && game.currentArea !== 'home_lake') {
        switchArea(game.currentArea, { force: true, silent: true, save: false, skipReset: true, skipSavePrevArea: true });
      }
      if (typeof updateAreaUI === 'function') updateAreaUI();
      if (typeof updateSpecialBaitUI === 'function') updateSpecialBaitUI();
      updateEnvUI();
      applyEnvironmentImmediate();
      applyEquippedSkins();
      applyRodVisuals();
      updateIchtyumUI();
      if (typeof updateChallengeBadge === 'function') updateChallengeBadge();
      resetToAim();
      if (typeof openTitleScreen === 'function') openTitleScreen();
      animate();
    };
