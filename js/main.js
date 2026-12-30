    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.getElapsedTime();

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
